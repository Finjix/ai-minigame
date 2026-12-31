// 由 tools/assets.mjs 从雪境营地 V33 导出。修改适配逻辑后重新导出。
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries as mergeGeometries2 } from "three/addons/utils/BufferGeometryUtils.js";
import { Matrix4 as Matrix412 } from "three";
import { RoundedBoxGeometry as RoundedBoxGeometry2 } from "three/addons/geometries/RoundedBoxGeometry.js";
export function createArt(campTable, packetBytes, canvas2D, rounded, beltSpeed) {
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: !0, configurable: !0, writable: !0, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key != "symbol" ? key + "" : key, value);

// landscape.js


// landscape/fir.js


// landscape/fir.json
var fir_default = /* @__PURE__ */ campTable("landscape/fir.json");

// landscape/trees.json
var trees_default = /* @__PURE__ */ campTable("landscape/trees.json");

// landscape/mesh.js

var Surface = class {
  constructor() {
    __publicField(this, "points", []);
    __publicField(this, "uv", []);
    __publicField(this, "colors", []);
    __publicField(this, "indices", []);
    __publicField(this, "color", new THREE.Color());
  }
  vertex([x, y, z], [u, v2] = [0.5, 0.5], tint3 = 16777215) {
    return this.points.push(x, y, z), this.uv.push(u, 1 - v2), this.color.set(tint3), this.colors.push(this.color.r, this.color.g, this.color.b), this.points.length / 3 - 1;
  }
  triangle(a, b, c) {
    this.indices.push(a, b, c);
  }
  quad(a, b, c, d) {
    this.indices.push(a, b, c, a, c, d);
  }
  geometry(name) {
    let g = new THREE.BufferGeometry();
    return g.name = name, g.setAttribute("position", new THREE.Float32BufferAttribute(this.points, 3)), g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2)), g.setAttribute("color", new THREE.Float32BufferAttribute(this.colors, 3)), g.setIndex(this.indices), g.computeVertexNormals(), g.computeBoundingBox(), g.computeBoundingSphere(), g;
  }
};
function painted(name, map, extra = {}) {
  let mat = new THREE.MeshBasicMaterial({ map, vertexColors: !0, ...extra });
  return mat.name = name, mat;
}
function instanceGroup(name, geometry, material, transforms) {
  let mesh2 = new THREE.InstancedMesh(geometry, material, transforms.length);
  return mesh2.name = name, transforms.forEach((m, i) => mesh2.setMatrixAt(i, m)), mesh2.computeBoundingSphere(), mesh2;
}
function shadowMaterial(name, map) {
  let mat = new THREE.MeshBasicMaterial({ map, transparent: !0, depthWrite: !1 });
  return mat.name = name, mat;
}

// landscape/fir.js
function createFirGeometry({ tiers = fir_default, trunkRadius = 14.6 } = {}) {
  let s = new Surface();
  for (let { chart: [tileX, tileY, r], rings } of tiers) {
    let rows2 = rings.map((row) => row.map((p) => s.vertex(p, [
      (tileX + 0.5 + p[0] / (2 * r)) / 2,
      (tileY + 0.5 + p[2] / (2 * r)) / 2
    ]))), n = rows2[0].length;
    for (let k = 1; k < rows2.length; ++k) {
      let outer = rows2[k], inner = rows2[k - 1];
      for (let i = 0; i < n; ++i) {
        let j = (i + 1) % n;
        s.triangle(inner[i], outer[i], outer[j]), k !== 1 && s.triangle(inner[i], outer[j], inner[j]);
      }
    }
    let lip = rings.at(-1), u = 0.625 + tileX * 0.25, v2 = 0.625 + tileY * 0.25, under = lip.map((p) => s.vertex(p, [u + p[0] / (8 * r), v2 + p[2] / (8 * r)])), hub = s.vertex([0, lip[0][1] - 9, 0], [u, v2]);
    for (let i = 0; i < n; ++i) s.triangle(hub, under[(i + 1) % n], under[i]);
  }
  let rows = [0, 16, 88].map((h, k) => Array.from({ length: 11 }, (_, i) => {
    let a = (i - 5) * Math.PI / 5, r = trunkRadius * (k === 2 ? 0.78 : 1);
    return s.vertex(
      [Math.sin(a) * r - 1, h, Math.cos(a) * r],
      [0.766 + i * 0.021, 0.972 - h / 440]
    );
  }));
  for (let i = 0; i < 10; ++i) {
    let j = i + 1;
    for (let k = 1; k < rows.length; ++k)
      s.quad(rows[k][i], rows[k - 1][i], rows[k - 1][j], rows[k][j]);
  }
  let bottom = s.vertex([-1, 0, 0], [0.766, 0.972]), top = s.vertex([-1, 88, 0], [0.766, 0.772]);
  for (let i = 0; i < 10; ++i)
    s.triangle(bottom, rows[0][i + 1], rows[0][i]), s.triangle(top, rows[2][i], rows[2][i + 1]);
  return s.geometry("Fir · snow skirts and trunk");
}
function useCanopyLighting(material, atlas, columns, angular, curve2) {
  let original = material.map.image, blend2 = { value: 1 };
  atlas.anisotropy = 1, atlas.generateMipmaps = !1, atlas.minFilter = THREE.LinearFilter;
  let originalAtlas = atlas.image, shading = { value: 1 }, originalDirection = angular.image, curveGain = { value: 1 };
  curve2 && (curve2.colorSpace = THREE.NoColorSpace, curve2.minFilter = THREE.LinearFilter, curve2.generateMipmaps = !1, curve2.anisotropy = 1), angular.colorSpace = THREE.NoColorSpace, angular.minFilter = THREE.LinearFilter, angular.generateMipmaps = !1, angular.anisotropy = 1;
  let eye = new THREE.Vector3(), inverse = new THREE.Matrix4();
  material.onBeforeRender = (renderer, scene, camera, geometry, object) => {
    eye.setFromMatrixColumn(camera.matrixWorld, 2).transformDirection(inverse.copy(object.matrixWorld).invert());
    let d = Math.SQRT1_2 * (eye.y + eye.z);
    blend2.value = material.map?.image === original ? THREE.MathUtils.smoothstep(d, 0.934, 0.999) : 0, shading.value = atlas.image === originalAtlas ? 1 : 0, curveGain.value = angular.image === originalDirection ? 1 : 0;
  }, material.customProgramCacheKey = () => (curve2 ? "fir-canopy-light-v5-" : "fir-canopy-light-v4-") + columns, material.onBeforeCompile = (shader) => {
    shader.uniforms.canopyLight = { value: atlas }, shader.uniforms.canopyBlend = blend2, shader.uniforms.directionalFir = { value: angular }, curve2 && (shader.uniforms.curvedFir = { value: curve2 }, shader.uniforms.firCurveGain = curveGain, shader.fragmentShader = `uniform sampler2D curvedFir; uniform float firCurveGain;
` + shader.fragmentShader), shader.uniforms.firShading = shading, shader.vertexShader = `varying vec3 vFirRay; varying vec2 vCanopyUV;
` + shader.vertexShader.replace(
      "#include <uv_vertex>",
      `#include <uv_vertex>
      #if defined(USE_INSTANCING) && defined(USE_MAP)
        float edge = float(${columns});
        float cell = float(gl_InstanceID);
        vec2 offset = vec2(mod(cell, edge), edge - 1.0 - floor(cell/edge));
        vCanopyUV = (vMapUv + offset) / edge;
      #else
        vCanopyUV = vec2(-1.0);
      #endif`
    ), shader.vertexShader = shader.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
      vFirRay = vec3(vec2(.5625, 1.0) * gl_Position.xy, gl_Position.w);`), shader.fragmentShader = `varying vec3 vFirRay; uniform sampler2D canopyLight,directionalFir; uniform float canopyBlend,firShading;
varying vec2 vCanopyUV;
` + shader.fragmentShader.replace("#include <map_fragment>", `
        if (canopyBlend > 0.0 && vCanopyUV.x >= 0.0) {
          vec4 paint = texture2D(canopyLight, vCanopyUV);
          if (canopyBlend < 1.) paint = mix(texture2D(map,vMapUv), paint, canopyBlend);
          diffuseColor *= paint;
        } else {
          #include <map_fragment>
        }`), shader.fragmentShader = shader.fragmentShader.replace(
      "#include <colorspace_fragment>",
      `#include <colorspace_fragment>
       if (canopyBlend > 0.0 && vCanopyUV.x >= 0.0) {
         vec3 c = gl_FragColor.rgb;
         vec3 slope = clamp((vec3(-.204, -.161, -.118) * c + vec3(.146, .094, .007))
                           * c + vec3(.040, .071, .120), 0.0, .105);
         vec2 ray = vFirRay.xy / vFirRay.z;
         float d = clamp(dot(ray, ray), 0.0, 1.28);
         vec4 linearLobe=texture2D(directionalFir,vCanopyUV);
         vec3 response=linearLobe.rgb*255.-128.;
         float shift=response.r/3.+dot(response.gb,vec2(ray.x/.5625,-ray.y))*.5;
         ${curve2 ? `// The same branch UV drives the linear and curved response. Both alpha channels hold the two third-order terms.
         vec2 omega=vec2(ray.x/.5625,-ray.y);
         vec4 squareLobe=texture2D(curvedFir,vCanopyUV);
         vec3 curvature=squareLobe.rgb*255.-128.;
         vec3 basis=vec3(omega.x*omega.x-.24,omega.x*omega.y,omega.y*omega.y-.24);
         shift+=3.25*firCurveGain*dot(curvature,basis);
         shift+=4.5*firCurveGain*dot(vec2(linearLobe.a,squareLobe.a)*255.-223.,omega*(omega*omega-.54));` : ""}
         gl_FragColor.rgb = clamp(c + canopyBlend * ((.43 - d) * slope + firShading*clamp(shift,-46.,46.)/255.), 0., 1.);
       }`
    );
  };
}
function useShadeFalloff(material) {
  let original = material.map.image, enabled = { value: !0 };
  material.onBeforeRender = () => {
    enabled.value = material.map?.image === original;
  }, material.customProgramCacheKey = () => "fir-floor-light-v1", material.onBeforeCompile = (shader) => {
    shader.uniforms.uShadeFalloff = enabled, shader.vertexShader = `varying vec3 vShadeRay;
` + shader.vertexShader.replace(
      "#include <project_vertex>",
      `#include <project_vertex>
      vShadeRay=vec3(vec2(.5625,1.)*gl_Position.xy,gl_Position.w);`
    ), shader.fragmentShader = `varying vec3 vShadeRay; uniform bool uShadeFalloff;
` + shader.fragmentShader.replace("#include <colorspace_fragment>", `#include <colorspace_fragment>
        if(uShadeFalloff) {
          vec3 slope=vec3(.116,.112,.103)+vec3(.017,.015,.009)/max(.095,gl_FragColor.a);
          vec2 ray=vShadeRay.xy/vShadeRay.z;
          float d=clamp(dot(ray,ray),0.,1.28);
          gl_FragColor.rgb=clamp(gl_FragColor.rgb+(.43-d)*slope,0.,1.);
        }`);
  };
}
async function createForest(ctx, trees = trees_default) {
  let useLight = trees === trees_default && ctx.skin?.landscape?.canopyLight !== !1, path = "world/curve-fir.webp", packed = globalThis.__SNOW_FILES__, optics = useLight && !ctx.standalone && (!packed || packed[path]), [map, penumbra2, atlas, angular, curve2] = await Promise.all([
    ctx.texture("landscape/fir.png"),
    ctx.texture("landscape/" + (useLight ? "forest-floor.webp" : "fir-shadow.png")),
    useLight ? ctx.texture("landscape/canopy-light.webp") : null,
    useLight ? ctx.texture("world/angle-fir.webp") : null,
    optics ? ctx.texture(path) : null
  ]), group5 = new THREE.Group();
  group5.name = "Fir forest";
  let matrices = trees.map(([x, z, scale]) => new THREE.Matrix4().makeScale(scale, scale, scale).setPosition(x, 0, z)), material = painted("Fir · baked skylight", map);
  atlas && useCanopyLighting(material, atlas, Math.ceil(Math.sqrt(trees.length)), angular, curve2);
  let grove = instanceGroup("Fir · instances", createFirGeometry(), material, matrices), shade3 = shadowMaterial("Pine shade", penumbra2);
  useLight && useShadeFalloff(shade3);
  let ao = useLight ? new THREE.Mesh(new THREE.PlaneGeometry(2560, 4400).rotateX(-Math.PI / 2).translate(448, -0.22, -456), shade3) : instanceGroup("Fir · cast shadows", new THREE.PlaneGeometry(256, 280).rotateX(-Math.PI / 2).translate(0, 0.2, -76), shade3, matrices);
  return ao.name = useLight ? "Forest · indirect skylight and contact" : "Fir · cast shadows", ao.renderOrder = -75, group5.add(grove, ao), { group: group5, grove, ao, trees, atlas };
}

// landscape/palisade.js


// landscape/lakeside.js

function buildNearRail(plan, isOpen) {
  let s = new Surface(), posts = plan.posts, anchors = [73, 64, 55, 46, 37, 28, 0].map((i) => posts[i]), prev = anchors[4], last = anchors[5];
  prev && last && anchors[6] && (anchors[6] = [
    2 * last[0] - prev[0],
    2 * last[1] - prev[1],
    ...anchors[6].slice(2)
  ]);
  let wood = isOpen ? 0 : 128, base = new THREE.Color(isOpen ? 14785665 : 9802653), sample2 = (t, offset) => [(wood + 7 + 115 * t) / 512, (282 + offset * 138) / 512], pigment = (hex) => {
    let c = new THREE.Color(hex);
    return c.setRGB(c.r / base.r, c.g / base.g, c.b / base.b);
  }, profile = [
    [13.9, 51.6, 10048580, 8092814],
    [16.6, 51.6, 14127230, 11711684],
    [17.4, 50.6, 15050899, 11250875],
    [17.4, 43.4, 14983821, 10856638],
    [17.4, 39.7, 15312529, 9541549],
    [17.4, 37.3, 12023912, 7699346],
    [17.4, 36.7, 4196100, 2697009],
    [17.4, 33.9, 4196101, 2369075],
    [13.9, 33.9, 6629396, 3883606],
    [13.9, 51.6, 10047807, 5396843]
  ];
  for (let j = 1; j < anchors.length; j++) {
    let a = anchors[j - 1], b = anchors[j];
    if (!a || !b || a[4] !== "north" || b[4] !== "north") continue;
    let dx = b[0] - a[0], dz = b[1] - a[1], inv = 1 / Math.hypot(dx, dz), ring = (p, t) => profile.map(([d, h, w, ice], k) => s.vertex(
      [p[0] - dz * d * inv, h, p[1] + dx * d * inv],
      sample2(t, k / profile.length),
      pigment(isOpen ? w : ice)
    )), left = ring(a, 0), right = ring(b, 1);
    for (let k = 1; k < left.length; k++) s.quad(left[k - 1], left[k], right[k], right[k - 1]);
    for (let k = 2; k < left.length - 1; k++)
      s.triangle(left[0], left[k], left[k - 1]), s.triangle(right[0], right[k - 1], right[k]);
  }
  return s.geometry(isOpen ? "Lake rail · cedar" : "Lake rail · frozen");
}
function createLakesideRail(plan, texture) {
  let locked = buildNearRail(plan, !1), opened = buildNearRail(plan, !0), mesh2 = new THREE.Mesh(locked, painted("Lakeside rail · wood grain", texture));
  return mesh2.name = "Timber · outer rail", { mesh: mesh2, setOpen: (on) => {
    mesh2.geometry = on ? opened : locked;
  } };
}

// landscape/palisade.json
var palisade_default = /* @__PURE__ */ campTable("landscape/palisade.json");

// landscape/palisade.js
var white = [496 / 512, 496 / 512], up = new THREE.Vector3(0, 1, 0), color = new THREE.Color(), rad = Math.PI / 180, palette = { cedar: 0, locked: 1, ice: 2, road: 3 }, ink = [3740962, 1841188, 1253433, 3348772], hash = (i) => (Math.sin((i + 3.25) * 27.374) * 112.12 % 1 + 1) % 1, tint = (v2, rgb = 16777215) => color.set(rgb).multiplyScalar(Math.pow(v2, 2.16)), xyz = (u, d, h) => [u * 0.42261826 - d * 0.90630779, h, u * 0.90630779 + d * 0.42261826];
function post(s, base, peak, radius, wood, seed) {
  let a = new THREE.Vector3(...base), axis = new THREE.Vector3(...peak).sub(a), right = new THREE.Vector3(1, 0, 0);
  right.addScaledVector(axis, -axis.x / axis.lengthSq()).normalize();
  let front2 = right.clone().cross(axis).normalize(), origin = (t, r, angle) => a.clone().addScaledVector(axis, t).addScaledVector(right, r * Math.sin(angle)).addScaledVector(front2, r * Math.cos(angle) * 0.95).toArray(), variant = hash(seed), phase3 = (variant - 0.5) * 0.83 - Math.PI / 6, queue = wood === 3, frost = queue ? 0.65 : 0.75, ring = (i, h, r) => origin(h, r, i * Math.PI / 3 + phase3), bottom = queue ? axis.x > 0 ? -0.021 : -0.047 : 3e-3, rimBottom = queue ? bottom : 8e-3;
  for (let i = 0; i < 6; ++i) {
    let j = i + 1, mid = i * Math.PI / 3 + phase3 + Math.PI / 6, nx = Math.sin(mid), nz = Math.cos(mid), intensity = (0.57 + 0.43 * Math.pow(Math.max(0, -0.47 * nx + 0.882 * nz), 0.7)) * (0.935 + 0.086 * variant), roof = 0.89 + 0.11 * Math.max(0, -0.7 * nx + 0.71 * nz), start = 128 * wood + 6 + 41 * hash(seed * 19 + i), uv = (side, t) => [(start + side * 67) / 512, (250 - 244 * t) / 512], topScale = queue ? 0.17 : 0.175, bottomScale = queue ? 0.88 : 1.025, row = (h, r, brightness) => [
      s.vertex(ring(i, h, r * radius), uv(0, h), tint(brightness)),
      s.vertex(ring(j, h, r * radius), uv(1, h), tint(brightness))
    ], b = row(bottom, bottomScale, intensity * 0.94), c = row(0.56, 1, intensity), d = row(frost, queue ? 1.04 : 1.07, roof), e = row(0.995, topScale, 1), f = s.vertex(peak, uv(0.5, 1));
    s.quad(c[0], b[0], b[1], c[1]), s.quad(d[0], c[0], c[1], d[1]), s.quad(e[0], d[0], d[1], e[1]), s.triangle(f, e[0], e[1]);
    let outline3 = (k, t, r, col) => s.vertex(ring(k, t, r), white, col), sub = wood === 0 ? 6364186 : ink[wood], dark2 = queue ? 2367017 : 1644068, lowA = outline3(i, rimBottom, radius * bottomScale + 0.12, sub), lowB = outline3(j, rimBottom, radius * bottomScale + 0.12, sub), shoulderA = outline3(i, frost, radius * 1.08 + 1.04, dark2), shoulderB = outline3(j, frost, radius * 1.08 + 1.04, dark2), topA = outline3(i, 0.995, radius * topScale + 1, dark2), topB = outline3(j, 0.995, radius * topScale + 1, dark2);
    s.quad(lowA, shoulderA, shoulderB, lowB), s.quad(shoulderA, topA, topB, shoulderB), s.triangle(outline3(i, 1.008, 0, dark2), topB, topA);
  }
}
function rail(s, from, to, offset, y, height, width, wood) {
  let normal = to.clone().sub(from).normalize().clone().cross(up), corners = [], x0 = wood * 128, u = (du, dv) => [(x0 + 4 + 115 * du) / 512, (260 + 199 * dv) / 512];
  for (let i = 0; i < 8; ++i) {
    let p = (i & 1 ? to : from).clone().addScaledVector(normal, offset + (i & 2 ? 0.5 : -0.5) * width);
    p.y = y + (i & 4 ? 0.5 : -0.5) * height, corners.push(p.toArray());
  }
  let face2 = (a, b, c, d, shade3) => {
    let index = (k, x, y2) => s.vertex(corners[k], u(x, y2), tint(shade3));
    s.quad(index(a, 0, 0), index(b, 1, 0), index(c, 1, 1), index(d, 0, 1));
  };
  face2(4, 6, 7, 5, 1.13), face2(6, 2, 3, 7, 0.9), face2(0, 4, 5, 1, 0.61), face2(2, 0, 1, 3, 0.38), face2(0, 2, 6, 4, 0.66), face2(3, 1, 5, 7, 0.72);
}
function buildPalisadeGeometry(plan = palisade_default, north = null) {
  let s = new Surface(), accepted = (k) => north == null ? k !== "north" : k === "north", finish = (k) => k === "north" ? north ? 0 : 1 : palette[k];
  plan.posts.forEach(([x, z, h, r, k], i) => {
    if (!accepted(k)) return;
    let bend2 = (hash(99 + i) - 0.5) * (r > 17 ? 1.9 : 4.8);
    post(s, [x + bend2, -0.22, z], [x, h + 2.6, z], r + 1.84, finish(k), i);
  });
  for (let [i, j, angle, offset, k] of plan.braces) {
    if (!accepted(k)) continue;
    let [ax, az] = plan.posts[i], [bx, bz] = plan.posts[j];
    rail(
      s,
      new THREE.Vector3(ax, 0, az),
      new THREE.Vector3(bx, 0, bz),
      offset,
      45,
      16,
      6,
      finish(k)
    );
  }
  let suffix = north == null ? "perimeter" : north ? "north · open" : "north · locked";
  return s.geometry("Palisade · " + suffix);
}
function beamInk(s, from, to, y, height, width) {
  let normal = to.clone().sub(from).normalize().clone().cross(up), v2 = [];
  for (let k = 0; k < 8; k++) {
    let p = (k & 1 ? to : from).clone().addScaledVector(normal, (k & 2 ? 0.5 : -0.5) * width);
    p.y = y + (k & 4 ? 0.5 : -0.5) * height, v2.push(s.vertex(p.toArray(), white, 3283228));
  }
  let face2 = (a, b, c, d) => s.quad(v2[d], v2[c], v2[b], v2[a]);
  face2(4, 6, 7, 5), face2(6, 2, 3, 7), face2(0, 4, 5, 1), face2(2, 0, 1, 3), face2(0, 2, 6, 4), face2(3, 1, 5, 7);
}
function buildRoadGeometry(stakes = palisade_default.stakes) {
  let s = new Surface();
  for (let [start, d] of stakes) {
    for (let k = 0; k < 5; ++k) {
      let u = start + 50 * k;
      post(s, xyz(u, d + 45, 0), xyz(u, d, 98.5), 11.55, 3, u), post(s, xyz(u + 17, d, 0), xyz(u + 17, d + 44.4, 98.5), 11.75, 3, u + 17);
    }
    let across = d + 23.125 + (d < -39 ? 2.6 : 0), beam = (t) => new THREE.Vector3(...xyz(start + t, across, 0));
    rail(s, beam(-15.9), beam(244.9), 0, 36.5, 14.8, 12.05, 3), beamInk(s, beam(-17), beam(246), 36.5, 17, 14.25);
  }
  return s.geometry("Road · crossed spikes");
}
async function createPalisade(ctx, plan = palisade_default) {
  let texture = await ctx.texture("landscape/timber.png"), group5 = new THREE.Group();
  group5.name = "Timber defences";
  let material = painted("Cedar · frost and wood grain", texture), mesh2 = (g) => {
    let m = new THREE.Mesh(g, material);
    return m.name = g.name, group5.add(m), m;
  }, perimeter = mesh2(buildPalisadeGeometry(plan)), gate = mesh2(buildPalisadeGeometry(plan, !1)), open = buildPalisadeGeometry(plan, !0), locked = gate.geometry;
  gate.name = "North · fence";
  let roadside = mesh2(buildRoadGeometry(plan.stakes)), outerRail = createLakesideRail(plan, texture);
  return group5.add(outerRail.mesh), { group: group5, perimeter, gate, roadside, outerRail, setOpen: (yes) => {
    gate.geometry = yes ? open : locked, outerRail.setOpen(yes);
  }, open, locked };
}

// landscape/rocks.js


// landscape/rocks.json
var rocks_default = /* @__PURE__ */ campTable("landscape/rocks.json");

// landscape/rocks.js
var color2 = (hex, g = 1) => new THREE.Color(hex).multiplyScalar(g * 1.055), at = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
function createBluffGeometry(profile) {
  let { rim, bevel, snow } = profile, s = new Surface(), n = rim.length, center = rim.reduce((p, q) => p.map((x, i) => x + q[i] / n), [0, 0, 0]), cap = rim.map((p) => p.slice(0, 3)), foot = rim.map((p) => [p[3], -0.7, p[4]]), crown = (p, inset, lift) => {
    let dx = center[0] - p[0], dz = center[2] - p[2], t = inset / Math.max(Math.hypot(dx, dz), 0.01);
    return [p[0] + dx * t, p[1] + lift, p[2] + dz * t];
  }, push = (p, tint3) => s.vertex(p, profile.shade === "north" ? [(p[0] + 20) / 256, (p[2] - p[1] + 2390) / 340] : [(p[0] + p[1] * 0.23) / 198, (p[2] - p[1]) / 206], tint3), origin = push([center[0], center[1] + bevel * 0.8, center[2]], color2(snow)), ground = push([center[0], -0.7, center[2]], color2(4740731));
  for (let i = 0; i < n; ++i) {
    let j = (i + 1) % n, x = cap[j][0] - cap[i][0], z = cap[j][2] - cap[i][2], facing = x / Math.max(0.1, Math.hypot(x, z)), side = rim[i][5], rock = color2(side), soft2 = color2(side, 0.92), line = color2(2436418, 0.93), visible = profile.shade === "north" || profile.name === "North eastern bluff" && i === 0 ? 1 : THREE.MathUtils.smoothstep(facing, 0.08, 0.69), snowEdge = color2(snow, 0.83).lerp(line, 1 - visible), dark2 = color2(side, 0.74).lerp(line, 1 - visible), draw = (k) => {
      let p = cap[k], q = foot[k], edge = crown(p, -1.04, -1), base = at(edge, q, Math.min(0.36, (bevel + 2) / p[1]));
      return [
        push(crown(p, bevel * 2.3, bevel * 0.69), color2(snow)),
        push(crown(p, bevel * 0.59, bevel * 0.54), color2(snow, 0.99)),
        push(crown(p, 1.2, 1.1), color2(snow, 0.98)),
        push(crown(p, 0.89, 1), snowEdge),
        push(crown(p, -0.42, 0.53), snowEdge),
        push(edge, dark2),
        push(base, soft2),
        push(at(base, q, 0.21), rock),
        push(q, color2(side, 1.045))
      ];
    }, a = draw(i), b = draw(j);
    s.triangle(origin, a[0], b[0]);
    for (let k = 1; k < a.length; k++) s.quad(a[k - 1], a[k], b[k], b[k - 1]);
    s.triangle(ground, b.at(-1), a.at(-1));
    let central = profile.name === "North central bluff";
    if ((visible < 0.999 || central) && (!central || i < 10)) {
      let w = 1.45 / Math.max(0.1, Math.hypot(x, z * 0.7)), a2 = bevel * 0.78 + 0.24, stroke2 = color2(2371655).lerp(color2(3621726), visible), point2 = (p, t) => push([
        p[0] - z * 0.7 * w * t,
        p[1] + a2,
        p[2] + a2 * 1.18 + x * w * t * 1.4
      ], stroke2);
      s.quad(point2(cap[i], -0.5), point2(cap[i], 0.5), point2(cap[j], 0.5), point2(cap[j], -0.5));
    }
  }
  return s.geometry(profile.name);
}
async function createRocks(ctx, forms = rocks_default) {
  let [map, shadow] = await Promise.all([
    ctx.texture("landscape/frost.png"),
    ctx.texture("landscape/rockfall.png")
  ]), shaded = painted("Slate · forest shadow", shadow);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  let material = painted("Snow caps and slate", map), group5 = new THREE.Group();
  group5.name = "Slate outcrops";
  for (let profile of forms) {
    let mesh2 = new THREE.Mesh(createBluffGeometry(profile), profile.shade === "north" ? shaded : material);
    mesh2.name = profile.name, group5.add(mesh2);
  }
  return { group: group5, material };
}

// landscape/lake.js


// landscape/crystals.js


// landscape/crystals.json
var crystals_default = /* @__PURE__ */ campTable("landscape/crystals.json");

// landscape/crystals.js
var palette2 = [
  [6800872, 7921145, 4372467, 1481448, 2457564, 6668264, 8574458],
  [4438771, 6936309, 6148607, 3909353, 4561894, 5356782, 8441582],
  [6604784, 9428474, 7919095, 7589368, 6864114, 8115190, 9165820],
  [4765937, 8313082, 6737402, 5421549, 6075103, 7918335, 6801902]
], glint = new THREE.Color(13040383);
function shard(s, { rows, top, color: color3, style }) {
  let side = palette2[style], n = side.length, point2 = (p, uv, tint3) => {
    if (style >= 2) return s.vertex(p, [(2 + uv[0]) / 3, uv[1]], tint3);
    let x = p[0] - 0.036 * (p[1] + p[2]), y = p[2] - p[1], u = style === 0 ? (x + 918.2) / 88.9 : (x + 800.1) / 58.2, v2 = style === 0 ? (y + 163.4) / 273.3 : (y + 61.1) / 168.4;
    return s.vertex(p, [(style + 0.051 + 0.898 * u) / 3, 0.051 + 0.898 * v2], 16777215);
  }, center = rows[0].reduce((p, q) => p.map((x, k) => x + q[k] / n), [0, 0, 0]), bottom = point2(center, [0.5, 0.5], 5221599), spark = style < 2 ? 1 : 0.76, middle = style >= 2 && center[0] > -842 && center[0] < -816 && center[2] < 37, light = (c, whiten = 0) => {
    let tone = new THREE.Color(c).lerp(glint, whiten);
    return middle && tone.lerp(new THREE.Color(751826), 0.74), tone.multiplyScalar(style < 2 ? 1.2 : 1.172);
  };
  for (let i = 0; i < n; ++i) {
    let j = (i + 1) % n, col = side[i], left = rows.map((r, k) => point2(
      r[i],
      [0.01, 1 - k * 0.36],
      light(col, k === 2 ? 0.31 : 0.04)
    )), right = rows.map((r, k) => point2(
      r[j],
      [0.99, 1 - k * 0.36],
      light(col, k === 0 ? 0.01 : k === 1 ? 0.06 : 0.14)
    ));
    s.triangle(bottom, right[0], left[0]);
    for (let k = 1; k < rows.length; ++k)
      s.quad(left[k], left[k - 1], right[k - 1], right[k]);
    let apex = point2(top, [0.5, 0.02], light(color3, 0.1));
    s.triangle(apex, left.at(-1), right.at(-1));
    let segment = (p, q) => {
      let dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], len = Math.hypot(dx, dy, dz), w = (style < 2 ? 0.78 : 0.53) / Math.max(1, len), point3 = (v2, t, u) => s.vertex([
        v2[0] + (dy - dz) * w * t,
        v2[1] + 0.41 - dx * w * t * 0.55,
        v2[2] + 0.34 + dx * w * t * 0.55
      ], [0.69, u], light(col, 0.76 * spark));
      s.quad(point3(p, -1, 0.97), point3(p, 1, 0.97), point3(q, 1, 0.06), point3(q, -1, 0.06));
    };
    (i === 1 || i === 4) && (style < 2 && segment(rows[0][i], rows[1][i]), segment(rows[1][i], rows[2][i]), i === 4 && style < 2 ? (segment(rows[2][4], rows[2][5]), segment(rows[2][5], top)) : segment(rows[2][i], top)), style >= 2 && i < 6 && segment(rows[2][i], rows[2][j]);
  }
}
function crystalGeometry(forms = crystals_default) {
  let s = new Surface();
  for (let form of forms) shard(s, form);
  return s.geometry("Ice quartz · faceted group");
}
async function createCrystals(ctx, forms = crystals_default) {
  let map = await ctx.texture("landscape/quartz.png"), material = painted("Ice quartz · refracted skylight", map, { side: THREE.DoubleSide }), geometry = crystalGeometry(forms), origin = geometry.boundingBox.getCenter(new THREE.Vector3());
  origin.y = 0, geometry.translate(-origin.x, 0, -origin.z);
  let cluster = new THREE.Mesh(geometry, material);
  return cluster.position.copy(origin), cluster.name = "Ice quartz", cluster;
}

// landscape/surf.js

var wakes = [
  {
    // Snout bow wave drifting out towards the bank
    path: [-683.47, -529, -679.97, -496, -682.39, -463, -698.46, -430],
    y: 1,
    life: [9, 39, 65, 89],
    ref: 66,
    speed: [0.296, 0, 0.395, 0],
    width: 3.86,
    strength: 0.91,
    tint: [1, 0.65, 0.51],
    grains: 0.12,
    n: 42,
    shore: !0
  },
  {
    // Dissipating tip of the preceding wave
    path: [-679, -502, -684, -528, -679, -527, -668, -525],
    y: 1,
    life: [-22, -10, -3, 9],
    ref: 0,
    speed: [0.39, 0],
    width: 3.5,
    strength: 0.6,
    tint: [1, 0.8, 0.7],
    grains: 0.38,
    n: 14,
    shore: !0
  },
  {
    // Spray on the near side of the dorsal fin
    path: [-970, -513, -930, -514, -918, -535, -900, -566],
    y: 191,
    life: [35, 45, 55, 76],
    ref: 66,
    speed: [0.59, 2.44, 2.06, 1.81],
    width: 3.8,
    strength: 0.56,
    tint: [0.87, 1, 1],
    grains: 1,
    n: 43,
    drops: 144
  },
  {
    path: [-965, -516, -961, -542, -986, -531, -990, -560],
    y: 132,
    life: [44, 62, 65, 78],
    ref: 66,
    speed: [0.21, 0.34],
    width: 3.5,
    strength: 0.13,
    tint: [0.82, 1, 1],
    grains: 0.9,
    n: 20,
    drops: 32
  },
  {
    // Foam breaking away into the wake
    path: [-1002, -984, -978, -967, -974, -957, -942, -953],
    y: 38,
    life: [34, 42.5, 52, 78],
    ref: 66,
    speed: [1.689, -2.48, 1.757, -1.871],
    width: 5.4,
    strength: 0.605,
    tint: [0.85, 1, 0.79],
    grains: 0.92,
    n: 36,
    drops: 123
  },
  {
    path: [-947, -936, -939, -922, -913, -888, -910, -849],
    y: 55,
    life: [33, 45, 58, 81],
    ref: 66,
    speed: [1.68, -2.05, 1.91, -0.81],
    width: 1.7,
    strength: 0.11,
    tint: [0.82, 1, 0.68],
    grains: 1,
    n: 26,
    drops: 59,
    broken: !0
  },
  {
    path: [-1026, -893, -986, -887, -955, -845, -952, -807],
    y: 32,
    life: [48, 64, 71, 90],
    ref: 66,
    speed: [1.98, -0.98, 1.96, -0.24],
    width: 1.9,
    strength: 0.23,
    tint: [0.74, 1, 0.8],
    grains: 1,
    n: 37,
    drops: 91,
    broken: !0
  },
  {
    path: [-959, -847, -957, -832, -946, -796, -950, -780],
    y: 40,
    life: [54, 64, 71, 86],
    ref: 66,
    speed: [1.95, -1.245, 2.22, 0.49],
    width: 4,
    strength: 0.72,
    tint: [0.86, 1, 0.78],
    grains: 0.7,
    n: 24,
    drops: 34,
    broken: !0,
    shortBurst: !0
  },
  {
    path: [-937, -697, -947, -676, -970, -668, -1001, -647],
    y: 126,
    life: [37, 50, 59, 75],
    ref: 66,
    speed: [1.42, -0.8, 0.9, 0.3],
    width: 1.4,
    strength: 0.108,
    tint: [0.97, 1, 0.88],
    grains: 0.88,
    n: 31,
    drops: 53
  },
  {
    path: [-979, -839, -913, -843, -851, -829, -823, -807],
    y: 3,
    life: [42, 61, 63, 81],
    ref: 66,
    speed: [1.21, 0.25, 1.58, 0.24],
    width: 7.3,
    strength: 0.031,
    tint: [0.57, 0.87, 1],
    grains: 0.31,
    n: 35
  }
], folds = [
  { path: [-696, -785.7, -665.7, -793.6, -645.6, -783, -664, -771], life: [50, 65, 71, 90], ref: 66, speed: [0.99, 0.26, 1.23, 0.5], width: 8.9, strength: 0.44, n: 22, focus: [0.56, 1.03, 1.19, 0.71] },
  { path: [-651, -747, -644, -754, -638.5, -777, -638, -787], life: [37, 55, 66, 88], ref: 66, speed: [1.18, 0.39, 1.14, 0.4], width: 3.4, strength: 0.27, n: 18, focus: [0.78, 1.02, 0.76, 0.33] },
  { path: [-645.4, -743.1, -624.2, -726.3, -622, -734.5, -620, -770], life: [26, 49, 66, 91], ref: 66, speed: [1.186, 0.58, 1.032, 0.16], width: 4.1, strength: 0.31, n: 24, focus: [0.21, 0.15, 0.95, 1.11] },
  { path: [-607, -746, -606, -761, -602, -772, -599, -784], life: [40, 63, 70, 92], ref: 66, speed: [0.68, 0.48], width: 5.6, strength: 0.44, n: 17 },
  { path: [-1024, -1547, -997, -1562, -992, -1530, -1009, -1511], life: [27, 53, 64, 73], ref: 66, speed: [0.76, 0.72], width: 3.7, strength: 0.27, n: 24 },
  { path: [-1052, -1535, -1035, -1537, -1031, -1538, -1021, -1549], life: [29, 48, 69, 85], ref: 66, speed: [0.76, 0.72], width: 4, strength: 0.16, n: 13 },
  { path: [-1044, -1609, -1035, -1597, -1023, -1604, -1009, -1609], life: [-32, -8, 7, 34], ref: 11, speed: [0.76, 0.72], width: 3.4, strength: 0.22, n: 14 },
  { path: [-838, -1300, -813, -1294, -795, -1304, -792, -1309], life: [23, 47, 63, 76], ref: 66, speed: [0.83, 0.49], width: 4.6, strength: 0.15, n: 15 },
  { path: [-757, -1119, -724, -1127, -719, -1103, -692, -1106], life: [-9, 14, 23, 52], ref: 25, speed: [0.86, 0.6], width: 3.3, strength: 0.22, n: 23 },
  { path: [-801, -1148, -791, -1156, -799, -1115, -810, -1123], life: [6, 24, 33, 50], ref: 31, speed: [0.92, 0.78], width: 6, strength: 0.18, n: 18 },
  { path: [-674, -920, -660, -931, -675, -909, -646, -906], life: [-4, 10, 25, 42], ref: 23, speed: [0.81, 0.69], width: 5.4, strength: 0.21, n: 18 },
  { path: [-700, -772, -695, -751, -672, -750, -661, -758], life: [14, 27, 31, 44], ref: 32, speed: [0.94, 0.46], width: 4.3, strength: 0.06, n: 17 },
  { path: [-974, -1133, -953, -1135, -946, -1109, -947, -1093], life: [19, 40, 49, 68], ref: 38, speed: [0.92, 0.54], width: 5.4, strength: 0.14, n: 17 },
  { path: [-932, -1093, -914, -1111, -887, -1114, -886, -1093], life: [21, 36, 45, 72], ref: 39, speed: [0.88, 0.54], width: 2.7, strength: 0.11, n: 16 }
], sat = (x) => Math.min(1, Math.max(0, x)), smooth = (t) => t * t * (3 - 2 * t), mod = (x, y) => x - y * Math.floor(x / y), mix = (a, b, u) => a + (b - a) * u, curve = (a, b, c, d, u) => {
  let v2 = 1 - u;
  return v2 * v2 * v2 * a + 3 * v2 * u * (v2 * b + u * c) + u * u * u * d;
};
function seedParticles(emitter, index) {
  let { n, drops = 0 } = emitter, seed = 4279 + 193 * index, rand = () => (seed = 1664525 * seed + 1013904223 >>> 0) / 4294967296, samples = [];
  for (let i = 0; i < n + drops; i++) {
    let spray = i >= n;
    samples.push({
      spray,
      u: spray ? rand() : (i + 0.5) / n,
      variation: rand(),
      phase: rand() * 6.28,
      speed: 0.08 + 0.05 * rand(),
      dx: rand() * 2 - 1,
      dz: rand() * 2 - 1
    });
  }
  return { ...emitter, samples, foam: index < wakes.length };
}
function createSurf(map, basin, style = {}) {
  let emitters = [...wakes, ...folds].map(seedParticles), material = new THREE.MeshBasicMaterial({
    name: "Surface · white water",
    map,
    transparent: !0,
    depthWrite: !1,
    blending: THREE.AdditiveBlending
  }), mesh2 = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI * 0.5),
    material,
    emitters.reduce((n, e) => n + e.samples.length, 0)
  );
  mesh2.name = "Lake · crest and spray", mesh2.renderOrder = 1, mesh2.instanceMatrix.setUsage(THREE.DynamicDrawUsage), mesh2.boundingSphere = new THREE.Sphere(new THREE.Vector3(-862, 70, -1034), 732);
  let transform = new THREE.Matrix4(), color3 = new THREE.Color(), ctrl = { foam: style.foam ?? 1, glints: style.glints ?? 1 }, cool = [0.78, 1, 0.84], fish = null;
  function bindWake(rig) {
    fish = rig;
  }
  function bankX(z) {
    let points = basin.outline;
    for (let i = 1; i < points.length; i++) {
      let [x0, z0] = points[i - 1], [x1, z1] = points[i];
      if (z >= z0 && z <= z1) return mix(x0, x1, (z - z0) / (z1 - z0));
    }
    return -1 / 0;
  }
  function animate(f) {
    let live = fish;
    for (let p = fish; p; p = p.parent) if (!p.visible) {
      live = null;
      break;
    }
    let count = 0;
    for (let e of emitters) {
      let { path: p, speed: [sx, sz, ex = sx, ez = sz], life: [birth, peak, hold, end] } = e, period = e.foam ? 95 : 101, age = birth + mod(f - 3930 - birth, period), envelope = sat((age - birth) / (peak - birth)) * sat((end - age) / (end - hold)), amplitude = e.strength * envelope * (e.foam ? ctrl.foam : ctrl.glints);
      if (amplitude <= 1e-4) continue;
      let dt = age - e.ref, follow = e.foam && live, swim = sat((age + 2) / 68), anchorX = -930 + 63 * swim, anchorZ = -508 + 15 * swim, offset = e.foam && !follow && (f < 3928 || f > 3996) ? sat((f - 3928) / 68) - swim : 0, heading = follow ? live.rotation.y - 43 * Math.PI / 180 : 0, cos2 = Math.cos(heading), sin2 = Math.sin(heading), grains = e.grains ?? 0.23, tint3 = e.tint ?? cool;
      for (let s of e.samples) {
        let { u, spray, phase: phase3 } = s, v2 = 1 - u, jitter = Math.sin(age * s.speed * 2 + phase3), x = curve(p[0], p[2], p[4], p[6], u) + mix(sx, ex, u) * dt, z = curve(p[1], p[3], p[5], p[7], u) + mix(sz, ez, u) * dt, y = e.y ?? 0.8, tx = 3 * (v2 * v2 * (p[2] - p[0]) + 2 * u * v2 * (p[4] - p[2]) + u * u * (p[6] - p[4])) + (ex - sx) * dt, tz = 3 * (v2 * v2 * (p[3] - p[1]) + 2 * u * v2 * (p[5] - p[3]) + u * u * (p[7] - p[5])) + (ez - sz) * dt, length = Math.max(0.01, Math.hypot(tx, tz)), edge = smooth(sat(Math.min(u, v2) * (e.shore ? 3.4 : 9))), brightness = amplitude * edge;
        e.focus && (brightness *= curve(...e.focus, u));
        let w = Math.max(4, length * 4.8 / e.n), d = e.width * 2.56;
        if (spray) {
          let t = mod(age * s.speed * 0.58 + phase3, 1), flight = t * (1 - t) * 4, size = 0.9 + 1.85 * s.variation;
          x += s.dx * (2 + 10 * t), z += s.dz * (1 + 12 * t), y += flight * (1.6 + 5.5 * s.variation), brightness *= flight * (0.22 + 0.79 * s.variation), w = size * 1.85, d = size * 1.53;
        } else {
          let roughness = (jitter * 0.46 + s.variation * 1.43 - 0.715) * grains;
          if (brightness *= 0.51 * Math.max(0, 1 + roughness), e.broken) {
            let streak = e.shortBurst ? u * 14.6 + 0.93 + (age - 66) * 0.08 : u * 18 + age * 0.15;
            brightness *= Math.max(0, Math.sin(streak) * 1.21 + 0.51);
          }
          d *= Math.max(0.35, 1 + roughness * 0.66), x += grains * (s.dx + jitter * 0.67), z += grains * (s.dz * 1.6 + jitter * 0.54), e.foam || (x += Math.sin(age * 0.1 + u * 4) * 0.6, z += Math.sin(age * 0.08 + u * 6) * 0.95, brightness *= 0.89 + 0.25 * Math.cos(age * 0.11 + u * 5));
        }
        if (follow) {
          let dx = x - anchorX, dz = z - anchorZ;
          x = live.position.x + cos2 * dx + sin2 * dz, z = live.position.z - sin2 * dx + cos2 * dz;
        }
        if (offset && (x += 63 * offset, z += 15 * offset), e.shore && (brightness *= smooth(sat((bankX(z) - x) / 3.8))), brightness <= 1e-3) continue;
        let a = (tx * cos2 + tz * sin2) / length, b = (tz * cos2 - tx * sin2) / length;
        transform.set(w * a, 0, -d * b, x, 0, 1, 0, y, w * b, 0, d * a, z, 0, 0, 0, 1), mesh2.setMatrixAt(count, transform), color3.setRGB(sat(brightness * tint3[0]), sat(brightness * tint3[1]), sat(brightness * tint3[2]), THREE.SRGBColorSpace), mesh2.setColorAt(count++, color3);
      }
    }
    mesh2.count = count, mesh2.visible = count > 0, count && (mesh2.instanceMatrix.needsUpdate = !0, mesh2.instanceColor.needsUpdate = !0);
  }
  return animate(0), mesh2.instanceColor?.setUsage(THREE.DynamicDrawUsage), { mesh: mesh2, animate, bindWake, ctrl };
}

// landscape/lakeClip.js

function spanLookup({ outline: outline3, bounds: [left, back, width, length] }) {
  let rows = new Uint8Array(8192), pack = (x) => Math.round(65535 * THREE.MathUtils.clamp((x - left) / width, 0, 1));
  for (let i = 0; i < 2048; i++) {
    let z = back + length * ((i + 0.5) / 2048), lo = 1 / 0, hi = -1 / 0;
    for (let j = 0; j < outline3.length; j++) {
      let [x0, z0] = outline3[j], [x1, z1] = outline3[(j + 1) % outline3.length];
      if (z0 > z == z1 > z) continue;
      let x = x0 + (x1 - x0) * (z - z0) / (z1 - z0);
      lo = Math.min(lo, x), hi = Math.max(hi, x);
    }
    let a = pack(lo), b = pack(hi);
    rows.set([a >> 8, a & 255, b >> 8, b & 255], 4 * i);
  }
  let texture = new THREE.DataTexture(rows, 2048, 1, THREE.RGBAFormat);
  return texture.name = "Lake · horizontal spans", texture.magFilter = texture.minFilter = THREE.LinearFilter, texture.needsUpdate = !0, texture;
}
var vertexCode = String.raw`
#include <project_vertex>
vec4 lakePoint=vec4(transformed,1.);
#ifdef USE_INSTANCING
  lakePoint=instanceMatrix*lakePoint;
#endif
vLakeXZ=(modelMatrix*lakePoint).xz;
`, clipCode = String.raw`
#include <alphamap_fragment>
float lakeV=(vLakeXZ.y-uLakeBounds.y)/uLakeBounds.w;
vec4 spanBytes=texture2D(uLakeSpan,vec2(lakeV,.5));
vec2 edges=uLakeBounds.xx+uLakeBounds.zz*(spanBytes.rb*256.+spanBytes.ga)/257.;
float margin=min(vLakeXZ.x-edges.x,edges.y-vLakeXZ.x);
diffuseColor.a*=smoothstep(-.08,1.26,margin);
`;
function createShadowClipper(site) {
  let spans, extents = new THREE.Vector4(...site.bounds), links = /* @__PURE__ */ new WeakMap();
  return function(mesh2) {
    if (!mesh2?.isMesh || !mesh2.material?.isMaterial) return () => {
    };
    if (links.has(mesh2)) return links.get(mesh2);
    spans ?? (spans = spanLookup(site));
    let original = mesh2.material, mat = original.clone(), hook = original.onBeforeCompile, key = original.customProgramCacheKey();
    mat.customProgramCacheKey = () => key + "-lake-clip-v1", mat.onBeforeCompile = function(shader, ...args) {
      hook.call(this, shader, ...args), shader.uniforms.uLakeSpan = { value: spans }, shader.uniforms.uLakeBounds = { value: extents }, shader.vertexShader = `varying vec2 vLakeXZ;
` + shader.vertexShader.replace("#include <project_vertex>", vertexCode), shader.fragmentShader = `uniform sampler2D uLakeSpan;
uniform vec4 uLakeBounds;
varying vec2 vLakeXZ;
` + shader.fragmentShader.replace("#include <alphamap_fragment>", clipCode);
    }, mesh2.material = mat;
    let unbind = () => {
      links.get(mesh2) === unbind && (links.delete(mesh2), mesh2.material === mat && (mesh2.material = original), mat.dispose());
    };
    return links.set(mesh2, unbind), unbind;
  };
}

// landscape/lake.json
var lake_default = /* @__PURE__ */ campTable("landscape/lake.json");

// landscape/lake.js
function makePlate(name, profile, level) {
  let { bounds: [x0, z0, w, d], outline: outline3 } = profile, s = new Surface(), contours = outline3.map(([x, z]) => new THREE.Vector2(x, z)), faces = THREE.ShapeUtils.triangulateShape(contours, []);
  for (let [x, z] of outline3) s.vertex([x, level, z], [(x - x0) / w, (z - z0) / d]);
  for (let [x, z] of outline3) s.vertex([x, level - 21, z], [(x - x0) / w, (z - z0) / d], 7837653);
  let n = outline3.length;
  for (let [i, j, k] of faces)
    s.triangle(i, k, j), s.triangle(i + n, j + n, k + n);
  for (let i = 0; i < n; i++) {
    let j = (i + 1) % n;
    s.quad(i, j, j + n, i + n);
  }
  return s.geometry(name);
}
function makeCaustics(map, points) {
  let material = new THREE.MeshBasicMaterial({
    name: "Ripples · refracted light",
    map,
    transparent: !0,
    opacity: 0.098,
    depthWrite: !1,
    blending: THREE.AdditiveBlending
  }), mesh2 = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    material,
    points.length
  );
  mesh2.name = "Lake · caustics", mesh2.renderOrder = -74, mesh2.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  let p = new THREE.Object3D(), c = new THREE.Color();
  function animate(f) {
    let time = f / 60;
    points.forEach(([x, z, w, angle, alpha, peak], i) => {
      let drift2 = Math.cos(time * 2.51 + i * 0.73), ripple = Math.sin(time * 3.33 + i * 2.11);
      p.scale.set(w * (1.8 + 0.17 * ripple), 1, 12 + w * 0.5), p.position.set(x + drift2 * 1.97, -0.1, z + ripple * 2.41), p.rotation.y = -angle + 0.16 * ripple;
      let t = Math.min(1, alpha * (1.1 + drift2 * 0.31));
      if (peak !== void 0) {
        let d = f - 3930 - peak, age = d - 101 * Math.round(d / 101), light = Math.max(0, 1 - Math.abs(age) / 16);
        p.position.set(x + 0.76 * age, -0.08, z + 0.63 * age), p.scale.set(w * (1.59 + 0.22 * ripple), 1, 13 + 6 * drift2), p.rotation.y = -angle + 0.014 * age, t = alpha * light * light;
      }
      p.updateMatrix(), mesh2.setMatrixAt(i, p.matrix), mesh2.setColorAt(i, c.setRGB(t, t, t));
    }), mesh2.instanceMatrix.needsUpdate = mesh2.instanceColor.needsUpdate = !0;
  }
  return animate(0), mesh2.computeBoundingSphere(), { mesh: mesh2, animate };
}
async function createLake(ctx, site = lake_default) {
  let [water, ice, caustic, spray] = await Promise.all(
    ["lake", "glacier", "caustic", "spray"].map((n) => ctx.texture("landscape/" + n + ".png"))
  ), group5 = new THREE.Group();
  group5.name = "Glacial shore";
  let lake = new THREE.Mesh(
    makePlate("Lake basin", site.lake, -0.16),
    painted("Lake · turquoise shallows", water)
  ), glacier = new THREE.Mesh(
    makePlate("Cracked ice sheet", site.ice, -0.15),
    painted("Glacier · blue ice", ice)
  ), ripples = makeCaustics(caustic, [...site.ripples, ...site.sparks || []]), clipShadow = createShadowClipper(site.lake), surf = createSurf(spray, site.lake, ctx.skin?.landscape);
  lake.name = "Deep lake", glacier.name = "Ice sheet";
  let crystals = await createCrystals(ctx);
  return group5.add(lake, glacier, ripples.mesh, surf.mesh, crystals), {
    group: group5,
    lake,
    glacier,
    crystals,
    ripples,
    surf,
    clipShadow,
    bindWake: surf.bindWake,
    update(f) {
      ripples.animate(f), surf.animate(f);
    }
  };
}

// landscape/ground.js

function earthPolygon(points = palisade_default.camp) {
  let s = new Surface(), make = (x, z) => s.vertex([x, -0.2, z], [(x + 768) / 1536, (z + 832) / 1536]), center = make(0, 0), ids2 = points.map(([x, z]) => make(x, z));
  for (let i = 0; i < points.length; ++i)
    s.triangle(center, ids2[(i + 1) % points.length], ids2[i]);
  return s.geometry("Dirt boundary");
}
function pathGeometry() {
  let g = new Surface(), rows = [
    [-2, 14738671],
    [15, 13882593],
    [31, 13092566],
    [95, 13026772],
    [202, 13092566],
    [213, 13224410],
    [222, 14673134],
    [227, 15067889]
  ].map(([d, col]) => [409, 465, 2350].map((t, i) => {
    let x = t * 0.42261826 - d * 0.90630779, z = t * 0.90630779 + d * 0.42261826;
    return g.vertex([x, -0.34, z], void 0, i === 0 ? 11840701 : col);
  }));
  for (let j = 1; j < rows.length; ++j) for (let i = 1; i < 3; ++i)
    g.quad(rows[j - 1][i - 1], rows[j][i - 1], rows[j][i], rows[j - 1][i]);
  return g.geometry("Winter road · gradient");
}
async function createGround(ctx) {
  let group5 = new THREE.Group();
  group5.name = "Terrain";
  let [snowMap, earthMap, shadeMap] = await Promise.all(
    ["snow", "earth", "palisade-shade"].map((k) => ctx.texture("landscape/" + k + ".png"))
  ), add = (name, geometry, material) => {
    let mesh2 = new THREE.Mesh(geometry, material);
    return mesh2.name = name, group5.add(mesh2), mesh2;
  }, plane = (w, h, x, y, z) => new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2).translate(x, y, z), snow = add("Snowfield", plane(5100, 5400, 0, -0.55, -240), new THREE.MeshBasicMaterial({ map: snowMap }));
  snow.material.name = "Snow · diffuse skylight";
  let earth = add("Camp floor", earthPolygon(), painted("Earth · dust", earthMap)), road = add("Queue lane", pathGeometry(), painted("Road · icy shadows", null)), shadows = add("Palisade · cast shade", plane(3072, 4096, 336, -0.09, -112), shadowMaterial("Palisade · penumbra", shadeMap));
  return shadows.renderOrder = -80, { group: group5, snow, earth, road, shadows };
}

// landscape.js
async function createLandscape(ctx) {
  let root = new THREE.Group();
  root.name = "Snowfield";
  let [ground, forest, palisade, rocks, lake] = await Promise.all([
    createGround(ctx),
    createForest(ctx),
    createPalisade(ctx),
    createRocks(ctx),
    createLake(ctx)
  ]);
  root.add(ground.group, forest.group, palisade.group, rocks.group, lake.group);
  function update(f, state = {}) {
    lake.update(f), palisade.setOpen(state.north ?? f >= 2233);
  }
  return { root, ground, forest, palisade, rocks, lake, update };
}

// economy.js


// economy/mesh.js


// economy/profile.js
var furnaceUV = { profile: [[105.5, 0], [105.5, 10.3], [87.5, 10.4], [78.5, 65], [61, 75], [50, 78], [46, 81], [39, 118], [68, 118.5], [74.8, 122], [74.7, 139], [66, 141], [58.8, 232.8], [54.8, 236], [54.5, 250.8], [42, 250.8], [39.4, 244], [37.8, 200]], size: 1024, wedge: 80, segment: 52, count: 12 };

// economy/mesh.js
var KINDS = ["raw", "cooked", "cash"], STEP = { raw: 13.12, cooked: 13.12, cash: 15.58 }, ORIGIN = [-110.81, -116.59], AZIMUTH = 25 * Math.PI / 180, TAU = 2 * Math.PI;
function emit() {
  let p = [], t = [], i = [];
  return {
    point(x, y, z, u, v2) {
      return p.push(x, y, z), t.push(u, v2), p.length / 3 - 1;
    },
    tri(a, b, c) {
      i.push(a, b, c);
    },
    quad(a, b, c, d) {
      i.push(a, b, c, a, c, d);
    },
    finish(name) {
      let geom = new THREE.BufferGeometry();
      return geom.name = name, geom.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)), geom.setAttribute("uv", new THREE.Float32BufferAttribute(t, 2)), geom.setIndex(i), geom.computeVertexNormals(), geom.computeBoundingBox(), geom.computeBoundingSphere(), geom;
    }
  };
}
function loop(points, n) {
  let ring = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)), !0, "catmullrom", 0.46).getSpacedPoints(n);
  return ring.pop(), ring.reduce((s, p, i) => s + p.x * ring[(i + 1) % n].z - p.z * ring[(i + 1) % n].x, 0) > 0 && ring.reverse(), ring;
}
function billOutline() {
  let p = [];
  for (let j = 0; j < 4; j++) {
    let a = j * Math.PI / 2, x0 = j < 2 ? 25.4 : -25.4, z0 = j === 0 || j === 3 ? 11.8 : -11.8;
    for (let n = 0; n <= 3; n++) {
      let t = a + n * Math.PI / 6;
      p.push(new THREE.Vector3(x0 + 1.38 * Math.sin(t), 0, z0 + 1.38 * Math.cos(t)));
    }
    if (j === 1 || j === 3) for (let n = 1; n < 9; n++) p.push(new THREE.Vector3(x0 * (1 - n / 4), 0, (j === 1 ? -1 : 1) * 13.18));
  }
  return p;
}
function itemShape(kind) {
  return kind === "cash" ? billOutline() : loop(kind === "raw" ? [[-27.2, 7], [-24, 1.4], [-15.2, -3.8], [-6.7, -15.9], [1, -20.6], [10.2, -19.3], [20.6, -13], [26.2, -1.3], [26.5, 7.1], [24.1, 11.2], [19.3, 15.8], [11.1, 20.5], [2.1, 22.1], [-9.7, 20.3], [-19.5, 19.5], [-22.2, 17.8], [-25.3, 13.2]] : [[-26.7, 0.4], [-22.3, -8.2], [-14.1, -13.4], [-8.8, -22], [-0.5, -25.2], [9.5, -23.1], [19.3, -17.4], [25.9, -8.7], [25.7, -1.4], [21.4, 6], [14.5, 16.6], [8, 21.2], [-1, 23.9], [-9.7, 22.1], [-18.4, 16.9], [-24.8, 9.7]], 32);
}
function itemGeometry(kind) {
  let shape = itemShape(kind), n = shape.length, out = emit(), height = STEP[kind], cash = kind === "cash", bow = (x) => cash ? -0.7 + 3.2 * (x * x / (26.8 * 26.8)) : 0, start = shape.reduce((best, p, i) => Math.atan2(p.x, p.z) < Math.atan2(shape[best].x, shape[best].z) ? i : best, 0), angle = Math.atan2(shape[start].x, shape[start].z), rows = [];
  for (let [y, s] of cash ? [[0, 0.979], [0.085, 1], [0.87, 1], [1, 0.971]] : [[0, 0.964], [0.115, 0.995], [0.78, 1], [0.94, 0.985], [1, 0.951]]) {
    let row = [];
    for (let j = 0; j <= n; j++) {
      let { x, z } = shape[(j + start) % n], u = j === n ? 1 : (Math.atan2(x, z) - angle) / TAU;
      row.push(out.point(x * s, height * y + bow(x * s), z * s, u, 1 - (262 + 120 * y) / 384));
    }
    rows.push(row);
  }
  for (let i = 0; i < n; i++) {
    let j = i + 1;
    for (let r = 0; r < rows.length - 1; r++)
      out.quad(rows[r][i], rows[r][j], rows[r + 1][j], rows[r + 1][i]);
  }
  if (cash)
    for (let end = 0; end < 2; end++) {
      let prev;
      for (let i = 0; i <= 12; i++) {
        let x = (i / 6 - 1) * 26.0228, row = [];
        for (let j = 0; j < 2; j++) {
          let z = (j * 2 - 1) * (12.79778 - (i === 0 || i === 12 ? 1.18 : 0));
          row.push(out.point(x, height * end + bow(x), z, 0.5 + x / 64, 1 - (32 + z) / 96));
        }
        prev && (end ? out.quad(prev[0], prev[1], row[1], row[0]) : out.quad(prev[0], row[0], row[1], prev[1])), prev = row;
      }
    }
  else
    for (let end = 0; end < 2; end++) {
      let s = end ? 0.951 : 0.964, center = out.point(0, height * end, 0, 0.5, 1 - 32 / 96), ring = shape.map(({ x, z }) => out.point(x * s, height * end, z * s, 0.5 + x * s / 64, 1 - (32 + z * s) / 96));
      for (let i = 0; i < n; i++) {
        let j = (i + 1) % n;
        end ? out.tri(center, ring[i], ring[j]) : out.tri(center, ring[j], ring[i]);
      }
    }
  return out.finish("Economy/" + kind + " / closed beveled mesh");
}
function furnaceGeometry() {
  let { profile, size, wedge, segment, count } = furnaceUV, g = emit();
  for (let j = 0; j < profile.length - 1; j++)
    for (let i = 0; i < count; i++) {
      let p = (b, c) => {
        let [r, y] = profile[j + b], theta = TAU * (i + c) / count;
        return g.point(
          r * Math.sin(theta),
          y,
          r * Math.cos(theta),
          (i * wedge + 2 + c * (wedge - 4)) / size,
          1 - (j * segment + 3 + b * (segment - 6)) / size
        );
      };
      g.quad(p(0, 0), p(0, 1), p(1, 1), p(1, 0));
    }
  return g.finish("Furnace / unwrapped steel profile");
}
function faceResponse(mat) {
  let previous = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  mat.customProgramCacheKey = () => key + "-cut-sun-v1", mat.onBeforeCompile = function(shader, ...args) {
    previous.call(this, shader, ...args), shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
      #if defined(USE_MAP) && (NUM_DIR_LIGHTS > 0)
        float printSide=step(.33334,vMapUv.y);
        float sunDot=dot(normal,directionalLights[0].direction);
        float keyPower=dot(directionalLights[0].color,vec3(.333333));
        float turned=1.-smoothstep(.86,.995,abs(dot(normal,viewMatrix[1].xyz)));
        float shade=turned*(1.-smoothstep(.02,.78,sunDot));
        outgoingLight*=1.-0.268*printSide*shade*smoothstep(.1,1.2,keyPower);
      #endif
      #include <opaque_fragment>`);
  };
}
function assetMaterial(name, texture, lit = 0.12, tint3 = 16777215) {
  let color3 = new THREE.Color(tint3), mat = new THREE.MeshLambertMaterial({
    color: color3.clone().multiplyScalar(lit),
    map: texture,
    emissive: color3,
    emissiveMap: texture,
    emissiveIntensity: 1 - lit
  });
  return mat.name = "Economy/" + name, mat.userData.dynamicLightMix = lit, name === "raw" && faceResponse(mat), mat;
}
function itemOutline(kind, geometry) {
  let g = geometry.clone(), lateralIndexCount = kind === "cash" ? billOutline().length * 3 * 6 : 768;
  g.setIndex(new THREE.BufferAttribute(g.index.array.slice(0, lateralIndexCount), 1));
  let a = g.attributes.position, inset = kind === "cash" ? 1.24 : kind === "raw" ? 1.28 : 1.13;
  for (let i = 0; i < a.count; i++) {
    let x = a.getX(i), y = a.getY(i), z = a.getZ(i);
    a.setXYZ(i, x * (1 + inset / 26.6), y, z * (1 + inset / (kind === "cash" ? 15 : 21)));
  }
  let mat = new THREE.MeshBasicMaterial({
    color: { raw: 3870487, cooked: 4326664, cash: 674830 }[kind],
    side: THREE.BackSide
  });
  mat.name = "Economy/" + kind + " border";
  let outline3 = new THREE.Mesh(g, mat);
  return outline3.name = "Edge/" + kind, outline3;
}
function makeItemLibrary(textures, skin = {}) {
  let meshes = {};
  for (let kind of KINDS)
    meshes[kind] = new THREE.Mesh(
      itemGeometry(kind),
      assetMaterial(kind, textures[kind], 0.08, skin[kind] ?? 16777215)
    ), meshes[kind].name = "Item/" + kind, meshes[kind].userData = { kind, step: STEP[kind] }, meshes[kind].add(itemOutline(kind, meshes[kind].geometry));
  function createItem(kind = "raw") {
    let src = meshes[kind];
    if (!src) throw new RangeError("Unknown item " + kind);
    let copy = src.clone();
    return copy.traverse((node) => {
      node.isMesh && (node.material = node.material.clone());
    }), kind === "raw" && faceResponse(copy.material), copy;
  }
  return { meshes, createItem };
}
function makeItemBatches(library, capacity = 480) {
  let root = new THREE.Group();
  root.name = "Resources / dynamic stacks";
  let batches = {}, edges = {}, transform = new THREE.Object3D();
  for (let kind of KINDS) {
    let { geometry, material } = library.meshes[kind], batch = new THREE.InstancedMesh(geometry, material, capacity);
    batch.name = "Flow/" + kind, batch.count = 0, batch.frustumCulled = !1, batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage), batches[kind] = batch, root.add(batch);
    let { geometry: g, material: m } = library.meshes[kind].children[0], edge = new THREE.InstancedMesh(g, m, capacity);
    edge.name = "Flow edge/" + kind, edge.frustumCulled = !1, edge.instanceMatrix.setUsage(THREE.DynamicDrawUsage), edge.count = 0, edges[kind] = edge, root.add(edge);
  }
  function put(kind, x, y, z, yaw = 0, scale = 1, pitch = 0, roll = 0, thickness = 1, outline3 = !0) {
    let batch = batches[kind];
    if (batch.count >= capacity) throw new RangeError("Economy batch capacity exhausted: " + kind);
    transform.position.set(x, y, z), transform.scale.set(scale, thickness * scale, scale), transform.rotation.set(pitch, yaw, roll, "YXZ"), transform.updateMatrix(), batch.setMatrixAt(batch.count++, transform.matrix), outline3 && edges[kind].setMatrixAt(edges[kind].count++, transform.matrix);
  }
  function begin() {
    for (let kind of KINDS) batches[kind].count = edges[kind].count = 0;
  }
  function end() {
    for (let b of root.children)
      b.visible = b.count > 0, b.visible && (b.instanceMatrix.clearUpdateRanges(), b.instanceMatrix.addUpdateRange(0, b.count * 16), b.instanceMatrix.needsUpdate = !0);
  }
  return { root, batches, put, begin, end };
}

// economy/factory.js


// economy/flame.js


// economy/stock.js
var workshopSlots = {
  store: { kind: "raw", x: 470.12, z: -64.06, dx: 57.14, dz: 46.22, cols: 2, rows: 3, floor: 2.62, yaw: 24e-4, thickness: 0.9983, max: 120, order: [1, 0, 3, 2, 5, 4] },
  grill: { kind: "cooked", x: -27.74, z: 150.73, dx: 51.3, dz: 46.68, cols: 2, rows: 2, floor: 3.8, yaw: -2e-3, thickness: 0.9966, max: 80, order: [1, 0, 3, 2] },
  counter: { kind: "cooked", x: -146.5, z: 489.8, dx: 51.8, dz: 47.4, cols: 4, rows: 2, floor: 46, yaw: 0, max: 64, order: [3, 2, 1, 0, 7, 6, 5, 4] },
  till: { kind: "cash", x: 105.39, z: 507.78, dx: 55.14, dz: 29.5, cols: 2, rows: 3, floor: 39.08, yaw: AZIMUTH + 8e-4, thickness: 0.9992, max: 48, order: [5, 3, 1, 4, 2, 0] }
}, maxStock = Object.fromEntries(Object.entries(workshopSlots).map(([k, s]) => [k, s.max])), C = Math.cos(AZIMUTH), S = Math.sin(AZIMUTH), tickInCycle = [0, 1, 2, 2, 2, 3, 3, 4, 5, 5, 5, 6, 6, 7, 8, 8, 8, 9, 9, 10, 11, 11, 11, 12, 12, 13, 14, 14, 14, 15];
function productionTick(f) {
  let t = Math.max(0, Math.floor(f));
  return Math.floor(t / 30) * 15 + tickInCycle[t % 30];
}
function worldFromWorkshop(u, v2, y = 0) {
  return [ORIGIN[0] + u * C + v2 * S, y, ORIGIN[1] - u * S + v2 * C];
}
function putStack(put, { kind, x, y = 0, z, yaw = 0, count = 1, scale = 1, pitch = 0, roll = 0, thickness = 1 }) {
  if (KINDS.includes(kind))
    for (let i = 0; i < count; i++) put(kind, x, y + i * STEP[kind] * scale * thickness, z, yaw, scale, pitch, roll, thickness);
}
function putStock(put, stock = {}) {
  for (let [name, s] of Object.entries(workshopSlots)) {
    let value = stock[name] ?? 0, n = s.cols * s.rows;
    for (let k = 0; k < n; k++) {
      let count = Array.isArray(value) ? value[k] : Math.floor((Math.max(0, value) + n - 1 - s.order.indexOf(k)) / n);
      if (!(count > 0)) continue;
      let [x, y, z] = worldFromWorkshop(s.x + k % s.cols * s.dx, s.z + Math.floor(k / s.cols) * s.dz, s.floor);
      putStack(put, { kind: s.kind, x, y, z, yaw: s.yaw, thickness: s.thickness ?? 1, count: Math.min(count, s.max / n) });
    }
  }
}

// economy/furnace.js


// economy/surfaces.js


function group(name, parent, x = 0, y = 0, z = 0) {
  let node = new THREE.Group();
  return node.name = name, node.position.set(x, y, z), parent?.add(node), node;
}
function part(name, parent, geometry, material, x = 0, y = 0, z = 0) {
  let node = new THREE.Mesh(geometry, material);
  return node.name = name, node.position.set(x, y, z), parent.add(node), node;
}
function mapTexture(name, w, h, draw) {
  let canvas = canvas2D(1, 1);
  canvas.width = w, canvas.height = h;
  let c = canvas.getContext("2d", { alpha: !0 });
  draw(c, w, h);
  let map = new THREE.CanvasTexture(canvas);
  return map.name = "Economy/" + name, map.colorSpace = THREE.SRGBColorSpace, map.anisotropy = 4, map;
}
function flat(name, map, opacity = 1, transparent = !0) {
  let m = new THREE.MeshBasicMaterial({
    map,
    color: 16777215,
    transparent,
    opacity,
    depthWrite: !transparent,
    side: THREE.FrontSide,
    toneMapped: !1
  });
  return m.name = "Economy/" + name, m;
}
function patch(name, parent, map, w, d, x, z, y = 0.65, opacity = 1, order = 0) {
  let mat = flat(name, map, opacity, !0), mesh2 = part(name, parent, new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), mat, x, y, z);
  return mesh2.renderOrder = order, mesh2;
}
function glow(name, color3, curve2 = [[0, 1], [0.3, 0.8], [0.66, 0.24], [1, 0]]) {
  return mapTexture(name, 256, 256, (c, w, h) => {
    let g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (let [t, a] of curve2) g.addColorStop(t, color3 + Math.round(a * 255).toString(16).padStart(2, "0"));
    c.fillStyle = g, c.fillRect(0, 0, w, h);
  });
}
function ringTexture(active = !1) {
  return mapTexture("Furnace radius " + (active ? "active" : "idle"), 1024, 1024, (c) => {
    c.translate(512, 512), c.scale(1024 / 350, 1024 / 350), c.lineCap = "round", active && (c.fillStyle = "rgba(15,37,49,.228)", c.beginPath(), c.arc(0, 0, 164, 0, 2 * Math.PI), c.fill());
    let centers = [2.9, 24.1, 45.6, 66.6, 87.9, 109.3, 130.5, 151.8, 173.2, 194.9, 216.4, 237.9, 259.2, 278.2, 299.5, 320.7, 342.1];
    for (let d of centers) {
      let t = (90 - d) * Math.PI / 180;
      c.beginPath(), c.arc(0, 0, 163.8, t - 0.088, t + 0.088), c.strokeStyle = active ? "#396021" : "#916d5e", c.lineWidth = active ? 9.8 : 8.3, c.stroke(), c.strokeStyle = active ? "#58fc20" : "#fffde9", c.lineWidth = active ? 6.7 : 6.4, c.stroke();
    }
  });
}
function cookingPlate(maps3) {
  let scratch, prior = -1;
  return (blend2) => {
    if (blend2 <= 0) return maps3.normal;
    if (blend2 >= 1) return maps3.active;
    if (scratch || (scratch = mapTexture("Furnace arrival", 1024, 1024, () => {
    })), prior !== blend2) {
      let c = scratch.image.getContext("2d");
      c.save(), c.clearRect(0, 0, 1024, 1024), c.globalAlpha = 1 - blend2, c.drawImage(maps3.normal.image, 0, 0), c.globalCompositeOperation = "lighter", c.globalAlpha = blend2, c.drawImage(maps3.active.image, 0, 0), c.restore(), prior = blend2, scratch.needsUpdate = !0;
    }
    return scratch;
  };
}
function apronTexture(active = !1) {
  return mapTexture("Counter zone " + (active ? "active" : "idle"), 512, 384, (c) => {
    c.translate(256, 192), c.scale(2.68, 2.68), c.lineJoin = "round", c.lineCap = "butt", c.beginPath();
    for (let z of [-50, 50]) for (let center of [-42.5, -14.2, 14.2, 42.5])
      c.moveTo(center - 9.45, z), c.lineTo(center + 9.45, z);
    for (let x of [-75, 75]) for (let center of [-14.2, 14.2])
      c.moveTo(x, center - 9.45), c.lineTo(x, center + 9.45);
    for (let u of [-1, 1]) for (let v2 of [-1, 1])
      c.moveTo(61 * u, 50 * v2), c.lineTo(66 * u, 50 * v2), c.quadraticCurveTo(75 * u, 50 * v2, 75 * u, 41 * v2), c.lineTo(75 * u, 33.6 * v2);
    c.strokeStyle = active ? "#477531" : "#8f6855", c.lineWidth = 8.1, c.stroke(), c.strokeStyle = active ? "#44fd0f" : "#fffdf0", c.lineWidth = 7.1, c.stroke();
  });
}
function topSurface(name, parent, map, w, d, x, y, z) {
  return part(name, parent, new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), flat(name, map, 1, !1), x, y, z);
}
function paintedPlate(name, parent, w, d, rad3, icon, cx, cz) {
  let shape = new THREE.Shape(), x = w / 2, z = d / 2;
  shape.moveTo(-x + rad3, -z), shape.lineTo(x - rad3, -z), shape.quadraticCurveTo(x, -z, x, -z + rad3), shape.lineTo(x, z - rad3), shape.quadraticCurveTo(x, z, x - rad3, z), shape.lineTo(-x + rad3, z), shape.quadraticCurveTo(-x, z, -x, z - rad3), shape.lineTo(-x, -z + rad3), shape.quadraticCurveTo(-x, -z, -x + rad3, -z);
  let g = new THREE.ExtrudeGeometry(shape, { depth: 3.5, bevelEnabled: !1, curveSegments: 6 }).rotateX(-Math.PI / 2), uv = g.getAttribute("uv"), p = g.getAttribute("position");
  for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + p.getX(i) / w, 0.5 - p.getZ(i) / d);
  let map = mapTexture(name, 512, 512, (c) => {
    c.translate(256, 256), c.scale(512 / w, 512 / d), c.fillStyle = "#594b43", c.fillRect(-x, -z, w, d), c.beginPath(), rounded(c, -x + 3, -z + 3, w - 6, d - 6, rad3 - 2), c.strokeStyle = "#d7bca5", c.lineWidth = 1.1, c.stroke();
  }), node = part(name, parent, g, [flat(name, map, 1, !1), new THREE.MeshBasicMaterial({ color: 3482393 })], cx, 0, cz), [tex, iw, ih, dx, dz] = icon, mark = topSurface(name + " / symbol", node, tex, iw, ih, dx, 4, dz);
  return mark.material.polygonOffset = !0, mark.material.polygonOffsetFactor = -1, mark.material.polygonOffsetUnits = -1, node;
}
function assembly(parent, name) {
  let items = [];
  function add(geometry, colors, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    let g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.deleteAttribute("uv");
    let xyz2 = g.getAttribute("position"), rgb = new Float32Array(xyz2.count * 3), c = new THREE.Color(), list = Array.isArray(colors) ? colors : [colors], defaultFace = list[0];
    g.groups.length || g.addGroup(0, xyz2.count, 0);
    for (let range of g.groups) {
      c.set(list[range.materialIndex] ?? defaultFace);
      for (let i = range.start; i < range.start + range.count; i++) c.toArray(rgb, i * 3);
    }
    g.clearGroups(), g.setAttribute("color", new THREE.BufferAttribute(rgb, 3));
    let m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, "YXZ"));
    m.setPosition(x, y, z), g.applyMatrix4(m), items.push(g), g !== geometry && geometry.dispose();
  }
  function box2(x, y, z, w, h, d, t, front2 = t, side = front2, angle = 0, tilt = 0) {
    add(new THREE.BoxGeometry(w, h, d), [side, side, t, side, front2, front2], x, y, z, tilt, angle, 0);
  }
  function finish() {
    let merged = mergeGeometries(items, !1);
    merged.name = name;
    for (let item of items) item.dispose();
    let m = new THREE.MeshBasicMaterial({ vertexColors: !0 });
    return m.name = "Economy/" + name, part(name, parent, merged, m);
  }
  return { box: box2, add, finish };
}

// economy/furnace.js
var smooth2 = (lo, hi, v2) => {
  let t = clamp((v2 - lo) / (hi - lo));
  return t * t * (3 - 2 * t);
}, clamp = (t) => Math.max(0, Math.min(1, t)), mix2 = (a, b, t) => a + (b - a) * t;
function moltenCore() {
  let map = mapTexture("Crucible / coals", 768, 576, (c, w, h) => {
    let seed = 16807, field = Float32Array.from({ length: 1024 }, () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0, seed / 2147483648 - 1));
    function noise(x, y) {
      let i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, x0 = i & 31, x1 = i + 1 & 31, y0 = (j & 31) << 5, y1 = (j + 1 & 31) << 5, f = a * a * (3 - 2 * a), g = b * b * (3 - 2 * b);
      return mix2(mix2(field[x0 + y0], field[x1 + y0], f), mix2(field[x0 + y1], field[x1 + y1], f), g);
    }
    let pixels = c.createImageData(w, h), rgba = pixels.data, s = Math.sin(AZIMUTH), cs = Math.cos(AZIMUTH);
    for (let n = 0; n < 48; n++) {
      let t = n / 48, ox = n % 8 * 96, oy = Math.floor(n / 8) * 96, drift2 = 0.65 * Math.sin(t * 4 * Math.PI);
      for (let j = 0; j < 96; j++) for (let i = 0; i < 96; i++) {
        let u = (i + 0.5) * 2 / 96 - 1, v2 = (j + 0.5) * 2 / 96 - 1, x = cs * u + s * v2, z = cs * v2 - s * u, r = x * x + z * z, turbulent = noise(4.7 * x + drift2, 4 * z + 32 * t) * 0.17 + noise(11 * x - drift2, 8 * z + 32 * t) * 0.1 + noise(22 * x + drift2, 16 * z + 64 * t) * 0.062, k = 4 * ((oy + j) * w + ox + i), front2 = smooth2(-0.5, 0.46, z), heat = front2 * Math.exp(-3.9 * x * x), bank = smooth2(0.37, 1, r) * smooth2(0.44, -0.3, z), back = (1 - front2) * Math.exp(-2.1 * x * x);
        rgba[k] = 232 + 6 * heat + 10 * front2 + 3 * bank - 14 * smooth2(0.69, 0.96, r) + 10 * turbulent, rgba[k + 1] = 145 - 4 * z + 28 * back + 88 * heat - 23 * bank + 45 * smooth2(0.15, 0.84, z) + 3 * smooth2(0.41, 0.69, r) + 38 * turbulent, rgba[k + 2] = 18 + 6 * bank + 10 * back + 52 * heat + 58 * smooth2(0.53, 0.9, z) + 27 * smooth2(0.4, 0.84, r) * (1 - back) + 17 * smooth2(0.78, 0.98, r) + 15 * turbulent, rgba[k + 3] = 255;
      }
    }
    c.putImageData(pixels, 0, 0);
  });
  map.repeat.set(0.97 / 8, 0.97 / 6);
  function set(f) {
    let key = Math.floor(f) % 48;
    map.offset.set(
      (key % 8 + 0.015) / 8,
      1 - (Math.floor(key / 8) + 0.985) / 6
    );
  }
  return { map, set };
}
function furnaceBorder(shell) {
  let edge = new THREE.Mesh(shell.geometry, new THREE.MeshBasicMaterial({ color: 5849419, side: THREE.BackSide }));
  return edge.name = "Furnace / silhouette", edge.scale.set(1.007, 1.004, 1.007), edge.position.y = -0.56, edge;
}
function ventGeometry(lateral = !1) {
  let xyz2 = [], uv = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    let x = (j ? 23 : 26) * (i - 1), y = j ? i === 1 ? 51 : 44 : 24, z = 87.5 - (y - 10.4) * 9 / 54.6 - Math.abs(x) * Math.tan(Math.PI / 12) + 0.95;
    xyz2.push(x, y, z), uv.push((lateral ? 0.5 : 0) + 0.25 + x * 95e-4, (y - 24) / 27);
  }
  let g = new THREE.BufferGeometry();
  return g.setAttribute("position", new THREE.Float32BufferAttribute(xyz2, 3)), g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)), g.setIndex([0, 2, 1, 1, 2, 3, 2, 4, 3, 3, 4, 5]), g.computeVertexNormals(), g.name = "Furnace / angled port", g;
}
function exitRamp() {
  let contour = [[-31.6, 73.3], [0, 82.1], [31.6, 73.3], [21.1, 118], [-21.1, 118]], g = new THREE.BufferGeometry(), xyz2 = [], push = (a, b, c, group5) => {
    g.addGroup(xyz2.length / 3, 3, group5), xyz2.push(...a, ...b, ...c);
  }, layer = (scale, dY) => contour.map(([x, z]) => {
    let d = 95 + (z - 95) * scale;
    return [x * scale, 16 + (118 - d) * 0.267 + dY, d];
  }), top = layer(0.938, 0), rim = layer(1, -1.1), base = layer(1, -11.2);
  for (let [a, b, c] of [[0, 4, 1], [1, 4, 3], [1, 3, 2]])
    push(top[a], top[b], top[c], 0), push(base[c], base[b], base[a], 3);
  for (let i = 0; i < rim.length; i++) {
    let j = (i + 1) % rim.length, bevel = i < 2 ? 4 : 1;
    push(top[i], top[j], rim[j], bevel), push(top[i], rim[j], rim[i], bevel), push(rim[i], rim[j], base[j], 2), push(rim[i], base[j], base[i], 2);
  }
  return g.setAttribute("position", new THREE.Float32BufferAttribute(xyz2, 3)), g.computeVertexNormals(), g;
}

// economy/flame.js
var clamp2 = (t) => Math.min(1, Math.max(0, t)), phase = (t) => t - Math.floor(t), cos = Math.cos, sin = Math.sin, history = null;
function eddies() {
  let state = 63903, data = Uint8Array.from({ length: 1024 * 32 * 4 }, () => (state = Math.imul(1664525, state) + 1013904223 >>> 0, state >>> 24)), map = new THREE.Data3DTexture(data, 32, 32, 32);
  return map.format = THREE.RGBAFormat, map.minFilter = map.magFilter = THREE.LinearFilter, map.wrapR = map.wrapS = map.wrapT = THREE.RepeatWrapping, map.needsUpdate = !0, map;
}
var plumeShader = `
precision highp sampler3D;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform sampler3D swirl;
uniform float steamTime;
uniform vec4 origin[4];
uniform vec3 spread[4];
varying vec3 steamPoint,steamRay;
vec4 curlBurn(vec3 p) {
  vec3 a=p*vec3(.0033,.0028,.0033);
  vec4 n1=texture(swirl,a+steamTime*vec3(.8,-6.,.34))-.5;
  vec4 n2=texture(swirl,a*2.1+steamTime*vec3(-.5,-14.,-.1)+n1.xyz*.016)-.5;
  vec4 n3=texture(swirl,a*4.9+steamTime*vec3(-1.,-29.,.37)+n2.xyz*.016)-.5;
  return 1.17*n1+.87*n2+.61*n3;
}
vec4 incandescence(){
  float density=0.,detail=0.,dist=0.,mass=0.;
  vec3 dir=normalize(steamRay);
  for(int i=0;i<4;i++) {
    vec3 rad=spread[i];
    vec3 eye=dir/rad;
    vec3 delta=(steamPoint-origin[i].xyz)/rad;
    float t=max(0.,-dot(delta,eye)/dot(eye,eye));
    vec3 point=steamPoint+dir*t;
    vec3 v=delta+eye*t;
    if(dot(v,v)>10.)continue;
    vec4 n=curlBurn(point);
    vec3 q=v+n.xyz*vec3(2.2,4.35,2.18)/rad;
    float boundary=1.-smoothstep(32.,40.,length(point.xz*vec2(1.,.8)));
    float activeHeat=boundary*smoothstep(-7.,2.,point.y);
    float heat=activeHeat*origin[i].w*exp(-.5*dot(q,q));
    dist+=t*heat;
    mass+=heat;
    density+=heat*(1.+n.w*.75);
    detail+=n.w*heat;
  }
  if(density<.012) discard;
  vec3 center=steamPoint+dir*max(0.,dist/max(.002,mass)-5.);
  vec4 clip=projectionMatrix*modelViewMatrix*vec4(center,1.);
  gl_FragDepth=.5+.5*clip.z/clip.w;
  float fire=clamp(1.41*density-.075,0.,1.);
  float core=smoothstep(.05,1.,fire);
  float alpha=clamp(1.02*fire,0.,1.);
  return vec4(vec3(249.+detail*17.,258.+detail*20.,11.+79.*core+detail*35.)/255.,alpha);
}
`;
function risingGas(parent) {
  let uniforms = {
    steamTime: { value: 0 },
    swirl: { value: eddies() },
    origin: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) },
    spread: { value: Array.from({ length: 4 }, () => new THREE.Vector3(1, 1, 1)) }
  }, material = new THREE.MeshBasicMaterial({ transparent: !0, opacity: 0, depthWrite: !1, toneMapped: !1 });
  material.name = "Furnace / thermal density", material.customProgramCacheKey = () => "crucible-gas-1", material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms), shader.vertexShader = `varying vec3 steamPoint,steamRay;
` + shader.vertexShader.replace("#include <begin_vertex>", `
      #include <begin_vertex>
      steamPoint=position;
      steamRay=position-inverse(modelViewMatrix)[3].xyz;
    `), shader.fragmentShader = plumeShader + shader.fragmentShader.replace("#include <opaque_fragment>", `
      vec4 gas=incandescence();
      if(gas.a<.005) discard;
      gl_FragColor=sRGBTransferEOTF(gas);
    `);
  };
  let geometry = new THREE.BoxGeometry(104, 82, 96).translate(0, 41, 0), model = part("Furnace / combustion volume", parent, geometry, material, 0, 247.5, 0);
  model.renderOrder = 4;
  function set(t, record) {
    let jet = record && history ? history.get(t) : null, power = 0;
    uniforms.steamTime.value = t * 275e-5;
    for (let i = 0; i < 4; i++) {
      let a = t * 0.287 + i * 2.09, h = phase(0.061 * t + 0.33 * i), x = jet?.[6 * i] ?? 13 * sin(a * 0.37) + 8 * sin(a * 0.91), y = jet?.[6 * i + 1] ?? 7 + h * 39, z = jet?.[6 * i + 2] ?? 18 + sin(a) * 7, sx = jet?.[6 * i + 3] ?? 11 + 3 * cos(a), sy = jet?.[6 * i + 4] ?? 10 + 3 * sin(a * 1.62), gain = jet?.[6 * i + 5] ?? (0.42 + 0.22 * sin(a * 1.1)) * (1 - h * h);
      uniforms.origin.value[i].set(x, y, z, gain), uniforms.spread.value[i].set(sx, 1.15 * sy, 0.81 * sy), power += gain * sx * sy;
    }
    return clamp2(power / 240);
  }
  return { model, set, uniforms };
}
function furnaceFire(furnace, shell) {
  let bounce = reflectedHeat(shell), hot = moltenCore(), fluid = part(
    "Furnace / liquid",
    furnace,
    new THREE.CircleGeometry(41.8, 12, Math.PI / 6).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: hot.map, side: THREE.DoubleSide }),
    0,
    247.5,
    0
  ), haloMap = glow("fire glow", "#ff9445", [[0, 0.94], [0.4, 0.62], [0.72, 0.24], [1, 0]]), halo2 = new THREE.Sprite(new THREE.SpriteMaterial({
    map: haloMap,
    opacity: 0.08,
    transparent: !0,
    depthWrite: !1,
    blending: THREE.AdditiveBlending,
    toneMapped: !1
  }));
  halo2.name = "Furnace / rim glow", halo2.position.set(0, 268, -7), halo2.scale.set(117, 104, 1), halo2.renderOrder = 3, furnace.add(halo2);
  let ash = cinders(furnace, bounce), sparks = ash.sparks, gas = risingGas(sparks), flames = [gas.model];
  function animateFire(f, replay = !0) {
    let t = replay ? productionTick(f) : f * 0.5;
    hot.set(t);
    let strength = gas.set(t, replay);
    halo2.material.opacity = 0.039 + 0.021 * strength, bounce.power.value = 0.89 + 0.23 * strength, ash.set(t, replay);
  }
  return { halo: halo2, flames, sparks, fluid, animateFire, gas };
}
function cinders(furnace, bounce) {
  let active = /* @__PURE__ */ new Map(), add = (i, row) => {
    active.has(i) || active.set(i, []), active.get(i).push(row);
  };
  for (let row of []) for (let i = row[0]; i <= row[1]; i++) add(i, row);
  for (let row of []) add(row[0], row);
  let capacity = 12, geometry = new THREE.IcosahedronGeometry(1, 1), data = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 4), 4);
  data.setUsage(THREE.DynamicDrawUsage), geometry.setAttribute("ember", data);
  let material = new THREE.MeshBasicMaterial({
    transparent: !0,
    depthWrite: !1,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor
  });
  material.name = "Furnace / glowing cinders", material.customProgramCacheKey = () => "crucible-cinders-1", material.onBeforeCompile = (shader) => {
    shader.vertexShader = `attribute vec4 ember;varying vec4 spark;varying vec3 p,eye;
` + shader.vertexShader.replace("#include <begin_vertex>", `
      #include <begin_vertex>
      spark=ember;
      p=position;
      eye=position-inverse(modelViewMatrix*instanceMatrix)[3].xyz;
    `), shader.fragmentShader = `varying vec4 spark;varying vec3 p,eye;
` + shader.fragmentShader.replace("#include <opaque_fragment>", `
      vec3 ray=normalize(eye);
      vec3 radial=p-ray*dot(ray,p);
      float weight=clamp(1.-dot(radial,radial),0.,1.);
      float flare=spark.a;
      float absorb=.04;
      vec3 tint=spark.rgb;
      if(tint.b<.2){
        float noise=sin(p.x*8.+p.y*6.)*.5+cos(p.x*13.-p.y*9.)*.32+cos(p.z*15.)*.27;
        weight=clamp(weight+.21*noise,0.,1.)*sqrt(weight);
        tint+=vec3(.05,.15,.05)*weight;
        absorb=.27;
      }
      gl_FragColor=sRGBTransferEOTF(vec4(tint*weight*flare,absorb*weight*flare));
    `);
  };
  let sparks = new THREE.InstancedMesh(geometry, material, capacity);
  sparks.name = "Furnace / embers", sparks.frustumCulled = !1, sparks.renderOrder = 5, sparks.rotation.y = -AZIMUTH, sparks.instanceMatrix.setUsage(THREE.DynamicDrawUsage), furnace.add(sparks);
  let obj = new THREE.Object3D(), radiance = 0, centroid = 0;
  function particle(x, y, z, w, h, tilt, alpha, kind) {
    if (sparks.count >= capacity || alpha <= 0) return;
    let i = sparks.count++;
    obj.position.set(x, 247.5 + y, z), obj.rotation.z = tilt, obj.scale.set(w, h, 0.73 * w), obj.updateMatrix(), sparks.setMatrixAt(i, obj.matrix);
    let hot = kind === 1, front2 = kind === 2;
    if (hot) {
      data.setXYZW(i, 0.49, 0.25, 0.107, alpha);
      let weight = alpha * alpha;
      radiance += weight, centroid += weight * x;
    } else front2 ? data.setXYZW(i, 1.03, 0.91, 0.64, alpha) : data.setXYZW(i, 0.352, 0.32, 0.293, alpha);
  }
  function set(t, replay) {
    sparks.count = 0, radiance = 0, centroid = 0;
    for (let i = 0; i < 5; i++) {
      let a = 2.397 * i + 0.4 * sin(t * 0.14), p = phase(t * (0.052 + 9e-3 * i) + i * 0.38), r = i < 2 ? 25 : 13, heat = i >= 2;
      particle(
        r * sin(a) + p * 12,
        11 + p * (heat ? 85 : 180),
        r * cos(a) + 6,
        heat ? 8 : 2.5,
        heat ? 11 : 13,
        0.18 * cos(a * 2.1),
        sin(p * Math.PI) ** 2 * (heat ? 0.6 : 0.83),
        heat ? 1 : 0
      );
    }
    bounce.flare.value.set(centroid / Math.max(0.01, radiance), clamp2(radiance * 1.3)), sparks.instanceMatrix.needsUpdate = !0, data.needsUpdate = !0;
  }
  return { sparks, set };
}
function reflectedHeat(shell) {
  let material = shell.material, power = { value: 1 }, flare = { value: new THREE.Vector2() };
  return material.customProgramCacheKey = () => "crucible-inner-bevel-1", material.onBeforeCompile = (shader) => {
    shader.uniforms.furnacePower = power, shader.uniforms.furnaceFlare = flare, shader.vertexShader = `varying vec3 lipPoint;
` + shader.vertexShader.replace("#include <begin_vertex>", `
      #include <begin_vertex>
      lipPoint=position;
    `), shader.fragmentShader = `varying vec3 lipPoint;uniform float furnacePower;uniform vec2 furnaceFlare;
` + shader.fragmentShader.replace("#include <emissivemap_fragment>", `
      #include <emissivemap_fragment>
      if(lipPoint.y>242.) {
        float radial=length(lipPoint.xz);
        float back=dot(lipPoint.xz,vec2(-.422618,.906308));
        float warmth=smoothstep(19.,40.,-back);
        float beveled=1.-smoothstep(40.,42.5,radial);
        float inside=beveled*warmth*smoothstep(242.,246.,lipPoint.y);
        float rim=warmth*(1.-smoothstep(45.,54.,radial));
        float lateral=dot(lipPoint.xz,vec2(.906308,.422618));
        float offset=(lateral-furnaceFlare.x)/13.;
        float bounce=furnaceFlare.y*exp(-.5*offset*offset)*warmth;
        totalEmissiveRadiance+=vec3(.10,.012,.021)*bounce;
        totalEmissiveRadiance+=furnacePower*(vec3(.246,.151,.005)*inside+vec3(.057,.032,.041)*rim);
      }
    `);
  }, { power, flare };
}

// economy/surfaces.json
var surfaces_default = /* @__PURE__ */ campTable("economy/surfaces.json");

// economy/factory.js
var TAU2 = Math.PI * 2, clamp3 = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), phase2 = (x) => x - Math.floor(x);
function applyJoinery(node, id, tex) {
  let uv = surfaces_default[id];
  !uv || uv.length !== node.geometry.attributes.position.count * 2 || (node.geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)), node.material.vertexColors = !1, node.material.map = tex, node.material.needsUpdate = !0);
}
function furnaceHardware(parent, tex, skin) {
  let root = group("Furnace", parent), shell = part(
    "Furnace / steel drum",
    root,
    furnaceGeometry(),
    assetMaterial("furnace", tex.furnace, 0.09, skin.furnace ?? 16777215)
  );
  root.add(furnaceBorder(shell));
  let hardware = assembly(root, "Vents, brackets and footers");
  hardware.add(new THREE.CylinderGeometry(38, 38, 2, 12), 11289896, 0, 201, 0), hardware.add(new THREE.CylinderGeometry(104, 104, 1, 12), 2365731, 0, 0.5, 0);
  let glowMap2 = glow("Vents", "#ffe133", [[0, 1], [0.26, 0.95], [0.52, 0.39], [0.78, 0.11], [1, 0]]), vent = ventGeometry(), lateral = ventGeometry(!0), portMaterial = new THREE.MeshBasicMaterial({ map: tex.ports }), glows = [];
  for (let i = 0; i < 12; i++) {
    let a = i * TAU2 / 12, rx = 50 * Math.sin(a), rz = 50 * Math.cos(a);
    hardware.box(rx, 101, rz, 10.2, 36, 11, 3417397, 2365733, 1512482, a, 0.31);
  }
  for (let i = 0; i < 4; i++) {
    let a = i * TAU2 / 4, place = (d) => [d * Math.sin(a), d * Math.cos(a)];
    hardware.add(exitRamp(), [i === 1 ? 16767574 : 16775829, 10316837, 12416530, 8339732, 5645849], 0, -3.25, 0, 0, a);
    let slot = part("Furnace / vent " + (i + 1), root, i === 3 ? lateral : vent, portMaterial);
    slot.rotation.y = a;
    let [dx, dz] = place(89), glow3 = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowMap2,
      blending: THREE.AdditiveBlending,
      opacity: 0.15,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1
    }));
    glow3.name = "Vent glow " + (i + 1), glow3.position.set(dx, 35, dz), glow3.scale.set(73, 53, 1), glow3.renderOrder = 3, root.add(glow3), glows.push(glow3);
  }
  applyJoinery(hardware.finish(), 3, tex.joinery);
  let fx = furnaceFire(root, shell);
  return { root, shell, fx, glows };
}
function surfaceEffects(parent, tex) {
  let floor = group("Baked contact shadows", parent);
  floor.rotation.y = -AZIMUTH;
  let shadow = patch("Furnace / cast shadow", floor, tex.furnaceShadow, 560, 560, 0, 0, 0.32, 1, -8), warmth = patch(
    "Furnace / pool of light",
    floor,
    tex.furnaceLight,
    560,
    560,
    0,
    0,
    0.43,
    1 / 3,
    -7
  );
  warmth.material.blending = THREE.AdditiveBlending;
  let maps3 = { normal: ringTexture(!1), active: ringTexture(!0), counter: apronTexture(!1), occupied: apronTexture(!0) }, ring = patch("Furnace / reach", floor, maps3.normal, 350, 350, 0.9, 1.5, 0.84, 1, -4), apron = patch("Counter / drop zone", parent, maps3.counter, 191, 143.3, -56.5, 413, 0.85, 1, -4), counterShade = patch("Counter / shadow", parent, tex.counterShadow, 512, 256, -8, 512, 0.38, 1, -8);
  return { ring, apron, maps: maps3, shadow, warmth, counterShade };
}
function counter(parent, tex, skin) {
  let root = group("Counter", parent), body2 = assembly(root, "Three-plank oak counter"), oak = skin.wood ?? 13736051;
  for (let i = 0; i < 3; i++) {
    let z = 521 + (i - 1) * 37.4;
    body2.box(-71.7, 41.5, z, 258, 7.2, 37.6, 5580566, 9985605, 9129005), body2.box(-71.7, 45.4, z + 0.3, 255.9, 1.1, 35.7, i === 1 ? 13006410 : oak, 11694933, 10314307);
  }
  for (let x of [-183, 39]) for (let z of [485, 560])
    body2.box(x, 19.5, z, 25.5, 39, 30, 11892049, 11167815, 8733478);
  let timber = body2.finish();
  skin.wood || applyJoinery(timber, 8, tex.joinery);
  let till = group("Till", root, 132.5, 0, 535.5), crate = assembly(till, "Till / bevels and walls");
  return crate.box(0, 18.5, 0, 115.5, 37, 94.2, 6565912, 6761744, 4792331), crate.box(0, 19.8, 0, 112.8, 33, 92, 11955005, 7878163, 6366730), crate.box(0, 36.9, 0, 112.3, 1.4, 91.8, 11230774, 15641722, 15510646), crate.box(0, 37.8, 0, 97.6, 1.1, 76, 8799522, 15111527, 12809284), crate.box(0, 38.55, 0, 95.4, 0.8, 73.9, 13336656, 14059864, 14256471), crate.box(-56.5, 17.8, 47.2, 1.3, 33.8, 0.8, 15048041, 14916456, 15051894), applyJoinery(crate.finish(), 9, tex.joinery), topSurface("Till / wood grain", till, tex.wood, 94.1, 72.8, 0, 39.1, 0), { root, till };
}
function conveyor(parent, name, x, z, len, width, angle, direction, texture) {
  let root = group(name, parent, x, 0, z);
  root.rotation.y = angle;
  let deck = assembly(root, name + " / frame"), rail2 = direction > 0 ? 8.9 : 9.35;
  deck.box(0, 11, 0, len, 21.8, width, 14066696, 14000398, 13274112);
  for (let side of [-1, 1])
    deck.box(0, 21.6, side * (width / 2 - rail2 / 2), len, 3.7, rail2, 16243510, 15383830, 14062592), deck.box(0, 23.7, side * (width / 2 - 1), len, 0.5, 1.2, 8738584, 14856995, 10908936);
  applyJoinery(deck.finish(), direction > 0 ? 12 : 14, texture);
  let pitch = direction > 0 ? 16.96 : 22.99, strip = mapTexture(name + " / treads", 256, 128, (c, w, h) => {
    c.fillStyle = direction > 0 ? "#c8c1bb" : "#c5c0c5", c.fillRect(0, 0, w, h), c.fillStyle = direction > 0 ? "#7e7880" : "#7b7982";
    for (let i = -1; i < 6; i++) {
      let x2 = i * 64 + 16, bend2 = direction * 10;
      c.beginPath(), c.moveTo(x2 + bend2, 0), c.quadraticCurveTo(x2 - bend2, 64, x2 + bend2, 128), c.lineTo(x2 + 31 + bend2, 128), c.quadraticCurveTo(x2 + 31 - bend2, 64, x2 + 31 + bend2, 0), c.closePath(), c.fill();
    }
  });
  strip.wrapS = THREE.RepeatWrapping, strip.repeat.x = len / (pitch * 4);
  let belt = topSurface(name + " / moving belt", root, strip, len, width - 2 * rail2 + 0.2, 0, 22.7, 0), pool = mapTexture(name + " / reflected light", 512, 128, (c, w, h) => {
    let tint3 = c.createLinearGradient(0, 0, 0, h);
    for (let [t, a] of [[0, 0], [0.085, 0.13], [0.18, 0.46], [0.29, 0.92], [0.52, 0.93], [0.76, 0.78], [0.89, 0.86], [0.976, 1], [1, 0]])
      tint3.addColorStop(t, "rgba(255,246,192," + a + ")");
    c.fillStyle = tint3, c.fillRect(0, 0, w, h);
    let ends = c.createLinearGradient(0, 0, w, 0);
    for (let [t, a] of [[0, 0], [0.012, 0.95], [0.04, 1], [0.96, 1], [0.99, 0.96], [1, 0]]) ends.addColorStop(t, "rgba(255,255,255," + a + ")");
    c.globalCompositeOperation = "destination-in", c.fillStyle = ends, c.fillRect(0, 0, w, h);
  }), receiver = group(name + " / receiver", parent, x, 0, z);
  receiver.rotation.y = angle;
  let warm = patch(
    name + " / warm ground",
    receiver,
    pool,
    direction > 0 ? 336 : 206,
    128,
    direction > 0 ? 5.5 : -26,
    direction > 0 ? -21.5 : -16.5,
    1.04,
    0,
    -5
  ), rise = [0.172, 0.566, 0.98, 1.134, 1.094, 1.042, 1.01], diffuse = [0.53, 0.58, 0.573, 0.61, 0.6, 0.645, 0.72, 0.82, 0.84, 0.63, 0.23];
  function set(f, start, active = null, opened = null) {
    if (root.visible = active == null ? f >= start : !!active, receiver.visible = root.visible, root.visible) {
      let elapsed = active == null ? productionTick(f) - productionTick(start) : opened == null ? 1e3 : Math.floor((f - opened) * 0.5), age = Math.max(0, elapsed), height = rise[age] ?? 1;
      root.scale.set(1, height, 1), warm.scale.set([0.83, 0.915, 0.974][age] ?? 1, [0.9, 0.94, 0.98][age] ?? 1, 1), warm.material.opacity = diffuse[age] ?? (direction > 0 ? 0.042 : 0), warm.visible = warm.material.opacity > 0;
      let t = active == null ? productionTick(f) - 1770 : 0.5 * (f - opened);
      strip.offset.x = phase2(0.25 * (direction > 0 ? 0.91084 - 10.9 / pitch + beltSpeed / 30 / pitch * t : 0.13689 - 2.94 / pitch - beltSpeed / 30 / pitch * t));
    }
  }
  return { root, belt, warm, set };
}
function makeFactory(textures, skin = {}) {
  let root = group("Economy / production chain"), campus = group("Workshop", root, ORIGIN[0], 0, ORIGIN[1]);
  campus.rotation.y = AZIMUTH;
  let surfaces = surfaceEffects(campus, textures), reach = cookingPlate(surfaces.maps), furnace = furnaceHardware(campus, textures, skin), booth = counter(campus, textures, skin), cookedPad = paintedPlate("Cooked mat", campus, 102.5, 102.5, 10, [textures.cookedMark, 54, 54, 0, -2], -2, 168), rawPad = paintedPlate("East raw mat", campus, 129.5, 173, 12, [textures.rawMark, 90, 86, 0, 0], 497.6, -18.5);
  rawPad.position.y = -1.45;
  let west = group("West store", root, -332.2, 0, -647.9);
  west.rotation.y = 71.65 * Math.PI / 180;
  let westPad = paintedPlate("North raw mat", west, 129.5, 173, 12, [textures.rawMark, 90, 86, 0, 0], 0, 0), rawBelt = conveyor(campus, "Raw conveyor", 262, -12.2, 356, 56.8, 0, 1, textures.joinery), cookedBelt = conveyor(campus, "Cooked conveyor", -1.1, 347, 234, 56, -Math.PI / 2, -1, textures.joinery);
  function update(f, signal = {}, replay = !0) {
    let { ring, apron, maps: maps3 } = surfaces;
    surfaces.level = signal.heatLevel ?? (signal.cooking ? 1 : 0), ring.material.map = reach(surfaces.level), apron.material.map = signal.serving ? maps3.occupied : maps3.counter, apron.visible = signal.apron ?? f < 3493, rawPad.visible = signal.rawPad ?? f >= 1361, rawPad.scale.setScalar(signal.rawPad == null ? clamp3((f - 1361) / 15, 0.01, 1) : 1), west.visible = signal.westPad ?? f >= 3859, west.scale.setScalar(signal.westPad == null ? clamp3((f - 3859) / 16, 0.01, 1) : 1), rawBelt.set(f, 3296, signal.rawBelt, signal.opened?.supply), cookedBelt.set(f, 3493, signal.cookedBelt, signal.opened?.dispatch), furnace.glows[1].visible = !rawBelt.root.visible, furnace.fx.animateFire(f, replay);
  }
  return { root, campus, furnace, surfaces, booth, rawBelt, cookedBelt, rawPad, cookedPad, west, westPad, update };
}

// economy/motion.js
var ramp = [
  [5.9, 101.7, 17.4, -0.081, 0.993, 0.039, 0.012],
  [10.2, 117.7, 15.3, -0.073, 0.993, 0.076, 0.022],
  [16.2, 131.5, 10.9, -0.02, 1, 0.035, -7e-3],
  [-0.6, 70.9, 23, -0.14, 0.894, 0.01, 0.081],
  [2.9, 89.1, 20.5, -0.084, 0.978, -0.012, 0.03]
], discharge = [
  ramp[0],
  [-1.14, 128.04, 118.93, -0.042, 1.078, 0.06, -0.028],
  [-16.88, 117.37, 85.4, -0.058, 1.139, 0.065, -0.024],
  [-23.36, 114.2, 51.27, -0.065, 1.18, 0.05, 0],
  ramp[4]
];

// economy.js
async function createEconomy(ctx) {
  let root = new THREE.Group();
  root.name = "Economy";
  let skin = ctx.skin?.economy ?? {}, names = [
    "raw",
    "cooked",
    "cash",
    "rawMark",
    "cookedMark",
    "furnace",
    "wood",
    "joinery",
    "ports",
    "furnaceShadow",
    "furnaceLight",
    "counterShadow"
  ], textures = Object.fromEntries(await Promise.all(names.map(async (k) => [k, await ctx.texture("economy/" + k + ".png")]))), facilities = makeFactory(textures, skin), library = makeItemLibrary(textures, skin), pool = makeItemBatches(library, 512);
  root.add(facilities.root, pool.root);
  let stock = { store: 0, grill: 0, counter: 0, till: 0 };
  function update(f, state = {}) {
    let signal = state.economy ?? {}, style = {
      rawPad: !1,
      westPad: !1,
      rawBelt: !1,
      cookedBelt: !1,
      apron: !0,
      opened: state.opened,
      ...signal
    };
    facilities.update(f, style, !1), pool.begin();
    for (let name of Object.keys(stock)) stock[name] = signal.stock?.[name] ?? 0;
    putStock(pool.put, stock);
    for (let item of signal.items ?? []) putStack(pool.put, item);
    pool.end();
  }
  return {
    root,
    update,
    createItem: library.createItem,
    facilities,
    batches: pool.batches,
    stock,
    maxStock,
    workshopSlots,
    worldFromWorkshop,
    effects: facilities.furnace.fx,
    textures
  };
}

// actors.js


// actors/people.js


// actors/pelt.js


// actors/contours.json
var contours_default = /* @__PURE__ */ campTable("actors/contours.json");

// actors/fur.json
var fur_default = /* @__PURE__ */ campTable("actors/fur.json");

// actors/tusks.json
var tusks_default = /* @__PURE__ */ campTable("actors/tusks.json");

// actors/footprints.json
var footprints_default = /* @__PURE__ */ campTable("actors/footprints.json");

// actors/islands.js


// actors/islands.json
var islands_default = /* @__PURE__ */ campTable("actors/islands.json");

// actors/islands.js
var maps = /* @__PURE__ */ Object.create(null), cache = /* @__PURE__ */ new Map();
async function prepareIslands(ctx) {
  await Promise.all(Object.keys(islands_default).map(async (name) => {
    let map = await ctx.texture("actors/" + name + "-hide.png");
    maps[name] = map;
  }));
}
function unpack(data, vertices, triangles) {
  if (!cache.has(data)) {
    let bytes = packetBytes(data);
    cache.set(data, new Uint16Array(bytes.buffer, bytes.byteOffset, bytes.length / 2));
  }
  return cache.get(data);
}
function dress(root, name, options) {
  if (options.texture === !1 || (name === "shark" ? ["back", "spots"] : ["indigo", "hide", "crystal"]).some((key) => options[key] !== void 0)) return;
  let map = options.texture?.isTexture ? options.texture : maps[name];
  if (!map) return;
  let id = 0;
  root.traverse((mesh2) => {
    if (!mesh2.isMesh || mesh2.material.transparent) return;
    let packet = islands_default[name][id++];
    if (!packet) return;
    let geom = mesh2.geometry, { position, normal, color: color3 } = geom.attributes, [n, vertices, triangles, b64] = packet;
    if (n !== position.count) throw Error("UV mesh mismatch: " + mesh2.name);
    let buffer = unpack(b64, vertices, triangles), pos = new Float32Array(vertices * 3), norm = new Float32Array(vertices * 3), col = new Float32Array(vertices * 3), uv = new Float32Array(vertices * 2);
    for (let j = 0; j < vertices; j++) {
      let src = buffer[3 * j], a = buffer[3 * j + 1], b = buffer[3 * j + 2], ink4 = a === 0 && b === 0 || options.paint?.(mesh2.name, src);
      uv[2 * j] = ink4 ? 4e-3 : a / 65535, uv[2 * j + 1] = ink4 ? 0.996 : 1 - b / 65535;
      for (let k = 0; k < 3; k++)
        pos[j * 3 + k] = position.array[src * 3 + k], norm[j * 3 + k] = normal.array[src * 3 + k], col[j * 3 + k] = ink4 ? color3.array[src * 3 + k] : 1;
    }
    geom.setIndex(new THREE.BufferAttribute(buffer.slice(vertices * 3, vertices * 3 + triangles * 3), 1));
    for (let [key, attribute] of Object.entries({ position: pos, normal: norm, color: col, uv }))
      geom.setAttribute(key, new THREE.BufferAttribute(attribute, key === "uv" ? 2 : 3));
    mesh2.material.map = map;
  });
}

// actors/hatchet.js


// actors/hatchet.json
var hatchet_default = /* @__PURE__ */ campTable("actors/hatchet.json");

// actors/hatchet.js
var birch;
async function prepareHatchet(ctx) {
  ctx.texture && (birch = await ctx.texture("actors/hatchet.png"));
}
function wrapHatchet(mesh2, options) {
  let g = mesh2.geometry, idx = g.index.array, src = g.attributes, pos = [], normal = [], color3 = [], uv = [], faces = [], seen = /* @__PURE__ */ new Map(), textured = birch && options.texture !== !1 && ["blade", "pommel", "wood", "wrap"].every((k) => options[k] === void 0), pieces = [], base = 0;
  for (let part2 of hatchet_default) {
    let { radii, n, albedo } = part2, span = radii.length * n, tint3 = new THREE.Color().setRGB(...albedo.map((x) => x / 255)).convertSRGBToLinear(), record = { ...part2, base, span, tint: tint3 };
    for (let j = 0; j < 2 * span; j++) pieces[base + j] = record;
    base += 2 * span;
  }
  if (base !== src.position.count) throw Error("Hatchet UV section layout changed");
  for (let i = 0; i < idx.length; i += 3) {
    let tri = [idx[i], idx[i + 1], idx[i + 2]], { base: base2, span, n, radii, box: box2, caps, tint: tint3 } = pieces[tri[0]], back = tri[0] >= base2 + span, local = tri.map((k) => (k - base2) % span), row = local.map((k) => Math.floor(k / n)), col = local.map((k) => k % n), cap = row[0] === row[1] && row[1] === row[2], seam = !cap && Math.max(...col) - Math.min(...col) > 1;
    for (let j = 0; j < 3; j++) {
      let k = tri[j], l = col[j], ring = row[j], key = 4 * k + (back ? 3 : cap ? 2 : seam && l === 0 ? 1 : 0);
      if (seen.has(key)) {
        faces.push(seen.get(key));
        continue;
      }
      seen.set(key, pos.length / 3), faces.push(pos.length / 3);
      for (let [attr, target] of [[src.position, pos], [src.normal, normal]])
        target.push(attr.getX(k), attr.getY(k), attr.getZ(k));
      let c = new THREE.Color().fromBufferAttribute(src.color, k);
      !back && textured && c.setRGB(c.r / tint3.r, c.g / tint3.g, c.b / tint3.b), color3.push(c.r, c.g, c.b);
      let x = 5.5, y = 5.5;
      if (!back && cap) {
        let [a, b, r] = caps[ring === 0 ? 0 : 1];
        x = a + r * Math.cos(l * Math.PI * 2 / n), y = b + r * Math.sin(l * Math.PI * 2 / n);
      } else if (!back) {
        let u = (radii[ring] - radii[0]) / (radii.at(-1) - radii[0]), v2 = seam && l === 0 ? 1 : l / n, [a, b, w, h] = box2;
        x = a + w * u, y = b + h * v2;
      }
      uv.push(x / 512, 1 - y / 512);
    }
  }
  for (let [name, a, size] of [["position", pos, 3], ["normal", normal, 3], ["color", color3, 3], ["uv", uv, 2]])
    g.setAttribute(name, new THREE.Float32BufferAttribute(a, size));
  g.setIndex(faces), textured && (mesh2.material.map = options.texture?.isTexture ? options.texture : birch);
}

// actors/expedition.js


// actors/sculpt.js


var tau = Math.PI * 2, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), point = (p) => new THREE.Vector3(...p), sat2 = (v2) => Math.min(1, Math.max(0, v2)), ramp2 = (v2, a, b) => sat2((v2 - a) / (b - a)), mix3 = (a, b, t) => a + (b - a) * t;
var radians = (a) => a * Math.PI / 180, shade = (color3, strength) => new THREE.Color(color3).multiplyScalar(strength);
function group2(name, parent, position = [0, 0, 0]) {
  let node = new THREE.Group();
  return node.name = name, node.position.set(...position), parent && parent.add(node), node;
}
var Part = class {
  constructor(edge = 0.85, ink4 = 1512740) {
    this.p = [], this.c = [], this.i = [], this.edge = edge, this.ink = ink4;
  }
  stamp(g, paint3, options = {}) {
    let { p, c, i } = this, offset = p.length / 3, pos = g.attributes.position, normals = g.attributes.normal, indices = g.index?.array, n = pos.count, count = indices ? indices.length : n, constant = typeof paint3 == "function" ? null : new THREE.Color(paint3), v2 = V(), normal = V();
    for (let k = 0; k < n; k++) {
      v2.fromBufferAttribute(pos, k), normal.fromBufferAttribute(normals, k);
      let col = constant || new THREE.Color(paint3(v2, normal, k));
      p.push(v2.x, v2.y, v2.z), c.push(col.r, col.g, col.b);
    }
    for (let k = 0; k < count; k++) i.push(offset + (indices ? indices[k] : k));
    let edge = options.edge ?? this.edge;
    if (edge > 0) {
      let ink4 = new THREE.Color(options.ink ?? this.ink);
      for (let k = 0; k < n; k++)
        v2.fromBufferAttribute(pos, k), normal.fromBufferAttribute(normals, k), v2.addScaledVector(normal, edge), p.push(v2.x, v2.y, v2.z), c.push(ink4.r, ink4.g, ink4.b);
      for (let k = 0; k < count; k += 3) {
        let b = offset + n;
        indices ? i.push(b + indices[k], b + indices[k + 2], b + indices[k + 1]) : i.push(b + k, b + k + 2, b + k + 1);
      }
    }
    return g.dispose(), this;
  }
  orb(at3, size, color3, opts = {}) {
    let g = new THREE.SphereGeometry(1, opts.n ?? 14, opts.m ?? 10);
    return g.scale(...size), opts.rot && g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...opts.rot))), g.translate(...at3), this.stamp(g, color3, opts);
  }
  box(at3, size, radius, color3, opts = {}) {
    let g = radius > 0 ? new RoundedBoxGeometry(...size, opts.steps ?? 1, radius) : new THREE.BoxGeometry(...size);
    return opts.rot && g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...opts.rot))), g.translate(...at3), this.stamp(g, color3, opts);
  }
  // Elliptical rings swept along an arbitrary spine. Radii are independent.
  // Fixed cross sections keep the outlines of forelocks and belts controllable.
  pipe(path, color3, opts = {}) {
    let n = opts.n ?? 12, centers = path.map((row) => V(row[0], row[1], row[2])), p = [], idx = [], end = centers.length - 1, u = point(opts.u ?? [1, 0, 0]).normalize(), v2 = V();
    for (let j = 0; j <= end; j++) {
      let t = opts.axis ? point(opts.axis).normalize() : centers[Math.min(j + 1, end)].clone().sub(centers[Math.max(j - 1, 0)]).normalize();
      Math.abs(t.dot(u)) > 0.998 && (Math.abs(t.y) < 0.95 ? u.set(0, 1, 0) : u.set(0, 0, 1)), v2.crossVectors(t, u).normalize(), u.crossVectors(v2, t).normalize();
      let r1 = path[j][3], r2 = path[j][4] ?? r1;
      for (let k = 0; k < n; k++) {
        let a = tau * k / n, pt = centers[j].clone().addScaledVector(u, r1 * Math.cos(a)).addScaledVector(v2, r2 * Math.sin(a));
        if (opts.warp && opts.warp(pt, j, k, a), p.push(pt.x, pt.y, pt.z), j > 0) {
          let lo = (j - 1) * n + k, next = (j - 1) * n + (k + 1) % n;
          idx.push(lo, next, lo + n, next, next + n, lo + n);
        }
        k > 0 && k < n - 1 && opts.closed !== !1 && (j === 0 && idx.push(0, k + 1, k), j === end && idx.push(j * n, j * n + k, j * n + k + 1));
      }
    }
    let g = new THREE.BufferGeometry();
    return g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)), g.setIndex(idx), g.computeVertexNormals(), this.stamp(g, color3, opts);
  }
  // [y, lateral width, depth, z offset, x offset]
  rings(rows, color3, opts = {}) {
    return this.pipe(rows.map(([y, x, d, z, cx]) => [cx ?? 0, y, z ?? 0, x, d ?? x]), color3, {
      axis: [0, 1, 0],
      n: 16,
      ...opts
    });
  }
  geometry() {
    let g = new THREE.BufferGeometry();
    return g.setIndex(this.i), g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)), g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3)), g.computeVertexNormals(), g.computeBoundingSphere(), g;
  }
  mesh(name, parent, material, pos = [0, 0, 0]) {
    let mesh2 = new THREE.Mesh(this.geometry(), material ?? surface());
    return mesh2.name = name, mesh2.position.set(...pos), parent && parent.add(mesh2), mesh2;
  }
};
function surface(name = "Fur", color3 = 16777215) {
  let m = new THREE.MeshStandardMaterial({ vertexColors: !0, color: color3, roughness: 0.96, metalness: 0 });
  return m.name = name, m;
}
var shadowTextures = /* @__PURE__ */ new Map();
function halo(parent, name, color3, width, depth, opacity, at3, yaw = 0, hardness = 0) {
  if (!shadowTextures.has(hardness)) {
    let pixels = new Uint8Array(36864);
    for (let y = 0; y < 96; y++)
      for (let x = 0; x < 96; x++) {
        let r = Math.hypot((x + 0.5) / 96 - 0.5, (y + 0.5) / 96 - 0.5) * 2, s = ramp2(r, hardness, 1), fade = (1 - s * s * (3 - 2 * s)) ** (hardness ? 1 : 1.7);
        pixels.set([255, 255, 255, Math.round(255 * fade)], (y * 96 + x) * 4);
      }
    let map = new THREE.DataTexture(pixels, 96, 96, THREE.RGBAFormat);
    map.magFilter = map.minFilter = THREE.LinearFilter, map.needsUpdate = !0, shadowTextures.set(hardness, map);
  }
  let mat = new THREE.MeshBasicMaterial({
    color: color3,
    transparent: !0,
    opacity,
    map: shadowTextures.get(hardness),
    depthWrite: !1,
    toneMapped: !1
  });
  mat.name = name;
  let g = new THREE.PlaneGeometry(width, depth);
  g.rotateX(-Math.PI / 2);
  let plane = new THREE.Mesh(g, mat);
  return plane.position.set(...at3), plane.rotation.y = yaw, plane.name = name, plane.renderOrder = 2, parent.add(plane), plane;
}
var flashUniforms = /* @__PURE__ */ new WeakMap();
function hitMaterial(material, hit, preserveColor = !1) {
  let u = flashUniforms.get(material);
  if (!u) {
    u = { value: 0 }, flashUniforms.set(material, u);
    let setup = material.onBeforeCompile, cache2 = material.customProgramCacheKey();
    material.customProgramCacheKey = () => cache2 + "-impact-v2", material.onBeforeCompile = function(shader, ...args) {
      setup.call(this, shader, ...args), shader.uniforms.animalHit = u, shader.fragmentShader = `uniform float animalHit;
` + shader.fragmentShader.replace("#include <opaque_fragment>", `
        #ifdef USE_COLOR
          float coatWeight=smoothstep(.013,.059,dot(vColor.rgb,vec3(.2,.7,.1)));
          vec3 flashColor=mix(vec3(.28,.08,.105),vec3(1.,.919,.872),coatWeight);
          outgoingLight=mix(outgoingLight,flashColor,animalHit);
        #endif
        #include <opaque_fragment>
      `);
    };
  }
  u.value = hit, preserveColor || material.color.setScalar(1);
}

// actors/expedition.json
var expedition_default = /* @__PURE__ */ campTable("actors/expedition.json");

// actors/expedition.js
var gear;
async function prepareUniform(ctx) {
  ctx.texture && (gear = await ctx.texture("actors/expedition.png"));
}
var UniformPart = class extends Part {
  constructor() {
    super(...arguments);
    __publicField(this, "blocks", []);
  }
  stamp(g, paint3, options = {}) {
    return this.blocks.push({
      base: this.p.length / 3,
      first: this.i.length,
      count: g.attributes.position.count,
      uv: g.attributes.uv,
      n: options.n ?? 12,
      box: g.type.includes("Box")
    }), super.stamp(g, paint3, options);
  }
  mesh(name, parent, material, position) {
    let m = super.mesh(name, parent, material, position), panels = expedition_default[name];
    if (!panels || panels.length !== this.blocks.length) throw Error("Unknown winter garment panel " + name);
    return m.uniformBlocks = this.blocks, m;
  }
};
function paint(mesh2, atlas) {
  let g = mesh2.geometry, index = g.index.array, src = g.attributes, pos = [], normal = [], rgb = [], uv = [], faces = [], seen = /* @__PURE__ */ new Map(), blocks = mesh2.uniformBlocks, panels = expedition_default[mesh2.name];
  for (let [i, b] of blocks.entries()) {
    let { base, first, count, n, box: box2 } = b, end = blocks[i + 1]?.first ?? index.length, { box: [x, y, w, h], albedo, material } = panels[i], dye = new THREE.Color("#" + albedo), radius = Math.min((h - 14) / 4, (w - 17) / 6), rows = count / n, seam = Math.round(0.25 * n);
    for (let k = first; k < end; k += 3) {
      let tri = [index[k], index[k + 1], index[k + 2]], back = tri[0] >= base + count, local = tri.map((a) => (a - base) % count), row = local.map((a) => Math.floor(a / n)), col = local.map((a) => (a - seam + n) % n), cap = !b.uv && row[0] === row[1] && row[1] === row[2], cut = !cap && !b.uv && Math.max(...col) - Math.min(...col) > 1;
      for (let j = 0; j < 3; j++) {
        let id = tri[j], ix = local[j], r = row[j], t = col[j], key = 4 * id + (back ? 3 : cap ? 2 : cut && t === 0 ? 1 : 0);
        if (seen.has(key)) {
          faces.push(seen.get(key));
          continue;
        }
        seen.set(key, pos.length / 3), faces.push(pos.length / 3);
        for (let [attr, out] of [[src.position, pos], [src.normal, normal]])
          out.push(attr.getX(id), attr.getY(id), attr.getZ(id));
        let c = new THREE.Color().fromBufferAttribute(src.color, id);
        !back && atlas && (c.setRGB(c.r / dye.r, c.g / dye.g, c.b / dye.b), (material === "parka" || material === "mask") && (c.r = 0.18 * c.r + 0.59 * c.g + 0.23 * c.b)), rgb.push(c.r, c.g, c.b);
        let u = 2.5, v2 = 2.5;
        if (!back && b.uv) {
          let face2 = box2 ? Math.min(5, Math.floor(ix * 6 / count)) : 0, dx = box2 ? w / 3 : w, dy = box2 ? h / 2 : h;
          u = x + dx * (face2 % 3) + 3 + (dx - 6) * b.uv.getX(ix), v2 = y + dy * Math.floor(face2 / 3) + 3 + (dy - 6) * (1 - b.uv.getY(ix));
        } else !back && cap ? (u = x + w - 4 - radius + radius * Math.cos(t * 2 * Math.PI / n), v2 = y + (r === 0 ? h - 4 - radius : 4 + radius) + radius * Math.sin(t * 2 * Math.PI / n)) : back || (u = x + 4 + (w - 2 * radius - 14) * (cut && t === 0 ? 1 : t / n), v2 = y + h - 4 - (h - 8) * r / (rows - 1));
        uv.push(u / 768, 1 - v2 / 768);
      }
    }
  }
  delete mesh2.uniformBlocks;
  for (let [key, array, size] of [["position", pos, 3], ["normal", normal, 3], ["color", rgb, 3], ["uv", uv, 2]])
    g.setAttribute(key, new THREE.Float32BufferAttribute(array, size));
  g.setIndex(faces), atlas && (mesh2.material.map = atlas);
}
function wearUniform(root, options) {
  let map = options.texture !== !1 && ["coat", "trim", "harness", "boot", "bootRim", "face", "leather", "pants", "mitten", "shade"].every((k) => options[k] === void 0) ? options.texture?.isTexture ? options.texture : gear : null;
  root.traverse((m) => {
    m.uniformBlocks && paint(m, map);
  });
}

// actors/pelt.js
var maps2 = /* @__PURE__ */ Object.create(null);
async function preparePelt(ctx) {
  ctx.texture && await Promise.all([prepareIslands(ctx), prepareHatchet(ctx), prepareUniform(ctx), ...Object.entries(fur_default).map(async ([key, atlas]) => {
    let cast = {};
    await Promise.all(Object.entries(footprints_default[key] ?? {}).map(async ([name, [file]]) => {
      cast[name] = await ctx.texture("actors/" + file);
    })), maps2[key + "-cast"] = cast, maps2[key] = await ctx.texture("actors/" + atlas.file);
  })]);
}
function unwrap(geo, m, spec, id, centerX, centerZ) {
  let { width, height, parts } = spec, rect = parts[id], { position, color: color3, normal } = geo.attributes, n = position.count, u = 16 / width, v2 = 1 - 16 / height, uv = [];
  for (let i = 0; i < n; i++) uv.push(u, v2);
  if (rect) {
    let [sx, sy, w, h, tx, ty] = rect, points = new Float32Array(n * 2), p = Array.from(position.array), c = Array.from(color3.array), norm = Array.from(normal.array), index = geo.index.array, vertex = new THREE.Vector3(), inverse = new Int32Array(n);
    inverse.fill(-1);
    for (let i = 0; i < n; i++) {
      vertex.fromBufferAttribute(position, i).applyMatrix4(m);
      let z = vertex.z - centerZ, scale = 8460 / (8460 - (z + vertex.y) * Math.SQRT1_2);
      points[2 * i] = 540 + (vertex.x - centerX) * scale - sx, points[2 * i + 1] = 960 + (z - vertex.y) * Math.SQRT1_2 * scale - sy;
    }
    let texIndex = (i) => {
      if (inverse[i] !== -1) return inverse[i];
      inverse[i] = p.length / 3, p.push(position.getX(i), position.getY(i), position.getZ(i)), norm.push(normal.getX(i), normal.getY(i), normal.getZ(i)), spec === fur_default.q ? c.push(1.45 * color3.getX(i), 1.45 * color3.getY(i), 1.45 * color3.getZ(i)) : spec === fur_default.h ? c.push(color3.getX(i), color3.getY(i), color3.getZ(i)) : c.push(1, 1, 1);
      let x = Math.max(3, Math.min(w - 3, points[2 * i])), y = Math.max(3, Math.min(h - 3, points[2 * i + 1]));
      return uv.push((tx + x) / width, 1 - (ty + y) / height), inverse[i];
    };
    for (let j = 0; j < index.length; j += 3) {
      let a = index[j], b = index[j + 1], d = index[j + 2];
      if (color3.getY(a) < 0.026 && color3.getX(a) < 0.08) continue;
      let ax = points[2 * a], ay = points[2 * a + 1], bx = points[2 * b], by = points[2 * b + 1], dx = points[2 * d], dy = points[2 * d + 1];
      if ((bx - ax) * (dy - ay) > (by - ay) * (dx - ax)) continue;
      let x = (ax + bx + dx) / 3, y = (ay + by + dy) / 3;
      x < 0 || y < 0 || x > w || y > h || (index[j] = texIndex(a), index[j + 1] = texIndex(b), index[j + 2] = texIndex(d));
    }
    geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)), geo.setAttribute("normal", new THREE.Float32BufferAttribute(norm, 3)), geo.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
  }
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
}
function fitPelt(root, key, o = {}) {
  if (o.fit === !1) return;
  let { base: [x, z, yaw], camera: [cx, cz], plane: [x0, z0], sigma, anchors } = contours_default[key === "q" && o.bindOnly ? "qfit" : key], s = Math.SQRT1_2, F = 8460, bind = new THREE.Matrix4().makeRotationY(yaw * Math.PI / 180), person = key === "h" || key === "q";
  person && bind.scale(key === "h" ? new THREE.Vector3(0.96, 1, 1) : new THREE.Vector3(1, 1.055, 1)), bind.setPosition(x, 0, z), root.updateMatrixWorld(!0);
  let vertex = new THREE.Vector3(), invSigma = -0.5 / (sigma * sigma), rootInverse = root.matrixWorld.clone().invert(), override = (person ? ["coat", "trim", "face", "harness", "mitten", "boot", "pants", "leather", "shade"] : key === "b" ? ["fur", "undercoat", "ear", "nose", "scar", "claws"] : ["fur", "undercoat", "mane", "ivory", "toes", "side"]).some((k) => o[k] !== void 0), texture = o.texture === !1 || override ? null : o.texture?.isTexture ? o.texture : maps2[key], id = 0;
  root.traverse((mesh2) => {
    if (!mesh2.isMesh || !mesh2.geometry.attributes.color || mesh2.material.transparent) return;
    let m = new THREE.Matrix4().multiplyMatrices(bind, rootInverse).multiply(mesh2.matrixWorld), inv = m.clone().invert(), geo = mesh2.geometry, pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      vertex.fromBufferAttribute(pos, i).applyMatrix4(m);
      let q = person ? F / (F - (vertex.z - cz + vertex.y) * s) : (F - Math.SQRT2 * 100) / (F - Math.SQRT2 * vertex.y), a = (vertex.x - cx) * q + (person ? 540 : cx) - x0, b = ((vertex.z - cz - vertex.y) * q + (person ? 0 : 100 + cz)) * s + (person ? 960 - z0 : -z0 * s), du = 0, dv = 0;
      for (let j = 0; j < anchors.length; j++) {
        let mark = anchors[j], xx = a - mark[0], zz = b - mark[1], gain = Math.exp((xx * xx + zz * zz) * invSigma);
        du += mark[2] * gain, dv += mark[3] * gain;
      }
      if (key === "q" && !o.bindOnly && mesh2.name === "Hood" && (du = -1.2 - 0.054 * (a - 55), dv = 1.48), vertex.x += du / q, person ? (vertex.y -= s * dv / q, vertex.z += s * dv / q) : vertex.z += Math.SQRT2 * dv / q, vertex.applyMatrix4(inv), key === "m" && mesh2.name.startsWith("Tusk.") && !o.rawProfile) {
        let side = mesh2.name.endsWith("R") ? 0 : 1, ring = i < 544 ? Math.floor(i / 16) % 17 : [1, 1, 2, 2, 3, 3, 4, 4, 11, 12, 13, 14][Math.floor((i - 544) / 48)], d = tusks_default.depth[side][ring];
        d && (vertex.x += d[0], vertex.y += d[1], vertex.z += d[2]);
      }
      pos.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    geo.computeVertexNormals(), geo.computeBoundingSphere(), texture && (mesh2.material.map = texture, unwrap(geo, m, fur_default[key], ++id, cx, cz));
  });
}
function contact(root, key) {
  let cast = maps2[key + "-cast"];
  if (!cast) return null;
  root.rotation.y = (key === "b" ? 68 : 16) * Math.PI / 180;
  let lookup2 = {};
  for (let [name, [file, w, h, x, z]] of Object.entries(footprints_default[key] ?? {})) {
    let mat = new THREE.MeshBasicMaterial({
      name,
      map: cast[name],
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1
    }), mesh2 = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), mat);
    mesh2.position.set(x, name === "earth" ? 0.32 : 0.51, z), mesh2.renderOrder = name === "earth" ? 2 : 3, mesh2.name = name, root.add(mesh2), lookup2[name] = mesh2;
  }
  function weight(name, v2, dx = 0, dz = 0) {
    let m = lookup2[name], a = Math.min(1, Math.max(0, v2)), [file, w, h, x, z] = footprints_default[key][name];
    m.visible = a > 6e-3, m.position.x = x + dx, m.position.z = z + dz, m.material.opacity = a * (1 + 0.28 * (1 - a));
  }
  return key === "b" ? ({ rise, bend: bend2, tuck, extend = 0, swipe, nod, motion: motion2 }) => {
    let [dx, dz] = motion2 || [0, 0], curl = Math.min(1, Math.max(0.84 * tuck, bend2)), long = Math.max(extend, swipe) * (1 - curl);
    weight("settled", (1 - rise) * (1 - long - curl), dx * 0.86, dz * 0.9), weight("stretched", (1 - rise) * long, dx * 0.76, dz * 0.9 + nod * 17), weight("curled", (1 - rise) * curl, dx + Math.max(0, bend2 - 0.4) * 16, dz + Math.max(0, bend2 - 0.4) * 25), weight("upright", rise);
  } : ({ raise, roar, sway, swish }) => {
    let lower = (1 - roar) * (1 - raise);
    weight("settled", lower, 0, -12 * swish), weight("ivory", lower, 19 * sway, 0), weight("raised", roar * (1 - raise)), weight("raised-ivory", roar * (1 - raise), 61 * sway, 21 * (roar - 1) - 24 * swish), weight("upright", raise);
  };
}

// actors/transfer-pigment.js
function transferPigment(mesh2, table, key, layers) {
  if (mesh2.material.map?.name !== "actors/" + key + "-fur.png") return;
  let c = mesh2.geometry.attributes.color, gains = table[mesh2.name + " " + c.count];
  if (!gains) return;
  let values = layers ?? [c.array], i = 0;
  for (let j = 0; j < gains.length; j += 2) {
    i += gains[j];
    let weight = 1 - gains[j + 1] * 1e-4;
    for (let a of values) a[i] *= weight;
  }
}

// actors/customer-pigment.json
var customer_pigment_default = /* @__PURE__ */ campTable("actors/customer-pigment.json");

// actors/coat-cut.js


// actors/coat-cut.json
var coat_cut_default = /* @__PURE__ */ campTable("actors/coat-cut.json");

// actors/coat-cut.js
function cutPanels(items) {
  if (items.every((m, i) => m.geometry.attributes.position.count === coat_cut_default[i].count))
    for (let [id, m] of items.entries()) {
      let panel2 = coat_cut_default[id], g = m.geometry, { position: p, color: c, uv, normal } = g.attributes, into = new THREE.Matrix4().fromArray(panel2.frame), back = into.clone().invert(), point2 = new THREE.Vector3(), den = -0.5 / (panel2.radius * panel2.radius), painted2 = [], rgb = [];
      for (let k = 0; k < p.count; k++) {
        point2.fromBufferAttribute(p, k).applyMatrix4(into);
        let s = 0, x = 0, y = 0, z = 0;
        for (let [u, v2, dx, dy, dz] of panel2.knots) {
          let w = Math.exp(den * ((point2.x - u) ** 2 + (point2.y - v2) ** 2));
          x += dx * w, y += dy * w, z += dz * w, s += w;
        }
        point2.x += x / s, point2.y += y / s, point2.z += z / s, painted2.push([(2 * point2.x + panel2.shift[0]) / 1024, 1 - (2 * point2.y + panel2.shift[1]) / 384]);
        let scale = uv && (uv.getX(k) > 0.08 || uv.getY(k) < 0.79) ? 1 / 1.45 : 1;
        rgb.push([c.getX(k) * scale, c.getY(k) * scale, c.getZ(k) * scale]), point2.applyMatrix4(back), p.setXYZ(k, point2.x, point2.y, point2.z);
      }
      if (!uv || !m.material.map) {
        p.needsUpdate = !0, g.computeBoundingSphere();
        continue;
      }
      let a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3(), mapped = /* @__PURE__ */ new Map(), faces = [], col = [], positions = [], normals = [], coords = [], vertex = (i, front2) => {
        let id2 = i + (front2 ? p.count : 0);
        if (mapped.has(id2)) return mapped.get(id2);
        let n = positions.length / 3;
        return mapped.set(id2, n), positions.push(p.getX(i), p.getY(i), p.getZ(i)), normals.push(normal.getX(i), normal.getY(i), normal.getZ(i)), col.push(...rgb[i].map((x) => x * (front2 ? 1.48 : 1))), coords.push(...front2 ? painted2[i] : [16 / 1024, 1 - 16 / 384]), n;
      }, index = g.index.array;
      for (let j = 0; j < index.length; j += 3) {
        let i = index[j], l = index[j + 1], r = index[j + 2];
        a.fromBufferAttribute(p, i).applyMatrix4(into), b.fromBufferAttribute(p, l).applyMatrix4(into).sub(a), d.fromBufferAttribute(p, r).applyMatrix4(into).sub(a);
        let cross = b.cross(d), front2 = -cross.z > -0.162635 * cross.length() && rgb[i][0] + rgb[i][1] + rgb[i][2] >= 0.084;
        faces.push(vertex(i, front2), vertex(l, front2), vertex(r, front2));
      }
      g.setIndex(faces);
      for (let [attribute, array, n] of [["position", positions, 3], ["normal", normals, 3], ["color", col, 3], ["uv", coords, 2]])
        g.setAttribute(attribute, new THREE.Float32BufferAttribute(array, n));
      transferPigment(m, customer_pigment_default.customer, "customer"), g.computeBoundingSphere(), g.computeBoundingBox();
    }
}

// actors/posture.json
var posture_default = /* @__PURE__ */ campTable("actors/posture.json");

// actors/uniform.json
var uniform_default = /* @__PURE__ */ campTable("actors/uniform.json");

// actors/hunter-pigment.json
var hunter_pigment_default = /* @__PURE__ */ campTable("actors/hunter-pigment.json");

// actors/hunter.js


// actors/hunterColors.json
var hunterColors_default = /* @__PURE__ */ campTable("actors/hunterColors.json");

// actors/hunterCut.json
var hunterCut_default = /* @__PURE__ */ campTable("actors/hunterCut.json");

// actors/hunterStride.json
var hunterStride_default = /* @__PURE__ */ campTable("actors/hunterStride.json");

// actors/hunter.js
function hunterHood(o) {
  let p = new Part(0.84, 1315894), blue = o.coat ?? 47871, shadow = o.shade ?? 197187, white2 = o.trim ?? 16181746, fleece = (v2, n) => shade(white2, 1.03 + 0.07 * sat2(n.y) + 0.05 * sat2(n.z)), cloth = (v2, n) => shade(blue, 1.23 + 0.19 * n.y).lerp(
    new THREE.Color(shadow),
    sat2(0.043 + 0.93 * ramp2(-v2.y, -10, 1) + 0.32 * (1 - Math.abs(n.y)) ** 2)
  );
  p.rings([
    [-17, 10, 11, -1],
    [-13, 16, 15, -2],
    [-6, 18, 16, -3],
    [4, 18, 16, -4],
    [12, 17, 15, -4.4],
    [18, 14.4, 13.3, -5],
    [22, 12.5, 11.4, -5.6],
    [26, 8.9, 7.7, -6.7],
    [28.6, 2.3, 2.6, -8.8]
  ], cloth, { n: 14 });
  let back = [
    [0, 1.3, -21.7, 3.8],
    [-8, 1.6, -20.7, 4],
    [-15, 2, -15.7, 4.1],
    [-17.5, 2.5, -9, 4.3],
    [-18.2, 3, -2.5, 4.6],
    [-17.5, 6, 3, 5]
  ], mirrored = (a) => a.slice().reverse().map(([x, y, z, ...r]) => [-x, y, z, ...r]);
  p.pipe([...back.slice().reverse(), ...mirrored(back).reverse().slice(1)], fleece, { u: [0, 1, 0], n: 9, edge: 0.45 });
  let fold = [
    [0, [24, -1], [32, 0.7], [31, 9], [26.5, 17], [20, 22.8], [13.4, 25], [9.2, 23.7], [8.7, 18], [11, 8], [16, 1]],
    [7, [20, -0.2], [27, 2], [26, 9], [23, 16], [18.5, 21.6], [13, 24.3], [8.8, 23], [8.2, 18], [10, 9], [14, 1.2]],
    [13, [13, 0.3], [19.7, 3], [20, 10], [18.5, 16], [14.4, 20.8], [10, 22.7], [6, 21], [5, 16], [6.6, 8], [9, 0.8]],
    [18, [5, -0.8], [13, 1], [14, 7.5], [13.5, 12.5], [10, 17], [6.2, 19.8], [2, 18], [0.4, 13], [1, 5], [3, 0.1]],
    [21.7, [3, 1.5], [9, 3], [10.1, 7], [9, 11], [7, 14], [4, 15], [2.2, 14], [1, 11], [1, 6], [2, 3]]
  ], sections = [...fold.slice(1).reverse().map(([x, ...p2]) => [-x, ...p2]), ...fold];
  p.pipe(sections.map(([x]) => [x, 0, 0, 1]), fleece, {
    n: 10,
    edge: 0.61,
    axis: [1, 0, 0],
    u: [0, 1, 0],
    warp(v2, j, k) {
      [v2.y, v2.z] = sections[j][k + 1];
    }
  }), p.orb([0, -2.3, 13.4], [12.6, 12.3, 10.8], 3675671, { edge: 0.2 }), p.orb([0, 4, 17.7], [11.1, 11.9, 9.7], (v2, n) => shade(o.face ?? 16765985, 1.47 + 0.29 * n.y), { edge: 0.23, n: 12, m: 9 }), p.orb([0, 1.3, 26.5], [2, 2.9, 1.1], o.face ?? 16762407, { edge: 0.12, n: 7, m: 5 });
  for (let s of [-1, 1]) {
    let cheek = [
      [s * 14.3, 12, 11.4, 6.4],
      [s * 15.5, 6.7, 14.1, 6.1],
      [s * 15.9, -1.4, 15, 5.8],
      [s * 13, -9.9, 16.5, 5.4],
      [s * 6.7, -16.8, 17.3, 5.7],
      [0, -18.5, 17.6, 5.9]
    ];
    p.pipe(cheek, fleece, { n: 9, edge: 0.18 }), p.orb([s * 4.2, 4.4, 25.8], [1.3, 1.9, 0.75], 2101273, { n: 8, m: 5, edge: 0.11 }), p.pipe(
      [[s * 0.4, 6.7, 26.8, 0.9], [s * 4.6, 8.3, 26.1, 1.43], [s * 9.2, 9.6, 22.9, 0.42]],
      4991261,
      { u: [0, 1, 0], n: 7, edge: 0 }
    ), p.orb([s * 4.8, -2, 25.6], [4.6, 1.5, 1.8], 5842963, { n: 7, m: 4, edge: 0.1, rot: [0, 0, -s * 0.27] });
  }
  return p;
}
function hunterPose(actor, { walk, phase: phase3, time, reach, lean, yaw, headYaw, sourceTick }) {
  actor.parts.rig.rotation.y = 0;
  let { chest, bob, arms, head: head2, torso: torso2 } = actor.parts, s = sat2(walk), q = Math.sin(phase3), r = Math.cos(phase3), idle = Math.sin(time * 3.3);
  chest.position.y = s * (-1.4 + 3.3 * (1 - Math.abs(r))) + (1 - s) * idle * 0.44, bob.position.set(0, 50 - 7.1 * s, 0), bob.rotation.set(0.055 * s + lean, yaw + 0.185 * s * q, -0.063 * s * r), head2.position.set(0.35, 58.5, 3), head2.scale.set(0.938, 1, 1), head2.rotation.set(0.042 + 0.014 * idle + 0.029 * s, headYaw - 0.123 * q * s, 0), torso2.position.set(0.58, -44, 0), torso2.scale.set(1.017, 1, 1), torso2.rotation.set(0, -0.013, 0);
  for (let i = 0; i < 2; i++) {
    let side = 2 * i - 1, swing = q * side * s, a = arms[i];
    a.position.set(side * 26, 37.4, 0), a.elbow.position.set(0, -21.5, 0), a.scale.setScalar(1), a.elbow.scale.setScalar(1), a.rotation.set(0.053 + 0.48 * swing + 0.12 * s - 1.08 * reach, -side * (0.044 + 0.11 * s), side * (0.31 + 0.015 * idle + 0.14 * s), "ZXY"), a.elbow.rotation.set(-0.124 - 1.13 * s + 0.11 * swing, 0, -side * (0.05 + 0.08 * s));
  }
  cutHunter(actor, hunterCut_default), strideHunter(actor, hunterStride_default, phase3, s), stepHunter(actor, phase3, s, [-10.8, -15.99, -5.06, -2.17, -0.94, -1.81, -2.76, 1.21, -2.67, -0.62, -0.39, -0.03]);
}
function cutHunter(actor, q) {
  let { head: head2, torso: torso2, arms } = actor.parts;
  function place(m, k, s = 1) {
    m.position.x += s * q[k], m.position.y += q[k + 1], m.position.z += q[k + 2], m.rotation.x += q[k + 3], m.rotation.y += s * q[k + 4], m.rotation.z += s * q[k + 5], m.scale.x *= 1 + q[k + 6], m.scale.y *= 1 + q[k + 7], m.scale.z *= 1 + q[k + 8];
  }
  place(head2, 0), place(torso2, 9);
  for (let i = 0; i < 2; i++) {
    let s = 2 * i - 1, a = arms[i];
    place(a, 18, s), place(a.elbow, 27, s);
  }
}
function strideHunter(actor, q, phase3, amount2 = 1) {
  let { chest, bob, head: head2, arms } = actor.parts, a = (i) => amount2 * q[i], s = Math.sin(phase3), c = Math.cos(phase3), d = 2 * s * c, e = c * c - s * s;
  chest.position.y += a(0) + a(1) * d + a(2) * e, bob.position.y += a(3) + a(4) * e, bob.position.z += a(5), bob.rotation.x += a(6) + a(7) * e, bob.rotation.y += a(8) * s + a(9) * c, bob.rotation.z += a(10) * s + a(11) * c, head2.rotation.x += a(12), head2.rotation.y += a(13) * s + a(14) * c, head2.position.z += a(15), head2.position.y += a(16), head2.position.x += a(17) * c;
  for (let i = 0; i < 2; i++) {
    let sign = 2 * i - 1, arm = arms[i], fore = arm.elbow;
    arm.rotation.x += a(18) + sign * (a(19) * s + a(20) * c), arm.rotation.y += a(21) * sign + a(22) * s + a(23) * c, arm.rotation.z += a(24) * sign + a(25) * s + a(26) * c, fore.rotation.x += a(27) + sign * (a(28) * s + a(29) * c), fore.rotation.y += a(30) * sign, fore.rotation.z += a(31) * sign + a(32) * s + a(33) * c, arm.position.x += a(34) * sign, arm.position.y += a(35), arm.position.z += a(36);
  }
}
function hunterLeg(o, parent, sign, side, mat) {
  let upper = new Part(0.69, 2102559), boot = o.boot ?? 2627605, leather2 = o.leather ?? 7422246;
  upper.rings(
    [[-20.5, 4], [-19, 6.5], [-16.2, 7.15], [-9, 7.95], [-2, 8.15], [4, 6.4]],
    o.pants ?? 4663082,
    { n: 10 }
  );
  let thigh2 = upper.mesh("Thigh." + side, parent, mat, [sign * 10.6, 39, -7]), shin = new Part(0.72, 1445661);
  shin.rings([[-19, 5.8], [-14, 6.35], [-9, 6.9], [-3, 7.3], [1, 7.7], [3, 6.7]], boot, { n: 10 }), shin.rings([[-5, 7.4], [-2, 8.3], [1, 8.4], [2.1, 8.1]], leather2, { n: 10, edge: 0.28 }), shin.rings([[-11.5, 6.8], [-9.7, 7.4], [-8, 7.2]], leather2, { n: 10, edge: 0.18 });
  let knee = shin.mesh("Gaiter." + side, thigh2, mat, [0, -20, 0]), foot = new Part(0.81, 1445661);
  return foot.box([0, 0.6, 4.7], [13.2, 12.7, 22.5], 5.3, (v2, n) => shade(boot, 1.16 + 0.4 * n.y)), foot.box([0, -4.3, 4.7], [13.4, 3.4, 23.4], 1.65, 1773590, { edge: 0.3 }), foot.pipe(
    [[-6.3, 1.6, 4.2, 1.54], [0, 6.8, 4.8, 1.32], [6.3, 1.6, 4.2, 1.54]],
    leather2,
    { n: 6, edge: 0.15 }
  ), knee.ankle = foot.mesh("Boot." + side, knee, mat, [0, -13, 0]), thigh2.knee = knee, thigh2;
}
function stepHunter(actor, phase3, walk, q) {
  let { chest, legs } = actor.parts, swing = Math.sin(phase3), contact2 = Math.cos(phase3), amount2 = walk;
  for (let i = 0; i < 2; i++) {
    let side = 2 * i - 1, leg3 = legs[i], knee = leg3.knee, foot = knee.ankle, s = side * swing, c = side * contact2, a = q || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], stride = (36 + a[0]) * s + (7 + a[1]) * c + a[2] + a[3] * (1 - 2 * c * c), raised = Math.max(0, c), behind = Math.max(0, -s), lift = Math.max(0, (13 + a[4]) * raised + (7 + a[5]) * behind + (3 + a[6]) * Math.abs(s) + a[7] * s * c), hip = 38 - 4.7 * amount2, toAnkle = hip + chest.position.y - 6.73 - 0.48 * amount2 - lift * amount2, dz = -2.3 * (1 - amount2) + amount2 * stride, target = Math.hypot(toAnkle, dz), l1 = 20 + amount2 * (1.5 - 3.4 * Math.max(0, s)), l2 = 13 + amount2 * (5.5 - 2.7 * Math.max(0, s)), bend2 = Math.acos(Math.max(-0.85, Math.min(0.997, (target * target - l1 * l1 - l2 * l2) / (2 * l1 * l2)))), theta = Math.atan2(-dz, toAnkle) - Math.atan2(l2 * Math.sin(bend2), l1 + l2 * Math.cos(bend2));
    leg3.position.set(side * (11.5 + amount2 * a[8]), hip, -4.5 + amount2 * (2.8 + a[9])), leg3.rotation.set(theta, 0, side * (0.069 - 0.081 * amount2), "ZXY"), leg3.scale.setScalar(1), knee.position.y = -l1, knee.rotation.set(bend2, 0, 0), foot.position.y = -l2;
    let pitch = amount2 * ((0.51 + a[10]) * behind + (0.33 + a[11]) * raised - 0.17 * Math.max(0, s));
    foot.rotation.set(-theta - bend2 + pitch, side * (0.33 - amount2 * 0.21), 0);
  }
}
function tintHunter(actor, o) {
  let palette4 = ["coat", "trim", "face", "harness", "mitten", "boot", "pants", "leather", "shade"];
  if (o.fit === !1 || o.rawProfile || o.texture === !1 || o.texture?.isTexture || o.vertexTint === !1 || palette4.some((key) => o[key] !== void 0)) return;
  let value = new THREE.Color();
  actor.traverse((m) => {
    let set = hunterColors_default[m.name];
    if (!m.isMesh || !set) return;
    let { position: p, color: c } = m.geometry.attributes, key = (i) => Math.round(p.getX(i) * 100) * 1e10 + Math.round(p.getY(i) * 100) * 1e5 + Math.round(p.getZ(i) * 100), seen = /* @__PURE__ */ new Map();
    for (let k = 0; k < set.length; k += 4) set[k] < p.count && seen.set(key(set[k]), k);
    for (let i = 0; i < p.count; i++) {
      let k = seen.get(key(i));
      k !== void 0 && (value.fromBufferAttribute(c, i).convertLinearToSRGB(), value.r = Math.max(0, value.r + set[k + 1] / 255), value.g = Math.max(0, value.g + set[k + 2] / 255), value.b = Math.max(0, value.b + set[k + 3] / 255), value.convertSRGBToLinear(), c.setXYZ(i, value.r, value.g, value.b));
    }
    transferPigment(m, hunter_pigment_default.hunter, "hunter");
  });
}

// actors/guard.js


// actors/guard-stride.js


// actors/steps.json
var steps_default = /* @__PURE__ */ campTable("actors/steps.json");

// actors/guard-stride.js
var D = Math.PI / 180;
function at2(r, k, s) {
  let i = Math.floor(k), t = k - i, p = r[(i + 29) % 30][s], a = r[i][s];
  if (!t) return a;
  let b = r[(i + 1) % 30][s], n = r[(i + 2) % 30][s];
  return a + 0.5 * t * (b - p + t * (2 * p - 5 * a + 4 * b - n + t * (3 * (a - b) + n - p)));
}
function low(matrix, points) {
  let m = matrix.elements, y = 1e5;
  for (let i = 0; i < points.length; i += 3) y = Math.min(y, m[1] * points[i] + m[5] * points[i + 1] + m[9] * points[i + 2] + m[13]);
  return y;
}
function fitStride(root, o) {
  let { rig, chest, bob, head: head2, torso: torso2, arms, legs, shadeGroup } = root.parts, shadows = shadeGroup.children.map((element) => [element, element.material.opacity]), spots = o.shadow === !1 ? [] : [-1, 1].map((s) => halo(
    shadeGroup,
    "Boot contact." + (s < 0 ? "R" : "L"),
    2167598,
    39,
    59,
    0.34,
    [0, 0.93, 0],
    0,
    0.2
  )), hinge = new THREE.Vector3(), neckPivot = new THREE.Vector3(), upper = new THREE.Euler(), e = new THREE.Euler(), tmpQ = new THREE.Quaternion(), mat = new THREE.Matrix4();
  root.parts.guardShade = (power, flare) => {
    shadows.length === 2 && (shadows[0][0].material.opacity = shadows[0][1] * (1 - 0.26 * power - 0.23 * flare), shadows[1][0].material.opacity = shadows[1][1] * (1 - 0.21 * power - 0.3 * flare));
    for (let i = 0; i < spots.length; i++) spots[i].material.opacity = 0.37 * sat2(1 - floors[i] / 19) * (1 - 0.18 * power - 0.32 * flare);
  };
  let floors = [0, 0], step = steps_default.v, soles = legs.map((leg3) => leg3.knee.geometry.attributes.position.array);
  function dress2(v2) {
    head2.scale.set(v2[0], v2[1], v2[0]), head2.position.set(0, v2[5], v2[18]), torso2.scale.set(v2[2], v2[3], v2[4]), torso2.position.y = -56 * v2[3];
    for (let i = 0; i < 2; i++) {
      let s = i * 2 - 1, arm = arms[i], leg3 = legs[i];
      arm.position.set(s * v2[6], v2[7], v2[8]), arm.scale.set(v2[9], v2[10] / 23.9, v2[9]), arm.elbow.position.set(0, -23.9, v2[20]), arm.elbow.scale.set(1, v2[11] / arm.scale.y, 1), leg3.position.set(s * v2[14], 55.5, v2[21]), leg3.scale.set(v2[12], v2[13] / 24, v2[12]), leg3.knee.position.y = -24, leg3.knee.scale.set(v2[15] / v2[12], v2[16] / leg3.scale.y, v2[17] / v2[12]);
    }
  }
  function stride(q, theta, anchor = !1, standing = 0) {
    let v2 = step;
    dress2(v2), rig.rotation.y = theta, upper.set(q[4], q[5], q[6], "YXZ"), neckPivot.copy(head2.position).applyEuler(upper), head2.position.y -= v2[19], chest.position.set(q[0] - neckPivot.x, q[1] / 1.025 - 56 - neckPivot.y, q[2] - neckPivot.z), chest.rotation.y = q[3], bob.rotation.set(q[4], q[5] - q[3], q[6], "YXZ"), head2.quaternion.setFromEuler(upper).invert().multiply(tmpQ.setFromEuler(e.set(q[7], q[8], 0.01, "YXZ"))), chest.updateMatrix();
    for (let i = 0; i < 2; i++) {
      let s = i * 2 - 1, j = 9 + i * 8, top = arms[i], leg3 = legs[i];
      standing && (leg3.position.x *= 1 + 0.12 * standing, leg3.scale.x *= 1 - 0.05 * standing, leg3.knee.scale.z *= 1 - 0.065 * standing), top.rotation.set(q[j + 4], q[29 + i] ?? -s * 0.07, q[j + 6], "ZXY"), top.elbow.rotation.set(Math.min(0, q[j + 5] - q[j + 4]), 0, q[j + 7], "XYZ"), leg3.rotation.set(q[j], q[j + 3] - q[3], q[j + 2], "YXZ");
      let pitch = Math.max(0, q[j + 1] - q[j]), rock = q[25 + i] || 0, sole = q[27 + i] || 0, shin = pitch + rock, h = 19.8 * v2[16];
      if (leg3.knee.rotation.set(shin, sole, 0, "XYZ"), leg3.knee.position.set(
        0,
        -24 + h * (Math.cos(shin) - Math.cos(pitch)) / leg3.scale.y,
        h * (Math.sin(shin) - Math.sin(pitch)) / leg3.scale.z
      ), leg3.updateMatrix(), leg3.knee.updateMatrix(), mat.copy(chest.matrix).multiply(leg3.matrix).multiply(leg3.knee.matrix), floors[i] = low(mat, soles[i]), spots.length) {
        let angle = root.rotation.y + theta, cs = Math.cos(angle), sn = Math.sin(angle), m = mat.elements, x = m[12] - m[4] * 22 + m[8] * 6, z = m[14] - m[6] * 22 + m[10] * 6;
        spots[i].position.set(cs * x + sn * z, 0.93, -sn * x + cs * z), spots[i].rotation.y = angle + q[j + 3] + sole;
      }
    }
    let lift = 0.09 - Math.min(...floors);
    return (lift > 0 || anchor) && (chest.position.y += lift, floors[0] += lift, floors[1] += lift), root.parts.guardShade(0, 0), shadeGroup.rotation.y = -root.rotation.y, root;
  }
  root.parts.floors = floors;
  function idlePose({ time = 0, phase: phase3 = 0, walk = 0, reach = 0, lean = 0, yaw = 0, headYaw = 0 } = {}, theta = 0) {
    rig.scale.y = 1;
    let speed = sat2(walk), a = Math.sin(time * 3.3), k = (phase3 * 15 / Math.PI % 30 + 30) % 30, pose = [
      0,
      122 + 0.43 * a,
      2,
      0,
      0.01,
      0,
      0,
      -0.04 + 0.04 * a,
      0,
      0.02,
      0.031,
      -0.025,
      -0.08,
      0.13 + 0.02 * a,
      -0.24,
      -0.17,
      -0.028,
      0.02,
      0.031,
      0.025,
      0.08,
      0.13 + 0.02 * a,
      -0.24,
      0.17,
      0.028,
      0,
      0,
      0,
      0,
      0.07,
      -0.07
    ].map((x, i) => x + (at2(steps_default.q, k, i) - x) * speed);
    if (yaw || lean) {
      let neck = (p, y) => hinge.set(0, step[5], step[18]).applyEuler(upper.set(p, y, pose[6], "YXZ"));
      neckPivot.copy(neck(pose[4], pose[5])), pose[5] += yaw, pose[4] += lean, neck(pose[4], pose[5]).sub(neckPivot), pose[0] += hinge.x, pose[1] += hinge.y * 1.025, pose[2] += hinge.z, pose[7] += lean;
    }
    pose[8] += headYaw;
    for (let j of [13, 21])
      pose[j] -= reach * 1.1, pose[j + 1] -= reach * 1.45;
    return stride(pose, theta, speed < 1e-3, 1 - speed), speed > 0 && (chest.position.y += 0.54 * speed, floors[0] += 0.54 * speed, floors[1] += 0.54 * speed), root;
  }
  return root.pose = (state) => idlePose(state), root.pose();
}

// actors/guard-dye.json
var guard_dye_default = /* @__PURE__ */ campTable("actors/guard-dye.json");

// actors/guard.js
var ink2 = 722968;
function soft(v2, a, b) {
  let t = ramp2(v2, a, b);
  return t * t * (3 - 2 * t);
}
function fabric(o) {
  let light = new THREE.Color(o.coat ?? 44526), dark2 = new THREE.Color(o.shade ?? 269408);
  return (v2, n, p = 1) => light.clone().lerp(dark2, 1 - sat2(p) ** 1.55);
}
function jacket(o, cloth) {
  let p = new UniformPart(1.3, ink2);
  p.rings([
    [39.8, 16.5, 13.8, -1],
    [44.1, 18.7, 15.6, -1.5],
    [49, 16.4, 14.7, -1],
    [55, 15.7, 14],
    [63, 16.1, 14.8],
    [70, 18.4, 16.8],
    [78, 19.3, 18.1],
    [84, 21.6, 16.8],
    [90, 20.8, 14.7],
    [94, 14.3, 13.2],
    [98, 10.6, 11]
  ], (v2, n) => {
    let back = soft(-v2.z, 1, 14), seat = soft(v2.y, 56, 43), yoke = soft(v2.y, 68, 84), shadow = soft(v2.y, 68, 84) * soft(v2.y, 92, 85), fold = soft(v2.y, 58, 63) * soft(v2.y, 74, 66), value = 0.71 + 0.13 * n.y + 0.11 * seat - 0.23 * yoke - 0.11 * back + 0.11 * fold + 0.08 * n.z;
    return cloth(v2, n, value - 0.12 * shadow + 0.17 * back * yoke);
  }, { n: 18 }), p.rings(
    [[88, 14, 14.4], [91, 15.3, 15.4], [95, 14.4, 14.5], [100, 12.7, 12.6]],
    (v2, n) => cloth(v2, n, 0.36 + 0.4 * soft(v2.y, 95, 90) + 0.16 * n.z),
    { edge: 0.23 }
  ), p.rings(
    [[52, 15.5, 14.7], [53, 16.3, 15.1], [55.3, 16.2, 15.2], [56.5, 15.5, 14.4]],
    o.leather ?? 1527417,
    { edge: 0.25 }
  ), p.rings([[54.2, 16.3, 15.3], [55.6, 16.2, 15.2]], 6389657, { edge: 0 });
  let clasp = p.p.length;
  p.box([0, 54, 15.9], [9.4, 6.4, 3.9], 0.8, 14473158, { edge: 0.42 });
  let inset = p.p.length;
  p.box([0, 54, 18.2], [5.8, 3.1, 1], 0.4, 1183779, { edge: 0 });
  for (let i = clasp; i < p.p.length; i += 3)
    p.p[i] *= i < inset ? 10.5 / 9.4 : 6.2 / 5.8, i >= inset && (p.p[i + 1] = 54 + (p.p[i + 1] - 54) * 3.4 / 3.1);
  return p.pipe([
    [-16.7, 81, -9.1, 0.78],
    [-12.1, 79, -14.6, 1.46, 0.96],
    [0, 77.8, -18.2, 1.7, 1.15],
    [12.1, 79, -14.6, 1.46, 0.96],
    [16.7, 81, -9.1, 0.78]
  ], o.harness ?? 1384771, { n: 6, edge: 0.23, u: [0, 1, 0] }), p;
}
function helmet(o) {
  let p = new UniformPart(1.395, ink2), coat3 = o.coat ?? 45547, band = o.shade ?? 730463, enamel = (v2, n) => {
    let crown = 0.23 + 0.8 * soft(v2.y, -1.8, 9.5), back = 0.35 * soft(-v2.z, 2, 14) * soft(v2.y, 9, -4);
    return new THREE.Color(coat3).lerp(new THREE.Color(band), 1 - sat2(crown + back - 0.15 * Math.abs(n.x)) ** 1.6);
  };
  p.rings([
    [-17, 9.3, 10.5, -1],
    [-12, 12, 12.9, -1],
    [-6, 13.8, 13.8, -1],
    [2.7, 14.3, 13.9, -1],
    [8.2, 13.95, 13.5, -1],
    [10.9, 11.75, 11.6, -1],
    [12.3, 7.2, 7.1, -1],
    [12.85, 2.8, 3, -1]
  ], enamel, { n: 18 }), p.rings(
    [[-15, 10.8, 13, 2], [-9, 13.3, 14.4, 2], [-2, 14.1, 14.9, 1], [2.6, 14.1, 14.4, 1]],
    (v2, n) => new THREE.Color(band).lerp(new THREE.Color(coat3), ramp2(-v2.z, 2, 15) * (0.39 + 0.28 * sat2(n.y))),
    { edge: 0.44, n: 16 }
  );
  let opening2 = p.p.length;
  p.orb([0, -4.45, 15.57], [10.65, 5.21, 2.81], (v2, n) => shade(o.face ?? 14870005, 0.79 + 0.22 * n.y + 0.18 * n.z), { n: 16, m: 8, edge: 0.36 });
  for (let j = opening2; j < p.p.length; j += 3) p.p[j + 2] -= 0.039 * p.p[j] * p.p[j];
  p.orb([0, -11.7, 12.8], [10.6, 4.8, 4.4], band, { edge: 0.17, n: 14, m: 8 });
  for (let s of [-1, 1])
    p.orb([s * 4.15, -4.1, 17.76], [1.07, 1.47, 0.69], 1117985, { n: 8, m: 6, edge: 0 }), p.pipe([[s * 1, -0.9, 17.76, 0.72], [s * 5, -1.1, 16.78, 1.01], [s * 8, 0.1, 14.11, 0.45]], band, { n: 5, edge: 0 });
  return p;
}
function sleeve(o, s, cloth, upper, mat, side) {
  let top = new UniformPart(1.185, ink2), lower = new UniformPart(1.2, ink2), paint3 = (v2, n, cap = 0) => {
    let face2 = soft(n.x * s, -0.65, 0.75), inside = soft(-n.x * s, 0.12, 0.72), cuff = soft(v2.y, -17, -26), value = 0.29 + 0.78 * face2 + 0.07 * n.z - 0.12 * cuff - 0.68 * cap;
    return cloth(v2, n, value).multiplyScalar(1 - 0.31 * inside);
  };
  top.rings([
    [-28, 5.4],
    [-25, 7.95],
    [-19, 8.42],
    [-13, 8.88],
    [-6, 9.32],
    [1, 9.15],
    [5, 8.1],
    [8, 6.6],
    [10, 3.1]
  ], (v2, n) => paint3(v2, n, soft(v2.y, -13, 4)), { n: 14 });
  let arm = top.mesh("Shoulder." + side, upper, mat, [s * 18, 28.1, 0]);
  lower.rings([
    [-26, 6.8, 7, 1],
    [-23, 7.35, 8, 1],
    [-18, 8, 8.35, 1],
    [-10, 8.55, 8.9, 0.8],
    [-3, 8.54, 9],
    [3, 7.4],
    [6, 5.6],
    [8, 3]
  ], (v2, n) => paint3(v2, n, 0.24 * soft(v2.y, -5, 5)), { n: 14 });
  let mitten = o.mitten ?? 4792875;
  return lower.rings([[-32, 7, 8, 1.3], [-29, 8.3, 9.4, 1.3], [-26, 8.6, 9.4, 1], [-25, 8, 8, 1]], mitten, { edge: 0.39 }), lower.rings([[-26.4, 8.6, 9.3, 1], [-25.7, 8.6, 9.3, 1]], o.trim ?? 6375768, { edge: 0.12 }), lower.orb([0, -34.3, 2.2], [7.4, 8.65, 7.8], mitten, { n: 12, m: 9 }), lower.orb([-s * 4.8, -33.1, 8.5], [3.9, 5.9, 3.6], mitten, { n: 9, m: 6, edge: 0.21 }), arm.elbow = lower.mesh("Mitten." + side, arm, mat, [0, -23.9, 0]), arm;
}
function snowBoot(o, s, cloth, body2, mat, side) {
  let top = new UniformPart(1.355, ink2), lower = new UniformPart(1.33, ink2), pants = o.pants ?? o.coat ?? 44526, leather2 = o.boot ?? 4594977;
  top.rings(
    [
      [-31, 5.7, 7],
      [-28.6, 9.1, 9.9],
      [-25.8, 10.4, 11.6],
      [-18, 11.1, 11.9],
      [-9, 10.85, 11.1],
      [1, 10.3, 10.2],
      [6, 8.35, 8.1],
      [9, 5.7, 5]
    ],
    (v2, n) => {
      let band = soft(v2.y, -28, -19) * soft(v2.y, 1, -14), light = sat2(0.22 + 0.68 * band + 0.21 * n.x * s + 0.11 * n.y + 0.07 * n.z);
      return new THREE.Color(pants).lerp(new THREE.Color(o.shade ?? 399448), 1 - light ** 1.4);
    },
    { n: 13 }
  );
  let thigh2 = top.mesh("Thigh." + side, body2, mat, [s * 9.4, 55.5, 0]);
  lower.rings([
    [-28, 8.7, 9.5, 2],
    [-17, 9.24, 10.15, 0],
    [-8, 10.36, 10.95, 0],
    [-3, 10.85, 11.4, 0],
    [1, 10.6, 10.9],
    [5.5, 8.7, 8.4]
  ], (v2, n) => shade(leather2, 0.89 + 0.25 * n.y + 0.22 * n.x * s + 0.21 * soft(v2.y, -26, -12)), { n: 13 }), lower.rings([[-7, 10.65, 11.62], [-4, 11.1, 12.18], [-2, 11, 11.78]], o.bootRim ?? 5055275, { edge: 0.49 }), lower.pipe(
    [
      [0, -23.7, -11, 7.2, 4.5],
      [0, -23.7, -8, 10.3, 6.6],
      [0, -22.5, 0, 11, 8.6],
      [0, -22.8, 10, 11.6, 8.1],
      [0, -23.7, 18, 10.5, 6.2],
      [0, -24.7, 23, 8.9, 4.2],
      [0, -25.4, 26, 5.7, 2.3]
    ],
    leather2,
    { n: 16, axis: [0, 0, 1] }
  ), lower.box([0, -29, 7], [21.6, 4.2, 37.6], 2.1, 2035734, { edge: 0.4 }), lower.box([0, -27.6, 7], [22.1, 1.6, 38.2], 0.8, 6373687, { edge: 0.19 });
  for (let x of [-7, 0, 7]) lower.pipe(
    [[x, -29.7, -9, 2.25], [x, -31.1, -10.5, 2.37], [x, -33.55, -14, 0.56]],
    2169123,
    { n: 5, edge: 0.1 }
  );
  for (let j = 0; j < lower.p.length; j += 3) {
    let head2 = ramp2(lower.p[j + 2], 5, 26), heel = ramp2(-lower.p[j + 2], 5, 12);
    lower.p[j + 1] += head2 * head2 * 2.02 + heel * heel * 1.1, lower.p[j + 2] -= 3.22 * head2 * (lower.p[j] / 11) ** 2, lower.p[j] *= 1 - 0.247 * head2 * head2 - 0.095 * heel;
  }
  return thigh2.knee = lower.mesh("Snow boot." + side, thigh2, mat, [0, -24, 0]), thigh2;
}
function createGuard(o = {}) {
  let root = group2("assistant"), rig = group2("assistant.rig", root), chest = group2("assistant.hips", rig), bob = group2("assistant.upper", chest, [0, 56, 0]), cloth = fabric(o), mat = new THREE.MeshPhysicalMaterial({ vertexColors: !0, specularIntensity: 0.26 });
  mat.name = "Expedition parka", mat.roughness = 0.52, mat.metalness = 0.091;
  let hatMat = new THREE.MeshPhysicalMaterial({ vertexColors: !0, specularIntensity: 0.5 });
  hatMat.name = "Winter mask", hatMat.roughness = 0.258, hatMat.metalness = 0.076;
  let torso2 = jacket(o, cloth).mesh("Coat", bob, mat, [0, -56, 0]), head2 = helmet(o).mesh("Mask", bob, hatMat, [0, 53, 1]), arms = [], legs = [];
  for (let s of [-1, 1]) {
    let side = s < 0 ? "R" : "L";
    arms.push(sleeve(o, s, cloth, bob, mat, side)), legs.push(snowBoot(o, s, cloth, chest, mat, side));
  }
  wearUniform(root, o), root.traverse((m) => {
    if (!m.isMesh) return;
    let piece2 = m.name, { uv, normal, color: color3 } = m.geometry.attributes;
    for (let [start, data] of guard_dye_default[piece2]) for (let j = 0; j < data.length; j++) {
      let value = Math.abs(data[j]), v2 = (Math.floor(value / 100) - 80) / 50, h = (value % 100 - 45) / 80, leather2 = data[j] < 0, k = start + j;
      color3.setXYZ(
        k,
        color3.getX(k) * Math.exp(0.8 * v2 - (leather2 ? 0.79 * h : 0)),
        color3.getY(k) * Math.exp(0.82 * v2 + (leather2 ? 0.86 : -0.8) * h),
        color3.getZ(k) * Math.exp(0.82 * v2 + 0.8 * h)
      );
    }
    let p = m.geometry.attributes.position;
    for (let i = 0; i < uv.count; i++) {
      if (uv.getX(i) < 5e-3 && uv.getY(i) > 0.995) {
        normal.setXYZ(i, 0, 1, 0);
        continue;
      }
      let y = p.getY(i), z = p.getZ(i), x = p.getX(i), crest = soft(-z, 9, 15), light = 1;
      if (piece2 === "Coat") {
        let back = soft(-z, 8, 17), chest2 = soft(z, 10, 15), seam = soft(y, 78, 84) * soft(y, 90, 85), fold = soft(y, 48, 56) * soft(y, 66, 59);
        light += back * (0.145 - 0.43 * fold + 0.91 * seam + 0.13 * soft(y, 65, 72) * soft(y, 82, 76)) + chest2 * 0.14;
      } else piece2 === "Mask" ? (light += crest * (0.14 + 0.25 * soft(y, 7, -3)), light -= 0.23 * soft(-y, 1, 6) * soft(-z, 3, 10) * soft(y, -12, -7)) : piece2.startsWith("Shoulder.") ? light += 0.095 * soft(Math.abs(z), 4, 9) + 0.09 * soft(y, 3, -8) : piece2.startsWith("Mitten.") ? light += 0.065 * soft(Math.abs(z), 4, 9) : piece2.startsWith("Thigh.") ? (light += 0.13 * soft(z, 3, 10) * soft(y, 0, -9), light -= 0.34 * soft(y, 1, -5) * soft(y, -15, -7)) : piece2.startsWith("Snow boot.") && (light += 0.07 * crest + 0.22 * soft(-z, 5, 11) * soft(y, -27, -17));
      let limit = m.material.map ? 1 : 1 / 0;
      color3.setXYZ(
        i,
        Math.min(limit, color3.getX(i) * light),
        Math.min(limit, color3.getY(i) * light),
        Math.min(limit, color3.getZ(i) * light)
      );
    }
  });
  let shadeGroup = group2("Contact", root);
  o.shadow !== !1 && (halo(shadeGroup, "Guard shadow", o.shadowColor ?? 3291767, 60, 139, 0.525, [22, 0.73, -32], -0.54, 0.58), halo(shadeGroup, "Guard AO", 3020329, 98, 85, 0.345, [0, 0.85, 0]));
  let size = o.scale ?? 1;
  return root.scale.set(size, 1.025 * size, size), root.userData = { kind: "assistant", height: 126, socket: [0, 47, -31] }, root.parts = { rig, chest, bob, torso: torso2, head: head2, arms, legs, shadeGroup }, fitStride(root, o);
}

// actors/people.js
var fur = 16773108, leather = 8206108, shoe = 2496280, thread = 16100170;
function hunterBody(o) {
  let p = new Part(0.82, 1450045), coat3 = o.coat ?? 48639, lining = o.trim ?? fur, straps = o.leather ?? leather;
  p.rings([[20, 22, 18], [23, 26, 20], [32, 25, 20], [48, 20.5, 17], [60, 21, 18], [79, 27, 20], [89, 29, 20], [96, 25, 18], [100, 18, 14]], (v2, n) => {
    let light = v2.y < 52 ? 1.21 + 0.56 * sat2((44 - v2.y) / 12) : 1.12 + 0.29 * n.y;
    if (v2.z < -1) {
      let fold = sat2(1.05 * Math.abs(n.x) ** 2 + 1.02 * sat2(1 - Math.abs(v2.y - 51) / 16) + 0.22 * sat2((v2.y - 75) / 14) + 0.15 * sat2((40 - v2.y) / 15));
      return shade(coat3, 1.48).lerp(new THREE.Color(o.shade ?? 524338), fold);
    }
    return shade(coat3, light).lerp(new THREE.Color(o.shade ?? 463737), sat2(0.08 + 0.58 * Math.abs(n.x) ** 3 + 0.3 * (1 - n.y) + 0.48 * sat2((v2.y - 74) / 17)));
  }), p.rings([[19, 23, 19], [20, 26, 21], [24, 27, 22], [27, 26, 21]], lining), p.rings([[43, 22, 18.5], [45, 22.8, 19], [53, 23, 19], [55, 21.5, 18]], 3744551, { edge: 0.48 }), p.rings([[52, 23, 19], [54, 23, 19]], 8868148, { edge: 0 });
  for (let sign of [-1, 1])
    p.pipe([
      [sign * 8.5, 54, -17.25, 3.1, 1.4],
      [sign * 16.8, 82, -17, 3.8, 2.1],
      [sign * 19.1, 91.3, -14.3, 3.8, 2.1],
      [sign * 21.6, 96.2, -6, 3.9, 2.29],
      [sign * 21.5, 96.4, 3, 3.9, 2.44],
      [sign * 20.1, 91.5, 13.3, 3.75, 2.1],
      [sign * 15.8, 79, 18.3, 3.9, 2],
      [sign * 10.3, 54, 18.1, 3.5, 2.15]
    ], (v2, n) => shade(o.harness ?? 10965024, 0.73 + 0.56 * sat2((v2.y - 63) / 27) + 0.18 * n.y), { n: 8, edge: 0.86 }), p.box([sign * 19.7, 51, 10], [10, 12, 9], 1.5, straps, { rot: [0, sign * 0.57, 0] }), p.box([sign * 19.7, 54, 12], [10.8, 5, 9], 1, 9719077, { rot: [0, sign * 0.57, 0], edge: 0.3 }), p.orb([sign * 21.3, 52, 15.8], [1, 1, 1], thread, { n: 6, m: 4, edge: 0 });
  return p.box([0, 52, 19.5], [27.9, 17.8, 11.7], 2.2, straps), p.box([0, 55, 23.1], [27.5, 9.5, 5.8], 1.6, 13328419, { edge: 0.44 }), p.box([0, 53.4, 25.3], [6.2, 5.5, 1.5], 0.4, 16032826, { edge: 0.42 }), p.box([0, 53.4, 26], [3.7, 2.4, 1.1], 0.1, straps, { edge: 0 }), p.pipe([[-15, 92, 16, 5], [-10, 83, 20, 5.7], [0, 75, 20, 5.5], [8, 68, 18.5, 4.2], [10, 65, 18, 0.4]], lining, { u: [0, 0, 1], edge: 0.3 }), p.pipe([[15, 94, 15, 5], [8, 83, 19, 5], [1, 76, 20, 5.2]], lining, { u: [0, 0, 1], edge: 0.3 }), p;
}
function hunterArm(o, sign, parent, name, position, mat) {
  let coat3 = o.coat ?? 49919, shadow = o.shade ?? 525924, glove = o.mitten ?? 2102810, paint3 = (v2, n) => shade(coat3, 1.25).lerp(
    new THREE.Color(shadow),
    sat2(0.021 + 1.08 * Math.max(-n.x * sign, 0) + 1.32 * Math.max(-n.y, 0) + 0.45 * Math.max(-n.z, 0))
  ), p = new Part(1.07, 1185865);
  p.rings([[-28, 6.2], [-26, 10.4], [-22, 11.4], [-16, 11.9], [-10, 11.95], [-5, 11.9], [1, 11.2], [6, 9.4], [9, 5], [10, 1]], paint3), p.rings([[-1, 11.7, 11.9], [2.8, 11.4, 11.7]], 2384786, { edge: 0.19 });
  for (let a of [-1, 0, 1]) p.orb([sign * 10.8, 0.75, a * 4.4], [1.8, 1.6, 1.45], 9598564, { edge: 0.16, n: 6, m: 4 });
  let upper = p.mesh("Sleeve." + name, parent, mat, position), q = new Part(0.94, 1120571);
  return q.rings([[-18, 11, 11, 1.6], [-14, 12, 12.2, 1], [-6, 13.1, 13.6], [-1, 12.4, 12.9], [4, 11.5], [8, 7.8], [9, 4.5]], paint3), q.rings([[-19.2, 12.4, 12, 1.6], [-18.6, 13.35, 13.5, 1.6], [-11.5, 13.4, 13.8, 1.7], [-10.7, 13.15, 13.5, 1.6]], o.trim ?? fur, { edge: 0.33, warp(v2, j, k, t) {
    v2.y -= 2.2 * Math.cos(4 * t);
  } }), q.box([-sign * 1.2, -25.2, 3.5], [16.8, 17.5, 16.8], 2.4, glove), q.orb([-sign * 5.5, -23.4, 10.8], [3.7, 5.6, 3.9], glove, { edge: 0.17, n: 8, m: 5 }), upper.elbow = q.mesh("Gauntlet." + name, upper, mat, [0, -21.5, 0]), upper;
}
function commonArm(o, sign, role) {
  let helper = role === "assistant", p = new Part(helper ? 0.89 : 1.24, 1383732), coat3 = o.coat ?? (helper ? 884408 : 10738157), mitten = o.mitten ?? (helper ? 5385521 : 4799818), r = helper ? 8.3 : 9.35, length = helper ? 46 : 53.7;
  return p.rings([[-length, r * 0.82, r * 0.88, 5], [-length + 4, r, r * 1.05, 5], [-29, r * 1.08, r * 1.11, 2.3], [-22, r * 1.05, r * 1.04, 1], [-10, r * 0.98, r * 1.04], [-3, r, r * 1.04], [4, r * 0.83, r * 0.9], [8, r * 0.5, r * 0.5], [9, r * 0.2, r * 0.2]], (v2, n) => new THREE.Color(coat3).lerp(new THREE.Color(o.shade ?? (helper ? 536927 : 3299450)), sat2(0.05 + 0.57 * Math.max(-n.x * sign, 0) + 0.55 * Math.max(-n.y, 0) + 0.36 * sat2((-v2.y - 28) / 12))), { n: 12 }), p.rings([[-length - 4, r * 0.88, r * 0.96, 5], [-length - 2, r * 1.04, r * 1.12, 5], [-length + 3, r * 1.04, r * 1.09, 5], [-length + 4, r * 0.9, r, 4.5]], mitten, { n: 10, edge: 0.36 }), p.box([0, -length - 9, 6.6], [r * 1.48, r * 1.38, r * 1.43], 3, mitten), p.orb([-sign * r * 0.47, -length - 7.7, r * 0.81 + 5], [r * 0.36, r * 0.46, r * 0.34], mitten, { edge: 0.15, n: 8, m: 5 }), p;
}
function leg(o, role, sign) {
  let hunter = role === "hunter", helper = role === "assistant", p = new Part(0.7, 1643553), boot = o.boot ?? (hunter ? shoe : helper ? 5057072 : 4733510), pants = o.pants ?? (hunter ? 5190700 : helper ? 884917 : 7170692), length = hunter ? 39 : helper ? 57 : 48, r = hunter ? 7.7 : helper ? 10.5 : 8.2;
  if (p.rings([[-length + 11, r - 1], [-length + 20, r], [-16, r + 0.5], [-7, r + 0.7], [2, r - 0.4]], pants, { n: 10, edge: 0.4 }), p.rings([[-length + 4, r - 0.7], [-length + 10, r - 0.55], [-length + 17, r], [-length + (helper ? 29 : 21), r + 0.55]], boot, { n: 10 }), p.rings([[-length + (helper ? 25 : 17), r + 0.8], [-length + (helper ? 28 : 20), r + 1.5], [-length + (helper ? 31 : 24), r + 1.45]], hunter ? 7160872 : helper ? 6568764 : 15526127, { n: 10, edge: 0.3 }), p.box([0, -length + 7, 4.8], [r * 1.73, 14.5, helper ? 28 : 23.5], 5.3, boot), p.box([0, -length + 2, 5], [r * 1.72, 3.6, helper ? 28.5 : 24], 1.8, 2169124, { edge: 0.35 }), !hunter && !helper && o.fit === !1)
    for (let i = 0; i < p.p.length; i += 3) {
      let d = sat2((p.p[i + 1] + 17) / 19);
      p.p[i] *= 1 - 0.41 * d, p.p[i + 2] *= 1 - 0.41 * d, p.p[i + 1] -= 11 * d;
    }
  else if (!hunter && !helper)
    for (let i = 0; i < p.p.length; i += 3) {
      let fraction = sat2(-p.p[i + 1] / 24);
      p.p[i] += mix3(5.3, 8.4 - 0.7 * sign, fraction), p.p[i + 2] += mix3(-11.6, -18 + 4.1 * sign, fraction), p.p[i + 1] += 3.7 * (1 - fraction);
    }
  return p;
}
function workerBody(o, helper) {
  let p = new Part(helper ? 0.75 : 1.36, 1252653), coat3 = o.coat ?? (helper ? 951225 : 10738157), w = helper ? 18 : 22;
  return p.rings([[33, w - 1, 16], [37, w + 1, 18], [52, w - 2, 16], [69, w + 0.5, 17], [79, w + 1, 16.8], [86, w - 1, 14.9], [91, w - 6, 11]], (v2) => shade(coat3, (helper ? 0.82 : 1.02) + 0.16 * sat2((v2.y - 38) / 33)), { n: 12 }), p.rings([[30, w, 17.4], [31.5, w + 0.3, 17.9], [35, w + 0.2, 17.7]], helper ? 1529223 : 13952754, { n: 12, edge: 0.35 }), helper || (p.rings([[82, 15.7, 15, -1], [87, 16.3, 15, -1], [91, 13.5, 13, -1]], 14808831, { edge: 0.34 }), p.pipe([[16, 58, -12, 0.4], [13, 57, -14, 1.1], [8, 57, -16, 0.25]], 3429489, { edge: 0.09, n: 7 })), helper && (p.pipe([[-16, 80, -10, 2.7], [-7, 71, -16.5, 2.9], [8, 60, -15, 2.6], [16, 55, -10, 2.7]], 4998747, { edge: 0.25, n: 6 }), p.rings([[48, 16.8, 16.5], [52, 17.3, 16.5]], 2180196, { edge: 0.28 }), p.rings([[78, 20, 18], [83, 19.5, 16.6], [91, 16.3, 14.2]], 542323, { edge: 0.2 })), p;
}
function workerHead(o, helper) {
  let p = new Part(helper ? 0.72 : 1.54, 1252653), coat3 = o.coat ?? (helper ? 1149896 : 10672875), face2 = o.face ?? (helper ? 8346694 : 11048828);
  return helper ? p.orb([0, 0, -1], [12.5, 15.5, 13.7], coat3, { n: 14, m: 9 }) : o.fit === !1 ? p.pipe([
    [0, 0, -16, 7, 7],
    [0, 1, -12, 12, 13],
    [0, 2, -5, 16, 16],
    [0, 2, 6, 16.4, 15],
    [0, 2, 14, 16.2, 12],
    [0, 1, 19, 17.4, 8],
    [0, 0.1, 23, 17.4, 4],
    [0, 0, 24, 16.2, 1.1]
  ], coat3, { axis: [0, 0, 1], n: 10 }) : p.rings([
    [-16, 9.2, 10.9, -1],
    [-12, 14.9, 14.5, -1],
    [-8, 16.8, 16.1, -1],
    [-4, 17.2, 19.9, 2.7],
    [1, 17.4, 19.6, 2.3],
    [7.1, 16.6, 17.5, 0.2],
    [12, 15.4, 14.7, -1],
    [15.8, 10.8, 11.3, -1],
    [17.5, 5.1, 5, -1],
    [18, 0.7, 1, -1]
  ], coat3, { n: 12 }), p.orb([0, helper ? -6 : -7.3, helper ? 10 : o.fit === !1 ? 15.2 : 14.25], [helper ? 8 : 10.7, 10.7, 8.5], face2, { n: 10, m: 7, edge: 0.46 }), helper && (p.rings([[-9, 13, 15.3, 3], [-4, 13.3, 15.5, 3], [3, 12.7, 14, 3]], 736873, { edge: 0.6, n: 12 }), p.box([0, 0.8, 16], [15.8, 4.3, 3.5], 1, 1648707, { edge: 0.4 }), p.box([-3, 0.9, 17.8], [4.4, 2.8, 0.7], 0.2, 12906239, { edge: 0.2 })), p;
}
function tailor(parts) {
  let next = new THREE.Object3D(), delta = new THREE.Matrix4();
  parts.forEach((mesh2, i) => {
    let p = uniform_default[i];
    mesh2.updateMatrix(), next.position.copy(mesh2.position).add(new THREE.Vector3(...p)), next.rotation.set(mesh2.rotation.x + p[3], mesh2.rotation.y + p[4], mesh2.rotation.z + p[5], mesh2.rotation.order), next.scale.copy(mesh2.scale).multiply(new THREE.Vector3(1 + p[6], 1 + p[7], 1 + p[8])), next.updateMatrix(), delta.copy(mesh2.matrix).invert().multiply(next.matrix), mesh2.geometry.applyMatrix4(delta);
  });
}
function build(role, o = {}) {
  let hunter = role === "hunter", helper = role === "assistant", target = group2(role), mat = surface(role + ".parka"), rig = group2(role + ".rig", target), chest = group2(role + ".hips", rig, [0, 0, 0]), bob = group2(role + ".upper", chest, [0, hunter ? 50 : 54, 0]), torso2 = (hunter ? hunterBody(o) : workerBody(o, helper)).mesh("Coat", bob, mat, [0, hunter ? -44.6 : -54, 0]);
  hunter && (torso2.scale.x = 1.055);
  let head2 = (hunter ? hunterHood(o) : workerHead(o, helper)).mesh("Hood", bob, mat, [0, hunter ? 58.5 : helper ? 52 : 48.8, hunter ? 3 : 1]), upper = hunter ? 38 : helper ? 26 : 24, leaving = !hunter && !helper && o.fit === !1, height = hunter ? 39 : helper ? 57 : leaving ? 34 : 48, arms = [], legs = [];
  for (let sign of [-1, 1]) {
    let side = sign < 0 ? "R" : "L";
    arms.push(hunter ? hunterArm(o, sign, bob, side, [sign * 26.6, upper, 0], mat) : commonArm(o, sign, role).mesh("Parka sleeve." + side, bob, mat, [sign * (helper ? 17.8 : 19.8), upper, 0])), legs.push(hunter ? hunterLeg(o, chest, sign, side, mat) : leg(o, role, sign).mesh("Boot." + side, chest, mat, [sign * (hunter ? 10.6 : 10.7), height, hunter ? -7 : 0])), leaving && legs.at(-1).geometry.translate(0, 14, 0);
  }
  let size = o.scale ?? 1;
  target.scale.set(size * (hunter ? 0.96 : 1), size * (hunter ? 1 : helper ? 1.025 : 1.055), size), target.userData.kind = role, target.userData.height = hunter ? 138 : 121, target.userData.socket = [0, hunter ? 44 : 48, hunter ? -40 : -30];
  let shadeGroup = group2("Contact", target);
  o.shadow !== !1 && (leaving ? halo(shadeGroup, "Cast shadow", o.shadowColor ?? 3360903, 66, 145, 0.54, [23, 0.73, -35], -0.48, 0.65) : hunter ? halo(shadeGroup, "Cast shadow", o.shadowColor ?? 2433349, 85, 160, 0.35, [27, 0.7, -54], -0.54, 0.6) : halo(shadeGroup, "Cast shadow", o.shadowColor ?? 2434117, hunter ? 85 : 76, hunter ? 160 : 145, hunter ? 0.31 : helper ? 0.32 : 0.29, [19, 0.7, -35], -0.52, 0.44), halo(shadeGroup, "Boot AO", 2366248, 104, 88, leaving ? 0.26 : 0.37, [0, 0.8, 0], 0, 0));
  let joints = [...arms, ...legs, head2, torso2], rest = joints.map((m) => ({ x: m.position.x, y: m.position.y, sx: m.scale.x })), correction = null, hunterReady = !1;
  if (target.pose = ({ phase: phase3 = 0, walk = 0, time = 0, reach = 0, yaw = 0, lean = 0, headYaw = 0, sourceTick } = {}) => {
    if (hunterReady)
      return shadeGroup.rotation.y = -target.rotation.y, hunterPose(target, { walk, phase: phase3, time, reach, lean, yaw, headYaw, sourceTick }), target;
    let speed = sat2(walk), step = Math.sin(phase3), lift = Math.abs(Math.cos(phase3)), customer = !hunter && !helper && correction, idle = Math.sin(time * 3.3);
    shadeGroup.rotation.y = -target.rotation.y, chest.position.y = speed * ((hunter ? -3 : 1) + (hunter ? 4.9 : 2.7) * (1 - lift)) + (1 - speed) * idle * 0.55, bob.position.set(0, hunter ? 50 - 9.2 * speed : 54, 0), customer && bob.position.set(7, 68, -13), bob.rotation.x = (hunter ? 0.103 : 0.05) * speed + lean, bob.rotation.y = yaw + (hunter ? 0.127 : 0.115) * step * speed, bob.rotation.z = -0.052 * speed * Math.cos(phase3), head2.rotation.x = (hunter ? 0.075 : helper ? -0.095 : -0.14) + speed * (hunter ? 0.065 : -0.03) + 0.035 * idle, head2.rotation.y = -0.059 * step * speed + headYaw;
    for (let i = 0; i < 2; i++) {
      let sign = i * 2 - 1, k = step * sign * speed, a = arms[i], l = legs[i];
      correction || (a.position.y = upper, l.position.x = rest[i + 2].x), a.rotation.order = "ZXY", a.rotation.z = sign * ((hunter ? 0.265 : helper ? 0.14 : 0.333) + 0.022 * idle + (hunter ? 0.104 : 0.075) * speed), a.rotation.x = hunter ? 0.037 + 0.38 * k + 0.27 * speed - reach * 1.1 : (helper ? -0.015 : 0.108) + (helper ? 0.32 : 0.62) * k - 0.04 * speed - reach * 1.1, hunter && (a.elbow.rotation.x = -0.055 - 1.27 * speed + 0.1 * k, a.elbow.rotation.z = -sign * 0.13 * speed), a.rotation.y = -sign * (0.08 + (hunter ? 0.135 : 0.2) * speed), l.rotation.x = -(hunter ? 1.09 : helper ? 0.78 : 0.74) * k + (hunter ? 0.078 : 0), l.rotation.z = sign * (0.075 - 0.12 * speed), l.rotation.y = sign * (hunter ? 0.26 : helper ? 0.18 : 0.09), hunter ? l.position.z = -7 + 7 * speed : helper || (l.rotation.y = -0.24 + sign * 0.08, l.position.z = 0), l.position.y = height + Math.max(0, Math.cos(phase3) * sign) * speed * 3;
    }
    if (correction) {
      let strength = 1 - (hunter ? 0.91 : 0.54) * speed, channel = (i) => strength * correction[i];
      for (let i = 0; i < joints.length; i++) {
        let m = joints[i], bind = rest[i];
        if (i < 4) {
          let k = i * 5;
          m.rotation.x += channel(k), m.rotation.y += channel(k + 1), m.rotation.z += channel(k + 2), m.position.x = bind.x + channel(k + 3), i < 2 && (m.position.y = bind.y), m.position.y += channel(k + 4);
        } else {
          let k = 20 + (i - 4) * 4;
          m.position.x = bind.x + channel(k), m.position.y = bind.y + channel(k + 1), m.scale.x = bind.sx * (1 + channel(k + 2)), i === 4 ? m.rotation.y += channel(k + 3) : m.rotation.y = channel(k + 3);
        }
      }
    }
    return customer && (arms[1].position.x += 1.55, arms[1].position.y += 3.15, torso2.position.y += 0.84), target;
  }, target.parts = { rig, chest, bob, torso: torso2, head: head2, arms, legs, shadeGroup }, target.pose(), !helper) {
    let key = hunter ? "h" : "q";
    fitPelt(target, key, key === "q" ? { ...o, texture: !1 } : o), o.fit !== !1 && !o.rawProfile && (correction = posture_default[key], target.pose(), key === "q" && (fitPelt(target, key, { ...o, bindOnly: !0 }), o.uniform !== !1 && (tailor([head2, torso2, ...arms, ...legs]), cutPanels([torso2, head2, ...arms, ...legs]))));
  }
  return hunter && !o.rawProfile && (hunterReady = !0, tintHunter(target, o), target.pose()), target;
}
function createHunter(o = {}) {
  return build("hunter", o);
}
function createAssistant(o = {}) {
  return createGuard(o);
}
function createCustomer(o = {}) {
  return build("customer", o);
}

// actors/bear-pigment.json
var bear_pigment_default = /* @__PURE__ */ campTable("actors/bear-pigment.json");

// actors/bear-coat.js


// actors/bear-control.json
var bear_control_default = /* @__PURE__ */ campTable("actors/bear-control.json");

// actors/bear-coat.js
var sat3 = (x) => Math.min(1, Math.max(0, x)), smooth3 = (x) => (x = sat3(x), x * x * (3 - 2 * x)), mix4 = (a, b, v2) => a + (b - a) * v2, pen = { body: 2.13, neck: 2.02, leg: 2.09, snout: 0.96, ear: 1.22, toe: 0.39, scar: 0.2 };
function sculpt(mesh2, spans, paint3) {
  let geometry = mesh2.geometry, { position, color: color3 } = geometry.attributes, bind = position.array.slice(), base = color3.array.slice(), N = position.count, atlas = mesh2.material.map?.name === "actors/bear-fur.png", ids2 = new Int32Array(N), groups = /* @__PURE__ */ new Map(), edges = new Int32Array(N), parts = [], total = 0;
  for (let data of spans) {
    let [tag, count, extra] = data;
    for (let j = 0; j < count; j++) parts.push({ tag, j, start: total, n: count });
    if (extra !== !1) for (let j = 0; j < count; j++) edges[total + count + j] = count;
    total += count, extra !== !1 && (total += count, parts.length = total);
  }
  for (let i = 0; i < N; i++) {
    let j = i * 3, key = bind[j] + "," + bind[j + 1] + "," + bind[j + 2];
    groups.has(key) || groups.set(key, i), ids2[i] = i < total ? i : groups.get(key);
  }
  for (let i = 0; i < N; i++) {
    let k = ids2[i], j = i * 3, edge = edges[k], raw = k - edge, p = 3 * raw, v2 = { x: bind[p], y: bind[p + 1], z: bind[p + 2], line: null, tint: null, solid: !1 };
    if (paint3(v2, parts[raw]), edge) {
      let x = bind[3 * k] - bind[p], y = bind[3 * k + 1] - bind[p + 1], z = bind[3 * k + 2] - bind[p + 2], d = v2.line === null ? 1 : v2.line / Math.max(0.035, Math.hypot(x, y, z));
      v2.x += x * d, v2.y += y * d, v2.z += z * d;
    } else if (atlas && (v2.solid && color3.setXYZ(i, base[p], base[p + 1], base[p + 2]), v2.tint))
      for (let c = 0; c < 3; c++) color3.array[j + c] *= v2.tint[c];
    position.setXYZ(i, v2.x, v2.y, v2.z);
  }
  geometry.computeVertexNormals();
  let norm = geometry.attributes.normal.array;
  for (let i = total; i < N; i++) for (let k = 0; k < 3; k++) norm[3 * ids2[i] + k] += norm[i * 3 + k];
  for (let i = total; i < N; i++) for (let k = 0; k < 3; k++) norm[i * 3 + k] = norm[3 * ids2[i] + k];
  geometry.normalizeNormals(), geometry.computeBoundingSphere();
}
function shift(v2, [x, y, z]) {
  v2.x += x, v2.y += y, v2.z += z;
}
function body(g) {
  sculpt(g, [["torso", 510], ["tail", 36]], (v2, { j, tag }) => {
    let { x, y, z } = v2;
    if (tag === "tail") {
      let r2 = Math.floor(j / 9), k = j % 9;
      shift(v2, [[-3, 2, 1], [-5, 4, -3], [-4, 2, -4], [-4, 1, -3]][r2]), (r2 === 1 || r2 === 2) && (v2.z -= Math.max(0, Math.cos(k * 2.094)) * 3), v2.line = 1.53, v2.solid = !0, v2.tint = [0.94, 0.94, 0.97];
      return;
    }
    let r = Math.floor(j / 30), h = [0.6, 2, 3, -0.5, -1, 1, 1, 1.8, -1, -1, 1.1, 2.5, -0.2, -2.2, -3, -3.7, -4][r], upper = smooth3((y - 90) / 51);
    v2.y += h * upper, (r === 1 || r === 2) && (v2.z += 0.8);
    let low2 = smooth3((77 - y) / 64);
    v2.y += 2.9 * low2, r >= 8 && r <= 11 && (v2.y -= low2 * 1.8);
    let chest = smooth3((x - 7) / 46) * smooth3((z + 38) / 86) * low2;
    v2.tint = [1 + 0.078 * chest, 1 + 0.045 * chest, 1 - 0.067 * chest], v2.line = pen.body;
  });
}
var ears = [["ear", 36], ["lobe", 70], ["eye", 54], ["brow", 18, !1], ...Array(4).fill(["cheek", 21])];
function face(g) {
  sculpt(g, [["muzzle", 264], ...ears, ...ears, ["nose", 117], ["glint", 54, !1], ["lip", 40], ["chin", 40]], (v2, { tag, j, start }) => {
    let { x, y, z } = v2, s = start < 1034 ? -1 : 1;
    if (v2.line = pen.neck, tag === "muzzle") {
      let r = Math.floor(j / 22), f = smooth3((r - 6) / 4), breadth = [0, 0, 0, 0.025, 0.07, 0.07, 0.05, -0.06, -0.1, -0.11, -0.1, -0.04][r];
      v2.x += breadth * (x + 20) - 3.8 * f, v2.z += 1.8 * f, r <= 2 && (v2.y -= 8 * smooth3((y - 95) / 26)), r === 6 && j % 22 < 6 && (v2.x += 1.7), (r === 9 || r === 10) && (v2.y -= 1), v2.tint = [1.004, 1.012, 1.013];
    } else if (tag === "ear") {
      let r = Math.floor(j / 9);
      v2.line = pen.ear;
      let tip = smooth3((r - 1) / 2);
      shift(v2, s < 0 ? [-3 * tip, 6 * tip, 1.5 * tip] : [2 + tip, 1 + tip, 3]);
    } else if (tag === "lobe")
      v2.line = 0.32, shift(v2, s < 0 ? [0, 3, 0] : [1.5, 1.2, 3]), v2.solid = !0;
    else if (tag === "eye")
      v2.line = 0.28, v2.solid = !0, s > 0 && shift(v2, [2, 1.8, -0.5]);
    else if (tag === "brow")
      s > 0 && shift(v2, [2, 2.35, -0.5]);
    else if (tag === "cheek") {
      let t = Math.floor(j / 7);
      v2.line = 0.78, s > 0 && shift(v2, [2 + t, 1 - t * 0.2, -1.2 * t]);
    } else tag === "nose" || tag === "glint" ? (v2.line = pen.snout, v2.solid = !0, v2.x = -9.6 + 0.9 * (x + 6), v2.y = 79.3 + 0.91 * (y - 78), v2.z = 243 + 1.13 * (z - 240)) : tag === "lip" ? (v2.line = 0.45, v2.solid = !0, v2.y = 65.5 + (y - 65) * 0.49, v2.x -= 0.68, v2.z += 0.35) : tag === "chin" && (v2.line = 1.36, shift(v2, [1.1, 0.92, 1.28]));
  });
}
var claws = Array(4).fill(["claw", 28]), nearArm = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0.5, 1, 4.5], [-2, 1, 5], [-3.3, 0, 5.4], [-1, 1, 1], [2, 4, 2], [6, 6, 5], [6, 6, 3], [4.5, 5, 1.6], [5.5, 5, 1.3], [5.8, 5, 1.1]];
function front(g, s) {
  let cuts = [["arm", 252]];
  s > 0 && cuts.push(["scar", 28]), sculpt(g, [...cuts, ...claws], (v2, { tag, j, start }) => {
    let { x, y, z } = v2;
    if (tag === "arm") {
      let r = Math.floor(j / 18);
      if (s < 0 && r < 6 && (v2.x += 5.5, v2.y -= 5), s > 0) {
        shift(v2, nearArm[r]), r >= 6 && r <= 8 && (v2.z -= [0, 1, 0][r - 6]), r > 8 && (v2.x += (x - (r > 11 ? 102 : 90)) * 0.21);
        let w = smooth3((y - 39) / 32);
        y < 64 && r > 5 && (v2.solid = !0), v2.tint = [1 - 0.012 * w, 1 - 6e-3 * w, 1 - 9e-3 * w];
      }
      v2.line = pen.leg * (r <= 4 ? 0.65 : 1);
    } else if (tag === "scar") {
      let r = Math.floor(j / 7);
      v2.solid = !0, v2.line = pen.scar, shift(v2, [[7, 6.5, 6], [6, 6, 5], [6, 5, 3], [5, 3, 1]][r]);
    } else {
      v2.line = pen.toe, v2.solid = !0;
      let t = Math.floor(j / 7), k = (start - (s > 0 ? 560 : 504)) / 56 - 1.5;
      s > 0 && (shift(v2, [7.5 + 1.2 * k + t * 0.8, 6 - 0.65 * t, -1.1 - 2 * k - t * k * 0.68]), v2.z -= t * 0.66, v2.x += k * 1.15, v2.y -= k * 0.43);
    }
  });
}
var thigh = [[0, 0, 0], [-2, -1, 1], [-3, 0, 1], [-1, 4, 4], [-1, 6, 5], [0, 7, 3], [1, 7, 2], [1, 7, 1], [0, 6, -1]], hock = [
  [69, 25, -130, 4, 6],
  [74, 24, -126, 11, 13],
  [81, 22, -116, 16, 16],
  [86, 20, -103, 18, 18],
  [88, 18, -92, 17, 14],
  [87, 16, -84, 14, 10]
];
function along(v2, ring, k, a, b) {
  let [x, y, z, r, h] = ring, u = Math.cos(k) * r;
  v2.x = x + u * a, v2.y = y + Math.sin(k) * h, v2.z = z - u * b;
}
function paintLine(v2, offsets, j, wide) {
  let [x, y, z, r] = offsets[Math.floor(j / 7)], a = j % 7 * Math.PI * 2 / 7;
  v2.x = x + Math.cos(a) * r * wide, v2.y = y + Math.sin(a) * r, v2.z = z + Math.cos(a) * r * (wide > 0 ? -0.33 : 0.7);
}
function hind(g, s) {
  sculpt(g, [["thigh", 180], ["ankle", 96], ["cross", 21], ["cross", 21], ...claws], (v2, { tag, j, start }) => {
    let { x, y, z } = v2;
    if (tag === "thigh") {
      let r = Math.floor(j / 20);
      s > 0 && shift(v2, thigh[r]), v2.line = pen.leg * (r < 4 ? 0.81 : 1);
    } else if (tag === "ankle") {
      let r = Math.floor(j / 16);
      s > 0 && (along(v2, hock[r], j % 16 * Math.PI / 8, 0.825, 0.565), v2.solid = !0, v2.tint = [0.87, 0.86, 0.91]), v2.line = pen.leg;
    } else if (tag === "cross") {
      v2.solid = !0, v2.line = 0.4;
      let r = Math.floor(j / 7);
      s > 0 && paintLine(v2, start === 552 ? [[83, 39, -120, 0.2], [92, 35, -111, 1.55], [99, 28, -101, 0.1]] : [[84, 38, -103, 0.1], [92, 35, -111, 1.45], [100, 29, -119, 0.16]], j, start === 552 ? 1 : -1);
    } else {
      v2.solid = !0, v2.line = pen.toe;
      let t = Math.floor(j / 7), k = (start - 636) / 56 - 1.5;
      if (s > 0) {
        let rr = [3.84, 3.54, 2.18, 0.49][t];
        along(v2, [85 + 7.7 * k, 16 - 3.3 * t - k * 0.52, -85 + 3.6 * t - 3.5 * k, rr, rr], j % 7 * Math.PI * 2 / 7, 0.91, 0.41);
      }
    }
  });
}
function finishPelt(root, options) {
  let { body: spine, neck, paws } = root.parts;
  if (options.fit === !1) return;
  body(spine.getObjectByName("Torso")), face(neck.getObjectByName("Snout & ears"));
  for (let { bone, front: f, s } of paws) (f ? front : hind)(bone.getObjectByName("Claws"), s);
  let blend2 = actionMix(root);
  return ({ motion: motion2 }) => {
    if (blend2(motion2), !motion2) return;
    let length = smooth3((motion2[12] + 0.02) / 0.4), side = smooth3((motion2[13] - 0.025) / 0.23);
    paws[3].bone.position.set(45 + 2.5 * side, 92 + 4 * side, -78 - 1.7 * side);
    let arm = paws[2].bone;
    arm.position.y += length * 3;
  };
}
function prepareShape(mesh2, profile) {
  let g = mesh2.geometry, attr = g.attributes.position, normal = g.attributes.normal, bind = attr.array.slice(), N = attr.count, colors = g.attributes.color, paint3 = colors.array.slice(), map = mesh2.material.map, image = map?.image, tone = profile.tint, pigments = tone && map?.name === "actors/bear-fur.png" ? [tone.rest, tone.reach, tone.bow, tone.lunge] : null, gain = pigments?.map(() => new Float32Array(paint3.length)), { width, sites, offsets } = profile, shapes = [offsets.rest, offsets.reach, offsets.bow, offsets.lunge], target = shapes.map(() => bind.slice()), dir = [], weights = new Float64Array(sites.length), inv = -0.5 / (width * width);
  for (let i = 0; i < N; i++) {
    let j = 3 * i, x = bind[j], y = bind[j + 1], z = bind[j + 2], total = 0;
    for (let k = 0; k < sites.length; k++) {
      let o = sites[k], a = x - o[0], b = y - o[1], c = z - o[2], d = inv * (a * a + b * b + c * c), weight = d < -5.116 ? 0 : Math.exp(d);
      weights[k] = weight, total += weight;
    }
    for (let k = 0; k < sites.length; k++) if (weights[k]) {
      let w = weights[k] / total;
      for (let s = 0; s < shapes.length; s++) {
        let v2 = shapes[s][k], p = target[s];
        if (p[j] += w * v2[0], p[j + 1] += w * v2[1], p[j + 2] += w * v2[2], pigments) {
          let c = pigments[s][k], a = gain[s];
          a[j] += w * c[0], a[j + 1] += w * c[1], a[j + 2] += w * c[2];
        }
      }
    }
  }
  if (gain) for (let q of gain) for (let i = 0; i < q.length; i++) q[i] = Math.exp(q[i] / 250);
  if (gain && profile.dye) for (let [s, pose] of ["rest", "reach", "bow", "lunge"].entries())
    for (let [i, r, g2, b] of profile.dye[pose])
      gain[s][3 * i] *= Math.exp(r / 200), gain[s][3 * i + 1] *= Math.exp(g2 / 200), gain[s][3 * i + 2] *= Math.exp(b / 200);
  gain && transferPigment(mesh2, bear_pigment_default.bear, "bear", gain), stampCreases(target, profile);
  let duplicate = [], lookup2 = /* @__PURE__ */ new Map();
  for (let i = 0; i < N; i++) {
    let u = bind[3 * i] + "," + bind[3 * i + 1] + "," + bind[3 * i + 2];
    lookup2.has(u) ? duplicate.push([i, lookup2.get(u)]) : lookup2.set(u, i);
  }
  for (let p of target) {
    attr.array.set(p), g.computeVertexNormals();
    let n = normal.array;
    for (let [i, k] of duplicate) for (let j = 0; j < 3; j++) n[k * 3 + j] += n[i * 3 + j];
    for (let [i, k] of duplicate) for (let j = 0; j < 3; j++) n[i * 3 + j] = n[k * 3 + j];
    g.normalizeNormals(), dir.push(n.slice());
  }
  let coat3 = mesh2.coat = { target, dir, influence: [0, 0, 0] };
  return (a, b, c, d) => {
    coat3.influence[0] = b, coat3.influence[1] = c, coat3.influence[2] = d;
    let u = attr.array, v2 = normal.array;
    for (let j = 0; j < u.length; j++)
      u[j] = a * target[0][j] + b * target[1][j] + c * target[2][j] + d * target[3][j], v2[j] = a * dir[0][j] + b * dir[1][j] + c * dir[2][j] + d * dir[3][j];
    if (gain) {
      let original = map.image === image;
      for (let i = 0; i < paint3.length; i++) paint3[i] > 0.23 && (colors.array[i] = original ? paint3[i] * (a * gain[0][i] + b * gain[1][i] + c * gain[2][i] + d * gain[3][i]) : paint3[i]);
      colors.needsUpdate = !0;
    }
    attr.needsUpdate = normal.needsUpdate = !0, g.computeBoundingSphere();
  };
}
function actionMix(root) {
  let { neck, body: body2, paws } = root.parts, mix7 = [neck.getObjectByName("Snout & ears"), body2.getObjectByName("Torso"), paws[2].bone.getObjectByName("Claws"), paws[3].bone.getObjectByName("Claws")].map((m, i) => prepareShape(m, bear_control_default[["face", "coat", "forepaw", "hindpaw"][i]])), pigment = stockPigment(root.parts.material), prepare = prepareFooting(root), lastA, lastB, lastC, lastImage;
  return (q) => {
    let lunge = 0, bow = 0, reach = 0;
    if (q) {
      let strength = smooth3(-q[9] / 0.2) * (1 - smooth3((q[7] - 0.24) / 0.32)) * smooth3((q[10] + 0.71) / 0.28);
      lunge = smooth3((-q[9] - 0.27) / 0.16) * strength, bow = (strength - lunge) * smooth3((q[7] + 0.035) / 0.24), reach = strength - lunge - bow;
    }
    prepare(lunge, bow, reach), pigment();
    let image = root.parts.material.map?.image;
    if (!(lastA === lunge && lastB === bow && lastC === reach && image === lastImage)) {
      lastImage = image, lastA = lunge, lastB = bow, lastC = reach;
      for (let morph of mix7) morph(1 - lunge - bow - reach, reach, bow, lunge);
    }
  };
}
var footing = {
  rest: [1, 4, -0.025, 4e-3, 8e-3, -0.022, 0.1, -0.32, -0.26],
  reach: [1, 14, -0.025, 0.073, -0.038, 0, 0.45, 0.06, 0.24],
  bow: [0, 0, -0.08, 0, -0.06, 0.019, -0.51, 0, -0.03],
  lunge: [-5, 3, 0.102, -0.015, -0.072, 5e-3, 0.105, -0.284, 0.033],
  recoil: [17, -10, -0.2, -0.025, -0.043, 0.076, -0.54, 0.27, 0.35],
  turn: [-3, 11, -0.03, -0.09, -0.073, 0.01, -0.1, -0.56, 0.4],
  curl: [0, -24, -0.25, -0.045, -0.12, 0.033, -0.35, 0.05, -0.11],
  sweep: [16, -5, -0.21, -0.038, -0.08, -0.08, -0.37, 0.12, 0.3]
};
function prepareFooting(root) {
  let { shadow } = root.parts, floor = footContact(root), earth = shadow.getObjectByName("earth");
  if (!earth) return () => {
  };
  let layers = shadow.children.filter((q) => q !== earth), defaults = layers.map((q) => [q, q.material.color.clone(), q.scale.clone(), q.rotation.y]), old;
  return root.parts.finishContact = (action, frame) => {
    let { motion: q, rise } = action;
    if (!old) return;
    let [l, b, r] = old, v2 = footing.rest.map((x, i) => x * (1 - l - b - r) + footing.reach[i] * r + footing.bow[i] * b + footing.lunge[i] * l), steer = (target, w) => {
      for (let i = 0; i < v2.length; i++) v2[i] = mix4(v2[i], footing[target][i], w);
    };
    q && (steer("recoil", smooth3((q[7] - 0.24) / 0.33) * smooth3((-q[3] - 0.025) / 0.1)), steer("turn", smooth3((q[3] - 0.068) / 0.05) * smooth3((-q[7] - 0.04) / 0.1)), steer("curl", smooth3((q[9] - 0.25) / 0.42) * smooth3((-q[12] - 0.045) / 0.15)), steer("sweep", smooth3((-q[10] - 0.39) / 0.31) * smooth3((q[12] + 0.04) / 0.27)));
    let strength = 1 - smooth3(rise / 0.65);
    for (let i = 0; i < v2.length; i++) v2[i] *= strength;
    for (let n of layers)
      n.position.x += v2[0], n.position.z += v2[1], n.material.opacity = Math.min(1.38, n.material.opacity * (1 + v2[2])), n.scale.x *= 1 + v2[3], n.scale.z *= 1 + v2[4], n.rotation.y += v2[5], n.material.color.r *= 1 + v2[6], n.material.color.g *= 1 + v2[7], n.material.color.b *= 1 + v2[8];
    posture(root, frame), floor.land(action);
  }, (l, b, r) => {
    floor.restore(), old = [l, b, r];
    for (let [n, col, scale, yaw] of defaults)
      n.material.color.copy(col), n.scale.copy(scale), n.rotation.y = yaw;
  };
}
function crease(p, start, path, radii) {
  let v2 = new THREE.Vector3(), tangent = v2.clone(), across = v2.clone(), up2 = v2.clone(), outer = new THREE.Vector3(0.55, 0.82, 0.19).normalize();
  for (let j = 0; j < path.length; j++) {
    let center = new THREE.Vector3(...path[j]);
    tangent.fromArray(path[Math.min(j + 1, path.length - 1)]).sub(v2.fromArray(path[Math.max(0, j - 1)])).normalize(), across.crossVectors(outer, tangent).normalize(), up2.crossVectors(tangent, across).normalize();
    for (let k = 0; k < 7; k++) {
      let angle = 2 * Math.PI * k / 7, idx = start + 7 * j + k;
      for (let shell = 0; shell < 2; shell++)
        v2.copy(center).addScaledVector(across, (radii[j] + shell * 0.17) * Math.cos(angle)).addScaledVector(up2, (radii[j] * 0.74 + shell * 0.14) * Math.sin(angle)), v2.toArray(p, (idx + shell * 7 * path.length) * 3);
    }
  }
}
function foreCrease(points) {
  return [
    [213, 214, 231, 0.131, 0.791],
    [178, 196, 195, 0.052, 0.447],
    [177, 195, 194, 0.447, 0.471],
    [158, 176, 175, 0.094, 0.858]
  ].map(([a, b, c, u, v2]) => [0, 1, 2].map((i) => points[3 * a + i] * u + points[3 * b + i] * v2 + points[3 * c + i] * (1 - u - v2) + [0.18, 0.35, 0.04][i]));
}
var heelCross = [
  [[85, 38.9, -121.6], [96, 35.4, -110.5], [100, 26.6, -100], [87, 38.4, -103], [96, 35.4, -110.5], [99.3, 28.7, -117.5]],
  [[88, 41.3, -128], [98.2, 38.6, -117.4], [102.5, 29, -109], [92.7, 38, -109], [98.2, 38.6, -117.4], [98.4, 34.9, -126.7]],
  [[95, 38, -114], [100.2, 33.5, -104.7], [99.3, 24.6, -97], [94, 34, -98], [100.2, 33.5, -104.7], [103.4, 27.9, -112]],
  [[84, 41, -115], [95.4, 36.6, -107], [98.5, 26.7, -99], [87, 35, -97], [95.4, 36.6, -107], [96, 32.5, -118]]
];
function stampCreases(target, profile) {
  for (let [i, p] of target.entries())
    profile === bear_control_default.forepaw && crease(p, 504, foreCrease(p), [0.21, 2.12, 2.08, 0.21]), profile === bear_control_default.hindpaw && (crease(p, 552, heelCross[i].slice(0, 3), [0.16, 2.58, 0.15]), crease(p, 594, heelCross[i].slice(3), [0.2, 2.32, 0.15]));
}
function footContact(root) {
  let { body: body2, neck, paws } = root.parts, entries = [body2.getObjectByName("Torso"), ...paws.map((p) => p.bone.getObjectByName("Claws"))].map((mesh2, i) => {
    let { position, normal } = mesh2.geometry.attributes;
    return { mesh: mesh2, native: mesh2.geometry, pos: position.array.slice(), norm: normal.array.slice(), used: !1, i };
  }), head2 = neck.getObjectByName("Snout & ears"), skull = head2.geometry, matrix = new THREE.Matrix4(), inverse = new THREE.Matrix4(), local = new THREE.Matrix4(), delta = new THREE.Vector3();
  function transform(mesh2) {
    return mesh2.updateWorldMatrix(!0, !1), matrix.multiplyMatrices(local, mesh2.matrixWorld), matrix.elements;
  }
  function bottom(mesh2, a) {
    let x = mesh2.geometry.attributes.position.array, lo = 1 / 0;
    for (let j = 0; j < x.length; j += 3) lo = Math.min(lo, a[1] * x[j] + a[5] * x[j + 1] + a[9] * x[j + 2] + a[13]);
    return lo;
  }
  return { restore: () => {
    for (let e of entries) if (e.used) {
      let g = e.native, { position, normal } = g.attributes;
      position.array.set(e.pos), normal.array.set(e.norm), position.needsUpdate = normal.needsUpdate = !0, g.computeBoundingSphere(), e.used = !1;
    }
  }, land: ({ walk = 0, motion: motion2 }) => {
    if (!(head2.geometry !== skull || entries.some((e) => e.mesh.geometry !== e.native))) {
      if (root.updateWorldMatrix(!0, !1), local.copy(root.matrixWorld).invert(), bottom(head2, transform(head2)) < 0.13) {
        let angle = neck.rotation.x, a = 0, b = 0.57;
        for (let i = 0; i < 10; i++) {
          let v2 = (a + b) * 0.5;
          neck.rotation.x = angle - v2, bottom(head2, transform(head2)) < 0.13 ? a = v2 : b = v2;
        }
        neck.rotation.x = angle - b;
      }
      for (let e of entries) {
        let { i, mesh: mesh2 } = e, a = transform(mesh2), y0 = bottom(mesh2, a), pin = i === 4 && !walk && motion2 && y0 < 14;
        if (y0 >= 0.12 && !pin) continue;
        let d = 0.12 - y0, h = i === 0 ? 66 : i === 1 ? 89 : i === 3 ? 74 : 68, step = i === 1 ? [0.36, 0.53] : i === 3 ? [0.81, 0.38] : i === 4 ? [0.59, 0.29] : [0, 0], inv = inverse.copy(matrix).invert().elements;
        delta.set(inv[0] * step[0] + inv[4] + inv[8] * step[1], inv[1] * step[0] + inv[5] + inv[9] * step[1], inv[2] * step[0] + inv[6] + inv[10] * step[1]);
        let g = mesh2.geometry, { position, normal } = g.attributes, x = position.array, n = normal.array;
        e.pos.set(x), e.norm.set(n), e.used = !0;
        for (let j = 0; j < x.length; j += 3) {
          let y = a[1] * x[j] + a[5] * x[j + 1] + a[9] * x[j + 2] + a[13];
          if (y >= h) continue;
          let t = sat3((h - y) / (h - y0)), u = t * t * (3 - 2 * t), dy = d * u;
          x[j] += delta.x * dy, x[j + 1] += delta.y * dy, x[j + 2] += delta.z * dy;
          let slope = -6 * d * t * (1 - t) / (h - y0), fac = slope / (1 + slope) * (n[j] * delta.x + n[j + 1] * delta.y + n[j + 2] * delta.z);
          n[j] -= a[1] * fac, n[j + 1] -= a[5] * fac, n[j + 2] -= a[9] * fac;
        }
        position.needsUpdate = normal.needsUpdate = !0, g.computeBoundingSphere();
      }
    }
  } };
}
var balance = [[14], [18], [20, [6.28368, 6.8172, -0.02183, 322e-5, -0.02964, 0, -0.0864, 0.02569, 0.0332, 0, 0, 0, 0, 0, 1.9435, 5.3508, 194e-5, 0.01929, 0, -0.0273, -825e-5, -0.02896, -0.01146, 5.5575, -0.031, -0.02691, -195e-5, 0.01433, -2.2724, -1.12554, 1.09005, -39e-4, -679e-5, -0.01788, 0.21385, 1.87616, -4.368, 0.05277, 0.02434, 0.03511, 0, 0, 0, 0, 0, 0, -315e-5, 0.0234, 0.03448, -628e-5, 5.0375, -0.819, 1.235]], [25, [4.66944, 0.6384, -0.01739, -0.01809, 49e-5, -535e-5, -0.20666, 0.07114, 0.06226, 0, 0, 0, 0, 0, 2.392, 0, 0.01987, 56e-4, 0, -0.01306, 518e-5, 0.0301, 0.02066, -2.7968, -0.02808, -0.03312, -0.01, 353e-5, -3.1616, -0.7104, 1.248, -0.0468, -0.06774, -0.054, 4.3992, 0.38016, -1.4448, 0.04592, 0.02074, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [29, [6.12499, -6.15828, -0.09665, 0.03096, -0.02042, 488e-5, -0.42475, -0.0476, 0.12072, 0, 0, 0, 0, 0, 4.05697, -5.58012, -0.01545, -0.02167, 0, -14e-4, -0.01242, 554e-5, 0.02095, -5.548, -0.02562, -69e-4, -0.02591, 506e-5, 0.19418, -0.40515, 0, 0.0208, -0.05589, -11e-4, 3.56824, -0.3212, -6.8985, 0.04011, -368e-5, -373e-5, 0, 0, 0, 0, 0, 0, 642e-5, 0.06745, 0.07297, 907e-5, 6.97004, -6.5408, 4.93772]], [37, [2.72688, 1.5561, -0.02697, 0.02113, -277e-5, 0.01818, -0.18421, 0.03596, 0.049, 0, 0, 0, 0, 0, 0, 0, 0, -783e-5, 0, -749e-5, 0.02369, 0.0399, 0.01306, -1.6549, 468e-5, 41e-4, 0.02112, 0, -2.2724, 0.36075, 0, 0.03088, 0.01546, 0.05102, 4.888, -1.05248, -1.7745, -586e-5, 328e-5, -332e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [43, [-0.51072, 0.6384, 0.05691, -0.01244, 34e-4, 0, -602e-5, -0.03794, 0.07393, 0, 0, 0, 0, 0, -4.732, 0, 0, 0, 0, 518e-5, 583e-5, 0.02429, 689e-5, 0.76, -0.03312, 0.0324, 0.0728, 0, 0, 2.07792, -0.2184, 0.0532, 0.07285, 0.0368, 5.076, -1.29536, 1.6464, -918e-5, 403e-5, -642e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [49], [133], [137, [-1.14912, -4.104, -0.0332, 806e-5, 109e-5, 0.04524, -0.0933, 0.03912, -0.0394, 0, 0, 0, 0, 0, -4.6605, -2.3184, 0.0127, 0.01546, 0, 0.02822, 0.0277, 436e-5, 0.02091, 5.4492, 0.02214, -567e-5, 0.0426, -0.03742, 1.482, 0.34632, -0.3276, -0.0159, -0.05812, -0.0267, 0, -0.28512, 0, 689e-5, 605e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [142, [-0.98314, -7.4613, 0.08368, -0.04245, 0.03324, 0.02434, -0.16608, 0.07303, -0.08614, 0, 0, 0, 0, 0, -4.9049, -2.1021, 0.0232, 0.01984, 0.01913, 0.0255, 0.05114, 0.06251, 0.05525, 6.78832, -0.03188, 0, 0.01964, -0.083, 0, -1.96581, 0.27027, -0.02618, -0.08753, -0.01463, 0, -0.3388, 0, 0, 998e-5, -393e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [149, [-0.84269, -6.3954, 0.07173, -0.03639, 0.02849, 0.02087, -0.14235, 0.0626, -0.07384, 0, 0, 0, 0, 0, -4.2042, -1.8018, 0.01989, 0.017, 0.01639, 0.02186, 0.04384, 0.05358, 0.04736, 5.81856, -0.02732, 0, 0.01683, -0.083, 0, -1.68498, 0.23166, -0.02244, -0.07503, -0.01254, 0, -0.2904, 0, 0, 855e-5, -337e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [157], [171], [180, [0, -7.5582, 0.06047, 0, 672e-5, 0.04755, -0.21958, 0, 0, 0, 0, 0, 0, 0, -3.72938, -3.2844, 0.0131, 0, 0, 0.02162, 0.04842, 0.03675, 0.03067, 6.6861, 956e-5, -536e-5, 0.06375, -589e-5, 1.3889, 0, -0.69615, -0.03315, -0.11783, -0.01742, 2.59675, 0.9724, -1.5351, 488e-5, 857e-5, 434e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [185, [-0.4788, 0.5985, 0, 371e-5, -319e-5, 0, -0.32729, -0.0578, 0.07843, 0, 0, 0, 0, 0, 0.60938, -2.898, -431e-5, 0, 0, -0.01782, -0.02167, -173e-5, -0.03936, 0, -236e-5, 0, 0.02438, -992e-5, -0.1995, -0.2331, 0.4095, 525e-5, -0.04002, -0.04988, 3.243, 0, 0, 0.01292, 378e-5, 766e-5, 0, 0, 0, 0, 0, 0, 0, -63e-4, 357e-5, 0, 0, 0, 0]], [191, [3.35616, -11.3088, -0.13437, -0.02601, 34e-4, -0.01021, -0.21468, 0.1233, -0.15954, 0, 0, 0, 0, 0, -0.702, -3.0912, -0.01693, -0.04054, 0.0162, 0.02957, -0.02354, 0.02904, -0.03969, -6.08, 612e-5, 0.03744, 0.0696, 0.06804, -0.76, 2.34432, 4.212, -0.09, 0.01995, -0.0856, 0.94, -3.168, 8.2656, 0.0328, 0.02477, 818e-5, 0, 0, 0, 0, 0, 0, -387e-5, -0.06528, -0.05386, -0.06845, -2.8768, 3.584, -1.9456]], [194], [205], [209, [9.83136, -3.8304, -0.18258, -297e-5, -0.05916, -0.0881, 0.10358, 0.11757, -0.08172, 0, 0, 0, 0, 0, 2.66175, 0.882, -0.02528, -0.01039, -0.01739, -823e-5, -472e-5, 0.02287, -0.01406, -4.256, -0.01228, 22e-4, 0.05495, -0.0172, -1.1438, -0.32634, 0, 0.035, -203e-5, -0.03885, -3.0268, 1.50304, -1.911, -402e-5, -0.01058, -0.01277, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [211, [5.18016, 11.9472, 0.38888, -0.06503, 146e-5, 0.03113, 0.18459, -0.38888, 0.21402, 0, 0, 0, 0, 0, -1.274, -5.2752, -0.01251, 314e-5, 0, -768e-5, -734e-5, -634e-5, -0.0187, -4.3168, 0.04464, 0.01836, 0, 0.01966, 0, -0.94128, 0, -0.0572, -418e-5, -0.0192, 4.9632, -1.64736, 0, 459e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0.01514, 0.096, -0.03645, -0.03588, -9.0272, 5.544, -8.208]], [215, [1.24032, 8.3904, 0.23238, 17e-4, 0, 0.03113, 401e-5, -0.14543, -0.04864, 0, 0, 0, 0, 0, -2.028, -3.8304, 902e-5, 0, 0, -442e-5, -475e-5, 0.01135, 0.03018, -1.4896, 0.01692, 0.02736, -0.0528, -0.04637, -0.3344, 2.34432, -2.8704, 0.0144, -0.0116, -92e-4, -5.9032, -0.9152, 0, 0, 403e-5, -0.02745, 0, 0, 0, 0, 0, 0, 0.03626, 0, 0.02339, 0.05078, -2.1328, -3.64, 0]], [217, [-0.43411, 0, 0.20693, -0.05623, 0.03804, -0.03804, 0.04264, -0.12362, -0.01323, 0, 0, 0, 0, 0, -4.9725, -1.91352, 0, 0, 0, 0.01501, 0, 0.02379, 502e-5, -4.1344, 0.01989, 0.01989, -918e-5, -0.03342, -0.36176, -0.21134, 1.29948, -0.03536, -0.04102, -0.01292, -3.48364, -0.37101, 7.02576, -39e-4, -343e-5, -0.02581, 0, 0, 0, 0, 0, 0, 0.05236, -286e-5, 0.04994, 0, 0, 3.7604, 0]], [221, [5.90794, -14.022, 0.10046, -0.03014, -0.01595, 0.0354, 0.0144, 0, -0.0359, 0, 0, 0, 0, 0, -2.4518, -4.54608, -0.0249, -0.01538, 0, -0.01633, -244e-5, -0.01651, 0.03732, -5.11024, 0.01476, -922e-5, -0.01025, 0, 1.52684, 0, -2.94216, 0.01025, -0.05232, -0.01681, 0.07708, -2.8864, 6.888, 0, 0, -0.01736, 0, 0, 0, 0, 0, 0, -794e-5, -0.07724, 0, -0.08883, -11.23564, 5.2808, -5.73344]], [225, [8.60746, -8.80308, -0.23119, -0.04466, -0.02324, 0.04363, -0.03521, 0.02774, 0.01328, 0, 0, 0, 0, 0, -2.3322, -4.4226, 0, -0.02009, 0, -805e-5, 0.01474, 0.02368, 0.01375, 0, -0.02282, -0.02457, -0.01911, -0.04521, 0, 0, 0, 0.02184, 0.01583, -0.05187, 2.3829, -1.85328, 2.42424, -448e-5, -393e-5, -0.02562, 0, 0, 0, 0, 0, 0, -927e-5, -0.01357, 0.02122, -0.09795, 0, 8.5722, -3.8532]], [227, [4.83725, -6.2244, -0.10943, -0.12018, 0.01423, 0.09627, 0.02152, -0.06011, -0.04553, 0, 0, 0, 0, 0, -2.3322, -6.552, 0, -0.03429, -0.01938, 0.01516, 0.02253, 0.04402, 863e-5, -3.14184, 0.0158, -0.02703, -0.05265, 0.04865, -0.80028, -1.59307, -3.46788, 0.03627, 0.04479, 117e-5, 3.95928, -1.89446, 3.63636, 0, 0, -0.02562, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [235, [7.40362, -7.75884, 0.1037, -811e-5, -0.12265, -0.01695, -0.11105, -0.02917, 0, 0, 0, 0, 0, 0, -2.4518, -3.16848, 0, -0.01492, 0, -0.01279, 0.01439, 0.04248, 0.01681, 2.0254, -74e-5, -0.02398, -0.03198, -0.083, -4.89212, 2.45754, -0.7995, 0.06724, 0.04756, 0.03485, 0, 0, 0.861, 0.0121, 0, -0.01077, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [239, [6.35664, 4.01964, 0.27059, 0, -0.02692, 0, -411e-5, -0.14421, 0.29315, 0, 0, 0, 0, 0, -0.5863, -7.749, 736e-5, -0.02112, 0.02037, 846e-5, 0, -379e-5, -0.03799, 4.2066, 0.0738, 0.03985, 41e-5, 0.01343, 6.232, 0, -7.1955, 0.0287, 0.01379, 0.02009, 7.708, -0.3608, 5.5104, 0, -0.01476, 0, 0, 0, 0, 0, 0, 0, -974e-5, -0.03493, -0.0474, -0.05601, -3.3046, 0.8036, -0.87248]], [245, [5.3352, 4.275, 0.1808, 0, -0.03466, -0.0114, -0.04514, -0.10078, 0.2809, 0, 0, 0, 0, 0, 0.17062, -4.2525, -431e-5, -441e-5, 0, -0.02556, 932e-5, 346e-5, -83e-4, 0.399, 844e-5, -608e-5, 412e-5, 0, 1.2255, -0.41625, 0, 0.02325, -0.01827, 6e-3, 5.67525, -0.5148, 1.638, -0.01538, -0.0135, 0, 0, 0, 0, 0, 0, 0, -165e-5, -0.027, -0.02652, 0.02173, -3.9525, -0.21, -0.798]], [251], [646], [647, [-2.403, -10.0125, 0.06421, -0.05587, 0.04272, 0.0267, -0.15419, 0.12149, -0.2136, 0, 0, 0, 0, 0, -5.77688, -1.1655, 0.03916, -0.0126, 0, 0.02646, 0.03989, 0.05618, 0.01937, 2.0805, 0.07324, 0.01688, -0.02888, -0.03922, -1.14, 0.9324, -1.17, -488e-5, -0.0174, 0.015, 0, -2.53506, 5.04, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [650, [-2.403, -15.71962, -0.08678, -0.01862, -0.0518, 0.01602, -0.0815, 0.06421, -0.07903, 0, 0, 0, 0, 0, -5.53312, -6.5205, 121e-5, -0.03927, 0, 0.03006, 0.02774, 0.02648, -0.0123, -0.57, 0.05974, 0.06311, -0.01763, -614e-5, 0, 0.89244, -0.585, 638e-5, -435e-5, 0.01988, 4.935, -2.83866, 6.5205, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [655, [-7.209, 0, -0.01736, 0.05587, 374e-5, 0.02136, 0.21367, 0.01736, 0, 0, 0, 0, 0, 0, -2.4375, -3.15, 0.01035, -0.021, 0, -0.02286, 0.01357, -247e-5, 523e-5, -2.85, 0.04725, 0.0135, -0.01238, 0, -1.14, -0.5328, 0, -0.0225, -0.01174, -488e-5, 0.3525, 0.1518, -0.63, -0.0861, -0.0648, -0.04928, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [660, [-8.01, -8.01, -0.05206, 621e-5, -0.03738, -0.03044, 0.0815, -0.06421, -0.09185, 0, 0, 0, 0, 0, -5.77688, -4.9455, -0.03053, -0.03507, -0.0243, 54e-5, -0.03989, -0.05866, -0.05443, 6.7545, 0.07999, 0.07999, 0.03262, -0.03308, 3.6195, -1.29204, 4.88475, 0.05138, -0.0187, 0, 0, -1.518, 3.15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [666, [-1.8423, -3.00375, 0.01736, 0.02049, -16e-4, 0, 0.09472, -0.07463, 0.06408, 0, 0, 0, 0, 0, -1.4625, -3.15, 345e-5, -0.021, 0, 126e-5, -0.02572, -421e-5, -0.01445, -2.85, 0.0405, 0.03375, -0.0375, 0.01418, -1.71, 0, 0.585, -75e-4, -0.0348, -0.03, 0, 0, 0, -0.04736, -0.03618, -0.02026, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [671, [-4.806, -10.71338, -0.23776, -0.02483, 0.03364, -0.05714, -0.28636, 521e-5, -0.14952, 0, 0, 0, 0, 0, -5.53312, -4.6305, -0.03226, -0.021, -0.03382, 234e-5, -0.04799, -0.05618, -0.06365, 6.4695, 0.04286, 0.05636, 0.04012, 331e-5, -0.9405, -1.42524, 0.96525, 0.04388, -0.03176, -0.01012, -0.705, -1.2144, 3.15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [676, [-5.607, -11.01375, -0.30718, 0.02918, 0.03364, 0, -661e-5, 521e-5, -0.06408, 0, 0, 0, 0, 0, -2.4375, -4.6305, -0.0207, -0.021, -0.02025, 306e-5, -466e-5, -817e-5, 0.0206, 1.9095, 0.02025, -0.0135, 0.03, 0, 2.4795, -1.5984, 0, 0.03262, -0.0348, -75e-4, 0, -1.518, 1.26, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [681], [770], [775, [15.03158, -16.87998, -0.31642, 0.02605, -0.0277, -0.06273, 0.13779, 0.25949, -0.2493, 0, 0, 0, 0, 0, 5.20422, -4.9245, 0.02466, 0.01238, 0.01483, 884e-5, 0.04324, 0.02034, -604e-5, -2.1641, -0.0398, -6e-4, 0.0526, -0.083, -2.97882, 2.06749, -3.47529, 0.02714, 0.01554, -0.07772, -6.298, 0.18867, -5.628, 0.05054, 338e-5, 0.04157, 0, 0, 0, 0, 0, 0, -442e-5, -0.05146, -0.0729, -0.0809, -3.7386, 9.1924, -3.41164]], [780, [1.57046, 0, 0.01134, -811e-5, 0.01645, -0.0334, 0.0144, 0.06967, 0.10171, 0, 0, 0, 0, 0, 2.4518, 0.82656, 0.03018, 0, 0, 492e-5, 554e-5, -0.02273, 0, 0, 0.02472, 0.03395, -0.09061, -0.04753, 0, 0, 0.92742, -0.09061, -951e-5, -0.04059, -1.04058, 0.50512, 0, 0.01748, -827e-5, -838e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [785, [2.10672, -16.32708, -0.16889, -0.05007, -0.11517, -0.09363, 0.13132, 0.15672, 0.12359, 0, 0, 0, 0, 0, -4.55455, -0.77616, -0.03223, -0.03385, -0.03264, -0.01903, 0.01913, 0.02338, 947e-5, -3.42342, 312e-5, -0.02599, -0.03426, -0.083, -4.59382, 3.4188, -3.24324, -0.04389, -0.05895, -0.05198, -1.55617, -0.88088, 6.468, -0.04483, -0.0255, -0.03373, 0, 0, 0, 0, 0, 0, -136e-5, 832e-5, 733e-5, 0.01275, 0.66836, -1.9404, 2.926]], [791, [-4.6512, -14.9625, -0.11115, 477e-5, -0.11218, -0.07798, 0.28967, 0.03409, -0.06202, 0, 0, 0, 0, 0, -4.875, -2.898, -0.01587, -0.0336, -0.01863, -0.0243, 0.02734, 0.04059, -83e-4, -1.8525, 776e-5, -0.02531, -0.03038, -0.04347, -4.275, 2.1978, -0.0585, 0.01125, -0.01827, 0.02588, 0.38775, -2.97, 7.0875, -0.01538, -0.0135, -0.01862, 0, 0, 0, 0, 0, 0, 0.01716, -315e-5, 0.02295, -0.04192, -0.9765, 0, -5.244]], [797, [-1.77293, 3.03696, 0.07825, -712e-5, -0.10462, -919e-5, -0.3142, -0.15934, 0.21188, 0, 0, 0, 0, 0, -5.5926, -2.35872, -0.02832, -0.03165, -0.03052, -657e-5, 0.02216, 0.03564, -0.02332, -4.29552, 0.01393, 0.01782, -0.01656, -0.04037, -2.51712, 2.90909, 1.90944, 0.03888, 0.02088, 0.01764, 2.80872, -0.82368, 7.22736, 0.01063, 0, -736e-5, 0, 0, 0, 0, 0, 0, 63e-5, -0.02549, -0.02203, -0.04571, -1.91952, 0, -2.35296]], [803, [-3.44371, 0.51072, 0.06956, -0.04795, -0.02802, 272e-5, -0.16533, 379e-5, -0.09961, 0, 0, 0, 0, 0, -5.1168, 0.51072, 913e-5, 0, -0.0159, 353e-5, 0.02834, 0.0452, -131e-5, -3.8912, -288e-5, 0.02794, 0.0208, 0.04556, -2.7968, 0, 2.64576, 0.02656, 0.01633, 0.01408, 0.42112, -0.8448, 6.42432, -21e-4, -0.01152, -841e-5, 0, 0, 0, 0, 0, 0, -0.01352, 768e-5, 609e-5, 0, 0.27776, 0, 3.79392]], [809], [1387], [1388, [-7.7697, 0, 0.0295, -0.13471, 0.01762, 0.01602, 0.0815, -0.22041, -0.33535, 0, 0, 0, 0, 0, -3.9, -4.3155, 0.02881, -42e-4, 0, 0.03546, 0.03989, 0.05866, 92e-5, 0.6555, 0.05737, 0.02025, -262e-5, -0.04725, 0, 0.5328, 0, -863e-5, -0.01, 375e-5, 2.115, -3.14226, 4.095, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1391, [0.801, -11.01375, -0.03992, -0.03911, -0.04806, 0, -0.11014, -0.14405, 0.13457, 0, 0, 0, 0, 0, -5.53312, -5.8905, -518e-5, -0.03927, -405e-5, 0.02646, 0.02369, 916e-5, -0.02552, -2.4795, 0.07999, 0.07999, -0.02138, -0.02032, 2.28, 0.22644, -0.585, 0.01387, -13e-4, 0.015, 3.8775, -3.59766, 5.355, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1394, [-10.1727, -3.00375, -521e-5, -186e-5, 0.01976, 0.06942, 0.52205, -0.09198, -0.50623, 0, 0, 0, 0, 0, -5.53312, -5.8905, 0.01501, 0, 0, 0.01926, 0.03382, 0.01485, 0.01845, 6.4695, 0.05636, 0.02025, -0.03262, 0, 0, 0.89244, 0, 0.01012, 304e-5, 75e-4, 3.525, -2.53506, 4.725, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1397, [-6.408, -10.0125, 0.0295, -0.01862, 0.06942, -0.03738, 0.13877, 0.16834, -0.04272, 0, 0, 0, 0, 0, -5.53312, -7.1505, -0.0138, -0.021, -0.03787, 126e-5, 142e-5, 173e-5, -0.02245, 1.9095, 0.07661, 0.07999, -0.01875, 0, 2.4795, -0.62604, 0, -0.04012, 0.0348, -0.04125, 0, -1.62426, 3.78, -0.0904, -0.054, -0.06022, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1402, [-8.2503, 0, 0.0295, -0.08505, -0.01602, 0.01602, 0.28636, -0.05206, -0.29263, 0, 0, 0, 0, 0, -5.77688, -2.835, 293e-5, -0.0147, -0.02632, 0.01386, -608e-5, -0.03638, 0.01138, 6.7545, 0.07999, 0.054, 0.01125, 0.0189, 1.71, -1.332, 4.88475, 75e-4, -0.04654, 0.015, -1.65675, 0, -0.63, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1408, [-8.5707, -11.01375, -0.1857, 0.01676, 0.03204, 534e-5, 0.08811, 521e-5, -0.07903, 0, 0, 0, 0, 0, -5.53312, -6.5205, -0.03226, -0.021, -0.02025, -486e-5, -0.03787, -0.05123, -0.05135, 6.4695, 0.07661, 0.07661, -0.015, 0.0189, 1.9095, -2.22444, 2.925, 0.01012, 87e-4, 0.0225, 3.525, -1.01706, 3.15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1414, [4.005, -10.0125, -0.01736, -0.01242, 0.03738, 0, -0.04406, -0.08678, 0.20719, 0, 0, 0, 0, 0, 0, -3.15, 0.01725, 0, 0, 0.03006, 81e-4, 0.02475, 0, -5.0445, 0.01012, 337e-5, -0.01125, 0, -0.285, 0.3996, 0, 262e-5, -0.0609, -0.015, 0, -2.1252, 4.41, 0, 54e-4, -548e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1419, [-3.204, -22.72838, 0.06421, -0.02483, 0.01442, 0, -0.0815, -0.02256, 0.04913, 0, 0, 0, 0, 0, -5.04562, -5.8905, -569e-5, -0.021, -0.02025, 0.02286, -871e-5, -0.02475, -0.0163, 2.28, 0.06311, 0.0405, 0.045, -0.04725, -0.57, 0, 0, 0.01387, 0.01305, 0.01125, 3.1725, -2.99046, 5.5755, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1423, [-2.6433, -16.72088, -521e-5, -0.09125, 0, 0, 0.07269, -0.03992, 0.02777, 0, 0, 0, 0, 0, -4.14375, -4.3155, 0.02363, -0.02037, 0, 0.0216, 0.03989, 0.05866, -0.01322, -1.2255, 0.06986, 0.02936, -0.01763, -0.01559, 0, 0.89244, 0, -0.01875, -0.01, 0, 5.88675, -2.83866, 5.5755, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1429, [0.801, -10.0125, 0.06421, -0.0478, -0.03578, -0.01068, 0.18283, -0.35925, 0.11321, 0, 0, 0, 0, 0, -5.04562, -7.1505, 0.02881, -0.021, 0, 0.03366, 0.0243, 0.02475, -92e-5, -3.42, 0.07661, 0.0405, -638e-5, -0.04725, -2.85, -0.43956, 0, 0, 0, 0, 0, 0, 0, 0, 0.0108, -548e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1438, [9.612, -10.0125, 0.04686, 0, -0.0267, 0, 0.30178, -0.1857, 0.18583, 0, 0, 0, 0, 0, 0.17062, -4.0005, 345e-5, 0, 0, 234e-5, 0.03584, 0.02722, -308e-5, -3.9045, -675e-5, 675e-5, -0.045, 0.03166, 0, 2.22444, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1445], [2065], [2069, [-13.60632, 13.36335, 0.06317, 0, -0.09719, 0.01944, 0.63342, -0.3306, -0.48464, 0, 0, 0, 0, 0, -1.183, -3.822, -0.01256, 0, 0, -0.01463, -0.01155, 0.01201, 746e-5, -0.3458, -409e-5, 0, -455e-5, 0.04586, 0.6916, 0.9697, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [2075, [10.69068, 20.288, 0.1474, 0.03992, -0.03693, -0.01944, 0.42763, -0.15372, -0.20733, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -0.02184, -0.01228, -0.01201, -746e-5, -0.3458, 0.01106, -0.02744, 0, 0, 0, -1.08283, 0, 0.02594, 528e-5, -455e-5, 1.7108, 0, -1.5288, 0.08208, 0.0131, 0.01329, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [2079, [-2.91564, 22.7177, 0.19583, 0.01506, 0.09719, 0.03888, 0.17907, -0.24637, -0.1555, 0, 0, 0, 0, 0, 0, -4.5864, 419e-5, -51e-4, 0, 0.03647, 0.02457, 0.02012, 0.01754, 2.0748, -0.02048, -0.01638, 0.0728, -0.083, 0.6916, 0.80808, -5.3235, -592e-5, -0.01742, -0.03322, 2.5662, -3.81261, 7.91154, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [2084, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.38448, -2.79006, 0.03495, -0.02548, 0, 0.02402, 0.02457, 0, 0.02239, 0, 0.04095, 0.04095, -455e-5, -0.0688, 0, 0.9697, 0.3549, -0.0182, -0.07389, -0.0455, -1.15479, -1.84184, 8.67594, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [2090, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -3.822, -0.02093, 0, -491e-5, -437e-5, 319e-5, 0.03003, 746e-5, 0, -409e-5, -0.03276, -0.02138, -0.0688, 0, 0, -0.3549, 0.07144, 0.02111, 0.01502, 0.8554, 0, 1.5288, 0.0597, 0.02162, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [2098, [-3.88752, -9.35434, -0.04211, 0, 0, -0.04341, 0.02673, 0.02106, -0.05183, 0, 0, 0, 0, 0, -0.5915, -6.38274, 0, 0, 0, -218e-5, 0.04595, 0.01802, 0.01754, 2.31686, 409e-5, -0.02457, -0.0182, -0.07453, 3.458, 0, -2.73273, 0.0455, 0.02639, -0.01684, 4.277, -1.65766, 3.822, 0.05, 0.02424, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [2103, [7.77504, 13.36335, 0.23163, 0.10319, 648e-5, -648e-5, 0.49979, -0.27375, -778e-5, 0, 0, 0, 0, 0, 1.98153, -3.822, -0.02093, -255e-5, 0, 0.02184, -491e-5, 0, 0.01119, 3.458, 0.01761, 0.03276, -0.0455, 0, 0, 0, 0, -0.0182, 0.02639, -0.0182, 2.5662, -2.7075, 7.91154, 746e-5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [2109, [8.74692, 1.21485, 0.06317, 0.05272, 0.0324, -648e-5, 0.32072, -0.17478, -0.35506, 0, 0, 0, 0, 0, 1.98153, -3.822, 0, 0, 0, -284e-5, -0.02457, 0, -0.02127, 0, 0.02048, 409e-5, -0.04414, 0.02293, 0, 1.61616, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [2115, [-2.91564, 0, -0.35166, 0, -648e-5, -648e-5, 0.02673, -0.02106, -0.09589, 0, 0, 0, 0, 0, 1.183, 1.5288, -0.02093, 0, 0, 0, 0, 0.03003, -0.01866, -3.1122, -0.01638, 0, 0.01228, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.06492, 0.03735, 0.04849, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [2119, [3.88752, 13.36335, -0.06317, 0.08285, 0.05831, 0, -0.57997, 0.1116, -778e-5, 0, 0, 0, 0, 0, 5.82628, 2.2932, 0.02093, 0.02038, 0.02948, -284e-5, 0.02211, 0.03003, -373e-5, -7.15806, -0.04914, -0.04914, -0.02866, 0.03841, -4.39166, 0.9697, 3.549, 0, 0, 0, 0, 0, 0, 0.02462, 0.03079, -0.02856, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [2122]];
function posture(root, frame) {
  let t = frame;
  if (t >= 681 && t <= 751 && (t -= 500), !(t >= 14 && t <= 251 || t >= 646 && t < 681 || t >= 770 && t <= 809 || t >= 1387 && t <= 1445 || t >= 2065 && t <= 2122)) return;
  let i = 0;
  for (; i < balance.length && t > balance[i][0]; ) i++;
  if (i === 0 || i === balance.length) return;
  let [p, a] = balance[i - 1], [n, b] = balance[i], h = (t - p) / (n - p);
  if (!a && !b) return;
  let q = Array.from({ length: 53 }, (_, j) => mix4(a?.[j] || 0, b?.[j] || 0, h)), { shadow, material, paws, neck, hips, stance } = root.parts;
  for (let m of shadow.children)
    ["settled", "curled", "stretched", "upright"].includes(m.name) && (m.position.x += q[0], m.position.z += q[1], m.material.opacity = Math.min(1.4, m.material.opacity * (1 + q[2])), m.scale.x *= 1 + q[3], m.scale.z *= 1 + q[4], m.rotation.y += q[5], m.material.color.r *= 1 + q[6], m.material.color.g *= 1 + q[7], m.material.color.b *= 1 + q[8]);
  let ca = Math.cos(root.rotation.y), sa = Math.sin(root.rotation.y);
  stance.position.x += q[14] * ca - q[15] * sa, stance.position.z += q[14] * sa + q[15] * ca, stance.rotation.y += q[16];
  let rotate = (m, j) => {
    m.rotation.x += q[j], m.rotation.y += q[j + 1], m.rotation.z += q[j + 2];
  }, move = (m, j) => {
    m.position.x += q[j], m.position.y += q[j + 1], m.position.z += q[j + 2];
  };
  rotate(hips, 17), rotate(neck, 20), neck.position.z += q[23], rotate(paws[2].bone, 24), paws[2].stretch.scale.y += q[27], move(paws[2].bone, 28), rotate(paws[3].bone, 31), move(paws[3].bone, 34), material.color.r *= 1 + q[37], material.color.g *= 1 + q[38], material.color.b *= 1 + q[39], rotate(paws[0].bone, 46), paws[0].stretch.scale.y += q[49], move(paws[0].bone, 50);
}
var sourceMaps = /* @__PURE__ */ new WeakMap();
function stockPigment(material) {
  let original = material.map, source = original?.image;
  if (!original || original.name !== "actors/bear-fur.png") return () => {
  };
  sourceMaps.set(material, source);
  let compile = material.onBeforeCompile, key = material.customProgramCacheKey(), stock = { value: 1 };
  return material.customProgramCacheKey = () => key + "-toe-fur-v1", material.onBeforeCompile = function(shader, ...args) {
    compile.call(this, shader, ...args), shader.uniforms.bearFur = stock, shader.fragmentShader = `uniform float bearFur;
` + shader.fragmentShader.replace("#include <map_fragment>", `
   #ifdef USE_MAP
     vec4 ink=texture2D(map,vMapUv);
     vec2 atlas=vec2(vMapUv.x,1.-vMapUv.y)*vec2(512.,352.);
     float hind=length((atlas-vec2(404.,118.))/vec2(33.,20.));
     float toe=length((atlas-vec2(363.,263.))/vec2(21.,18.));
     float heel=length((atlas-vec2(432.,94.))/vec2(12.,15.));
     float fade=1.-smoothstep(.71,1.08,min(hind,min(heel,toe)));
     float pigment=1.-smoothstep(.33,.77,ink.g);
     ink.rgb=mix(ink.rgb,vec3(.98,.961,.958),fade*bearFur*pigment);
     diffuseColor*=ink;
   #endif
   `);
  }, () => {
    stock.value = material.map === original && material.map.image === source ? 1 : 0;
  };
}

// actors/bear.js

var dark = 2366501, pawInk = 3285033;
function whiteFur(o) {
  let base = new THREE.Color(o.fur ?? 14737378), occlusion = new THREE.Color(o.undercoat ?? 13484476);
  return (p, n) => base.clone().lerp(occlusion, sat2(0.3 * ramp2(p.y, 90, 40) + 0.42 * ramp2(n.y, 0, -0.9)));
}
function torso(o, fur2) {
  let p = new Part(1.32, dark);
  return p.pipe(
    [
      [0, 91, -148, 8, 10],
      [0, 90, -141, 33, 32],
      [0, 88, -128, 54, 58],
      [0, 87, -112, 66, 75],
      [0, 86, -90, 71, 85],
      [0, 84, -68, 70, 82],
      [0, 82, -47, 67, 78],
      [0, 80, -24, 65, 72],
      [0, 80, 0, 66, 70],
      [0, 81, 29, 70, 74],
      [0, 83, 52, 73, 75],
      [0, 85, 80, 73, 71],
      [0, 86, 99, 66, 67],
      [0, 87, 119, 57, 57],
      [0, 88, 135, 45, 46],
      [0, 88, 147, 27, 28],
      [0, 88, 153, 10, 10]
    ],
    fur2,
    { axis: [0, 0, 1], n: 30, warp: (pt, j, k, a) => {
      let wave = Math.sin(a * 7 + j) * 0.55 + Math.cos(a * 12 - j * 0.7) * 0.36;
      pt.x += wave, pt.y += wave;
    } }
  ), p.pipe([[0, 115, -130, 13], [-1, 112, -144, 12], [-2, 117, -152, 8], [0, 116, -157, 1.4]], fur2, { edge: 1, n: 9 }), p;
}
function head(o, fur2) {
  let p = new Part(1.1, dark);
  p.pipe(
    [
      [0, 86, 106, 37, 35],
      [-1, 88, 122, 48, 43],
      [-3, 89, 137, 41, 40],
      [-7, 88, 148, 38, 36],
      [-13, 86, 164, 34, 33],
      [-18, 84, 177, 33, 31],
      [-23, 82, 189, 31, 30],
      [-25, 81, 202, 27, 26],
      [-25, 80, 211, 21, 20],
      [-23, 78, 223, 15, 14],
      [-19, 76, 233, 11, 10],
      [-18, 76, 237, 9, 8]
    ],
    fur2,
    { axis: [0, 0, 1], n: 22, warp: (pt, j, k, a) => {
      (j === 3 || j === 6) && (pt.z += Math.sin(a * 13) * 3, pt.x += Math.sin(a * 9) * 2);
    } }
  );
  for (let s of [-1, 1]) {
    p.pipe([[-19 + s * 21, 94, 181, 7], [-20 + s * 25, 98, 181, 7], [-21 + s * 28, 104, 183, 4], [-21 + s * 29, 106, 184, 2]], fur2, { edge: 1, n: 9 }), p.orb([-20 + s * 27, 100, 185], [2.3, 4.2, 3.8], o.ear ?? 13286078, { n: 9, m: 6, edge: 0.35 }), p.orb([-22 + s * 15, 91, 212], [3.8, 1.65, 2.7], 2628900, { n: 8, m: 5, edge: 0.25, rot: [0.19, s * -0.3, s * 0.21] }), p.pipe([[-22 + s * 11, 95, 207, 2.6], [-22 + s * 16, 96, 204, 2.9], [-22 + s * 21, 97, 200, 0.3]], fur2, { edge: 0, n: 6 });
    for (let k = 0; k < 4; k++) {
      let x = -18 + s * (24 + k), z = 172 + k * 6;
      p.pipe([[x - s * 5, 76 - k * 2, z, 9], [x, 70 - k * 2, z - 3, 6.2], [x + s * (3 + k), 66 - k * 2, z - 8, 0.4]], fur2, { edge: 0.42, n: 7 });
    }
  }
  return p.orb([-17, 78, 237], [9, 6.7, 6.2], o.nose ?? 2103584, { n: 12, m: 8, edge: 0.92 }), p.orb([-15, 82, 239], [3.8, 1.75, 2.1], 7563126, { n: 8, m: 5, edge: 0 }), p.pipe([[-23, 68, 207, 18, 6], [-22, 65, 219, 13, 5], [-20, 65, 230, 10, 4], [-19, 66, 234, 7, 2]], 3154218, { axis: [0, 0, 1], n: 10, edge: 0.32 }), p.pipe([[-22, 63, 207, 16, 6], [-21, 61, 218, 12, 5], [-19, 61, 229, 8, 4], [-18, 64, 232, 6, 3]], fur2, { axis: [0, 0, 1], n: 10, edge: 1 }), p;
}
function leg2(o, fur2, front2, s) {
  let p = new Part(1.08, pawInk);
  front2 ? (p.pipe(
    [
      [s * 30, 119, 79, 3, 5],
      [s * 34, 111, 80, 16, 24],
      [s * 38, 102, 82, 23, 33],
      [s * 42, 94, 83, 26, 40],
      [s * 48, 83, 83, 33, 44],
      [s * 54, 66, 85, 34, 42],
      [s * 59, 47, 88, 32, 37],
      [s * 61, 34, 94, 28, 31],
      [s * 63, 23, 103, 23, 26],
      [s * 68, 16, 115, 18, 21],
      [s * 79, 13, 132, 15, 18],
      [s * 85, 12, 141, 16, 15],
      [s * 90, 12, 150, 16, 12],
      [s * 90, 12, 156, 13, 9]
    ],
    fur2,
    { u: [0, 0, 1], n: 18, warp: (pt, j, k, a) => {
      (j === 7 || j === 8) && (pt.x += Math.cos(a * 9) * 2);
    } }
  ), s > 0 && p.pipe([[s * 83, 25, 137, 0.2], [s * 83, 29, 123, 1.4], [s * 82, 31, 117, 1.6], [s * 78, 35, 106, 0.2]], o.scar ?? 5185064, { n: 7, edge: 0.18 })) : (p.pipe(
    [
      [s * 41, 117, -89, 25, 36],
      [s * 45, 94, -86, 34, 49],
      [s * 47, 73, -82, 37, 48],
      [s * 50, 52, -78, 39, 46],
      [s * 55, 33, -76, 36, 39],
      [s * 57, 23, -79, 30, 33],
      [s * 59, 17, -96, 21, 24],
      [s * 62, 14, -111, 18, 21],
      [s * 65, 12, -116, 15, 17]
    ],
    fur2,
    { axis: [0, -1, 0], n: 20 }
  ), p.pipe([
    [s * 59, 14, -121, 11, 12],
    [s * 65, 16, -116, 14, 14],
    [s * 71, 16, -106, 15, 16],
    [s * 77, 14, -95, 14, 14],
    [s * 80, 12, -82, 16, 11],
    [s * 79, 10, -75, 13, 8]
  ], fur2, { axis: [0, 0, 1], n: 16 }), p.pipe([[s * 74, 28, -108, 0.1], [s * 79, 27, -102, 1.25], [s * 83, 24, -91, 0.25]], o.scar ?? 6432042, { n: 7, edge: 0.09 }), p.pipe([[s * 72, 28, -97, 0.15], [s * 80, 27, -101, 1.25], [s * 85, 24, -105, 0.3]], o.scar ?? 6432042, { n: 7, edge: 0.1 }));
  for (let k of [-1.5, -0.5, 0.5, 1.5]) {
    let x = s * (front2 ? 90 : 81) + k * 6.2, z = (front2 ? 154 : -76) - Math.abs(k) * 1.4;
    p.pipe(
      [[x, 12, z, 3.45], [x, 10, z + 6.2, 3.4], [x + 0.2 * k, 6, z + 10.7, 1.8], [x + 0.36 * k, 2.7, z + 12.1, 0.32]],
      o.claws ?? 1905945,
      { edge: 0.4, n: 7 }
    );
  }
  return p;
}
function createBear(o = {}) {
  let root = group2("Polar bear");
  root.userData.kind = "bear", root.userData.height = 170, root.scale.setScalar(o.scale ?? 1);
  let mat = surface("Bear • snow pelt"), fur2 = whiteFur(o), stance = group2("Footwork", root), hips = group2("Rise", stance, [0, 55, -94]), body2 = group2("Spine", hips, [0, -55, 94]), neck = group2("Neck", body2, [0, 85, 110]);
  head(o, fur2).mesh("Snout & ears", neck, mat, [0, -85, -110]), torso(o, fur2).mesh("Torso", body2, mat);
  let paws = [];
  for (let s of [-1, 1]) for (let front2 of [!0, !1]) {
    let name = (front2 ? "Forepaw" : "Hindpaw") + (s < 0 ? ".R" : ".L"), center = [s * (front2 ? 48 : 45), front2 ? 77 : 92, front2 ? 80 : -78], bone = group2(name, front2 ? body2 : stance, center), stretch = group2("Reach", bone), axis = group2("Wrist", stretch);
    if (front2) {
      let direction = new THREE.Vector3(57 * s, -68, 77).normalize();
      stretch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction), axis.quaternion.copy(stretch.quaternion).invert();
    }
    leg2(o, fur2, front2, s).mesh("Claws", axis, mat, center.map((i) => -i)), paws.push({ bone, stretch, front: front2, s });
  }
  let shadow = group2("Contact", root), blendContact = o.shadow !== !1 && contact(shadow, "b");
  o.shadow !== !1 && !blendContact && (halo(shadow, "Warm ground", 12410944, 494, 716, 0.47, [4, 0.3, 63]), halo(shadow, "Warm earth", 12937785, 352, 575, 0.48, [-10, 0.34, 75]), halo(shadow, "Shoulder shade", 3425376, 208, 365, 0.41, [-27, 0.49, -10], -0.06, 0.64), halo(shadow, "Body shade", 4924968, 201, 354, 0.67, [0, 0.54, 10], 0, 0.52), halo(shadow, "Muzzle shade", 5189160, 93, 203, 0.55, [-34, 0.57, 142], 0.02, 0.58), halo(shadow, "Paw shade", 3875109, 76, 131, 0.39, [63, 0.61, 98], 0.33, 0.48)), root.parts = { stance, hips, body: body2, neck, paws, shadow, material: mat };
  let detail;
  return root.pose = ({ time = 0, phase: phase3 = time * 4, walk = 0, bend: bend2 = 0, swipe = 0, tuck = 0, lift = 0, nod = 0, hit = 0, rise = 0, reach = 0, extend = 0, motion: motion2 = null, counter: counter2 = 0, guard = 0 } = {}) => {
    let breath = Math.sin(time * 2.75) * 0.32;
    stance.position.set(0, 0, 0), stance.rotation.y = 0, neck.position.z = 110, hips.rotation.y = hips.rotation.z = 0;
    for (let paw of paws) paw.stretch.scale.y = 1;
    hips.rotation.x = -1.06 * rise, body2.position.y = -55 + 1.15 * breath + 4 * bend2, body2.position.z = 94 + 18 * reach, body2.rotation.y = bend2 * 0.15, body2.rotation.x = 0.024 * breath - 0.046 * lift + 0.027 * nod, neck.rotation.y = 0.69 * bend2 + 0.095 * swipe, neck.rotation.x = 0.38 * nod + 0.29 * bend2 - 0.31 * lift + 0.022 * breath + 0.42 * rise, neck.rotation.z = 0.1 * swipe;
    for (let { bone, front: front2, s } of paws)
      front2 || bone.position.set(45 * s, 92, -78), bone.rotation.x = (front2 ? 1 : -1) * s * Math.sin(phase3) * walk * 0.32, bone.rotation.y = 0, bone.rotation.z = 0, front2 && s > 0 ? (bone.rotation.x += 0.69 * tuck - 0.39 * lift - 0.27 * swipe + 0.64 * rise, bone.position.set(48, 77 + 23 * tuck, 80), bone.rotation.y = 0.84 * bend2 - 0.87 * swipe, bone.rotation.z = -0.17 * tuck) : front2 && s < 0 && (bone.position.set(-48, 77, 80), bone.rotation.y = 0.4 * bend2, bone.rotation.x += 0.29 * tuck + 0.88 * rise);
    if (motion2) {
      let [dx, dz, theta, arch, side, roll, nx, ny, nz, px, py, pz, length, hind2, reachHead] = motion2, yaw = -68 * Math.PI / 180;
      stance.position.set(dx * Math.cos(yaw) - dz * Math.sin(yaw), 0, dx * Math.sin(yaw) + dz * Math.cos(yaw)), stance.rotation.y = theta, hips.rotation.set(arch - rise * 1.06, side, roll), body2.rotation.set(0, 0, 0), body2.position.set(0, -55, 94), neck.rotation.set(nx + 0.42 * rise, ny, nz), neck.position.z = 110 + reachHead;
      for (let { bone, stretch, front: front2, s } of paws)
        if (front2 && s > 0) {
          let fold = sat2((px - 0.26) / 0.48);
          bone.rotation.set(Math.min(px, 0.47) + 0.6 * rise, py * (1 - 0.51 * fold), pz * (1 - 0.53 * fold)), bone.position.set(48 - 23 * fold, 77 - 10 * fold, 80 - 11 * fold), stretch.scale.y = 1 + length;
        } else if (front2) {
          let arc2 = Math.abs(counter2);
          if (bone.position.set(-31 + 46 * arc2, 66 + 6 * rise, 66 + 36 * arc2), bone.rotation.set(0.35 + 0.47 * rise - 0.84 * arc2, 0.22 + arc2 * (counter2 > 0 ? 2.36 : 0.53), 0.07 - 0.42 * arc2), stretch.scale.y = 0.83 + 0.49 * arc2, guard > 0) {
            let raised = new THREE.Quaternion().setFromUnitVectors(
              new THREE.Vector3(-42, -65, 74).normalize(),
              new THREE.Vector3(-83, 92, -9).normalize()
            );
            bone.quaternion.slerp(raised, guard), stretch.scale.y += 0.44 * guard;
          }
        } else s > 0 && (bone.rotation.y = hind2);
    }
    return blendContact && blendContact({ rise, bend: bend2, tuck, nod, swipe, extend, motion: motion2 }), detail?.({ motion: motion2, bend: bend2, lift, swipe, tuck, nod, rise, hit, walk }), hitMaterial(mat, sat2(hit)), root;
  }, root.pose(), fitPelt(root, "b", o), detail = finishPelt(root, o), root.pose(), root.traverse((n) => {
    n.isMesh && !n.material.transparent && (n.restCoat = n.geometry.clone());
  }), root;
}

// actors/mammoth.js


// actors/rear.js
function applyRear(m, q) {
  let { rise, skull, tusks, sockets, trunk, tip, legs } = m.parts;
  rise.pivot.rotation.x += q[0], rise.pivot.rotation.y = q[1], skull.pivot.rotation.x += q[2], skull.pivot.rotation.y += q[3], skull.pivot.rotation.z += q[4], skull.pivot.position.y += q[5], tusks.pivot.rotation.x += q[6], tusks.pivot.rotation.y += q[7], tusks.pivot.rotation.z += q[8], tusks.pivot.scale.x += q[9];
  for (let i = 0; i < 2; i++) {
    let k = 10 + 3 * i;
    sockets[i].rotation.x += q[k], sockets[i].rotation.y += q[k + 1], sockets[i].rotation.z += q[k + 2];
  }
  trunk.pivot.rotation.x += q[16], trunk.pivot.rotation.y += q[17], trunk.pivot.rotation.z += q[18], tip.pivot.rotation.x += q[19], tip.pivot.rotation.z += q[20];
  for (let { front: front2, s, pivot } of legs) front2 && (pivot.rotation.x += q[21] + s * q[22], pivot.rotation.z += q[23] * s);
}

// actors/winter-mane.js


// actors/north-shape.js


// actors/winter-dye.json
var winter_dye_default = /* @__PURE__ */ campTable("actors/winter-dye.json");

// actors/winter-light.js
function tintRings(g, weld, parts, amount2) {
  let { color: color3 } = g.attributes;
  for (let [name, start, count] of parts) {
    let rows = winter_dye_default[name];
    if (!rows) continue;
    let end = start + count * rows.length, gain = [];
    for (let j = 0; j < rows.length; j++) {
      let set = rows[j];
      for (let k = 0; k < count; k++) {
        let phase3 = k * 2 * Math.PI / count, v2 = [...set[0]];
        for (let m = 1; m < set.length; m += 2) {
          let a = phase3 * (m + 1) * 0.5, t = Math.cos(a), u = Math.sin(a);
          for (let h = 0; h < 3; h++) v2[h] += t * set[m][h] + u * set[m + 1][h];
        }
        gain.push(v2.map((x) => Math.exp(amount2 * Math.max(-0.45, Math.min(0.48, x)))));
      }
    }
    for (let i = 0; i < weld.length; i++) {
      let j = weld[i];
      if (j < start || j >= end) continue;
      let [r, g2, b] = gain[j - start];
      color3.setXYZ(i, color3.getX(i) * r, color3.getY(i) * g2, color3.getZ(i) * b);
    }
  }
}
var coats = /* @__PURE__ */ new WeakMap(), winterOriginal = (m) => coats.get(m)?.source;
function winterPaint(model, o) {
  let { material, snout, enamel } = model.parts, paints = [];
  if (!o.texture || o.texture === !0) for (let m of [material, snout, enamel]) {
    let tex = m.map, image = tex?.image;
    if (!tex || tex.name !== "actors/mammoth-fur.png") continue;
    let state = coat(m, image, m === snout ? 1 : m === enamel ? 2 : 0);
    paints.push((a) => {
      state.lift = 0.98 * a, state.strength.value = m.map === tex && m.map.image === image ? state.lift : 0;
    });
  }
  return (a) => {
    for (let p of paints) p(a);
  };
}
function coat(m, source, region) {
  let key = m.customProgramCacheKey(), compile = m.onBeforeCompile, strength = { value: 0 };
  m.customProgramCacheKey = () => key + "-winter-albedo-v1", m.onBeforeCompile = function(shader, ...args) {
    compile.call(this, shader, ...args), shader.uniforms.winterDiffuse = strength, shader.uniforms.winterRegion = { value: region }, shader.vertexShader = `varying vec3 woolPosition;
` + shader.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
 woolPosition=position;`), shader.fragmentShader = `uniform float winterDiffuse,winterRegion;varying vec3 woolPosition;
` + shader.fragmentShader.replace("#include <map_fragment>", `
#ifdef USE_MAP
  vec4 wool=texture2D(map,vMapUv);
  vec2 px=vec2(vMapUv.x,1.-vMapUv.y)*vec2(512.,560.);
  float head=(px.x>282. && px.x<442. && px.y<420.)?1.:0.;
  float muzzle=((px.x<211.&&px.y>264.)||(px.x>442.&&px.y>247.))?1.:0.;
  wool.rgb=mix(wool.rgb,vec3(1.),max(head,muzzle)*winterDiffuse);
  if(winterDiffuse>.001){
    // At grazing angles the dark undercoat shows through. The upper trunk
    // also has a short, wavy change of pile just above its narrow bend.
    float viewCos=abs(dot(normalize(vViewPosition),normalize(vNormal)));
    float edge=1.-smoothstep(.045,.238,viewCos);
    float nap=0.;
    vec3 p=woolPosition;
    if(winterRegion>.5&&winterRegion<1.5){
      float seam=p.y-108.-1.8*sin(.53*p.x+.29*p.z)-1.6*cos(.25*p.x-.16*p.z);
      float tuft=.76+.24*sin(.64*p.x+.13*p.z);
      nap+=.28*tuft*(1.-smoothstep(.43,1.64,abs(seam)));
      nap+=.086*tuft*(1.-smoothstep(.37,1.16,abs(seam-47.)));
      float crease=p.y-36.+.051*(p.x+29.)*(p.x+29.)+.22*(p.z-250.);
      nap+=.38*smoothstep(227.,246.,p.z)*(1.-smoothstep(.4,2.45,abs(crease)));
    }
    if(winterRegion>1.5){
      // Shallow grooves run along the grain of the carved roots.
      float ridge=smoothstep(83.,112.,p.y)*smoothstep(157.,185.,p.z);
      float line=p.y+.48*abs(p.x)-.21*p.z+2.8*sin(.23*p.x);
      float cut=abs(sin(.225*line+.8));
      float tooth=smoothstep(.25,.91,.5+.5*sin(.24*p.x-.072*p.z));
      nap+=.38*tooth*ridge*(1.-smoothstep(.1,.48,cut));
    }
    if(winterRegion<.5){
      float y=p.y-240.-.17*(p.z-180.)-.4*sin(.67*p.x)+1.9*cos(.52*p.x);
      nap+=.31*(1.-smoothstep(.53,1.72,abs(y)))*smoothstep(172.,181.,p.z);
      edge*=1.13;
    }
    wool.rgb*=1.-winterDiffuse*min(.64,.28*edge+nap);
  }
  diffuseColor*=wool;
#endif`);
  };
  let state = { source, region, strength, lift: 0 };
  return coats.set(m, state), state;
}

// actors/north-shape.js
var bindShapes = /* @__PURE__ */ new WeakMap();
function neutralShape(mesh2) {
  return bindShapes.has(mesh2) || bindShapes.set(mesh2, mesh2.geometry), bindShapes.get(mesh2);
}

// actors/crowd.js


// actors/queue.json
var queue_default = /* @__PURE__ */ campTable("actors/queue.json");

// actors/depart.json
var depart_default = /* @__PURE__ */ campTable("actors/depart.json");

// actors/stride.js
function applyStride(model, values) {
  let { arms, legs, head: head2, bob } = model.parts, q = values;
  bob.rotation.set(q[0], q[1], q[2]), bob.position.x += q[3], bob.position.y += q[4], bob.position.z += q[5], head2.rotation.x += q[6], head2.rotation.y -= q[1] * 0.75;
  for (let i = 0; i < 2; i++) {
    let a = arms[i], b = legs[i], j = 7 + 10 * i;
    a.rotation.x += q[j], a.rotation.y += q[j + 1], a.rotation.z += q[j + 2], a.position.y += q[j + 3], b.rotation.x += q[j + 4], b.rotation.y += q[j + 5], b.rotation.z += q[j + 6], b.position.x += q[j + 7], b.position.y += q[j + 8], b.position.z = q[j + 9];
  }
}

// actors/parka.js
function applyParka(model, q) {
  if (applyStride(model, q), q.length <= 27) return;
  let { head: head2, torso: torso2, arms, legs } = model.parts;
  head2.rotation.y += q[27], head2.rotation.z += q[28], head2.position.x += q[29], head2.position.y += q[30], head2.position.z += q[31], torso2.rotation.y += q[32], torso2.rotation.z += q[33], torso2.position.x += q[34], torso2.position.y += q[35];
  for (let [i, part2] of [head2, torso2, ...arms, ...legs].entries()) {
    let j = 36 + 3 * i;
    part2.scale.x *= 1 + q[j], part2.scale.y *= 1 + q[j + 1], part2.scale.z *= 1 + q[j + 2];
  }
  for (let i of [0, 1])
    arms[i].position.x += q[54 + i * 2], arms[i].position.z += q[55 + i * 2];
}
function preserve(model) {
  let { head: head2, torso: torso2, arms, legs } = model.parts, original = [head2, torso2, ...arms, ...legs].map((n) => [n, n.position.clone(), n.quaternion.clone(), n.scale.clone()]);
  return () => {
    for (let [n, p, r, s] of original)
      n.position.copy(p), n.quaternion.copy(r), n.scale.copy(s);
  };
}

// actors/exit-cut.js


// actors/exit-cut.json
var exit_cut_default = /* @__PURE__ */ campTable("actors/exit-cut.json");

// actors/exit-cut.js
function preparePiece(mesh2, id, map) {
  let g = mesh2.geometry, { position: p, normal: n, color: c } = g.attributes, m = exit_cut_default.bind[id], count = p.count, s = id === 2 ? 1 : -1, front2 = [];
  for (let i = 0; i < count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (id === 2 || id === 3) {
      let mitten = THREE.MathUtils.clamp((-y - 49) / 18, 0, 1), upper = THREE.MathUtils.clamp((y + 54) / 7, 0, 1) * THREE.MathUtils.clamp((6 - y) / 19, 0, 1), tip = mitten * mitten;
      x = x * (1 + 0.025 * upper + 0.035 * mitten - 0.28 * tip) + s * tip * 2.35, y += Math.max(0, -y - 24) * 0.11 - Math.max(0, -y - 54) * 0.72, z += 2 * tip;
    } else if (id > 3) {
      let top = THREE.MathUtils.clamp((y + 5) / 10, 0, 1);
      x *= 1 + 0.2 * top, y += 13 * top, z *= 1 + 0.16 * top;
    }
    p.setXYZ(i, x, y, z), map && front2.push([m[0] * x + m[1] * y + m[2] * z + m[3] + 512, m[4] * x + m[5] * y + m[6] * z + m[7]]);
  }
  if (p.needsUpdate = !0, map) {
    let vertex = function(i, exposed) {
      let key = exposed ? i + count : i;
      if (unique.has(key)) return unique.get(key);
      let j = positions.length / 3;
      positions.push(p.getX(i), p.getY(i), p.getZ(i)), normals.push(n.getX(i), n.getY(i), n.getZ(i));
      let gain = exposed ? 1.48 : 1;
      rgb.push(c.getX(i) * gain, c.getY(i) * gain, c.getZ(i) * gain);
      let [x, y] = exposed ? front2[i] : [16, 16];
      return uv.push(x / 1024, 1 - y / 384), unique.set(key, j), j;
    };
    mesh2.material.map = map;
    let unique = /* @__PURE__ */ new Map(), positions = [], normals = [], rgb = [], uv = [], faces = [], index = g.index.array;
    for (let q = 0; q < index.length; q += 3) {
      let i = index[q], j = index[q + 1], k = index[q + 2], [x, y] = front2[i], [u, v2] = front2[j], [a, b] = front2[k], exposed = (u - x) * (b - y) < (a - x) * (v2 - y) && c.getX(i) + c.getY(i) + c.getZ(i) >= 0.084;
      faces.push(vertex(i, exposed), vertex(j, exposed), vertex(k, exposed));
    }
    g.setIndex(faces);
    for (let [name, data, size] of [["position", positions, 3], ["normal", normals, 3], ["color", rgb, 3], ["uv", uv, 2]])
      g.setAttribute(name, new THREE.Float32BufferAttribute(data, size));
  }
  transferPigment(mesh2, customer_pigment_default.customerExit, "customer"), g.computeBoundingBox(), g.computeBoundingSphere();
}
function fitExit(model, map) {
  let { torso: torso2, head: head2, arms, legs } = model.parts, parts = [torso2, head2, ...arms, ...legs];
  parts.forEach((part2, i) => preparePiece(part2, i, map));
  let delta = new THREE.Vector3(), q = new THREE.Quaternion();
  return (phase3) => {
    let binds = exit_cut_default.motion[phase3];
    for (let i = 0; i < parts.length; i++) {
      let part2 = parts[i], bind = binds[i];
      delta.fromArray(bind).multiply(part2.scale).applyQuaternion(part2.quaternion), part2.position.add(delta), part2.quaternion.multiply(q.fromArray(bind, 3).normalize()), part2.scale.multiply(delta.fromArray(bind, 7));
    }
  };
}

// actors/crowd.js
var tick = (frame) => Math.max(0, Math.floor(frame / 6) * 3 + (frame % 6 >= 5 ? 2 : frame % 6 >= 2 ? 1 : frame % 6 >= 1 ? 0 : -1));
var departures = [
  443,
  475,
  1055,
  1087,
  1118,
  1153,
  1187,
  1219,
  1802,
  1837,
  1871,
  1904,
  1939,
  1970,
  2003,
  3032,
  3065,
  3098,
  3133,
  3167,
  3199,
  3232,
  3265,
  3299,
  3332,
  3367,
  3401,
  3433,
  3469,
  3500,
  3535,
  3566,
  3599,
  3632,
  3665,
  3709,
  3745,
  3787,
  3824,
  3871,
  3910
].map(tick);
function createLeavingCustomer(skin = {}) {
  let source = createCustomer({ ...skin, shadow: !1 }), coat3 = source.parts.torso.material.map;
  source.traverse((n) => {
    n.isMesh && n.geometry.dispose();
  }), source.parts.torso.material.dispose();
  let model = createCustomer({ ...skin, texture: !1, fit: !1, shadow: !1 }), settle = preserve(model), bind = fitExit(model, coat3);
  return model.name = "Customer leaving", model.stepPose = (phase3) => {
    settle(), model.pose({ phase: phase3 }), applyParka(model, depart_default[phase3]), model.parts.head.rotation.y += phase3 >= 12 ? 0.27 : -0.205, bind(phase3), model.parts.rig.rotation.y = phase3 >= 12 ? radians(-81) : 0;
  }, model.stepPose(0), model;
}

// actors/winter-contact.js


// actors/winter-joints.json
var winter_joints_default = /* @__PURE__ */ campTable("actors/winter-joints.json");

// actors/winter-contact.js
function addPose(n, c, j) {
  n.rotation.x += c[j], n.rotation.y += c[j + 1], n.rotation.z += c[j + 2];
}
function adjustWinter(model, c, planes) {
  let { skull, trunk, tip, sockets, legs, material, enamel, snout, paws, shadow } = model.parts;
  addPose(skull.pivot, c, 0), skull.pivot.position.x += c[3], skull.pivot.position.y += c[4], skull.pivot.position.z += c[5], addPose(trunk.pivot, c, 6), tip.pivot.rotation.x += c[9], tip.pivot.rotation.z += c[10], tip.pivot.scale.y *= 1 + c[11], tip.pivot.scale.z *= 1 + c[12];
  for (let i = 0; i < 2; i++) {
    let j = 13 + 6 * i, s = sockets[i];
    addPose(s, c, j), s.position.x += c[j + 3], s.position.y += c[j + 4], s.position.z += c[j + 5], addPose(legs[i * 2].pivot, c, 25 + 3 * i);
  }
  [material, enamel, snout, paws].forEach((q, i) => q.color.multiplyScalar(1 + c[31 + i]));
  for (let i = 0; i < planes.length; i++) {
    let m = planes[i], j = 35 + 6 * i;
    m.material.opacity = Math.min(0.99, Math.max(0, m.material.opacity + c[j])), m.position.x += c[j + 1], m.position.z += c[j + 2], m.scale.x += c[j + 3], m.scale.z += c[j + 4], m.rotation.y += c[j + 5];
  }
  for (let n of shadow.children) ["raised-ivory", "Right tusk contact", "Left tusk contact"].includes(n.name) && (n.material.opacity = Math.min(1.25, Math.max(0, n.material.opacity + c[65])), n.position.x += c[66], n.position.z += c[67]);
  trunk.pivot.scale.x *= 1 + c[68], trunk.pivot.scale.z *= 1 + c[69];
}
function sample(c, t) {
  let i = 1;
  for (; i < c.length - 1 && t > c[i][0]; ) i++;
  let [a, A] = c[i - 1], [b, B] = c[i], v2 = sat2((t - a) / (b - a));
  return A.map((x, j) => mix3(x, B[j], v2));
}
function winterContact(model) {
  let { shadow, tip, sockets } = model.parts, old = shadow.children.find((v2) => v2.name === "raised-ivory"), planes = [];
  if (old)
    for (let [name, color3, w, d] of [
      ["Carved ivory.R", 4400940, 77, 82],
      ["Carved ivory.L", 4740981, 83, 86],
      ["Nose", 5785442, 46, 109],
      ["Curve.R", 4400940, 113, 48],
      ["Curve.L", 4740981, 97, 54]
    ]) {
      let s = halo(shadow, name + " penumbra", color3, w, d, 0, [0, 0.69, 0], 0, 0.55);
      s.renderOrder = 4, s.visible = !1, planes.push(s);
    }
  let ground = (root, x, y, z) => {
    let v2 = shadow.worldToLocal(root.localToWorld(new THREE.Vector3(x, y, z)));
    return [v2.x + 0.238 * v2.y, v2.z - 0.772 * v2.y];
  }, apply = (i, x, z, a, alpha) => {
    let s = planes[i];
    s.position.set(x, 0.69, z), s.rotation.y = a, s.scale.set(1, 1, 1), s.visible = alpha > 7e-3, s.material.opacity = alpha;
  }, update = (pose, t, finale) => {
    if (!pose) {
      for (let v2 of planes)
        v2.visible = !1, v2.material.opacity = 0, v2.rotation.y = 0, v2.scale.set(1, 1, 1);
      return;
    }
    if (old && t > 0 && pose.roar) {
      let lift = pose.roar, [lx, lz] = ground(sockets[0].children[0], -93, 60, 321), [rx, rz] = ground(sockets[1].children[0], 82, 55, 331), [nx, nz] = ground(tip.base, -28, 29, 249), close = 0.37 + 0.63 * sat2(1 - Math.abs(t - 46) / 19), shaft = lift * sat2(1 - Math.abs(t - 52) / 31);
      for (let layer of shadow.children) ["raised-ivory", "Right tusk contact", "Left tusk contact"].includes(layer.name) && (layer.material.opacity *= 1 - 0.673 * lift);
      apply(0, lx, lz, 0.18, 0.622 * lift), apply(1, rx, rz, 0.12, 0.6 * lift), apply(2, nx, nz - 28, -0.18, 0.67 * shaft), apply(3, lx + 35, lz - 20, 0.41, 0.59 * lift), apply(4, rx - 30, rz - 21, -0.61, 0.47 * lift * close);
    }
    let clip = t <= 0 || t >= 88 ? winter_joints_default.return : finale ? winter_joints_default.finale : winter_joints_default.roar;
    adjustWinter(model, sample(clip, t), planes);
  };
  return update.bindWinter = () => planes.forEach((p, i) => {
    p.material.opacity = [0.58, 0.52, 0.55, 0.43, 0.32][i];
  }), update;
}

// actors/shaft.json
var shaft_default = /* @__PURE__ */ campTable("actors/shaft.json");

// actors/winter-mane.js
var V2 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), smooth4 = (x) => (x = sat2(x), x * x * (3 - 2 * x)), blend = (a, b, t) => a.map((q, j) => mix3(q, b[j], t)), starts = [307, 889, 1397, 1850, 3080, 3629].map(tick), ribs = [1, 1, 2, 2, 3, 3, 4, 4, 11, 12, 13, 14];
function phaseAt(f) {
  let k = tick(f);
  for (let start of starts) {
    let t = 2 * (k - start);
    if (t >= -112 && t <= 132) return t;
  }
  return null;
}
function lookup(list, t) {
  let i = 1;
  for (; i < list.length - 1 && t > list[i][0]; ) i++;
  let [a, A] = list[i - 1], [b, B] = list[i], w = sat2((t - a) / (b - a));
  return A.map((p, k) => blend(p, B[k], w));
}
function piece(mesh2) {
  let source = neutralShape(mesh2), { position: p, color: paint3 } = source.attributes, owned = new WeakSet([source]), last = null, live = null, bank = null, start = (key) => mesh2.geometry !== source ? null : bank?.has(key) ? (mesh2.geometry = bank.get(key), null) : !bank && key === last && live ? (mesh2.geometry = live, null) : ((!live || bank) && (live = source.clone(), live.index = source.index, source.attributes.uv && (live.attributes.uv = source.attributes.uv), owned.add(live), bank?.set(key, live)), live.attributes.color.array.set(source.attributes.color.array), last = key, live), retain = () => {
    bank ?? (bank = /* @__PURE__ */ new Map());
  }, map = /* @__PURE__ */ new Map(), weld = new Uint16Array(p.count), pairs = [];
  for (let i = 0; i < p.count; i++) {
    let key = p.getX(i) + "," + p.getY(i) + "," + p.getZ(i);
    map.has(key) || map.set(key, i);
    let n = weld[i] = map.get(key);
    i !== n && pairs.push(3 * i, 3 * n);
  }
  let edges = [], outline3 = (i, b, pen2) => edges.push(i * 3, b * 3, pen2);
  function complete(g) {
    g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = !0, g.computeVertexNormals();
    let n = g.attributes.normal.array;
    for (let i = 0; i < pairs.length; i += 2) {
      let a = pairs[i], b = pairs[i + 1];
      n[b] += n[a], n[b + 1] += n[a + 1], n[b + 2] += n[a + 2];
    }
    for (let i = 0; i < pairs.length; i += 2) {
      let a = pairs[i], b = pairs[i + 1];
      n[a] = n[b], n[a + 1] = n[b + 1], n[a + 2] = n[b + 2];
    }
    g.normalizeNormals();
    let point2 = g.attributes.position.array;
    for (let i = 0; i < edges.length; i += 3) {
      let dst = edges[i], src = edges[i + 1], width = edges[i + 2];
      for (let q = 0; q < 3; q++)
        point2[dst + q] = point2[src + q] + width * n[src + q], n[dst + q] = -n[src + q];
    }
    edges.length = 0, g.computeBoundingSphere();
  }
  let stock = mesh2.material.map, photo = stock?.image, lit = () => !!stock && stock.name === "actors/mammoth-fur.png" && (mesh2.material.map === stock ? stock.image === photo : winterOriginal(mesh2.material) === photo), at3 = (k) => V2().fromBufferAttribute(p, k);
  function centers(j0, N, M) {
    return Array.from({ length: N }, (_, i) => {
      let v2 = V2();
      for (let k = 0; k < M; k++) v2.add(at3(j0 + i * M + k));
      return v2.multiplyScalar(1 / M);
    });
  }
  return { lit, outline: outline3, mesh: mesh2, paint: paint3, source, weld, at: at3, centers, complete, start, retain, owned };
}
function bend(lines, deltas) {
  let middle = lines.map((v2, i) => v2.clone().add(deltas[i])), tangent = (list, i) => list[Math.min(list.length - 1, i + 1)].clone().sub(list[Math.max(i - 1, 0)]).normalize();
  return lines.map((o, i) => {
    let q = new THREE.Quaternion().setFromUnitVectors(tangent(lines, i), tangent(middle, i));
    return [o, middle[i], new THREE.Quaternion().slerp(q, 0.66)];
  });
}
function centerShift(t) {
  let base = lookup(shaft_default.curve, t), fade = Math.min(smooth4((t + 92) / 23), smooth4((132 - t) / 24));
  return base.map((a) => V2(...a).multiplyScalar(fade));
}
function proboscis(main, end, tip) {
  let lines = main.centers(0, 11, 28), extension = end.centers(0, 7, 16), xform = new THREE.Matrix3(), inverse = new THREE.Matrix4();
  return (t, pose) => {
    tip.pivot.updateMatrix(), tip.base.updateMatrix(), xform.setFromMatrix4(inverse.multiplyMatrices(tip.pivot.matrix, tip.base.matrix).invert());
    let offsets = centerShift(t), a = t > 0 ? pose.roar : 0, curve2 = 0.36 * a * smooth4((pose.turn - 0.03) / 0.91);
    if (a) for (let i = 0; i < 11; i++)
      offsets[i].x += a * [10, 3, -3, -1, 2, 4, 2, 1, -1, -3, -6][i], offsets[i].y += a * [-11, -4, 1, 2, 3, -1, -4, -11, -16, -24, -27][i], offsets[i].z += a * [1, 2, 2, 1, 1, 2, 2, 3, 4, -4, -14][i];
    for (let i = 11; i < 18; i++) offsets[i].x += a * [0, -1, -1, 1, 3, 4, 5][i - 11] - curve2 * [0, 1, 3, 4, 4, 3, 2][i - 11];
    let sections = bend(lines, offsets), lower = bend(extension, offsets.slice(11).map((d) => d.applyMatrix3(xform)));
    for (let part2 of [main, end]) {
      let top = part2 === main, key = [t, a, curve2, part2.lit() ? 1 : 0];
      top || key.push(...xform.elements);
      let g = part2.start(key.join("/"));
      if (!g) continue;
      let { position: p, color: c } = g.attributes, { weld, paint: paint3, at: at3 } = part2, lit = part2.lit();
      for (let i = 0; i < weld.length; i++) {
        let k = weld[i], edge = -1, r = 0;
        top ? (r = Math.floor(k % 308 / 28), k >= 308 && (edge = k - 308)) : k < 224 ? (r = Math.floor(k % 112 / 16), k >= 112 && (edge = k - 112)) : (r = 6, k >= 394 && k < 564 && (edge = k - 170), k >= 564 && (k - 564) % 126 >= 63 && (edge = k - 63));
        let base = edge < 0 ? k : edge, [o, m, q] = (top ? sections : lower)[r], d = at3(base).sub(o), pen2 = 1.17, shade3, weight = 0;
        if (top) {
          let w2 = [0.88, 0.84, 0.941, 1.069, 1.129, 1.158, 1.146, 1.04, 0.918, 0.72, 0.51][r];
          d.x *= mix3(1, w2, a) * (1 - curve2 * [0.05, 0.092, 0.142, 0.137, 0.096, 0.068, 0.041, 0.018, 0.01, 0, 0][r]), d.z *= mix3(1, r < 7 ? w2 + 0.046 : [1.12, 1, 0.8, 0.61][r - 7], a) * (1 - 0.05 * curve2), (r === 2 || r === 3) && (d.x += a * 1.75 * Math.sin(k % 28 * Math.PI / 14));
          let fold = Math.sin(k % 28 * Math.PI * 5 / 7 + 0.7);
          (r === 1 || r === 4 || r === 7) && (d.y += a * fold * (r === 4 ? 2.5 : 1.05));
          let occluded = sat2(0.5 + 0.51 * (d.x / 29) - 0.32 * (d.z / 31)), root = smooth4((r - 6) * 0.3), t2 = 0.5 + 0.5 * Math.cos(k % 28 * Math.PI / 14 + 0.35), v2 = [0.879, 0.885, 0.87, 1.168, 1.132, 1.087, 1.037, 1.026, 1.032, 0.83, 0.63][r] - 0.05 * root - 0.188 * occluded + 0.027 * fold - 0.083 * smooth4((r - 3) / 2) * t2;
          shade3 = [v2 * 0.955, v2 * 0.985, v2 * 1.064], weight = lit ? a : 0, pen2 = 1.23;
        } else {
          d.x *= mix3(1, k < 224 ? 1.083 : 0.91, a), d.z *= mix3(1, k < 224 ? 1.02 : 0.95, a), k >= 224 && (d.y *= 1 + 0.205 * a, k >= 564 && (d.y += a * 1.35), d.z += a * (k >= 564 ? 4.31 : 2.36)), k < 224 && r === 5 && (d.y += a * 4, d.x *= 1 + 0.114 * a), k < 224 && r === 6 && (d.y += a * 3, d.x *= 1 - 0.074 * a);
          let v2 = k >= 564 ? 0.44 : k >= 224 ? 1.17 : [0.64, 0.698, 0.779, 0.92, 0.94, 0.66, 0.644][r];
          shade3 = [v2 * 0.99, v2 * 0.965, v2 * 1.01], weight = lit ? 0.96 * a : 0, pen2 = k >= 224 ? 1.63 : 1.24;
        }
        d.applyQuaternion(q).add(m), edge >= 0 ? (d.addScaledVector(at3(k).sub(at3(base)).applyQuaternion(q), pen2), a > 3e-3 && part2.outline(i, edge, mix3(1.27, top ? 1.56 : k >= 224 ? 0.96 : 1.28, a)), c.setXYZ(i, 0.014, 0.014, 0.027)) : c.setXYZ(i, mix3(paint3.getX(i), shade3[0], weight), mix3(paint3.getY(i), shade3[1], weight), mix3(paint3.getZ(i), shade3[2], weight)), p.setXYZ(i, d.x, d.y, d.z);
      }
      lit && a && tintRings(g, weld, top ? [["shaft", 0, 28]] : [["snout", 0, 16], ["lip", 224, 17]], 0.84 * a), part2.complete(g), part2.mesh.geometry = g;
    }
  };
}
function forelock(head2) {
  return (pose) => {
    let { at: at3, weld, paint: paint3 } = head2, g = head2.start(pose.roar + (head2.lit() ? 3 : 0));
    if (!g) return;
    let { position: p, color: c } = g.attributes, a = pose.roar, lit = head2.lit();
    for (let i = 0; i < weld.length; i++) {
      let k = weld[i], edge = -1, pen2 = 1.24;
      k >= 425 && k < 850 && (edge = k - 425), k >= 850 && k < 2080 && (k - 850) % 615 >= 165 && (k - 850) % 615 < 330 && (edge = k - 165), k >= 2296 && k < 2512 && (edge = k - 216), k >= 2928 && k < 3344 && (edge = k - 416);
      let base = edge >= 0 ? edge : k, d = at3(base), shade3 = null, w = 0;
      if (k >= 2512 && k < 3344) {
        let r = Math.floor((base - 2512) / 52), angle = (base - 2512) % 52 * Math.PI / 26, baseRadius = [31, 46, 53, 51, 45, 37, 25, 0.62][r], vertical = Math.sin(angle), width = Math.cos(angle), front2 = smooth4((-vertical + 0.3) * 1.2), strength = [0, 0.71, 1, 1, 0.88, 0.62, 0.34, 0][r], wave = Math.cos(11 * angle - 0.83), scallop = strength * (0.045 * wave - 0.019 * Math.cos(22 * angle - 1.66) + 0.038 * Math.sin(6 * angle)), rr = baseRadius * (1 + scallop), h = [-22, -11, -3, 5, 9, 11, 14, 13][r], lobe = front2 * strength * (6 * wave + 3.55 * Math.cos(angle * 5 - 0.7));
        d.x = mix3(d.x, -4 + rr * width + 2 * vertical, a), d.y = mix3(d.y, 241 + rr * vertical * 0.525 + h * 0.76 - lobe * 0.636, a), d.z = mix3(d.z, 165 - rr * vertical * 0.82 + h * 0.65 + lobe * 0.62, a);
        let q = [0.086, 0.066, 0.33, 0.755, 0.785, 0.671, 0.551, 0.659][r] + strength * (0.052 * wave - 0.058 * (1 - front2));
        shade3 = [q * 0.99, q * 1.008, q * 1.075], pen2 = 5.45, w = a;
      } else if (k >= 2080 && k < 2512) {
        let r = Math.floor((base - 2080) / 36), j = (base - 2080) % 36, strength = [1, 0.9, 0.73, 0.37, 0.09, 0][r], angle = j * Math.PI / 18, [cy, rx, rz, cz] = [[33, 23, 16, 156], [66, 42, 36, 166], [118, 49, 32, 164], [112, 65, 48, 171], [157, 59, 44, 159], [183, 53, 52, 148]][r], edgeFall = r === 3 ? 3.6 * Math.sin(8 * angle + 0.52) + 2.1 * Math.sin(5 * angle) : 0;
        d.x = mix3(d.x, -3 + (rx + edgeFall) * Math.cos(angle) - strength * 4, a), d.y = mix3(d.y, cy + strength * (-0.22 * rx * Math.cos(angle) + 3.1 * Math.sin(8 * angle) + 2.8 * Math.sin(5 * angle)) - edgeFall * 0.7, a);
        let retract = r === 3 ? 39 * Math.exp(-Math.pow(d.x / 32, 2)) - 6 * Math.exp(-Math.pow((Math.abs(d.x) - 44) / 14, 2)) : r === 4 ? 18 * Math.exp(-Math.pow(d.x / 34, 2)) : 0;
        d.z = mix3(d.z, cz - (rz + edgeFall) * Math.sin(angle) - retract, a);
        let ear = smooth4((d.x - 6) / 27), q = [0.445, 0.209, 0.105, 0.48, 0.738, 0.593][r] + (r < 3 ? 0.055 : 0.074) * ear - (r > 2 ? 0.11 : 0) * Math.exp(-Math.pow((d.x - 19) / 17, 2));
        shade3 = [q * 0.945, q * 0.97, q * 1.147], w = a, pen2 = 1.27;
      } else if (k >= 850 && k < 2080) {
        let u = (base - 850) % 615, s = base >= 1465 ? 1 : -1, ear = u < 330, eye = u >= 330 && u < 519;
        if (ear ? (d.y += a * (11 - 0.486 * (d.y - 178)), d.x -= a * (2 * s + 0.226 * (d.x - 50 * s)), d.z += a * (8 + 0.11 * (d.z - 126))) : (d.y += a * (eye ? 9 - 0.53 * (d.y - 178) : 7 - 0.29 * (d.y - 187)), d.x += a * s * (eye ? 7 : 4), d.z += a * (eye ? 3 : -11), eye || (d.y -= a * 0.15 * (d.y - 187), d.x -= a * 0.17 * (d.x - 48 * s))), pen2 = 1.65, !eye && paint3.getY(i) > 0.055) {
          let q = ear ? 0.69 : 0.65;
          shade3 = [q, q * 0.97, q * 1.055], w = a * 0.96;
        }
      } else if (edge >= 0) pen2 = 1.62;
      else if (k < 850) {
        let q = 0.699 - 0.462 * (smooth4((d.z - 120) / 54) * smooth4((d.y - 180) / 42));
        shade3 = [q * 0.97, q * 0.98, q * 1.049], w = a * 0.95;
      }
      edge >= 0 ? (d.addScaledVector(at3(k).sub(at3(base)), pen2), a > 3e-3 && head2.outline(i, edge, mix3(k >= 2512 ? 1.14 : 1.15, k >= 2512 ? 1.83 : k >= 2080 ? 1.46 : 1.32, a)), c.setXYZ(i, 0.014, 0.014, 0.026)) : shade3 && lit && c.setXYZ(i, mix3(paint3.getX(i), shade3[0], w), mix3(paint3.getY(i), shade3[1], w), mix3(paint3.getZ(i), shade3[2], w)), p.setXYZ(i, d.x, d.y, d.z);
    }
    lit && a && tintRings(g, weld, [["bib", 2080, 36], ["forelock", 2512, 52], ["brow", 0, 25]], 0.83 * a), head2.complete(g), head2.mesh.geometry = g;
  };
}
function ivory(tusk2, side) {
  let mid = tusk2.centers(0, 17, 16);
  return (pose) => {
    let { at: at3, weld, paint: paint3 } = tusk2, g = tusk2.start(pose.roar + (tusk2.lit() ? 3 : 0));
    if (!g) return;
    let { position: p, color: c } = g.attributes, a = pose.roar, lit = tusk2.lit();
    for (let i = 0; i < weld.length; i++) {
      let k = weld[i], ridge = k >= 544, r = ridge ? ribs[Math.floor((k - 544) / 48)] : Math.floor(k % 272 / 16), edge = ridge ? (k - 544) % 48 >= 24 ? k - 24 : -1 : k >= 272 ? k - 272 : -1, base = edge >= 0 ? edge : k, d = at3(base).sub(mid[r]);
      if (d.multiplyScalar(1 + a * (ridge ? 0.23 : r > 11 ? 0.22 : r < 3 ? 0.055 : 0.119)), d.add(mid[r]), side === 1 && (d.x += a * [1, 2, 2, 3, 5, 6, 6, 5, 4, 4, 4, 3, 2, 2, 3, 4, 7][r], d.y += a * [-8, -7, -4, -3, -1, 1, 1, 0, -1, -2, -4, -5, -5, -2, -1, 0, 1][r]), edge >= 0)
        d.addScaledVector(at3(k).sub(at3(base)), ridge ? 1.46 : 1.21), a > 3e-3 && tusk2.outline(i, edge, mix3(ridge ? 0.7 : 1.33, ridge ? 1.1 : 1.33, a)), c.setXYZ(i, 0.015, 0.015, 0.028);
      else {
        let v2 = ridge ? 0.933 : 0.939 - 0.118 * (1 - smooth4((r - 1) / 5)), w = lit ? a * 0.96 : 0;
        c.setXYZ(i, mix3(paint3.getX(i), v2, w), mix3(paint3.getY(i), v2 * 0.996, w), mix3(paint3.getZ(i), v2 * 1.07, w));
      }
      p.setXYZ(i, d.x, d.y, d.z);
    }
    lit && a && tintRings(g, weld, [[side ? "arcL" : "arcR", 0, 16]], 0.85 * a), tusk2.complete(g), tusk2.mesh.geometry = g;
  };
}
function avoidFloor(model, main, end, ivories, feet) {
  let { trunk, tip, sockets, legs } = model.parts, inv = new THREE.Matrix4(), mat = new THREE.Matrix4();
  function lowest(mesh2) {
    mesh2.updateWorldMatrix(!0, !1);
    let a = mat.multiplyMatrices(inv, mesh2.matrixWorld).elements, p = mesh2.geometry.attributes.position.array, y = 1 / 0;
    for (let j = 0; j < p.length; j += 3) y = Math.min(y, a[1] * p[j] + a[5] * p[j + 1] + a[9] * p[j + 2] + a[13]);
    return y;
  }
  function clear(bend2, measure) {
    if (measure() >= 0.12) return;
    let lo = 0, hi = 1;
    for (let i = 0; i < 10; i++) {
      let m = 0.5 * (lo + hi);
      bend2(m), measure() < 0.16 ? lo = m : hi = m;
    }
    bend2(hi);
  }
  return () => {
    if (model.updateWorldMatrix(!0, !1), inv.copy(model.matrixWorld).invert(), owns(main) && owns(end)) {
      let a = trunk.pivot.rotation, b = tip.pivot.rotation, x = a.x, z = a.z, u = b.x, v2 = b.z, w = tip.pivot.scale.y;
      clear((t) => {
        a.x = x - 0.092 * t, a.z = z + 0.012 * t, b.x = u - 0.219 * t, b.z = v2 - 0.068 * t, tip.pivot.scale.y = w * (1 - 0.46 * t);
      }, () => Math.min(lowest(end.mesh), lowest(main.mesh)));
    }
    ivories.forEach((piece2, i) => {
      if (!owns(piece2)) return;
      let a = sockets[i].rotation, x = a.x;
      clear((t) => {
        a.x = x - 0.23 * t;
      }, () => lowest(piece2.mesh));
    }), feet.forEach((part2, i) => {
      if (!owns(part2)) return;
      let d = lowest(part2.mesh);
      if (d >= 0.02) return;
      let p = legs[i].pivot, k = mat.multiplyMatrices(inv, p.parent.matrixWorld).elements[5];
      k > 0.28 && (p.position.y += (0.02 - d) / k);
    });
  };
}
function owns(p) {
  let g = p.mesh.geometry;
  return g === p.source || p.owned?.has(g);
}
function winterMane(model, o) {
  let { trunk, tip, skull, legs, sockets } = model.parts;
  model.traverse((n) => {
    n.isMesh && !n.material.transparent && neutralShape(n);
  });
  let upper = piece(trunk.base.children.find((v2) => v2.isMesh)), lower = piece(tip.base.children[0]), head2 = piece(skull.base.children.find((v2) => v2.isMesh)), ivoryPair = sockets.map((s) => piece(s.children[0].children[0])), feet = legs.map((q) => ({ mesh: q.pivot.children[0].children[0], source: q.pivot.children[0].children[0].geometry })), parts = [upper, lower, head2, ...ivoryPair], move = proboscis(upper, lower, tip), hair = forelock(head2), arcs = ivoryPair.map(ivory), paint3 = winterPaint(model, o), cast = winterContact(model), settle = avoidFloor(model, upper, lower, ivoryPair, feet), pose = { roar: 0, turn: 0 }, bind = () => {
    for (let p of parts)
      p.retain(), owns(p) && (p.mesh.geometry = p.source);
    let { material, enamel, snout, paws } = model.parts;
    for (let m of [material, enamel, snout, paws]) m.color.setScalar(1);
    cast.bindWinter();
  }, reset = (state) => {
    pose = state;
    for (let p of parts) owns(p) && (p.mesh.geometry = p.source);
    for (let foot of legs)
      foot.pivot.position.y = 104, foot.front && (foot.pivot.rotation.y = 0);
    trunk.pivot.scale.x = trunk.pivot.scale.z = 1, skull.pivot.position.x = 0, skull.pivot.position.z = 105, paint3(0), cast(null);
  }, flex = (t, finale = !1) => {
    if (Number.isFinite(t) && t > -92 && t < 132) {
      if (move(t, pose), t > 0 && pose.roar) {
        hair(pose);
        for (let arc2 of arcs) arc2(pose);
        paint3(pose.roar);
      }
      cast(pose, t, finale);
    }
    settle();
  };
  return { reset, finish: (f) => flex(phaseAt(f), f >= 3500), flex, bind };
}

// actors/ivory-form.json
var ivory_form_default = /* @__PURE__ */ campTable("actors/ivory-form.json");

// actors/ivory-form.js
var C2 = Math.cos(16 * Math.PI / 180), S2 = Math.sin(16 * Math.PI / 180), H = Math.SQRT1_2, ribs2 = [1, 1, 2, 2, 3, 3, 4, 4, 11, 12, 13, 14], amount = { 10: 0.66, 15: 0.88, 18: 0.87, 19: 0.62, 20: 0.72, 23: 0.6, 26: 0.55 }, ids = { "Trunk shaft": 10, "Tusk.R": 15, "Tusk.L": 18, Forelock: 19, Coat: 20, "Foot.R": 23, "Foot.L": 26 };
function refineIvory(root, options = {}) {
  options.fit === !1 || options.rawProfile || root.traverse((mesh2) => {
    if (!mesh2.isMesh) return;
    let k = ids[mesh2.name], field = ivory_form_default[k], weight = amount[k];
    if (!field || !weight || mesh2.parent.name.startsWith("Hindleg")) return;
    let g = mesh2.geometry, p = g.attributes.position, { moves, mode, xy, scale, flat: flat2 } = field, centers, weld = /* @__PURE__ */ new Map();
    mode === "ivory" && (centers = Array.from({ length: 17 }, (_, j) => {
      let x = 0, y = 0, z = 0;
      for (let i = j * 16; i < j * 16 + 16; i++)
        x += p.getX(i), y += p.getY(i), z += p.getZ(i);
      return [x / 16, y / 16, z / 16];
    }));
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i), u = 0, v2 = 0, rx = 0, ry = 0, rz = 0;
      if (centers) {
        let id = x + "," + y + "," + z;
        weld.has(id) || weld.set(id, i);
        let j = weld.get(id), r = j < 544 ? Math.floor(j % 272 / 16) : ribs2[Math.floor((j - 544) / 48)], [a, b, width] = moves[r], base = centers[r];
        u = a, v2 = b, rx = width * (x - base[0]) / 14, ry = width * (y - base[1]) / 14, rz = width * (z - base[2]) / 14;
      } else {
        let a = C2 * x - S2 * z, b = H * (S2 * x - y + C2 * z), w2 = 0;
        for (let j = 0; j < xy.length; j++) {
          let x2 = a - xy[j][0], y2 = b - xy[j][1], dist = (x2 * x2 + y2 * y2) / (scale * scale);
          if (dist > 2.78 * 2.78) continue;
          let s2 = Math.exp(-0.5 * dist);
          u += s2 * moves[j][0], v2 += s2 * moves[j][1], w2 += s2;
        }
        u /= Math.max(0.4, w2), v2 /= Math.max(0.4, w2);
      }
      let ridge = k === 20 ? Math.min((y - 88) / 52, (z + 140) / 56) : k === 23 || k === 26 ? (y - 16) / 38 : 1, s = Math.min(1, Math.max(0, ridge)), w = weight * s * s * (3 - 2 * s), side = (flat2 ? 2 : 1) * H * v2;
      p.setXYZ(i, x + w * (C2 * u + S2 * side + rx), y + w * ((flat2 ? 0 : -H * v2) + ry), z + w * (-S2 * u + C2 * side + rz));
    }
    g.computeBoundingSphere();
  });
}

// actors/mammoth.js
var ink3 = 2368308, makePart = (w = 1.24) => new Part(w, ink3), piv = (name, parent, origin) => {
  let pivot = group2(name, parent, origin), base = group2(name + ".bind", pivot, origin.map((v2) => -v2));
  return { pivot, base };
};
function coat2(base, side, shadow) {
  let light = new THREE.Color(base), cool = new THREE.Color(side), dark2 = new THREE.Color(shadow);
  return (p, n) => {
    let edge = ramp2(n.x * 0.65 - n.y * 0.49 - n.z * 0.24, 0.07, 0.75), ao = 0.65 * ramp2(p.y, 130, 37) + 0.48 * ramp2(n.y, -0.15, -0.86);
    return light.clone().lerp(cool, 0.77 * edge).lerp(dark2, Math.min(0.75, ao));
  };
}
function mammothTorso(o, paint3) {
  let p = makePart(1.4), wool = o.fur ?? 14737378;
  p.pipe([
    [0, 121, -150, 5, 7],
    [0, 124, -142, 37, 37],
    [0, 125, -128, 63, 58],
    [0, 126, -109, 80, 77],
    [0, 128, -81, 92, 91],
    [0, 129, -53, 98, 99],
    [0, 131, -22, 102, 104],
    [0, 133, 14, 103, 105],
    [0, 138, 42, 103, 106],
    [0, 141, 68, 102, 105],
    [0, 146, 89, 98, 101],
    [0, 149, 109, 91, 91],
    [0, 153, 130, 77, 76],
    [0, 153, 144, 53, 55],
    [0, 158, 153, 25, 29],
    [0, 156, 155, 7, 9]
  ], paint3, { axis: [0, 0, 1], n: 32, warp: (pt, j, k, a) => {
    pt.x += Math.sin(a * 8.2 + j * 0.6) * 1.2, pt.y < 84 && j > 2 && j < 12 && (pt.y -= 3.6 * Math.sin(j * 2.7 + k * 0.2));
  } }), p.orb([0, 119, 141], [65, 65, 43], coat2(12434372, 8948893, 8551299), { edge: 0.35, n: 20, m: 14 }), p.pipe([[0, 148, -135, 7], [-5, 96, -154, 6], [-10, 50, -155, 5], [-13, 28, -148, 9], [-13, 14, -149, 0.6]], paint3, { n: 8, edge: 0.88 });
  for (let s of [-1, 1])
    for (let j = 0; j < 5; j++) {
      let z = -118 + j * 21, x = s * (84 + j * 2);
      p.pipe(
        [[x, 106, z, 12, 16], [x + s * 2, 75, z + 2, 12, 14], [x + s * 3, 51 + j % 3 * 5, z - 2, 8, 10], [x + s * 2, 39 + j % 3 * 6, z + 4, 0.5, 0.6]],
        paint3,
        { edge: j === 2 ? 0.7 : 0.19, n: 8 }
      );
    }
  return p.pipe(
    [
      [0, 215, -25, 13, 5],
      [0, 227, -5, 21, 10],
      [0, 233, 13, 39, 13],
      [0, 237, 45, 48, 15],
      [0, 241, 63, 54, 17],
      [0, 238, 87, 57, 18],
      [0, 235, 113, 52, 17],
      [0, 229, 130, 37, 12],
      [0, 219, 144, 25, 10]
    ],
    shade(wool, 1.04),
    { n: 24, axis: [0, 0, 1], edge: 0.29, warp: (pt, j, k, a) => {
      let s = 0.94 + 0.065 * Math.sin(3 * j + a * 3) + 0.05 * Math.cos(j * 4 - 5 * a);
      pt.x *= s, pt.y += Math.cos(2 * j + k * 1.1) * 2;
    } }
  ), p;
}
function mammothLeg(o, paint3, s, front2) {
  let p = makePart(1.04), x = s * (front2 ? 71 : 73), z = front2 ? 94 : -94, off = front2 ? 13 : 9;
  p.rings([
    [3, 18, 23, z, x],
    [7, 23, 26, z, x],
    [15, 24, 25, z - 3, x],
    [25, 23, 24, z - 7, x],
    [39, 21, 24, z - 9, x],
    [54, 24, 28, z - 10, x],
    [67, 27, 30, z - 8, x],
    [87, 30, 36, z - 6, x - s * 2],
    [105, 34, 39, z, x - s * 3],
    [129, 35, 39, z + off, x - s * 4],
    [152, 28, 36, z + off, x - s * 6],
    [177, 20, 20, z + off, x - s * 12]
  ], paint3, { n: 20, warp: (pt, j, k) => {
    (j === 1 || j === 2 || j === 5) && (pt.y += Math.cos(k * 2.13) * 1.8), j === 5 && (pt.x += Math.sin(k * 1.12) * 1.3);
  } });
  for (let dx of [-13, 0, 13])
    p.orb([x + dx, 7, z + 21 - Math.abs(dx) * 0.31], [6.7, 6.5, 8], o.toes ?? 15130332, { edge: 0.55, n: 8, m: 5 });
  return p;
}
function mammothHead(o, paint3) {
  let p = makePart(1);
  p.orb([-4, 171, 137], [63, 77, 55], paint3, { n: 24, m: 16, edge: 0.75 });
  for (let sign of [-1, 1])
    p.orb([sign * 50, 178, 126], [27, 49, 22], paint3, { rot: [-0.08, 0.15 * sign, 0.11 * sign], edge: 0.9 }), p.orb([sign * 49 - 5, 178, 170], [4, 4, 4], 2629674, { edge: 0.3, n: 10, m: 6 }), p.orb([sign * 48 - 5, 179, 173], [1, 1, 1], 16777215, { edge: 0, n: 6, m: 4 }), p.pipe([[sign * 31 - 4, 191, 179, 6], [sign * 45 - 5, 188, 174, 7.5], [sign * 55 - 5, 190, 162, 6.4], [sign * 63, 181, 144, 2.2]], paint3, { u: [0, 1, 0], edge: 0.24 });
  p.rings([[85, 44, 30, 162, -6], [103, 53, 36, 164, -6], [133, 51, 42, 155, -6], [163, 60, 48, 148, -6], [174, 60, 52, 142, -6], [188, 53, 51, 139, -6]], paint3, { n: 36, edge: 1.18, warp: (pt, j, k, a) => {
    j === 0 && (pt.y += Math.cos(a * 13) * 4 + Math.sin(a * 5) * 4, pt.x *= 1 + 0.08 * Math.sin(13 * a));
  } });
  let mane = o.mane ?? 15131880, fringe = [1, 0.9, 1.03, 1.1, 0.99, 1.1, 0.91, 1.08, 1.05, 0.94, 1.1, 0.98, 1.03];
  return p.pipe(
    [
      [-3, 223, 136, 18, 18],
      [-3, 234, 148, 46, 48],
      [-3, 239, 152, 57, 55],
      [-3, 246, 158, 52, 51],
      [-3, 254, 164, 42, 40],
      [-3, 260, 169, 26, 26],
      [-3, 264, 172, 9, 11],
      [-3, 265, 173, 0.5, 0.5]
    ],
    (v2, n, k) => shade(mane, 1.03 - 0.085 * (Math.sin(k * Math.PI / 2) + 1) * Math.min(1, Math.abs(v2.x) / 26)),
    { axis: [0, 0.76, 0.65], n: 52, edge: 0.21, warp: (pt, j, k, a) => {
      let t = 1 - Math.abs(2 - j) * 0.16, f = 1 + (fringe[Math.floor(k / 4)] * [1.08, 0.92, 0.89, 0.95][k % 4] - 1) * t, cy = [223, 234, 239, 246, 254, 260, 264, 265][j], cz = [136, 148, 152, 158, 164, 169, 172, 173][j];
      pt.x = -3 + (pt.x + 3) * f, pt.y = cy + (pt.y - cy) * f, pt.z = cz + (pt.z - cz) * f;
    } }
  ), p;
}
function upperTrunk(o, paint3) {
  let p = makePart(1.12);
  p.rings(
    [
      [50, 16, 19, 208, -27],
      [59, 23, 24, 208, -27],
      [85, 28, 30, 207, -25],
      [105, 30, 32, 205, -23],
      [126, 32, 34, 201, -21],
      [144, 34, 36, 195, -18],
      [162, 37, 37, 188, -14],
      [184, 37, 40, 179, -10],
      [202, 34, 38, 172, -8],
      [216, 24, 31, 168, -5],
      [226, 14, 19, 165, -4]
    ],
    paint3,
    { n: 28, edge: 1.35, warp: (pt, j, k, a) => {
      (j === 1 || j === 4 || j === 7) && (pt.y += Math.sin(a * 8) * 1.8);
    } }
  );
  let band = (h, x, z, r, d, offset = 0) => {
    p.rings([[h - 2, r, d, z, x], [h + 2, r + 0.35, d + 0.4, z, x], [h + 10, r, d, z, x]], shade(o.fur ?? 14737378, 0.92), {
      n: 32,
      edge: 0.38,
      warp: (pt, j, k, a) => {
        pt.y += Math.sin(a * 7 + offset) * 1.7 + Math.sin(a * 13) * 1.3;
      }
    });
  };
  return o.ridges && (band(59, -27, 208, 23.8, 25.1), band(118, -22, 203, 32.4, 34.2, 2.2), band(163, -14, 188, 37.7, 37.9, 0.8)), p;
}
function trunkEnd(o, paint3) {
  let p = makePart(1.09);
  p.pipe([
    [-27, 65, 207, 19],
    [-27, 55, 211, 17],
    [-28, 43, 214, 15],
    [-30, 30, 222, 13],
    [-30, 25, 231, 13],
    [-30, 27, 245, 15],
    [-30, 29, 251, 14]
  ], paint3, { n: 16, edge: 1.1 }), p.orb([-30, 29, 249], [14, 15.5, 9], shade(o.fur ?? 14737378, 0.77), { edge: 0.56, n: 16, m: 9 });
  for (let sign of [-1, 1]) p.orb([-30 + sign * 4, 35, 255], [2.1, 3.7, 1.4], 8091005, { edge: 0.29, n: 8, m: 6 });
  return p;
}
function tusk(o, s) {
  let p = makePart(1.22), c = o.ivory ?? 16051695, a = s > 0 ? [
    [35, 158, 176, 11],
    [40, 133, 190, 14],
    [43, 111, 202, 14],
    [51, 101, 220, 14],
    [70, 95, 235, 13.5],
    [92, 86, 245, 13.3],
    [102, 79, 255, 13.2],
    [104, 70, 266, 13],
    [102, 60, 284, 13],
    [95, 53, 301, 13],
    [82, 49, 315, 13],
    [68, 47, 321, 14],
    [59, 49, 320, 12.4],
    [48, 55, 315, 9],
    [35, 60, 307, 7.6],
    [23, 61, 301, 5.6],
    [12, 60, 298, 1]
  ] : [
    [-49, 158, 176, 11],
    [-53, 133, 190, 14],
    [-55, 111, 202, 14],
    [-62, 101, 213, 14],
    [-80, 94, 224, 13.5],
    [-98, 86, 234, 13.3],
    [-106, 79, 243, 13.2],
    [-108, 70, 254, 13],
    [-108, 60, 273, 13],
    [-104, 53, 292, 13],
    [-100, 49, 304, 13],
    [-92, 47, 310, 13.8],
    [-85, 49, 310, 12.4],
    [-76, 54, 306, 9],
    [-66, 59, 301, 7.6],
    [-58, 60, 300, 5.6],
    [-50, 59, 298, 1]
  ];
  p.pipe(a, c, { u: [1, 0, 0], n: 16 });
  for (let i of [1, 2, 3, 4, 11, 12, 13, 14]) {
    let [x, y, z, d] = a[i], dir = i < 8 ? s : -s, rr = i < 8 ? 6 : 4;
    p.pipe([[x, y, z, d * 0.74], [x + dir * d * 0.7, y + 2, z + 3, rr], [x + dir * (d + 5), y + 5, z + 4, 0.35]], c, { u: [0, 1, 0], edge: 0.54, n: 8 }), i < 8 && p.pipe([[x, y, z, d * 0.65], [x - dir * d * 0.78, y - 4, z + 6, rr], [x - dir * (d + 3), y - 11, z + 6, 0.25]], c, { u: [0, 1, 0], edge: 0.5, n: 8 });
  }
  return p;
}
function createMammoth(o = {}) {
  let root = group2("Mammoth"), mat = surface("Mammoth • winter wool"), snout = surface("Mammoth • muzzle"), enamel = surface("Mammoth • carved ivory"), paws = surface("Mammoth • foot pads"), paint3 = coat2(o.fur ?? 14802914, o.side ?? 11055557, o.undercoat ?? 12367283), rise = piv("Hindquarters", root, [0, 78, -101]), skull = piv("Head", rise.base, [0, 170, 105]), trunk = piv("Trunk", skull.base, [-8, 190, 178]), tip = piv("Proboscis", trunk.base, [-26, 69, 212]), tusks = piv("Ivory", skull.base, [0, 164, 168]);
  mammothTorso(o, paint3).mesh("Coat", rise.base, mat), mammothHead(o, paint3).mesh("Forelock", skull.base, mat), upperTrunk(o, paint3).mesh("Trunk shaft", trunk.base, snout), trunkEnd(o, paint3).mesh("Trunk tip", tip.base, snout);
  let legs = [], sockets = [];
  for (let s of [-1, 1]) {
    let side = s < 0 ? ".R" : ".L", socket = piv("Socket" + side, tusks.base, tusks_default.origin[sockets.length]);
    sockets.push(socket.pivot), tusk(o, s).mesh("Tusk" + side, socket.base, enamel);
    for (let front2 of [!0, !1]) {
      let pivot = piv((front2 ? "Foreleg" : "Hindleg") + side, front2 ? rise.base : root, [s * 70, 104, front2 ? 95 : -95]);
      mammothLeg(o, paint3, s, front2).mesh("Foot" + side, pivot.base, front2 ? paws : mat), legs.push({ pivot: pivot.pivot, front: front2, s });
    }
  }
  let shadow = group2("Contact", root), cast = [], blendContact = o.shadow !== !1 && contact(shadow, "m");
  if (o.shadow !== !1 && !blendContact) {
    halo(shadow, "Amber glow", 12810326, 580, 620, 0.58, [-51, 0.3, 74]), halo(shadow, "Warm earth", 12874291, 425, 425, 0.48, [-53, 0.35, 113]), halo(shadow, "Cast body", 2568278, 272, 385, 0.52, [23, 0.5, -16], 0, 0.76), cast.push(halo(shadow, "Core shadow", 2562341, 228, 357, 0.58, [5, 0.6, 12], 0, 0.58)), cast.push(halo(shadow, "Head shadow", 3415077, 165, 223, 0.59, [-7, 0.65, 144], 0, 0.62));
    for (let sign of [-1, 1])
      cast.push(halo(shadow, "Tusk shadow", 3752285, 66, 177, 0.38, [sign * 95, 0.72, 240], sign * 0.32, 0.37)), cast.push(halo(shadow, "Ivory tip shadow", 3752285, 81, 59, 0.38, [sign * 67, 0.75, 298], sign * 0.3, 0.31));
  }
  let alphas = cast.map((m) => m.material.opacity);
  root.userData.kind = "mammoth", root.userData.height = 260, root.scale.setScalar(o.scale ?? 1), root.parts = { rise, skull, trunk, tip, tusks, sockets, legs, shadow, material: mat, snout, enamel, paws };
  let mane;
  return root.pose = ({ time = 0, phase: phase3 = time * 3, walk = 0, raise = 0, roar = 0, swish = 0, sway = 0, hit = 0, motion: motion2 = null, rear = null, turn = 0, droop = 0, fold = 0, first = 0 } = {}) => {
    mane?.reset({ roar, turn });
    let breathe = Math.sin(time * 3.35);
    if (rise.pivot.rotation.x = -0.72 * raise - 5e-3 * breathe, rise.pivot.rotation.y = 0, skull.pivot.rotation.x = -0.2 * raise - 0.48 * roar + 3e-3 * breathe, skull.pivot.rotation.z = 0.045 * swish, skull.pivot.rotation.y = 0.13 * sway - 0.1 * roar, tusks.pivot.rotation.x = -0.28 * roar - 6e-3 * breathe - 0.19 * raise, trunk.pivot.rotation.x = 0.27 * roar + 0.34 * swish - 0.15 * raise, trunk.pivot.rotation.z = 0.05 * swish + 9e-3 * Math.sin(time * 3.1), tip.pivot.rotation.x = -2.02 * swish - 0.36 * roar + 0.055 * Math.sin(time * 4.1), tip.pivot.rotation.x += 0.23 * droop, tip.pivot.rotation.z = 0.038 * Math.sin(time * 2.6) + 0.39 * droop, tip.pivot.scale.set(1, 1 + 0.33 * droop, 1 - 0.056 * droop), tip.pivot.rotation.y = 0, fold > 0 && (trunk.pivot.rotation.x -= 0.132 * fold, trunk.pivot.rotation.z += 0.034 * fold - 8e-3 * first, tip.pivot.rotation.x += 0.744 * fold + 0.089 * first, tip.pivot.rotation.y = -0.062 * fold - 0.098 * first, tip.pivot.rotation.z -= 0.12 * fold + 0.1 * first, tip.pivot.scale.x -= 0.057 * fold, tip.pivot.scale.y -= 0.527 * fold, tip.pivot.scale.z += 0.013 * fold), skull.pivot.position.y = 170, tusks.pivot.rotation.y = tusks.pivot.rotation.z = 0, tusks.pivot.scale.x = 1, trunk.pivot.rotation.y = 0, motion2) {
      let [pitch, yaw, roll, up2, ix, iy, iz, tx, ty, tz, ex, ez, width] = motion2;
      skull.pivot.position.y += up2, skull.pivot.rotation.set(pitch, yaw, roll, "XYZ"), tusks.pivot.rotation.set(ix, iy, iz, "XYZ"), tusks.pivot.scale.x = 1 + width, trunk.pivot.rotation.set(tx, ty, tz, "XYZ"), tip.pivot.rotation.set(ex, 0, ez, "XYZ");
    }
    let flex = motion2 ? roar : 0.84 * raise;
    flex && (tusks.pivot.rotation.x *= 1 - flex, tusks.pivot.rotation.y *= 1 - flex, tusks.pivot.rotation.z *= 1 - flex, tusks.pivot.scale.x = mix3(tusks.pivot.scale.x, 1, flex)), sockets.forEach((socket, n) => {
      let a = tusks_default.lift[0][n], b = tusks_default.lift[1][n], v2 = (turn + 1) * 0.5, ch = (i) => mix3(a[i], b[i], v2) * flex, [x, y, z] = tusks_default.origin[n];
      socket.rotation.set(ch(0) - 0.24 * raise, ch(1) * (1 - 0.46 * raise), ch(2)), socket.position.set(x + ch(3), y + ch(4), z + ch(5));
    });
    for (let { pivot, front: front2, s } of legs)
      pivot.rotation.x = (front2 ? -1 : 1) * s * Math.sin(phase3) * walk * 0.36 - (front2 ? 0.86 : 0) * raise, pivot.rotation.z = (front2 ? 0.21 * raise : 0.03 * raise) * s;
    return rear && applyRear(root, rear), cast.forEach((m, i) => m.material.opacity = alphas[i] * (1 - 0.65 * raise - (i > 1 ? 0.43 * roar : 0))), blendContact && blendContact({ raise: Math.min(1, raise * 1.37), roar, sway, swish }), hitMaterial(mat, sat2(hit)), hitMaterial(snout, sat2(hit)), hitMaterial(enamel, sat2(hit)), hitMaterial(paws, sat2(hit)), mat.color.multiplyScalar(1 - 0.17 * raise), paws.color.multiplyScalar(1 - 0.26 * raise), snout.color.multiplyScalar(1 - 0.31 * roar - 0.23 * raise), enamel.color.multiplyScalar(1 - 0.13 * roar - 0.16 * raise), root;
  }, root.pose(), fitPelt(root, "m", o), refineIvory(root, o), o.fit !== !1 && !o.ridges && (mane = winterMane(root, o), root.parts.finishHead = mane.finish, root.parts.flexHead = mane.flex, root.parts.bindWinter = mane.bind), root;
}

// actors/combat.js

var TAU3 = 2 * Math.PI, axisX = { axis: [1, 0, 0], u: [0, 1, 0], n: 10 }, outline = 4928818;
function createAxe(o = {}) {
  let root = group2("Hatchet"), p = new Part(0.98, outline), wood = o.wood ?? 9593674, metal = o.blade ?? 6383484;
  p.pipe([[0, 0, 0, 5], [4, 0, 0, 6.6], [9, 0, 0, 5], [17, 0, 0, 4.6], [40, 0, 0, 4.1], [60, 0, 0, 4.8], [83, 0, 0, 5], [86, 0, 0, 4.1]], wood, axisX), p.pipe([[0, 0, 0, 4.2], [0.7, 0, 0, 5.3], [3.1, 0, 0, 6.7], [8, 0, 0, 6.4], [10, 0, 0, 5.1]], o.pommel ?? 7685939, { ...axisX, edge: 0.91 }), p.pipe([[10, 0, 0, 5.2], [12, 0, 0, 5.4], [25, 0, 0, 4.9], [27, 0, 0, 5.1]], o.wrap ?? 16051428, { ...axisX, edge: 0.64 });
  for (let x = 12; x <= 25; x += 6) p.pipe([[x, 0, 0, 5.45], [x + 0.7, 0, 0, 5.45]], 13482159, { ...axisX, edge: 0.18 });
  p.pipe([[83, 0, 0, 5.25], [85, 0, 0, 5.35], [87, 0, 0, 4.7]], 11437421, { ...axisX, edge: 0.4 }), p.pipe([
    [67.6, 0, -26, 18.3, 1.3],
    [67.6, 0, -23.5, 18.2, 2.7],
    [68, 0, -19, 16.7, 3.4],
    [69.2, 0, -11, 14.7, 5.4],
    [69.7, 0, -3, 14.1, 7.5],
    [70.4, 0, 5.5, 14.4, 7.4],
    [70.7, 0, 10.8, 14, 6.2]
  ], (v2, n) => v2.z < -22 ? shade(metal, 1.42) : shade(metal, 0.74 + 0.36 * ramp2(v2.x, 50, 84)), { n: 16, axis: [0, 0, 1], edge: 0.6, ink: 3684691, warp: (v2, j, k, a) => {
    j < 2 && (v2.z += Math.pow(Math.abs(Math.cos(a)), 2) * 2.3);
  } });
  let mat = surface("Forged iron & birch");
  return wrapHatchet(p.mesh("Axe", root, mat), o), root.parts = { material: mat }, root.userData.kind = "axe", root;
}
var glowMap;
function softMap() {
  if (glowMap) return glowMap;
  let pixels = new Uint8Array(4096 * 4);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
    let r = Math.hypot(x - 31.5, y - 31.5) / 32, a = sat2((1 - r) ** 2) * (r < 1 ? 1 : 0);
    pixels.set([255, 255, 255, Math.round(255 * a)], (y * 64 + x) * 4);
  }
  return glowMap = new THREE.DataTexture(pixels, 64, 64, THREE.RGBAFormat), glowMap.needsUpdate = !0, glowMap.minFilter = glowMap.magFilter = THREE.LinearFilter, glowMap;
}
function glow2(parent, w, h, color3, at3 = [0, 0, 0]) {
  let mat = new THREE.SpriteMaterial({
    map: softMap(),
    color: color3,
    blending: THREE.AdditiveBlending,
    transparent: !0,
    depthWrite: !1,
    toneMapped: !1
  }), sprite = new THREE.Sprite(mat);
  return sprite.position.set(...at3), sprite.scale.set(w, h, 1), sprite.name = "Bloom", sprite.renderOrder = 6, parent.add(sprite), sprite;
}
function ember(parent, w, h, color3, at3, normal = !1) {
  let sp = glow2(parent, w, h, color3, at3);
  return sp.material.depthTest = !1, normal && (sp.material.blending = THREE.NormalBlending), sp.renderOrder = normal ? 52 : 54, sp;
}
function swipeFan(name, radius, thickness, sweep, color3, alpha, edge, add = !1) {
  let pos = [], idx = [], colors = [], base = new THREE.Color(color3), rim = new THREE.Color(4341837);
  for (let j = 0; j <= 24; j++) {
    let t = j / 24, a = t * sweep, half = thickness * 0.5 * Math.max(1e-3, 1 - Math.pow(t, 1.12)), b = Math.min(1.36, half * 0.51), low2 = -12.44 + 10.9 * t + 5.54 * t * t, high = 11.2 + 29.9 * t - 37.1 * t * t, widths = edge ? [low2 - b, low2, low2, high, high, high + b] : [-half, half], n = widths.length;
    for (let k = 0; k < n; k++) {
      let rr = radius + widths[k], p = j * n + k;
      pos.push(Math.cos(a) * rr, 0, Math.sin(a) * rr);
      let ink4 = edge && (k < 2 || k > 3), c = ink4 ? rim : base, fade = edge ? ink4 ? (1 - ramp2(t, 0.63, 0.88)) * (0.49 + 0.59 * ramp2(t, 0.24, 0.56)) : 0.86 - 0.2 * t - 0.42 * t ** 6 : (1 - t ** 3) * (1 - 0.56 * t);
      colors.push(c.r, c.g, c.b, alpha * fade), j && k % 2 === 1 && idx.push(p - 1 - n, p - 1, p, p - 1 - n, p, p - n);
    }
  }
  let g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)), g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 4)), g.setIndex(idx);
  let m = new THREE.MeshBasicMaterial({
    vertexColors: !0,
    transparent: !0,
    depthWrite: !1,
    side: THREE.DoubleSide,
    toneMapped: !1,
    blending: add ? THREE.AdditiveBlending : THREE.NormalBlending
  });
  m.forceSinglePass = !0, m.name = name;
  let mesh2 = new THREE.Mesh(g, m);
  return mesh2.name = name, mesh2.renderOrder = 4, mesh2;
}
function createOrbit(o = {}) {
  let root = group2("Whirling axes"), radius = o.radius ?? 150, axes = [], template = createAxe(o), cast = ember(root, 552, 437, 16726333, [0, 31, 0]), ribbon = swipeFan("Blade trail", radius, 24, 1.02, 16777215, 0.84, !0), mat = template.parts.material, charged = new THREE.MeshBasicMaterial({ color: 16776146 });
  charged.name = "Golden upgrade";
  for (let i = 0; i < 6; i++) {
    let arm = group2("Rotor " + (i + 1), root), axe = template.clone(), tail = ribbon.clone();
    arm.add(axe, tail), axe.position.set(radius - 69, 0, 0);
    let aura = group2("Radiant edge", arm), filter = ember(aura, 207, 174, 16738630, [radius - 17, 3, -7], !0), flare = ember(aura, 103, 81, 16753944, [radius, 4, -7]), core = ember(aura, 68, 56, 16777096, [radius, 0, -7]), rays = [0, 1, 2].map((j) => ember(aura, 44, 38, 16764717, [radius - 62 + 19 * j, 0, 0]));
    axes.push({ arm, axe, tail, flare, filter, core, rays, aura });
  }
  root.parts = { axes };
  let tip = new THREE.Vector3();
  return root.pose = ({ count = 1, phase: phase3 = 0, charge = 0, reach = 1, initial = 0, snow = !1, boost = -1 } = {}) => {
    root.visible = count > 0, root.rotation.y = -phase3;
    let bright = boost >= 0, energy = sat2(0.65 + 0.1 * boost);
    cast.visible = charge > 0, cast.material.color.setHex(bright ? snow ? 14826560 : 16740406 : 16726333), cast.material.opacity = bright ? (snow ? 0.43 : 0.26) * energy : (snow ? 0.36 : 0.26) * charge, charged.color.setHex(bright ? 16776928 : 16776146);
    for (let i = 0; i < 6; i++) {
      let { arm, axe, flare, filter, core, rays, aura, tail } = axes[i];
      if (arm.visible = i < count, !arm.visible) continue;
      arm.rotation.y = -TAU3 * i / count;
      let active = charge > 0 && count > 1 && i % (count === 3 ? 3 : 2) !== initial;
      arm.scale.setScalar(active ? reach : 1), axe.children[0].material = active ? charged : mat, aura.visible = active, tail.visible = !active;
      let lit = active && bright;
      if (axe.position.x = radius - (lit ? 71 : active ? 69 : 73.2), axe.position.z = active ? 0 : 0.87, axe.rotation.y = active ? 0 : -0.014, lit ? axe.scale.set(1.022, 0.58, 0.83) : axe.scale.set(active ? 1 : 1.066, 1, 1), lit) {
        flare.getWorldPosition(tip);
        let edge = 159.7 + 0.46 * (670.3 - tip.x), light = energy * ramp2(edge - tip.z, 5, 39);
        filter.material.opacity = 0.02, flare.material.opacity = light * (snow ? 0.49 : boost >= 2 && boost <= 7 ? 1.02 : 0.74), core.material.opacity = light * (snow ? 0.48 : 0.84), flare.scale.set(104, 86, 1), core.scale.set(64, 68, 1), flare.material.color.setHex(16748052), core.material.color.setHex(16776567);
        for (let [j, s] of rays.entries())
          s.material.opacity = energy * (snow ? 0.42 : 0.75), s.material.color.setHex(16762165), s.position.x = radius - 71 + j * 23;
      } else if (active) {
        flare.scale.set(103, 81, 1), core.scale.set(68, 56, 1), flare.material.color.setHex(16753944), core.material.color.setHex(16777096), filter.material.opacity = (snow ? 0.095 : 0.18) * charge, flare.material.opacity = (snow ? 0.28 : 0.76) * charge, core.material.opacity = (snow ? 0.22 : 0.6) * charge;
        for (let [j, s] of rays.entries())
          s.material.opacity = (snow ? 0.22 : 0.52) * charge, s.material.color.setHex(16764717), s.position.x = radius - 62 + 19 * j;
      }
    }
    return root;
  }, root.pose({ count: o.count ?? 1 }), root;
}
function flareRibbon(parent) {
  let stroke2 = new THREE.CatmullRomCurve3([
    [-69, 142, -80],
    [-50, 130, -52],
    [-20, 126, -7],
    [26, 140, 51],
    [77, 127, 75],
    [111, 110, 25],
    [109, 104, -37],
    [86, 95, -68],
    [49, 88, -79]
  ].map((v2) => new THREE.Vector3(...v2))), n = 66, vertices = [], colors = [], idx = [], knots = [-10, -3, -1.4, 0, 1.4, 3, 10], fade = [0, 0.15, 0.82, 1, 0.88, 0.22, 0], tangent = new THREE.Vector3(), width = new THREE.Vector3(), screen = new THREE.Vector3(0, 1, 1), warm = new THREE.Color(16757524), spark = new THREE.Color(16777113);
  for (let i = 0; i <= n; i++) {
    let r = i / n, p = stroke2.getPointAt(r);
    stroke2.getTangentAt(r, tangent), width.crossVectors(tangent, screen).normalize();
    let taper = Math.pow(Math.max(1e-3, Math.sin(Math.PI * r)), 0.48);
    for (let k = 0; k < knots.length; k++) {
      let offset = knots[k] * taper * (1.4 - 0.72 * r), j = i * knots.length + k;
      vertices.push(p.x + width.x * offset, p.y + width.y * offset, p.z + width.z * offset);
      let tone = warm.clone().lerp(spark, fade[k]);
      colors.push(tone.r, tone.g, tone.b, fade[k] * taper), i && k && idx.push(j - 8, j - 7, j, j - 8, j, j - 1);
    }
  }
  let shape = new THREE.BufferGeometry();
  shape.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3)), shape.setAttribute("color", new THREE.Float32BufferAttribute(colors, 4)), shape.setIndex(idx);
  let mat = new THREE.MeshBasicMaterial({
    vertexColors: !0,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthTest: !1,
    depthWrite: !1,
    transparent: !0,
    toneMapped: !1
  });
  mat.forceSinglePass = !0;
  let line = new THREE.Mesh(shape, mat);
  return line.name = "Spun gold", line.renderOrder = 47, parent.add(line), line;
}
function createAura() {
  let root = group2("Unlock shimmer"), gl = ember(root, 310, 293, 16751653, [0, 36, 0]), hub = ember(root, 195, 215, 16762677, [0, 23, 0]), base = halo(root, "Fire circle", 16758585, 220, 214, 0.86, [0, 0.9, 0], 0, 0.53);
  base.material.blending = THREE.AdditiveBlending;
  let spiral = group2("Spiral", root);
  for (let s of [1, -1]) {
    let fan = swipeFan("Golden trace", 91, 15, 2.3, 16766832, 0.9, !1, !0);
    fan.rotation.set(0.27, s * 1.57, 0), fan.position.y = 34, spiral.add(fan);
  }
  let geo = new THREE.OctahedronGeometry(1, 0), mat = new THREE.MeshBasicMaterial({ color: 16773288, blending: THREE.AdditiveBlending, depthWrite: !1, transparent: !0 }), specks = new THREE.InstancedMesh(geo, mat, 32);
  specks.name = "Sparks", specks.frustumCulled = !1, specks.renderOrder = 7, root.add(specks);
  let transform = new THREE.Object3D(), braid;
  return root.pose = (progress = -1, boost = !1) => {
    if (root.visible = progress >= 0 && progress < 1, !root.visible) return root;
    let t = progress, alpha = Math.cos(t * 1.57) ** 1.32;
    if (base.material.opacity = 0.48 * alpha, base.scale.setScalar(0.49 + 0.78 * t), gl.material.opacity = boost ? (1 - t) * 0.48 : alpha * 0.32, hub.material.opacity = boost ? (1 - t) * 0.3 : alpha * 0.18, gl.material.color.setHex(boost ? 16744996 : 16751653), hub.material.color.setHex(boost ? 16743205 : 16762677), gl.position.y = boost ? 68 : 36, hub.position.y = boost ? 74 : 23, spiral.position.y = boost ? 60 + t * 95 : t * 102, spiral.rotation.y = t * (boost ? 6.4 : 8.1), spiral.scale.setScalar(boost ? 1.08 - 0.46 * t : 0.9 - 0.65 * t), spiral.children.forEach((el) => {
      el.material.opacity = boost ? 0.44 * (1 - t) ** 1.6 : alpha, el.material.depthTest = !boost, el.renderOrder = boost ? 8 : 4;
    }), boost) {
      braid || (braid = group2("Level II", root), braid.line = flareRibbon(braid), braid.fire = ember(braid, 178, 258, 16734735, [-24, 136, 26]), braid.hot = ember(braid, 92, 86, 16764472, [36, 103, 22]));
      let peak = ramp2(t, 0.03, 0.22) * ramp2(t, 0.6, 0.32);
      braid.line.material.opacity = peak, braid.line.position.y = (t - 0.22) * 80, braid.line.rotation.y = (0.22 - t) * 0.38, braid.fire.material.opacity = (0.27 + 0.36 * peak) * (1 - t), braid.hot.material.opacity = 0.64 * peak;
    }
    braid && (braid.visible = boost), specks.material.depthTest = !boost, specks.material.opacity = alpha;
    for (let j = 0; j < 32; j++) {
      let s = (j * 0.617033 + t * 0.87) % 1, angle = j * 2.398 + t * 0.97, r = 30 + 54 * (0.5 + 0.5 * Math.cos(j * 3.4)) + t * 42;
      transform.position.set(r * Math.cos(angle), s * 188, r * Math.sin(angle)), transform.scale.set(1.3, 1.5 + 8 * (j % 4 === 0 ? 1 : 0), 1.3), transform.updateMatrix(), specks.setMatrixAt(j, transform.matrix);
    }
    return specks.instanceMatrix.needsUpdate = !0, root;
  }, root.pose();
}
function createClawSweep() {
  let root = group2("Claw arc"), over = [
    [0, [[446, -57, 0], [427, -49, 5], [397, -30, 16], [373, -11, 21], [358, 3, 17], [400, 9, 1]]],
    [0.06, [[417, -58, 0], [347, -8, 6], [311, 31, 14], [286, 68, 22], [232, 118, 18], [208, 167, 2]]],
    [0.14, [[331, -35, 0], [253, 36, 6], [216, 105, 15], [202, 205, 26], [228, 319, 21], [257, 396, 2]]],
    [0.22, [[337, -32, 0], [238, 53, 7], [202, 142, 12], [212, 290, 24], [254, 391, 23], [333, 451, 2]]],
    [0.36, [[339, 1, 0], [246, 72, 9], [208, 157, 13], [226, 304, 24], [278, 412, 24], [389, 460, 1]]],
    [0.6, [[212, 98, 0], [201, 163, 3], [213, 265, 6], [246, 358, 15], [294, 422, 16], [396, 461, 1]]],
    [1, [[219, 287, 0], [233, 331, 4], [252, 385, 11], [281, 422, 15], [326, 443, 6], [394, 459, 0]]]
  ], rake = [
    [0, [[565, 80, 0], [547, 114, 5], [529, 154, 8], [507, 188, 11], [482, 217, 14], [469, 236, 0]]],
    [0.14, [[525, 125, 0], [494, 193, 5], [451, 260, 11], [414, 307, 14], [383, 343, 10], [347, 386, 0]]],
    [0.28, [[501, 163, 0], [443, 294, 3], [374, 366, 8], [306, 380, 18], [240, 366, 22], [183, 348, 1]]],
    [0.4, [[439, 261, 0], [383, 355, 3], [314, 382, 7], [221, 366, 16], [172, 337, 23], [184, 268, 1]]],
    [0.55, [[396, 363, 0], [336, 381, 2], [264, 377, 6], [195, 354, 18], [157, 323, 20], [177, 259, 0]]],
    [0.75, [[364, 386, 0], [257, 375, 3], [201, 361, 11], [143, 329, 20], [138, 282, 11], [167, 251, 0]]],
    [1, [[312, 387, 0], [236, 377, 2], [168, 359, 8], [137, 322, 10], [142, 292, 6], [165, 266, 0]]]
  ], n = 36, stripe = (name, order, blend2) => {
    let g = new THREE.BufferGeometry(), idx = [];
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array((n + 1) * 6), 3).setUsage(THREE.DynamicDrawUsage)), g.setAttribute("color", new THREE.BufferAttribute(new Float32Array((n + 1) * 8), 4).setUsage(THREE.DynamicDrawUsage));
    for (let j = 0; j < n; j++) idx.push(2 * j, 2 * j + 1, 2 * j + 2, 2 * j + 2, 2 * j + 1, 2 * j + 3);
    g.setIndex(idx);
    let m = new THREE.MeshBasicMaterial({ vertexColors: !0, side: THREE.DoubleSide, transparent: !0, depthWrite: !1, blending: blend2, toneMapped: !1 });
    m.forceSinglePass = !0;
    let mesh2 = new THREE.Mesh(g, m);
    return mesh2.name = name, mesh2.renderOrder = order, mesh2.frustumCulled = !1, root.add(mesh2), mesh2;
  }, strips = [
    [stripe("Refracted edge", 5, THREE.NormalBlending), 2.36, 0, 0.19],
    [stripe("Blade of light", 6, THREE.NormalBlending), 0.86, 0, 1],
    [stripe("Furrow I", 6, THREE.NormalBlending), 0.14, -1.3, 0.91],
    [stripe("Furrow II", 6, THREE.NormalBlending), 0.15, -1.73, 0.6]
  ], curves = [over, rake].map((frames) => frames.map(([time, points]) => {
    let span = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    return [time, span.getPoints(n)];
  })), hot = new THREE.Color(16776129), amber = new THREE.Color(16755968), pink = new THREE.Color(16533856), color3 = new THREE.Color();
  return root.pose = (t = -1, side = !1) => {
    if (root.visible = t >= 0 && t < 1, !root.visible) return root;
    let clips = curves[side ? 1 : 0], b = 1;
    for (; b < clips.length - 1 && clips[b][0] < t; ) b++;
    let [a0, start] = clips[b - 1], [a1, end] = clips[b], u = ramp2(t, a0, a1), path = start.map((p, i) => p.clone().lerp(end[i], u));
    for (let k = 0; k < strips.length; k++) {
      let [mesh2, w, shift2, alpha] = strips[k], { position, color: rgb } = mesh2.geometry.attributes;
      for (let j = 0; j <= n; j++) {
        let v2 = j / n, { x, y, z: width } = path[j], left = path[Math.max(0, j - 1)], right = path[Math.min(n, j + 1)], theta = Math.atan2(right.y - left.y, right.x - left.x), fade = (side ? ramp2(t, -0.045, 0.096) : 1) * ramp2(t, (side ? 0.64 : 0.665) + v2 * 0.37, 0.39 + v2 * 0.24), age = t + (1 - v2) * 0.32;
        color3.copy(hot).lerp(amber, ramp2(age, 0.42, 0.63)).lerp(pink, ramp2(age, 0.68, 0.96)), k || color3.copy(pink);
        for (let m = 0; m < 2; m++) {
          let offset = width * ((2 * m - 1) * w + shift2) * (side ? 1 : 0.85), height = (side ? 93 : 54) + (1 - v2) * (side ? 58 : 89);
          position.setXYZ(2 * j + m, x - Math.sin(theta) * offset - 450, height, (y + Math.cos(theta) * offset) * Math.SQRT2 + height - 426), rgb.setXYZW(2 * j + m, color3.r, color3.g, color3.b, alpha * fade * (k === 0 && !side ? 0.3 : 1));
        }
      }
      position.needsUpdate = rgb.needsUpdate = !0;
    }
    return root;
  }, root.pose();
}
function rounded2(width, height, r) {
  let s = new THREE.Shape(), left = -width / 2, right = width / 2, bottom = -height / 2, top = height / 2;
  return s.moveTo(left + r, bottom), s.lineTo(right - r, bottom), s.quadraticCurveTo(right, bottom, right, bottom + r), s.lineTo(right, top - r), s.quadraticCurveTo(right, top, right - r, top), s.lineTo(left + r, top), s.quadraticCurveTo(left, top, left, top - r), s.lineTo(left, bottom + r), s.quadraticCurveTo(left, bottom, left + r, bottom), new THREE.ShapeGeometry(s, 5);
}
function createHealthBar({ width = 240, height = 25, color: color3 = 13631495 } = {}) {
  let root = group2("Health bar"), geom = rounded2(width, height, 6.3), hpMat = new THREE.MeshBasicMaterial({ color: color3, transparent: !0, depthTest: !1, depthWrite: !1, toneMapped: !1 }), bgMat = hpMat.clone();
  bgMat.color.setHex(851977);
  let base = new THREE.Mesh(geom, bgMat), fill = new THREE.Mesh(geom, hpMat);
  return base.name = "Maximum health", fill.name = "Current health", base.renderOrder = 120, fill.renderOrder = 121, root.add(base, fill), root.pose = (amount2 = 1, camera) => {
    let fraction = sat2(amount2);
    return root.visible = fraction > 0, fill.scale.x = fraction, fill.position.x = -width * 0.5 * (1 - fraction), camera && root.lookAt(camera.position), root;
  }, root;
}

// actors/abyss.js


// actors/sentry.json
var sentry_default = /* @__PURE__ */ campTable("actors/sentry.json");

// actors/abyss.js
function sampleReach(t) {
  let j = 1;
  for (; j < sentry_default.length - 1 && t > sentry_default[j][0]; ) j++;
  let a = sentry_default[j - 1], b = sentry_default[j], w = ramp2(t, a[0], b[0]);
  return a.map((v2, i) => mix3(v2, b[i], w));
}
var cadence = (f) => f - [1, 0, 0, 1, 2, 0][f % 6], drift = [
  [0, 19, -6],
  [0.09, 15, -4.5],
  [0.23, 5, -1],
  [0.37, -1, 1],
  [0.455, -2.7, 4],
  [0.54, 0.3, 6],
  [0.59, 4, 7.6],
  [0.77, 4, 6.2],
  [0.88, 3.2, 4],
  [1, -1.9, 1.3]
];
function slip(u) {
  let i = 1;
  for (; i < drift.length - 1 && u > drift[i][0]; ) i++;
  let a = drift[i - 1], b = drift[i], w = ramp2(u, a[0], b[0]), side = mix3(a[1], b[1], w), lift = mix3(a[2], b[2], w);
  return [0.73 * side - 0.43 * lift, -0.755 * lift, 0.68 * side + 0.46 * lift];
}
function penumbra(root, name, outline3, color3, opacity, feather = 9) {
  let x = outline3.map((k) => k[0]), z = outline3.map((k) => k[1]), l = Math.min(...x) - feather, r = Math.max(...x) + feather, b = Math.min(...z) - feather, t = Math.max(...z) + feather, w = Math.ceil((r - l) * 0.52), h = Math.ceil((t - b) * 0.52), pts = [];
  for (let i = 0; i < x.length; i++) {
    let j = (i + 1) % x.length, k = (i + x.length - 1) % x.length;
    for (let q = 0; q < 4; q++) {
      let a = q / 4, sample2 = (values) => values[i] + ((values[k] - values[i]) * (1 - a) ** 2 + (values[j] - values[i]) * a * a) / 2;
      pts.push([sample2(x), sample2(z)]);
    }
  }
  let pixels = new Uint8Array(w * h * 4);
  for (let iy = 0; iy < h; iy++) for (let ix = 0; ix < w; ix++) {
    let px = mix3(l, r, (ix + 0.5) / w), pz = mix3(t, b, (iy + 0.5) / h), inside = !1, min = feather * feather;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      let ax = pts[i][0], az = pts[i][1], ux = pts[j][0] - ax, uz = pts[j][1] - az, dx = px - ax, dz = pz - az, u = sat2((dx * ux + dz * uz) / (ux * ux + uz * uz + 1e-4));
      min = Math.min(min, (dx - ux * u) ** 2 + (dz - uz * u) ** 2), az > pz != pts[j][1] > pz && dx < ux * dz / uz && (inside = !inside);
    }
    let m = sat2(0.5 + (inside ? 1 : -1) * Math.sqrt(min) / (2 * feather));
    pixels.set([255, 255, 255, Math.round(255 * m * m * (3 - 2 * m))], (iy * w + ix) * 4);
  }
  let map = new THREE.DataTexture(pixels, w, h);
  map.magFilter = map.minFilter = THREE.LinearFilter, map.needsUpdate = !0;
  let mat = new THREE.MeshBasicMaterial({ map, color: color3, transparent: !0, opacity, depthWrite: !1, toneMapped: !1 });
  mat.name = name;
  let shape = new THREE.PlaneGeometry(r - l, t - b);
  shape.rotateX(-Math.PI * 0.5);
  let mesh2 = new THREE.Mesh(shape, mat);
  return mesh2.name = name, mesh2.position.set((r + l) * 0.5, 0.47, (t + b) * 0.5), root.add(mesh2), mesh2;
}
function createHammerhead(o = {}) {
  let fish = group2("Hammerhead"), skin = new THREE.Color(o.back ?? 737661), spots = new THREE.Color(o.spots ?? 2785451), p = new Part(0.5, 733535), markings = [];
  for (let i = 0; i < 29; i++) {
    let a = i * 2.39996;
    markings.push([Math.sin(a) * 69, 28 - i * 7, 8 + i % 4 * 2.7]);
  }
  let coat3 = (v2, n) => {
    let dorsal = sat2(0.39 + n.y * 0.65), crown = Math.exp(-((v2.z + 57) ** 2 / 12300 + v2.x * v2.x / 7100)), color3 = skin.clone().multiplyScalar(0.74 + 0.26 * dorsal).lerp(new THREE.Color(4881567), 0.61 * crown * dorsal).lerp(new THREE.Color(4210504), ramp2(-v2.z, 80, 228) * dorsal), stain = 0;
    for (let [x, z, r] of markings) {
      let d = ((x - v2.x) ** 2 + (z - v2.z) ** 2) / (r * r);
      d < 3 && (stain = Math.max(stain, Math.exp(-d)));
    }
    return color3.lerp(spots, stain * dorsal * 0.83);
  }, shape = [
    [-415, 57, 8, 5],
    [-351, 57, 15, 15],
    [-301, 61, 30, 24],
    [-227, 62, 58, 49],
    [-150, 69, 79, 62],
    [-96, 64, 95, 64],
    [-43, 60, 93, 63],
    [7, 57, 88, 59],
    [69, 56, 76, 45],
    [89, 57, 41, 30]
  ], spine = [];
  for (let j = 1; j < shape.length; j++)
    for (let i = 0; i < 6; i++) {
      let [z, y, w, d] = shape[j - 1].map((v2, k) => mix3(v2, shape[j][k], i / 6));
      spine.push([0, y, z, w, d]);
    }
  spine.push([0, 57, 89, 41, 30]), p.pipe(spine, coat3, { axis: [0, 0, 1], n: 48 });
  let snout = (v2, n) => {
    let dl = Math.exp(-((v2.x + 134) ** 2 / 730 + (v2.z - 95) ** 2 / 830)), dr = Math.exp(-((v2.x - 151) ** 2 / 740 + (v2.z - 32) ** 2 / 840));
    return coat3(v2, n).lerp(spots, 0.76 * (dl + dr)).multiplyScalar(0.97 + 0.07 * n.y);
  };
  p.pipe([
    [-153, 50, 17, 4, 8],
    [-148, 53, 32, 13, 38],
    [-137, 55, 61, 25, 52],
    [-116, 58, 79, 33, 57],
    [-89, 60, 91, 37, 56],
    [-67, 60, 95, 39, 57],
    [-48, 60, 92, 38, 60],
    [-29, 58, 86, 38, 65],
    [0, 58, 79, 37, 67],
    [31, 57, 74, 38, 65],
    [60, 56, 64, 38, 68],
    [86, 55, 51, 37, 68],
    [112, 54, 38, 35, 71],
    [134, 54, 22, 31, 72],
    [149, 53, -2, 24, 71],
    [157, 51, -22, 16, 62],
    [161, 51, -49, 8, 31],
    [163, 51, -71, 2, 10]
  ], snout, { axis: [1, 0, 0], u: [0, 1, 0], n: 28 }), p.pipe([
    [5, 91, -126, 13, 70],
    [1, 139, -146, 12, 51],
    [-3, 176, -161, 7.5, 25],
    [-6, 193, -185, 4, 13],
    [-6, 201, -201, 1, 2]
  ], (v2, n) => coat3(v2, n).lerp(new THREE.Color(3356994), 0.84 * ramp2(v2.y, 105, 160)), { n: 16 });
  for (let s of [-1, 1])
    p.pipe(
      [[s * 46, 54, -146, 12, 64], [s * 79, 43, -161, 9, 39], [s * 100, 41, -209, 4, 25], [s * 113, 39, -244, 0.5, 3]],
      coat3,
      { axis: [s, 0, 0], u: [0, 1, 0], n: 12 }
    ), p.pipe([[0, 58, -346, 11, 31], [s * 4, 58 + s * 42, -409, 8, 33], [s * 8, 58 + s * 97, -460, 2, 4]], coat3, { n: 8 });
  for (let [x, y, z] of [[-140, 66, 90], [150, 55, 38]])
    p.orb([x, y, z], [16, 17, 16], 1462658, { n: 20, m: 12, edge: 0.8 }), p.orb([x - 1, y + 4, z + 5], [15.5, 15.9, 15.5], 2980777, { n: 18, m: 10, edge: 0 }), p.orb([x - 5, y + 9, z + 10], [11.8, 12.1, 12.1], 800620, { n: 16, m: 9, edge: 0 });
  let mat = new THREE.MeshBasicMaterial({ vertexColors: !0, toneMapped: !1 });
  mat.name = "Submerged blue";
  let body2 = p.mesh("Cephalofoil", fish, mat);
  dress(fish, "shark", o);
  let shadeMesh = o.shadow === !1 ? null : penumbra(fish, "Blue depth", [[-171, -89], [-49, -293], [100, -300], [150, -98], [244, -58], [232, 26], [171, 109], [83, 147], [14, 153], [-72, 135], [-103, 102], [-112, 45], [-157, 21]], 474005, 0.49, 7), origin = shadeMesh?.position.clone();
  return fish.pose = ({ time = 0, swim = 0, approach = !1 } = {}) => {
    if (body2.rotation.y = 0.07 * Math.sin(time * 2.4) + 0.06 * swim, body2.rotation.z = 0.055 * Math.cos(time * 2.9), approach ? body2.position.fromArray(slip(swim)) : body2.position.set(0, 0, 0), body2.position.y += 4 * Math.sin(time * 3.4), shadeMesh) {
      let r = approach ? swim : 0;
      shadeMesh.scale.set(1.02, 1, 1.043), shadeMesh.position.set(origin.x + 3 - 11 * r, origin.y, origin.z + 5 + 16 * r);
    }
    return fish;
  }, fish.scale.setScalar(o.scale ?? 1), fish.userData.kind = "hammerhead", fish.pose();
}
function crystal(p, x, y, z, r, h, c, axis) {
  p.pipe([
    [x, y, z, r * 0.78],
    [x + axis * 0.27, y + h * 0.37, z - 6, r],
    [x + axis * 0.64, y + h * 0.71, z - 13, r * 0.61],
    [x + axis, y + h, z - 23, 0.4]
  ], (v2, n) => shade(c, 0.36 + 0.4 * n.y + 0.36 * n.x).lerp(new THREE.Color(7588343), 0.4 * ramp2(v2.y, y + h * 0.58, y + h)), { axis: [0, 1, 0], n: 5, edge: 0.54, ink: 1986950 });
}
function createFrostBeast(o = {}) {
  let root = group2("Frost beast"), dark2 = o.indigo ?? 1586798, coat3 = o.hide ?? 10068425, hide = (v2, n) => new THREE.Color(dark2).lerp(new THREE.Color(coat3), sat2((v2.y - 48) / 100)).lerp(new THREE.Color(9756383), ramp2(v2.y, 135, 183) * 0.69), mat = surface("Glacial hide");
  mat.roughness = 0.28;
  let p = new Part(1, 1452114);
  p.pipe(
    [
      [0, 47, -270, 10, 13],
      [0, 47, -228, 27, 30],
      [0, 58, -190, 51, 44],
      [0, 68, -146, 86, 62],
      [0, 73, -80, 97, 71],
      [0, 88, -31, 104, 84],
      [0, 96, 16, 98, 87],
      [0, 107, 64, 91, 79],
      [0, 112, 97, 82, 68],
      [0, 115, 136, 58, 58],
      [0, 121, 161, 35, 40]
    ],
    hide,
    { axis: [0, 0, 1], n: 24 }
  );
  let back = p.mesh("Shoulders", root, mat);
  back.position.set(46, 3, 14), back.scale.set(0.98, 1.03, 0.85);
  let ridge = new Part(0.78, 1066882);
  for (let k = 0; k < 11; k++) {
    let z = 155 - 21 * k, y = 162 - 28e-4 * (z - 55) ** 2;
    crystal(ridge, 40, y, z, 16 + k % 3 * 2, 39 + k % 4 * 7, o.crystal ?? 2128601, 25 - k % 3 * 6);
    for (let s of [-1, 1]) {
      let x = 42 + s * (22 + k % 2 * 6);
      crystal(ridge, x, y - 4, z + 9, 13 + k % 3 * 2, 32 + k % 3 * 10, o.crystal ?? 2918356, 21 + s * 7), k % 2 === 0 && crystal(ridge, x + s * 15, y - 12, z, 8, 19, o.crystal ?? 3906767, s * 4);
    }
  }
  let ice = surface("Blue crystal");
  ice.roughness = 0.27, ice.emissive.set(473480), ice.flatShading = !0;
  let crest = ridge.mesh("Crystal ridge", root, ice);
  crest.position.set(-13, 10, 20), crest.scale.set(1.05, 1.04, 1.02);
  let neck = group2("Helmet", root, [4, 127, 123]), face2 = new Part(1.17, 1518928);
  face2.pipe(
    [
      [0, -21, -121, 29, 32],
      [0, -13, -91, 51, 46],
      [1, -5, -54, 66, 55],
      [0, -7, -19, 58, 60],
      [0, -4, 18, 57, 52],
      [0, -5, 54, 38, 36]
    ],
    (v2, n) => new THREE.Color(2506354).lerp(new THREE.Color(9226964), 0.43 + 0.45 * n.y),
    { axis: [0, 0, 1], n: 20, edge: 0.22 }
  ), face2.orb([0, 0, 56], [55, 53, 65], 5797538, { n: 20, m: 14 }), face2.pipe([
    [0, 44, 12, 46, 18],
    [0, 44, 32, 56, 24],
    [0, 41, 60, 62, 25],
    [0, 38, 86, 55, 24],
    [0, 30, 108, 46, 22],
    [0, 20, 120, 26, 17],
    [0, 13, 125, 7, 5]
  ], 8625093, { axis: [0, 0, 1], n: 18 });
  for (let s of [-1, 1]) {
    face2.pipe([
      [s * 21, 33, 114, 7],
      [s * 42, 36, 103, 8],
      [s * 54, 41, 74, 9],
      [s * 57, 43, 44, 9],
      [s * 55, 43, 22, 8],
      [s * 51, 44, 2, 5]
    ], 8169425, { n: 10 }), face2.orb([s * 55, 20, 63], [19, 22, 19], 3425917, { n: 14, m: 10 }), face2.orb([s * 60, 21, 64], [18, 20, 17], 5598886, { n: 15, m: 10 }), face2.orb([s * 69, 30, 68], [6.1, 6.1, 6.1], 8364238, { n: 10, m: 7, edge: 0.17 });
    for (let j = 0; j < 3; j++)
      face2.pipe(
        [[s * 51, 23 - j * 19, 65, 11], [s * 62, 15 - j * 15, 43, 12], [s * 68, 23 - j * 15, 24 + j * 4, 7], [s * 65, 33 - j * 19, 1 + j * 7, 1.2]],
        (v2, n) => new THREE.Color(1191267).lerp(new THREE.Color(9030889), 0.47 + 0.52 * n.y),
        { n: 10, edge: 1.3 }
      );
    for (let j = 0; j < 9; j++) {
      let z = 13 + j * 11, taper = s * (1 - 0.25 * ramp2(j, 5, 8)), fall = 13 * ramp2(j, 5, 8);
      face2.pipe([[taper * 36, 62 - fall, z, 0.51], [taper * 46, 57 - fall, z + 1, 1.1], [taper * 55, 52 - fall, z + 2, 1.14], [taper * 62, 45 - fall, z + 3, 0.62]], 3492979, { n: 5, edge: 0 });
    }
  }
  for (let i = -4; i <= 4; i++) {
    let x = i * 9.5, sag = 9 * (i / 4) ** 2;
    face2.pipe([
      [x * 0.87, 61 - sag, 14, 0.69],
      [x, 67 - sag, 37, 0.92],
      [x, 65 - sag, 63, 0.91],
      [x, 61 - sag, 84, 0.74],
      [x * 0.8, 50 - sag, 103, 0.19]
    ], 7374514, { n: 6, edge: 0.19 });
  }
  face2.mesh("Face plates", neck, mat).scale.set(0.96, 1.04, 0.97);
  let jaw = new Part(1.25, 1254214);
  for (let i of [-1, 0, 1]) jaw.pipe([
    [i * 15, 0, 0, 19, 20],
    [i * 14, -29, 15, 17, 17],
    [i * 11, -52, 25, 11, 10],
    [i * 10, -71 + i * 6, 32, 2.4, 3.5]
  ], 3101316, { axis: [0, -1, 0], n: 9 });
  let chin = jaw.mesh("Lower beak", neck, mat, [20, -19, 74]), legs = [], muscles = surface("Ice-reflected scales");
  muscles.roughness = 0.38;
  let baseVector = new THREE.Vector3(0, -1, 0), along2 = (mesh2, a, b) => {
    let d = b.clone().sub(a);
    mesh2.position.copy(a), mesh2.scale.y = d.length() / 80, mesh2.quaternion.setFromUnitVectors(baseVector, d.normalize());
  };
  for (let s of [-1, 1]) {
    let upper = new Part(0.8, 1651812);
    upper.rings(
      [[-92, 14], [-86, 25], [-78, 34], [-62, 40], [-44, 44], [-26, 46], [-9, 45], [4, 39], [18, 33], [26, 18], [30, 5]],
      (v2, n) => new THREE.Color(1914990).lerp(new THREE.Color(o.hide ?? 8886208), ramp2(v2.y, -81, -28)).lerp(new THREE.Color(8640222), ramp2(v2.y, -29, 19) * 0.42),
      { n: 24 }
    );
    let shoulder = upper.mesh("Foreleg", root, muscles), lower = new Part(0.74, 1189717);
    lower.rings(
      [[-87, 15], [-80, 20], [-76, 23], [-64, 28], [-42, 34], [-32, 36], [-8, 35], [9, 31], [19, 23], [27, 12], [29, 3]],
      (v2, n) => new THREE.Color(1321058).lerp(new THREE.Color(2379154), ramp2(v2.y, -71, 28) * 0.78),
      { n: 22 }
    );
    let wrist = lower.mesh("Wrist", root, muscles), digits = new Part(0.8, 1057874);
    digits.orb([0, 1, 1], [26, 15, 24], 1517920, { n: 16, m: 10 });
    for (let k of [-1.5, -0.5, 0.5, 1.5])
      digits.orb([k * 11, 1, 22 - Math.abs(k) * 3.7], [7.4, 10, 15], 1516633, { n: 10, m: 8 }), digits.orb([k * 11, 5, 25 - Math.abs(k) * 3.7], [5.5, 6.6, 7], 2243176, { n: 9, m: 6, edge: 0.24 });
    let claw = digits.mesh("Claw", root, muscles);
    legs.push({ s, shoulder, wrist, claw });
    let hind2 = new Part(1, 1059154);
    hind2.orb([s * 56 + 68, 67, -80], [35, 42, 61], hide, { n: 15, m: 10 }), hind2.orb([s * 62 + 68, 24, -66], [26, 24, 42], dark2, { n: 14, m: 8 }), hind2.mesh("Hindleg", root, mat);
  }
  dress(root, "sentry", o);
  let baseShadow, raisedShadow;
  return o.shadow !== !1 && (baseShadow = penumbra(root, "Ice shadow", [[161, -136], [237, 223], [168, 308], [113, 352], [85, 368], [62, 372], [26, 371], [7, 357], [-16, 297], [-39, 229], [-21, 225], [-6, 210], [-49, 162], [-61, 117], [-76, 89], [-108, 80], [-94, 31], [-37, 19], [6, -4]], 816854, 0.86, 9), raisedShadow = penumbra(root, "Ice shadow up", [[151, -140], [236, 240], [187, 350], [128, 382], [69, 393], [40, 379], [21, 325], [13, 282], [-23, 234], [-39, 194], [-30, 136], [15, 117], [-4, 5]], 748246, 0.89, 9), raisedShadow.position.y = 0.49), root.pose = ({ time = 0, guard = 0, reach } = {}) => {
    let key = sampleReach(reach ?? mix3(64, 25, guard));
    reach !== void 0 && (guard = key[1]), baseShadow && (baseShadow.visible = guard < 1, baseShadow.material.opacity = 0.86 * (1 - guard), raisedShadow.visible = guard > 0, raisedShadow.material.opacity = 0.89 * guard), neck.position.fromArray(key, 2), neck.rotation.set(key[5] + (reach == null ? 0.034 * Math.sin(3 * time) : 0), key[6], key[7]), chin.rotation.x = 0.84 - 0.65 * guard, chin.scale.y = 0.36 + 0.65 * guard;
    for (let { s, shoulder, wrist, claw } of legs) {
      let f = guard * (s < 0 ? 1 : 0.56), top = new THREE.Vector3(s * 26 + 16, 124 + 4 * f, 93 + 28 * f), joint = new THREE.Vector3(s * (33 + 24 * f) + 15, 56 - 2 * f, 31 + 94 * f), knuckle = new THREE.Vector3(s * (86 - 81 * f) + 13 * f, 16 + 79 * f, 61 + 131 * f);
      s < 0 && (top.fromArray(key, 8), joint.fromArray(key, 11).sub(top).setLength(83).add(top), knuckle.fromArray(key, 14).sub(joint).setLength(72).add(joint));
      let hand = knuckle.clone().lerp(joint, 0.18);
      along2(shoulder, top, joint), along2(wrist, joint, hand), claw.position.copy(knuckle), claw.rotation.set(-0.96 * f, 0.63 * s, 0.15 * f), s < 0 && claw.rotation.set(-1.18 * ramp2(knuckle.y, 23, 101), -0.54 + 0.72 * f, 0.22 * f);
    }
    return root;
  }, root.scale.setScalar(o.scale ?? 1), root.userData.kind = "frostBeast", root.pose();
}
function createFrontier(skin) {
  let root = group2("Beyond the western gates"), fish = createHammerhead(skin.hammerhead), dragon = createFrostBeast(skin.frostBeast);
  root.add(fish, dragon), dragon.position.set(-943, 0, 523), dragon.rotation.y = radians(137), fish.rotation.y = radians(43);
  function update(f) {
    f = Math.max(0, cadence(f));
    let phase3 = ramp2(f, 3928, 3996);
    fish.position.set(mix3(-930, -867, phase3), 0, mix3(-508, -493, phase3)), fish.pose({ time: f / 60, swim: phase3, approach: !0 });
    let reach = Math.max(0, f - 3932), guard = sampleReach(reach)[1];
    dragon.pose({ time: f / 60, reach }), dragon.position.set(-943 - 14 * guard, 0, 523 - 16 * guard);
  }
  return { root, fish, dragon, update };
}

// actors/stance.json
var stance_default = /* @__PURE__ */ campTable("actors/stance.json");

// actors/timeline.js
var posture2 = (frames) => frames.map(([t, id = t]) => [t, ...stance_default[id]]), opening = posture2([
  [0, 1],
  [12, 1],
  [17, 73],
  [25],
  [33, 43],
  [43],
  [49, 121],
  [62, 121],
  [73],
  [101, 73],
  [112, 121],
  [133, 121],
  [142, 73],
  [149, 73],
  [157, 121],
  [175, 121],
  [181]
]), strike = posture2([[181], [185], [191], [194, 0], [203, 0], [205, 0], [209], [211], [215], [221], [227], [234, 227], [239], [245], [251, 0]]), crosscut = posture2([[754, 0], [772, 0], [775, 209], [779], [782, 779], [785], [791], [797], [803], [809, 0]]), drop = posture2([[646, 0], [647, 73], [656, 121], [679, 121], [683, 181]]), delayed = posture2([[1387, 0], [1388, 73], [1403, 121], [1432, 73], [1446, 0]]);

// actors/strike.js

var stroke = [
  [[-56, 188, -309, 1], [-104, 167, -257, 14], [-140, 158, -203, 19], [-182, 142, -165, 24], [-207, 130, -128, 20], [-252, 114, -71, 0]],
  [[-73, 194, -277, 0], [-140, 189, -204, 4], [-186, 182, -145, 14], [-236, 161, -55, 11], [-249, 144, 46, 18], [-228, 133, 139, 25], [-211, 116, 195, 13], [-192, 102, 249, 0]],
  [[-87, 198, -251, 0], [-156, 184, -189, 5], [-219, 178, -105, 13], [-241, 164, -44, 13], [-237, 147, 28, 11], [-215, 125, 88, 21], [-208, 107, 165, 15], [-178, 89, 225, 21], [-145, 79, 261, 13], [-113, 71, 290, 0]],
  [[-88, 196, -238, 0], [-154, 177, -212, 2], [-205, 167, -144, 8], [-241, 156, -71, 13], [-240, 143, 16, 8], [-225, 123, 100, 18], [-201, 104, 187, 23], [-163, 83, 238, 17], [-109, 68, 272, 15], [-55, 61, 291, 1]],
  [[-248, 157, -98, 0], [-252, 149, -49, 2], [-243, 140, 37, 8], [-229, 122, 120, 18], [-213, 105, 196, 21], [-181, 87, 241, 18], [-141, 74, 268, 15], [-95, 63, 280, 11], [-59, 58, 290, 0]],
  [[-232, 151, -125, 0], [-252, 147, -59, 2], [-244, 136, 59, 3], [-232, 127, 142, 10], [-202, 97, 216, 12], [-166, 81, 254, 14], [-118, 64, 271, 9], [-55, 54, 284, 0]],
  [[-237, 148, -121, 0], [-251, 138, -64, 2], [-242, 121, 49, 3], [-225, 114, 149, 8], [-200, 97, 208, 11], [-176, 87, 281, 3], [-124, 66, 283, 0]],
  [[-251, 141, 13, 0], [-241, 122, 70, 3], [-228, 113, 141, 7], [-209, 93, 188, 9], [-180, 77, 238, 4], [-158, 66, 246, 0]]
].map((pts) => {
  let curve2 = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z))), span = new THREE.CatmullRomCurve3(pts.map((p, j) => new THREE.Vector3(j * 54, p[3], 0))), pos = curve2.getPoints(36), width = span.getPoints(36), side = pos.map((p, j) => pos[Math.min(j + 1, 36)].clone().sub(pos[Math.max(j - 1, 0)]).cross(new THREE.Vector3(0, 1, 1)).normalize().multiplyScalar(width[j].y));
  return { pos, side };
}), lemon = new THREE.Color(16776132), sun = new THREE.Color(16763398), ember2 = new THREE.Color(15937585), tint2 = new THREE.Color();

// actors/burst.json
var burst_default = /* @__PURE__ */ campTable("actors/burst.json");

// actors/helix.js

var arc = (a) => new THREE.CatmullRomCurve3(a.map((v2) => new THREE.Vector3(...v2))).getSpacedPoints(38), strands = [
  arc([
    [-53, 219, -55],
    [-57, 201, -25],
    [-52, 191, 4],
    [-35, 180, 37],
    [-14, 162, 57],
    [13, 148, 68],
    [49, 122, 65],
    [84, 99, 40],
    [97, 79, 4]
  ]),
  arc([
    [10, 152, 0],
    [29, 174, 22],
    [63, 177, 18],
    [82, 163, 1],
    [86, 161, -19],
    [62, 149, -42],
    [14, 139, -48],
    [-34, 125, -43],
    [-65, 109, -13],
    [-67, 95, 21],
    [-51, 72, 48],
    [-20, 58, 59],
    [22, 52, 53]
  ])
];

// actors/upgrade.js


// actors/burst.js


// actors/upgrade.js
var sweepKeys = [burst_default.hero, burst_default.escort], actorKeys = burst_default.guide, neutral = Array(9).fill(0), v = new THREE.Vector3();
var motion = [
  [0, -0.5, 1.01, 1.01, 0.45, 0.52, 3, -5, 2],
  [-0.4, 0, 1, 1, 1.08, 0.64, 5, -8, 3],
  [-0.5, 0, 1.04, 1.03, 0.95, 0.86, 6, -11, 3],
  [0, 0, 1.022, 1.023, 1.5, 1.13, 5, -11, 3],
  [0.6, 0, 0.99, 1, 1.56, 1.49, 7, -12, 3],
  [0, 0, 1.01, 1, 1.53, 1.51, 6, -12, 3],
  [0.6, 0, 1, 0.97, 1.49, 1.34, 7, -15, 5],
  [0.1, -0.5, 1.01, 0.97, 0.93, 0.48, 4, -16, 0],
  [0.6, 0.5, 1.01, 1, 0.74, 0.39, 2, -15, -3],
  [0.6, 0, 1.01, 1.01, 1.15, 0.51, 3, -12, -3],
  [0.3, 0.6, 1.01, 1.02, 0.86, 0.58, 6, -8, 5],
  [1.1, 0.6, 1.04, 1.02, 0.92, 0.45, 5, -8, 4],
  [0.7, 0.6, 1, 1.01, 1.37, 0.85, 5, -8, 3],
  [1.1, 0.6, 1, 1.02, 1.42, 0.65, 5, -10, 3],
  [1.1, 0.7, 1, 1.01, 1.3, 0.33, 5, -10, 5],
  [1.1, 0.7, 1.03, 0.98, 0.93, 0.34, 6, -11, 2],
  [0.7, 0.8, 1.01, 1, 0.64, 0.62, 5, -12, 0],
  [1.2, 1.3, 1.02, 1.01, 0.91, 0.37, 2, -7, -5]
], palette3 = [0.29, 0.08, 0.71, 0.36, 0.14, 0.19, 0.105, 0.23, 0.25], profiles = motion.map((row) => [...row.slice(0, 6), ...palette3, ...row.slice(6)]);

// world/iron.js

function ironRect(part2, face2) {
  let back = face2 & 1;
  if (part2 === 0)
    return face2 >= 4 ? [144 + back * 120, 412, 120, 146] : face2 < 2 ? [120 + back * 12, 412, 12, 146] : [back * 120, 558, 120, 14];
  if (part2 <= 4) {
    let k = part2 - 1 + back * 4;
    return face2 >= 4 ? [48 * k, 0, 48, 220] : face2 < 2 ? [15 * k, 412, 15, 146] : [30 * k, 572, 30, 16];
  }
  if (part2 <= 8) {
    let k = part2 - 5 + back * 4;
    return face2 === 2 || face2 === 3 ? [240 + 18 * k, 558, 18, 30] : [24 * (k + (face2 < 2 ? 8 : 0)), 220, 24, 192];
  }
  return part2 <= 11 ? face2 < 2 ? [360, 588 + (2 * (part2 - 9) + back) * 14, 24, 14] : [120 * (part2 - 9), 588 + (face2 >= 4 ? back : back + 2) * 22, 120, 22] : face2 < 2 ? [360, 676 + (2 * (part2 - 12) + back) * 23, 24, 23] : face2 >= 4 ? [180 * (part2 - 12), 676 + back * 28, 180, 28] : [180 * (part2 - 12), 732 + back * 18, 180, 18];
}
function ironUV(geometry, side, part2) {
  let uv = geometry.attributes.uv, count = uv.count / 6;
  for (let face2 = 0; face2 < 6; ++face2) {
    let [x, y, w, h] = ironRect(part2, face2), first = face2 * count, end = first + count, ex = 0, ey = 0;
    for (let i = first; i < end; ++i) {
      let u = uv.getX(i), v2 = uv.getY(i);
      ex = Math.max(ex, Math.min(u, 1 - u)), ey = Math.max(ey, Math.min(v2, 1 - v2));
    }
    let scaled = (q, length, bevel) => {
      let scale = bevel > 0 ? Math.max(length, 2.35 / bevel) : length;
      return q < 0.5 ? q * scale : length - (1 - q) * scale;
    };
    for (let i = first; i < end; ++i) {
      let u = x + (side > 0 ? 384 : 0) + 2.5 + scaled(uv.getX(i), w - 5, ex), v2 = y + 2.5 + scaled(1 - uv.getY(i), h - 5, ey);
      uv.setXY(i, u / 768, 1 - v2 / 768);
    }
  }
}
function stockPaint(image, canvas) {
  if (image.width !== 768 || image.height !== 768) return !1;
  canvas.drawImage(image, 0, 0);
  let pixels = canvas.getImageData(0, 0, 768, 768).data, tag = 2166136261;
  for (let i = 0; i < pixels.length; i++) tag = Math.imul(tag ^ pixels[i], 16777619);
  return tag >>> 0 === 3548142433;
}
function ironMaterials(map, hardware, canvas) {
  let painted2 = new THREE.MeshBasicMaterial({ map });
  if (painted2.name = "Silver gate · brushed iron", !stockPaint(map.image, canvas)) return { painted: painted2, measured: painted2 };
  let measured = painted2.clone(), source = map.image, calibrated = { value: !0 };
  return measured.onBeforeRender = () => {
    calibrated.value = measured.map?.image === source;
  }, measured.customProgramCacheKey = () => "gate-locked-iron-1", measured.onBeforeCompile = (shader) => {
    shader.uniforms.uGateAtlas = { value: hardware }, shader.uniforms.uGateMeasured = calibrated;
    let vary = `varying vec2 vGateUV; varying vec3 vGateTint;
`;
    shader.vertexShader = vary + `attribute vec2 gateUV; attribute vec3 gateTint;
` + shader.vertexShader.replace("#include <uv_vertex>", `#include <uv_vertex>
        vGateUV = gateUV;
        vGateTint = gateTint;`), shader.fragmentShader = vary + `uniform sampler2D uGateAtlas; uniform bool uGateMeasured;
` + shader.fragmentShader.replace("#include <map_fragment>", `
        if (uGateMeasured) {
          diffuseColor *= texture2D(uGateAtlas, vGateUV);
          diffuseColor.rgb *= vGateTint;
        } else {
          #include <map_fragment>
        }`);
  }, { painted: painted2, measured };
}

// world/gates.js



// tracking.js

var FOCAL = 8460, track = [[671, -251, FOCAL, 1]], LAST = track.length - 1;
var clamp4 = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x)), rad2 = (angle) => angle * Math.PI / 180;
var aperture = [
  new Matrix412().set(0.99921613, -115178e-8, 0, -1938e-7, 31795e-8, 1.00109911, 0, 119065e-8, 0, 0, 1, 0, 216e-6, 314902e-8, 0, 1),
  new Matrix412().set(0.9999136, 2271e-8, 0, -4084e-8, 35036e-8, 1.00005771, 0, -22011e-8, 0, 0, 1, 0, 17181e-8, 30502e-8, 0, 1)
], reverse = aperture.map((m) => m.clone().invert());

// world/helpers.js


function group4(parent, name, x = 0, y = 0, z = 0) {
  let g = new THREE.Group();
  return g.name = name, g.position.set(x, y, z), parent?.add(g), g;
}
function mesh(parent, name, geometry, material, x = 0, y = 0, z = 0) {
  let m = new THREE.Mesh(geometry, material);
  return m.name = name, m.position.set(x, y, z), parent?.add(m), m;
}
function basic(color3, options = {}) {
  return new THREE.MeshBasicMaterial({ color: color3, ...options });
}
var boxCache = /* @__PURE__ */ new Map();
function box(parent, name, size, mat, pos, r = 0) {
  let key = size.join("/") + "/" + r;
  return boxCache.has(key) || boxCache.set(key, r ? new RoundedBoxGeometry2(...size, 2, r) : new THREE.BoxGeometry(...size)), mesh(parent, name, boxCache.get(key), mat, ...pos);
}
function paint2(width, height, draw) {
  let canvas = canvas2D(1, 1);
  canvas.width = width, canvas.height = height;
  let c = canvas.getContext("2d");
  draw?.(c, width, height);
  let tex = new THREE.CanvasTexture(canvas);
  return tex.colorSpace = THREE.SRGBColorSpace, tex.anisotropy = 4, tex;
}
function radial(rgb, alpha, curve2 = 1) {
  return paint2(144, 144, (c) => {
    let g = c.createRadialGradient(72, 72, 0, 72, 72, 72);
    for (let i = 0; i <= 12; i++) {
      let x = i / 12;
      g.addColorStop(x, "rgba(" + rgb + "," + alpha * Math.pow(1 - x * x, curve2) + ")");
    }
    c.fillStyle = g, c.fillRect(0, 0, 144, 144);
  });
}
function decal(parent, name, w, h, map, x, y, z, options = {}) {
  let material = basic(16777215, { map, transparent: !0, depthWrite: !1, ...options }), m = mesh(parent, name, new THREE.PlaneGeometry(w, h), material, x, y, z);
  return m.rotation.x = -Math.PI / 2, m.renderOrder = 2, m;
}

// world/gates.js
var openings = [
  ["north", -18.5, -630, 19.8],
  ["east", 513.5, -185.7, 65.15],
  ["inlet", -575.8, -375.7, -70],
  ["glacier", -574.8, 312.7, -115]
];
function solid(obj, shades, boost = 1) {
  let g = obj.geometry, n = g.attributes.normal, p = g.attributes.position, a = new Float32Array(3 * p.count), c = new THREE.Color(), [front2, top, side, bottom] = shades.map((v2) => new THREE.Color(v2));
  for (let i = 0; i < p.count; i++) {
    let x = n.getX(i), y = n.getY(i);
    c.copy(front2).lerp(side, Math.abs(x) ** 1.4).lerp(y > 0 ? top : bottom, Math.abs(y) ** 1.6), c.multiplyScalar(boost * (0.94 + 0.06 * Math.cos(0.029 * p.getY(i)) + 0.025 * Math.cos(0.25 * p.getX(i)))), c.toArray(a, 3 * i);
  }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
}
function panel(side, locked) {
  let pieces = [], trim = locked ? [9868698, 13291734, 5460314, 5064779] : [14647358, 15311452, 9910551, 8072211], plank = locked ? [8421511, 12501193, 4802379, 3617591] : [8720933, 11544866, 5112855, 4851476];
  function board(size, loc, colors, r = 0.8, angle = 0, gain = 1) {
    let obj = box(null, "", size, null, loc, r);
    obj.geometry = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone(), solid(obj, colors, gain), locked && ironUV(obj.geometry, side, pieces.length), obj.rotation.z = angle, obj.updateMatrix(), obj.geometry.applyMatrix4(obj.matrix), pieces.push(obj.geometry);
  }
  let W = 116.7, H2 = locked ? 132.45 : 134.65, shift2 = -side * 53;
  board([W - 4, H2 - 6, 6], [shift2, H2 * 0.5, 0], locked ? [2302767, 6908276, 2500406, 2500405] : [4326674, 6097416, 3409682, 3802641], 0);
  for (let i = 0; i < 4; i++) {
    let x = shift2 + (-1.5 + i) * 21.95;
    board([21.2, H2 - 15, 7.6], [x, H2 / 2, 0], plank, 0.75, 0, [0.87, 1.02, 0.97, 1.08][i]);
  }
  let seam = locked ? [5263190, 7698049, 5855332, 4209988] : [6627342, 10311472, 5772805, 4594187];
  for (let i of [-1, 1])
    board([15.8, H2 - 0.48, 14.2], [shift2 + i * 50.46, H2 / 2, 0], seam, 0.65), board([14.5, H2, 14.5], [shift2 + i * 50.46, H2 / 2, 0], trim, 1.3);
  board([87.7, 14.1, 13.3], [shift2, H2 - 7.5, 0], seam, 0.75), board([87.5, 13, 13.7], [shift2, H2 - 6.9, 0], trim, 1), board([88, 8, 12.9], [shift2, 4.2, 0], trim, 1, 0, 0.93);
  for (let k of locked ? [-1, 1] : [1]) board([129, 11.4, 3.8], [shift2, H2 * 0.48, k * 5.45], trim, 0.62, -side * rad2(48), 0.94);
  let g = mergeGeometries2(pieces);
  for (let item of pieces) item.dispose();
  return g.computeBoundingSphere(), g;
}
function outline2(parent, geom, pad, name = "Ink") {
  let p = geom.attributes.position, n = geom.attributes.normal, g = geom.clone(), a = g.attributes.position;
  for (let i = 0; i < p.count; i++) a.setXYZ(i, p.getX(i) + n.getX(i) * pad, p.getY(i) + n.getY(i) * pad, p.getZ(i) + n.getZ(i) * pad);
  return mesh(parent, name, g, basic(2167073, { side: THREE.BackSide }));
}
function makeLock() {
  let root = group4(null, "Padlock"), body2 = group4(root, "Gold housing", 0, 86, 0), s = new THREE.Shape();
  s.moveTo(-32, -38), s.lineTo(32, -38), s.quadraticCurveTo(50, -38, 51, -18), s.lineTo(47, 24), s.quadraticCurveTo(46, 37, 33, 37), s.lineTo(-33, 37), s.quadraticCurveTo(-46, 37, -47, 24), s.lineTo(-51, -18), s.quadraticCurveTo(-50, -38, -32, -38);
  let key = new THREE.Path();
  key.moveTo(-19, -21), key.lineTo(19, -21), key.lineTo(16, 1), key.bezierCurveTo(26, 25, -26, 25, -16, 1), key.closePath(), s.holes.push(key);
  let shell = new THREE.ExtrudeGeometry(s, { depth: 32, bevelEnabled: !0, bevelSegments: 6, steps: 1, bevelSize: 5, bevelThickness: 7, curveSegments: 12 });
  shell.translate(0, 0, -16);
  let outer = mesh(body2, "Rounded brass body", shell, basic(16777215, { vertexColors: !0 }));
  solid(outer, [13607940, 16440586, 8935429, 7091976], 1.02);
  let a = shell.attributes.color, p = shell.attributes.position, N = shell.attributes.normal, c = new THREE.Color();
  for (let i = 0; i < a.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    c.fromBufferAttribute(a, i), N.getX(i) < -0.7 && c.lerp(new THREE.Color(14134018), -N.getX(i) * 0.83);
    let highlight = Math.exp(-((N.getY(i) - 0.765) ** 2) / 0.038) * clamp4(N.getZ(i) * 2);
    c.multiplyScalar(0.96 + 0.065 * y / 38 - 0.07 * x / 54).lerp(new THREE.Color(16775028), 0.68 * highlight), Math.abs(x) < 23 && Math.abs(y) < 24 && Math.abs(z) < 18 && c.multiplyScalar(0.35), c.toArray(a.array, i * 3);
  }
  outline2(body2, shell, 1.45);
  let plate = new THREE.Shape();
  plate.moveTo(-13, -16), plate.lineTo(13, -16), plate.lineTo(10, 0), plate.bezierCurveTo(18, 19, -18, 19, -10, 0), plate.closePath();
  let face2 = new THREE.ShapeGeometry(plate);
  mesh(body2, "Keyhole lining", face2, basic(4792844), 0, 2.6, 22.1).scale.set(1.08, 1.25, 1), mesh(body2, "Keyhole recess", face2, basic(8552583), 0, 2.8, 22.2).scale.set(0.93, 1.025, 1);
  let pivot = group4(root, "Shackle pin", -28.5, 125, 0), path = new THREE.CatmullRomCurve3([[0, -15], [0, 20], [4, 33], [13, 40], [30, 42], [45, 39], [54, 31], [57, 21], [57, -15]].map((v2) => new THREE.Vector3(...v2, 0))), tubular = new THREE.TubeGeometry(path, 40, 10.7, 16, !1), steel = mesh(pivot, "Steel bow", tubular, basic(16777215, { vertexColors: !0 }));
  solid(steel, [8556956, 9677747, 5662835, 2502978]);
  let n = tubular.attributes.normal, attr = tubular.attributes.color, lit = new THREE.Color(15858687);
  for (let i = 0; i < n.count; i++) {
    let dot = -n.getX(i) * 0.23 + n.getY(i) * 0.77 + n.getZ(i) * 0.59;
    c.fromBufferAttribute(attr, i).lerp(lit, clamp4(dot) ** 13 * 0.94), c.toArray(attr.array, i * 3);
  }
  return outline2(pivot, tubular, 1.35), { root, pivot };
}
function createGates() {
  let root = group4(null, "Palisade gates"), shapes = [[panel(-1, !0), panel(1, !0)], [panel(-1, !1), panel(1, !1)]], leafMat = basic(16777215, { vertexColors: !0 }), shadow = radial("40,13,18", 0.64, 1.54), gates = openings.map(([id, x, z, deg], index) => {
    let gate = group4(root, id, x, 0, z);
    gate.rotation.y = -rad2(deg);
    let leaves = [-1, 1].map((side, j) => {
      let hinge = group4(gate, side < 0 ? "Left hinge" : "Right hinge", side * 111, 0, 0), iron = mesh(hinge, "Weathered boards", shapes[0][j], leafMat), red = mesh(hinge, "Painted spruce", shapes[1][j], leafMat), shade3 = decal(hinge, "Ground contact", 155, 36, shadow, -side * 52, 0.76, -2);
      if (shade3.material.opacity = 0.37, index === 0 && side < 0) {
        let pin = group4(hinge, "Latch", 103, 16, 8), ring = mesh(pin, "Latch ring", new THREE.TorusGeometry(4.5, 1.15, 6, 18), basic(3872269));
        box(pin, "Brass catch", [4, 5, 3], basic(16764776), [0, 0, 1], 0.4), pin.visible = !0;
      }
      return { hinge, side, iron, red };
    }), lock = makeLock();
    lock.root.position.set(0.45, 2, 30.45), gate.add(lock.root);
    let ao = decal(gate, "Padlock AO", 159, 55, shadow, 7, 1.1, 11);
    ao.material.opacity = 0.76;
    let contact2 = decal(gate, "Lock core shadow", 124, 32, shadow, 2, 1.4, 10);
    contact2.material.opacity = 0.9;
    let behind = decal(gate, "Contact on fence", 158, 142, shadow, 4, 66, 8.15);
    return behind.rotation.x = 0, behind.material.opacity = 0.8, { id, gate, leaves, lock, ao, behind, contact: contact2 };
  });
  function update(f, state) {
    for (let [i, o] of gates.entries()) {
      let open = i === 1 || !!state[o.id], turn = state[o.id + "Angle"] || 0;
      for (let { hinge, side, iron, red } of o.leaves)
        iron.visible = !open, red.visible = open, hinge.rotation.y = -side * rad2(open ? turn : 0);
      let b = i === 0 && state.replay, lift = b ? clamp4((f - 2208) / 8) : 0, spin = b ? clamp4((f - 2215) / 10) : 0, grown = b ? clamp4((f - 2209) / 10) : 0, vanish = b ? clamp4((f - 2226) / 5) : 0;
      o.lock.root.visible = !open && vanish < 1, o.lock.pivot.position.y = 125 + lift * 19, o.lock.pivot.rotation.y = spin * 1.06;
      let size = (1 + 0.16 * grown) * (1 - vanish);
      o.lock.root.scale.set(0.944 * size, 0.99 * size, 0.935 * size), o.ao.visible = o.behind.visible = o.contact.visible = o.lock.root.visible;
      let latch = o.leaves[0].hinge.getObjectByName("Latch");
      latch && (latch.visible = open);
    }
  }
  return { root, update, gates };
}

// world/markers.js

var stations = [
  { id: "north", x: -66.5, z: -545, angle: 20, art: "lock", cost: 200 },
  { id: "inlet", x: -479, z: -346.5, angle: -70, art: "lock", cost: 300 },
  { id: "glacier", x: -472, z: 225, angle: -115, art: "lock", cost: 400 },
  { id: "axe", x: 461, z: 72, angle: 65, art: "axe", cost: 100 },
  { id: "hunter", x: 723, z: -60, angle: 65, art: "worker", cost: 150 },
  { id: "supply", x: 149, z: -265, angle: 65, art: "line", cost: 150 },
  { id: "dispatch", x: 5, z: 144, angle: -25, art: "line", cost: 150 },
  { id: "mammothHunter", x: 274, z: -715, angle: 20, art: "worker", cost: 150 }
], payments = {
  north: [[1481, 1531, 745, 12, 200, 100, "relax"], [2165, 2204, 1087, 15, 100, 0, "hide"]],
  inlet: [[3929, 4049, 1967, 60, 300, 0, "hide"]],
  axe: [[529, 557, 269, 10, 100, 0, "hide"], [2012, 2056, 1012, 16, 200, 0, "relax"]],
  hunter: [[1309, 1346, 658, 15, 150, 0, "hide"]],
  supply: [[3239, 3287, 1626, 21, 150, 0, "hide"]],
  dispatch: [[3433, 3491, 1722, 22, 150, 0, "hide"]],
  mammothHunter: [[3803, 3842, 1904, 17, 150, 0, "hide"]]
}, tick2 = (f) => Math.floor(f / 6) * 3 + [-1, 0, 1, 1, 1, 2][f % 6], gold = [[2229, -19, -631]];
function padState(q, f, s) {
  let { id, art, cost } = q;
  if (id === "axe" && s.axe >= 2 && (art = "axe2", cost = 200), s[id] === !0 || !s.replay && id === "axe" && s.axe >= 3 || (id === "supply" || id === "mammothHunter") && !s.north || id === "dispatch" && !s.supply) return;
  let value = cost, active = !1, enlarge = 1;
  if (s.replay) {
    if (id === "axe" && f >= 559 && f < 608) {
      let t = tick2(f);
      if (f < 566) return {
        art: "axe",
        value: 0,
        cost: 100,
        active: !0,
        enlarge: [1.136, 0.85, 0.56, 0.293][t - tick2(559)]
      };
      if (f < 590) return;
      let k = t - tick2(590), scale = [0.231, 0.55, 0.884, 1.178, 1.39, 1.42, 1.394, 1.244, 1.118, 0.99];
      return { art: "axe2", value: 200, cost: 200, active: k < 9, enlarge: scale[k], bar: clamp4(k - 5, 0, 5) };
    }
    id === "north" && f >= 1513 && (value = 100);
    for (let [i, [a, b, first, n, from, remain, exit]] of (payments[id] || []).entries())
      if (!(id === "axe" && i !== s.axe - 1)) {
        if (f > b && exit === "hide" && f > b + 7) return;
        if (f >= a && f <= b + 7) {
          active = !0;
          let progress = clamp4((tick2(f) - first + 1) / n);
          if (value = Math.round(from - (from - remain) * progress), enlarge = 1 + 0.395 * clamp4((tick2(f) - tick2(a) + 1) / 4), f > b) {
            let p = clamp4((tick2(f) - tick2(b)) / 4);
            if (exit === "hide" ? enlarge = 1.395 * (1 - p) : (enlarge = 1.395 - 0.395 * p, id === "axe" && (value = 200)), enlarge < 0.075) return;
          }
        }
      }
    if (id === "axe" && f > 2056 && f < 2137) {
      let k = clamp4(tick2(f) - tick2(2117), 0, 10), scale = [1.389, 1.317, 1.244, 1.143, 1.058, 1, 0.961, 0.964, 0.981, 0.992, 1];
      return { art: "axe2", value: 200, cost: 200, active: k <= 4, enlarge: scale[k], bar: k };
    }
    if (art === "line" && id === "supply" && f < 2237 || id === "mammothHunter" && f < 2237) return;
  } else
    value = Math.max(0, cost - (s.paid?.[id] || 0)), id === s.paying && (active = !0, enlarge = 1.39);
  return { art, value, cost, active, enlarge };
}
function drawPad(canvas, data, image, artwork) {
  let c = canvas.getContext("2d"), { value, cost, active } = data;
  if (c.setTransform(3, 0, 0, 3, 0, 0), c.clearRect(0, 0, 130, 130), data.bar !== void 0) {
    c.save(), c.beginPath(), rounded(c, 19, 19, 92, 92, 11), c.clip(), c.drawImage(artwork, 0, 0, 130, 130), c.restore();
    let k = clamp4(data.bar / 5);
    c.lineWidth = 5.8, c.lineCap = "round", c.strokeStyle = "rgb(" + Math.round(28 + 220 * k) + ",255," + Math.round(16 + 213 * k) + ")";
    let d = 56 - 8 * k;
    for (let x of [-1, 1]) for (let y of [-1, 1])
      c.save(), c.translate(65, 65), c.scale(x, y), c.beginPath(), c.moveTo(d - 13, d), c.quadraticCurveTo(d, d, d, d - 13), c.stroke(), c.restore();
    return;
  }
  if (c.beginPath(), rounded(c, 18.5, 18.5, 93, 93, 8), c.fillStyle = "rgba(12,5,10,0.47)", c.fill(), value !== cost) {
    c.save(), c.clip();
    let rise = 93 * (1 - value / cost);
    c.fillStyle = "#25fa0c", c.fillRect(18.5, 111.5 - rise, 93, rise), c.restore();
  }
  c.lineWidth = 5.2, c.strokeStyle = active ? "#47ff13" : "rgba(255,252,242,.97)", c.lineCap = "round";
  let range = active ? 54 : 47.2;
  for (let x of [-1, 1]) for (let y of [-1, 1])
    c.save(), c.translate(65, 65), c.scale(x, y), c.beginPath(), c.moveTo(range - 14, range), c.quadraticCurveTo(range, range, range, range - 14), c.stroke(), c.restore();
  c.drawImage(image, 15, 15, 100, 100);
  let str = "$ " + value;
  c.font = "900 25.7px Arial, sans-serif", c.textBaseline = "middle", c.textAlign = "center", c.fillStyle = "#fffefa", c.strokeStyle = "rgba(25,13,20,.48)", c.lineWidth = 2.35, c.strokeText(str, 65, 95, 80), c.fillText(str, 65, 95, 80), c.lineWidth = 0.68, c.strokeStyle = "#fffefa", c.strokeText(str, 65, 95, 80);
}
async function createMarkers(ctx) {
  let root = group4(null, "Unlock stations"), icons = {}, stamps = {}, styleKeys = ["north", "inlet", "glacier", "axe", "worker", "line", "market", "worker2", "axe2"];
  await Promise.all(styleKeys.map(async (key) => {
    stamps[key] = await ctx.texture("ui/pad-" + key + ".png");
  })), await Promise.all(["worker", "lock", "axe", "axe2", "line"].map(async (name) => {
    icons[name] = await ctx.texture("ui/" + name + ".png");
  }));
  let plates = stations.map((q, index) => {
    let map = paint2(390, 390), base = group4(root, q.id, q.x, 2.35, q.z), plane = decal(base, "Upgrade · " + q.id, 130, 130, map, 0, 0, 0);
    map.minFilter = THREE.LinearFilter;
    let key = styleKeys[index];
    return stamps[key].minFilter = THREE.LinearFilter, stamps[key].anisotropy = 1, plane.renderOrder = 6, base.rotation.y = -rad2(q.angle), { base, plane, map, q, stamp: styleKeys[index], key: "" };
  }), bloom = radial("255,169,19", 0.96, 2.4), flash = paint2(256, 256, (c) => {
    let g = c.createRadialGradient(128, 128, 2, 128, 128, 128);
    for (let [p, v2] of [[0, "white"], [0.25, "#fffde8"], [0.35, "#fff289"], [0.43, "rgba(255,176,22,.88)"], [0.76, "rgba(255,114,0,.20)"], [1, "rgba(255,106,0,0)"]]) g.addColorStop(p, v2);
    c.fillStyle = g, c.fillRect(0, 0, 256, 256);
  }), ray = paint2(16, 64, (c) => {
    let g = c.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, "#ffffed"), g.addColorStop(0.5, "#fff36d"), g.addColorStop(1, "rgba(255,124,0,0)"), c.fillStyle = g, c.beginPath(), c.moveTo(8, 0), c.lineTo(15, 26), c.lineTo(8, 64), c.lineTo(1, 26), c.fill();
  }), fx = group4(root, "Unlock burst");
  function sprite(map) {
    let sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: !0, depthWrite: !1, depthTest: !1, blending: THREE.AdditiveBlending }));
    return sp.renderOrder = 70, fx.add(sp), sp;
  }
  let glow3 = sprite(flash), ring = meshRing(fx), motes = Array.from({ length: 32 }, (_, i) => sprite(i < 15 ? ray : bloom)), lines = [[3302, 262, -9, 356, 0], [3498, 2, 347, 234, Math.PI / 2]].map(([at3, u, v2, len, dir]) => {
    let band = group4(
      root,
      "Conveyor commissioning",
      -110.81 + u * 0.9063078 + v2 * 0.4226183,
      27,
      -116.59 - u * 0.4226183 + v2 * 0.9063078
    );
    band.rotation.y = rad2(25) - dir;
    let material = paint2(256, 128, (c, w, h) => {
      let ramp4 = c.createLinearGradient(0, 0, 0, h);
      for (let [p, v3] of [[0, 0], [0.19, 0.12], [0.4, 0.43], [0.5, 0.47], [0.65, 0.48], [0.8, 0.13], [1, 0]])
        ramp4.addColorStop(p, "rgba(255,202,75," + v3 + ")");
      c.fillStyle = ramp4, c.fillRect(0, 0, w, h);
    }), light = decal(band, "Ribbon of light", len + 19, 166, material, 0, 0, 0, { blending: THREE.AdditiveBlending }), dots = Array.from({ length: 56 }, (_, i) => {
      let m = new THREE.Sprite(new THREE.SpriteMaterial({
        map: flash,
        blending: THREE.AdditiveBlending,
        transparent: !0,
        depthWrite: !1,
        color: 16775357
      }));
      return m.renderOrder = 15, band.add(m), m;
    });
    return (f) => {
      let t = (f - at3) / 27;
      if (band.visible = t >= 0 && t < 1, !band.visible) return;
      let peak = at3 === 3302 ? 9 : 8;
      light.material.opacity = (f - at3 < peak ? clamp4((f - at3) / peak) : clamp4(1 - (f - at3 - peak) / 5)) * 0.83, dots.forEach((m, i) => {
        let u2 = i * 0.6180339 % 1, age = clamp4((t - u2 * 0.28) * 1.42);
        m.position.set((i * 0.377124 % 1 - 0.5) * len, 12 + age * (75 + 50 * u2), Math.sin(49 * i) * 33), m.scale.setScalar(i % 6 === 0 ? 100 : 19 + 5 * Math.sin(i)), m.material.opacity = (i % 6 === 0 ? 0.29 : 0.96) * Math.sin(Math.PI * age);
      });
    };
  });
  function update(f, state) {
    lines.forEach((line, i) => {
      let at3 = state.opened?.[i ? "dispatch" : "supply"];
      line(state.replay ? f : at3 == null ? 0 : (i ? 3498 : 3302) + f - at3);
    });
    for (let a of plates) {
      let v2 = padState(a.q, f, state);
      if (a.base.visible = !!v2, !v2) continue;
      let key = [v2.art, v2.value, v2.active, v2.bar].join("/");
      a.key !== key && (v2.value === v2.cost && !v2.active ? a.plane.material.map = stamps[v2.art === "axe2" ? "axe2" : a.stamp] : (drawPad(a.map.image, v2, icons[v2.art].image, stamps[v2.art]?.image), a.map.needsUpdate = !0, a.plane.material.map = a.map), a.key = key), a.base.scale.setScalar(v2.enlarge);
    }
    let event = state.replay ? gold.find(([at3]) => f >= at3 && f < at3 + 28) : state.burst;
    if (fx.visible = !!event && f >= event[0] && f < event[0] + 28, event) {
      let [at3, x, z] = event, age = f - at3, u = clamp4(age / 26);
      fx.position.set(x, at3 === 2229 ? 78 : 32, z), glow3.scale.setScalar(80 + 385 * clamp4(age / 5)), glow3.material.opacity = (1 - clamp4((age - 5) / 8)) * 0.96, ring.scale.setScalar(5 + 127 * clamp4(age / 9)), ring.material.opacity = 1 - clamp4((age - 6) / 6), motes.forEach((m, i) => {
        let phi = i * 2.39996, r = (38 + 150 * u) * (1 + 0.24 * Math.sin(i * 13)), q = i < 15 ? 5 : 22;
        m.position.set(Math.cos(phi) * r, Math.sin(phi) * r * 0.92 + 25 * u, -Math.sin(phi) * r * 0.37), m.scale.set(q * (1 - u * 0.5), i < 15 ? 88 * (1 - u) : q, 1), m.material.rotation = phi + Math.PI / 2, m.material.opacity = clamp4(1.1 - u * (1.2 + 0.35 * Math.cos(i * 8)));
      });
    }
  }
  return { root, update, plates };
}
function meshRing(parent) {
  let m = new THREE.Mesh(new THREE.RingGeometry(0.948, 1, 48), basic(16771731, { transparent: !0, depthWrite: !1, depthTest: !1, blending: THREE.AdditiveBlending }));
  return m.rotation.x = -Math.PI / 4, m.renderOrder = 69, parent.add(m), m;
}

// world/hardware.js

async function fitHardware(ctx, gates) {
  let [atlas, img, ironMap] = await Promise.all([
    ctx.texture("world/hardware.png"),
    ctx.image("world/depth.png"),
    ctx.texture("world/gate-locked.png")
  ]), ctx2 = canvas2D(1, 1), W = ctx2.width = img.width, H2 = ctx2.height = img.height, c = ctx2.getContext("2d");
  c.drawImage(img, 0, 0);
  let depth = c.getImageData(0, 0, W, H2).data, metal = ironMaterials(ironMap, atlas, c), p = new THREE.Vector3(), verts = Array.from({ length: 3 }, () => new THREE.Vector3()), normal = new THREE.Vector3(), tmp = new THREE.Vector3(), eye = new THREE.Vector3(0, Math.SQRT1_2, Math.SQRT1_2), tileW = W / 5, tileH = H2 / 3, mats = /* @__PURE__ */ new Map();
  function fit(mesh2, gate, id, kind, iron = !1) {
    let geo = mesh2.geometry.index ? mesh2.geometry.toNonIndexed() : mesh2.geometry.clone(), { position, color: color3 } = geo.attributes, uv = new Float32Array(position.count * 2), project = (point2) => point2.set(
      tileW * id + 272 + 2 * (point2.x - gate.position.x),
      tileH * kind + 426 + Math.SQRT2 * (point2.z - gate.position.z - point2.y),
      point2.y + 32
    );
    for (let i = 0; i < position.count; i += 3) {
      for (let j = 0; j < 3; j++) verts[j].fromBufferAttribute(position, i + j).applyMatrix4(mesh2.matrixWorld);
      normal.subVectors(verts[1], verts[0]).cross(tmp.subVectors(verts[2], verts[0])).normalize(), p.copy(verts[0]).add(verts[1]).add(verts[2]).multiplyScalar(1 / 3), project(p);
      let height = depth[4 * (Math.floor(p.y) * W + Math.floor(p.x))], bind = normal.dot(eye) > 0.085 && height && Math.abs(p.z - height) < (kind === 0 ? 4.6 : 5.5);
      for (let j = 0; j < 3; j++)
        if (bind) {
          let a = project(verts[j]);
          uv[2 * (i + j)] = a.x / W, uv[2 * (i + j) + 1] = 1 - a.y / H2, color3.setXYZ(i + j, 1, 1, 1);
        } else
          uv[2 * (i + j)] = 1.5 * tileW / W, uv[2 * (i + j) + 1] = 1 - 2.5 * tileH / H2;
    }
    if (iron) {
      geo.setAttribute("gateUV", new THREE.BufferAttribute(uv, 2)), geo.setAttribute("gateTint", color3), geo.deleteAttribute("color"), mesh2.geometry = geo, mesh2.material = metal.measured;
      return;
    }
    geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)), mesh2.geometry = geo;
    let original = mesh2.material;
    if (!mats.has(original)) {
      let mat = original.clone();
      mat.map = atlas, mat.name = "Wood grain and worked brass", mats.set(original, mat);
    }
    mesh2.material = mats.get(original);
  }
  for (let [i, m] of gates.gates.entries()) {
    gates.update(0, { north: !1 }), m.gate.updateWorldMatrix(!0, !0);
    for (let { iron, red } of m.leaves)
      i !== 1 ? fit(iron, m.gate, [0, -1, 3, 4][i], 0, !0) : (iron.geometry = iron.geometry.clone(), iron.geometry.deleteAttribute("color"), iron.material = metal.painted), i < 2 && fit(red, m.gate, i === 0 ? 1 : 2, 0);
    i !== 1 && m.lock.root.traverse((o) => {
      let kind = o.name === "Rounded brass body" ? 1 : o.name === "Steel bow" ? 2 : 0;
      kind && fit(o, m.gate, [0, -1, 3, 4][i], kind);
    });
  }
  return atlas;
}

// world/lighting.js


// world/charts.json
var charts_default = /* @__PURE__ */ campTable("world/charts.json");

// world/lighting.js
function attachLens(ctx, material, kind) {
  let original = material.onBeforeCompile, key = material.customProgramCacheKey(), dim = ctx.renderer.getDrawingBufferSize(new THREE.Vector2());
  material.customProgramCacheKey = () => key + "-lens-" + kind, material.onBeforeCompile = function(shader, ...args) {
    original.call(this, shader, ...args), shader.uniforms.uFrameSize = { value: dim }, shader.fragmentShader = `uniform vec2 uFrameSize;
` + shader.fragmentShader.replace(
      "#include <colorspace_fragment>",
      `#include <colorspace_fragment>
        vec2 uvLens=(gl_FragCoord.xy-.5*uFrameSize)*2./uFrameSize.y;
        float lensQ=.43-clamp(dot(uvLens,uvLens),0.,1.28);
        vec3 middle=gl_FragColor.rgb-.446;
        vec3 slope=${kind === "soil" ? "vec3(13.3,15.25,14.8)" : kind === "road" ? "vec3(9.4,9.5,8.85)" : "max(vec3(1.),vec3(15.6,18.9,18.7)-vec3(47.,58.,57.)*middle*middle)"};
        gl_FragColor.rgb=clamp(gl_FragColor.rgb+lensQ*slope/255.,0.,1.);
      `
    );
  };
}
async function installTimberLighting(ctx, landscape) {
  let pal = landscape.palisade;
  landscape.ground.road.material.side = THREE.DoubleSide, landscape.ground.earth.material.map = await ctx.texture("world/soil.png"), attachLens(ctx, landscape.ground.earth.material, "soil"), attachLens(ctx, landscape.ground.road.material, "road"), landscape.ground.road.material.color.setRGB(0.97, 0.97, 0.985);
  let strength = { value: 1 };
  async function material(key) {
    let path = "world/curve-" + key + ".webp", packed = globalThis.__SNOW_FILES__, optics = !ctx.standalone && (!packed || packed[path]), [texture, angular, curve2] = await Promise.all([
      ctx.texture("world/" + key + ".png"),
      ctx.texture("world/angle-" + key + ".webp"),
      optics ? ctx.texture(path) : null
    ]);
    curve2 && (curve2.colorSpace = THREE.NoColorSpace, curve2.minFilter = THREE.LinearFilter, curve2.generateMipmaps = !1, curve2.anisotropy = 1);
    let originalDirection = angular.image, curveGain = { value: 1 };
    angular.colorSpace = THREE.NoColorSpace, angular.minFilter = THREE.LinearFilter, angular.generateMipmaps = !1, angular.anisotropy = 1, texture.anisotropy = 1, texture.minFilter = THREE.LinearFilter, texture.magFilter = THREE.LinearFilter;
    let mat = pal.perimeter.material.clone();
    mat.name = "Timber · " + key;
    let initial = texture.image, base = mat.map.image, eye = new THREE.Vector3(), calibrated = { value: 1 }, facing = { value: 1 }, inverse = new THREE.Matrix4();
    return mat.onBeforeRender = (r, s, c, g, o) => {
      eye.setFromMatrixColumn(c.matrixWorld, 2).transformDirection(inverse.copy(o.matrixWorld).invert()), facing.value = mat.map?.image === base ? THREE.MathUtils.smoothstep((eye.y + eye.z) * Math.SQRT1_2, 0.91, 0.999) : 0, calibrated.value = texture.image === initial ? 1 : 0, curveGain.value = angular.image === originalDirection ? 1 : 0;
    }, mat.customProgramCacheKey = () => curve2 ? "wood-v4-satin" : "wood-v3", mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTimber = { value: texture }, shader.uniforms.uStrength = strength, shader.uniforms.uAngular = { value: angular }, curve2 && (shader.uniforms.uTimberCurve = { value: curve2 }, shader.uniforms.uTimberGain = curveGain, shader.fragmentShader = `uniform sampler2D uTimberCurve; uniform float uTimberGain;
` + shader.fragmentShader), shader.uniforms.uCalibrated = calibrated, shader.uniforms.uFacing = facing, shader.uniforms.uChart = { value: new THREE.Vector4(...charts_default[key]) }, shader.vertexShader = `varying vec3 vTimber;
` + shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 vTimber=position;`
      ), shader.fragmentShader = `varying vec3 vTimber;
uniform sampler2D uTimber, uAngular;
uniform vec4 uChart;
uniform float uStrength,uFacing,uCalibrated;
` + shader.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
        vec2 tile=(vec2(vTimber.x,0.70710678*(vTimber.z-vTimber.y))-uChart.xy)/uChart.zw;
        vec4 fit=texture2D(uTimber,vec2(tile.x,1.-tile.y));
        float edge=min(min(tile.x,1.-tile.x),min(tile.y,1.-tile.y));
        float good=step(0.,edge)*step(.002,fit.a)*(1.-smoothstep(4.,16.,abs(fit.a*255.-1.-vTimber.y)));
        good*=uStrength*uFacing;
        diffuseColor.rgb=mix(diffuseColor.rgb,fit.rgb*diffuse,good);
        `).replace("#include <colorspace_fragment>", `#include <colorspace_fragment>
        vec4 linearLobe=texture2D(uAngular,vec2(tile.x,1.-tile.y));
         vec3 response=linearLobe.rgb*255.-128.;
        vec2 slopeRay=gl_FragCoord.xy/uFrameSize*2.-1.;
        float shift=response.r/3.+dot(response.gb,vec2(slopeRay.x,-slopeRay.y))*.5;
        ${curve2 ? `// Directional response uses the post UVs and the current ray. Both alpha channels hold the two third-order terms.
        vec2 omega=vec2(slopeRay.x,-slopeRay.y);
        vec4 squareLobe=texture2D(uTimberCurve,vec2(tile.x,1.-tile.y));
         vec3 curvature=squareLobe.rgb*255.-128.;
        vec3 basis=vec3(omega.x*omega.x-.24,omega.x*omega.y,omega.y*omega.y-.24);
        shift+=3.25*uTimberGain*dot(curvature,basis);
         shift+=4.5*uTimberGain*dot(vec2(linearLobe.a,squareLobe.a)*255.-223.,omega*(omega*omega-.54));` : ""}
        gl_FragColor.rgb=clamp(gl_FragColor.rgb+good*uCalibrated*clamp(shift,-52.,52.)/255.,0.,1.);
        `);
    }, attachLens(ctx, mat, "wood"), mat;
  }
  let [wood, rail2, closed, open] = await Promise.all(["wood", "rail", "closed", "open"].map(material));
  pal.perimeter.material = wood, pal.roadside.material = rail2, pal.gate.material = closed;
  let set = pal.setOpen;
  return pal.setOpen = (on) => {
    set(on), pal.gate.material = on ? open : closed;
  }, landscape.ground.shadows.material.map = await ctx.texture("world/ambient.png"), landscape.ground.shadows.material.opacity = 1, { strength, materials: [wood, rail2, closed, open] };
}

// <stdin>
var stdin_default = {
  createLandscape,
  createForest,
  createEconomy,
  worldFromWorkshop,
  workshopSlots,
  itemHeight: STEP,
  createHunter,
  createAssistant,
  createCustomer,
  createBear,
  createMammoth,
  createFrontier,
  hitMaterial,
  createOrbit,
  createHealthBar,
  createAura,
  createClawSweep,
  preparePelt,
  createLeavingCustomer,
  preserve,
  applyParka,
  stride: queue_default,
  createGates,
  openings,
  createMarkers,
  stations,
  fitHardware,
  installTimberLighting
};

return stdin_default;
}
