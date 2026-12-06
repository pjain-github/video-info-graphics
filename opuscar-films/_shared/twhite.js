// ------------------------------------------------------------------ projection (data is light, never paint)
const col = h => new THREE.Color(h);
const U = {
  uNow: { value: 0 }, uProj: { value: 1 }, uProjPos: { value: new THREE.Vector3(.5, 3.4, 2.4) },
  uHV: { value: 0 }, uByF: { value: 0 }, uByS: { value: 0 }, uCoral: { value: 0 },
  uWorkX: { value: -9999 }, uCoilHV: { value: 0 }, uCoilLV: { value: 0 }, uCoreOn: { value: 0 },
  uDye: { value: 0 }, uField: { value: 0 }, uLVflash: { value: 0 }, uExit: { value: 0 }, uWin: { value: 0 },
  cAmber: { value: col('#ffa13d') }, cCyan: { value: col('#19d3f3') }, cViolet: { value: col('#8b5cf6') },
  cViolet2: { value: col('#d6ccff') }, cCoral: { value: col('#ff4d6d') }, cWork: { value: col('#9db8ff') },
};
const HEAD = /* glsl */`
uniform float uNow, uProj, uHV, uByF, uByS, uCoral, uWorkX, uCoilHV, uCoilLV, uCoreOn, uDye, uField, uLVflash, uExit, uWin;
uniform vec3 uProjPos, cAmber, cCyan, cViolet, cViolet2, cCoral, cWork;
varying vec4 vData; varying vec3 vWP; varying vec3 vWN;
// a moving train of bright heads along a path of length L (s in 0..1)
float pulse(float s, float L, float speed, float spacing, float len){
  float d = mod(s * L - uNow * speed, spacing); return exp(-d / len) * smoothstep(spacing, spacing * .85, d + .0);
}
vec3 projLight(){
  vec3 P = vWP * 500.; vec3 N = normalize(vWN);
  float kind = vData.x, s = vData.y, win = vData.z;
  vec3 c = vec3(0.);
  if (kind > .5 && kind < 1.5) {                              // 1 high-voltage line: wire and left bushing
    float on = step(s, uHV);
    c += cAmber * on * (.35 + 2.4 * pulse(s, 2600., 760., 260., 40.));
  } else if (kind > 5.5 && kind < 6.5) {                      // 6 the stream that tries to feed the building
    float on = step(uByS, s) * step(s, uByF);
    c += cAmber * on * (.3 + 2.4 * pulse(s, 1450., 900., 230., 40.));
  } else if (kind > 1.5 && kind < 2.5) {                      // 2 high-voltage coil: light climbs the turns
    float on = smoothstep(uCoilHV, uCoilHV - .12, s);
    c += cAmber * on * (1.5 + .5 * sin(uNow * 6. - s * 9.)) * step(.001, uCoilHV);
  } else if (kind > 2.5 && kind < 3.5) {                      // 3 low-voltage coil
    float on = smoothstep(uCoilLV, uCoilLV - .12, s);
    c += cCyan * on * (1.5 + .5 * sin(uNow * 6. - s * 9.) + 1.8 * uLVflash) * step(.001, uCoilLV);
  } else if (kind > 3.5 && kind < 4.5) {                      // 4 the core: work light, violet dye, then the field
    float lam = .72 + .28 * step(.5, fract(P.z / 9.));
    c += cWork * .35 * uCoreOn * lam;
    float d = min(s, 1. - s);
    float dye = smoothstep(uDye, uDye - .03, d) * step(.001, uDye);
    c = mix(c, cViolet * 1.5 * lam, dye);
    c += cViolet2 * uField * dye * 2.6 * pulse(s, 1300., 380., 260., 55.) * lam;
  } else if (kind > 6.5 && kind < 7.5) {                      // 7 the stream out: right bushing and wire to the building
    float on = step(s, uExit);
    c += cCyan * on * (.35 + 2.2 * pulse(s, 1250., 700., 210., 36.));
  } else if (kind > 4.5 && kind < 5.5) {                      // 5 the data centre
    if (win > .5) {
      float k = clamp((uWin - s * .5) / .3, 0., 1.);
      c += cCyan * k * 2.2;
    }
    float xm = P.x - 790., ym = P.y - 410., ax = abs(xm), ay = abs(ym);
    float cross = (1. - smoothstep(5., 12., abs(ax - ay))) * step(max(ax, ay), 46.) * step(.5, N.z);
    c += cCoral * uCoral * (cross * 3.2 + .45 * smoothstep(.5, 1., N.y + step(.5, N.z) * .5));
  }
  // the work light that wipes through the open tank (left to right)
  bool inTank = abs(P.x) < 214. && P.y > 18. && P.y < 246. && abs(P.z) < 134.;
  if (inTank && kind < .5) c += cWork * .3 * smoothstep(uWorkX, uWorkX - 40., P.x);
  float dirK = .45 + .55 * max(dot(N, normalize(uProjPos - vWP)), 0.);
  return c * dirK * uProj;
}`;
function projMaterial(opts) {
  const m = new THREE.MeshStandardMaterial(opts);
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec4 aData; varying vec4 vData; varying vec3 vWP; varying vec3 vWN;`)
      .replace('#include <fog_vertex>', `#include <fog_vertex>\n vData = aData; vWP = (modelMatrix * vec4(transformed, 1.)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\n${HEAD}`)
      .replace('#include <opaque_fragment>', `outgoingLight += projLight() * mix(diffuseColor.rgb, vec3(1.), .15) * 1.3;\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'proj-transformer';
  return m;
}

// ------------------------------------------------------------------ geometry (model units; the root group scales them)
const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
function tag(g, kind, sFn, win = 0) {
  const n = g.attributes.position.count, a = new Float32Array(n * 4), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < n; i++) { a[i * 4] = kind; a[i * 4 + 1] = sFn ? sFn(p.getX(i), p.getY(i), p.getZ(i), uv.getX(i)) : 0; a[i * 4 + 2] = win; }
  g.setAttribute('aData', new THREE.BufferAttribute(a, 4)); return g;
}
const box = (cx, cy, cz, w, h, d) => new THREE.BoxGeometry(w, h, d).translate(cx, cy, cz);
function rod(a, b, r, seg = 5) {
  const A = V(a), B = V(b), L = A.distanceTo(B), g = new THREE.CylinderGeometry(r, r, L, seg, 1, false);
  g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()));
  return g.translate(A.x, A.y, A.z);
}
function pylon(x0) {
  const gs = [], hs = [0, 125, 250, 375, 500], half = h => 45 - 33 * h / 500;
  const cs = h => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x0 + a * half(h), h, b * half(h)]);
  for (let c = 0; c < 4; c++) gs.push(rod(cs(0)[c], cs(500)[c], 4));
  hs.forEach(h => { const q = cs(h); for (let c = 0; c < 4; c++) gs.push(rod(q[c], q[(c + 1) % 4], 2.6)); });
  for (let i = 0; i < 4; i++) { const a = cs(hs[i]), b = cs(hs[i + 1]); for (let c = 0; c < 4; c++) { gs.push(rod(a[c], b[(c + 1) % 4], 1.8)); gs.push(rod(a[(c + 1) % 4], b[c], 1.8)); } }
  gs.push(rod([x0, 440, -115], [x0, 440, 115], 3), rod([x0, 440, -115], [x0, 500, 0], 2.4), rod([x0, 500, 0], [x0, 440, 115], 2.4));
  return gs.map(g => tag(g, 0));
}
const TOWERS = [-1700, -1300, -900, -500];
const BL = [-170, 310, 0], BR = [170, 310, 0];
const sag = (a, b, drop, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const s = i / n; return [lerp(a[0], b[0], s), lerp(a[1], b[1], s) - drop * Math.sin(Math.PI * s), lerp(a[2], b[2], s)]; });
const WIRE = (() => { const stops = [[-2100, 500, 0], ...TOWERS.map(x => [x, 500, 0]), BL]; let p = [stops[0]]; for (let i = 0; i < stops.length - 1; i++) p = p.concat(sag(stops[i], stops[i + 1], i === stops.length - 2 ? 12 : 34).slice(1)); return p; })();
const polyTube = (pts, r, n) => { const path = new THREE.CurvePath(); for (let i = 0; i < pts.length - 1; i++) path.add(new THREE.LineCurve3(V(pts[i]), V(pts[i + 1]))); return new THREE.TubeGeometry(path, n, r, 6, false); };
const BYPASS = [BL, [-170, 560, 0], [790, 560, 0], [790, 380, 0]];
const EXIT = [BR, [170, 440, 0], [1000, 440, 0], [1000, 380, 0]];
const ellipse = (cx, y, cz, rx, rz, n = 40) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return new THREE.Vector3(cx + rx * Math.cos(a), y, cz + rz * Math.sin(a)); });
const ringTube = (cx, y, rx, rz, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ellipse(cx, y, 0, rx, rz), true), 48, r, 6, true);
// position along the core loop, 0 at the middle of the left limb, increasing clockwise
const coreS = (x, y) => { let a = -Math.atan2(y - 130, x) + Math.PI; a = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); return a / (Math.PI * 2); };

const parts = [];
// pylons and the line
for (const x of TOWERS) parts.push(...pylon(x));
parts.push(tag(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(WIRE.map(V)), 260, 4, 6, false), 1, (x, y, z, u) => u));
parts.push(tag(polyTube(BYPASS, 4, 160), 6, (x, y, z, u) => u));
parts.push(tag(polyTube(EXIT, 4, 160), 7, (x, y, z, u) => u * .93 + .0));
// tank, open at the front (the cover is separate)
parts.push(tag(box(0, 130, -126, 420, 220, 8), 0), tag(box(-206, 130, 0, 8, 220, 260), 0), tag(box(206, 130, 0, 8, 220, 260), 0));
parts.push(tag(box(0, 24, 0, 420, 8, 260), 0), tag(box(0, 236, 0, 420, 8, 260), 0));
for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) parts.push(tag(box(sd * (232 + i * 18), 130, 0, 6, 190, 200), 0));
// bushings
for (const [bx, kind] of [[-170, 1], [170, 7]]) {
  for (let k = 0; k < 4; k++) parts.push(tag(new THREE.CylinderGeometry(22 - k * 2, 22 - k * 2, 12, 24).translate(bx, 246 + k * 22, 0), kind, () => kind === 1 ? 1 : 0));
  parts.push(tag(new THREE.CylinderGeometry(9, 9, 70, 12).translate(bx, 275, 0), kind, () => kind === 1 ? 1 : 0));
}
// core: two yokes and two limbs, 90 deep
for (const g of [box(0, 205, 0, 320, 50, 90), box(0, 55, 0, 320, 50, 90), box(-135, 130, 0, 50, 100, 90), box(135, 130, 0, 50, 100, 90)]) parts.push(tag(g, 4, coreS));
// coils (rings of tube around the limbs)
for (let i = 0; i < 14; i++) parts.push(tag(ringTube(-135, 90 + i * 6.4, 42, 60, 3.4), 2, (x, y) => (y - 86) / 90));
for (let i = 0; i < 7; i++) parts.push(tag(ringTube(135, 92 + i * 13, 40, 57, 5.4), 3, (x, y) => (y - 86) / 90));
// the data centre
parts.push(tag(box(900, 190, 0, 320, 380, 260), 5, null, 0));
for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) parts.push(tag(box(800 + c * 100, 90 + r * 56, 132, 56, 32, 8), 5, () => (r * 3 + c) / 15, 1));

const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const white = '#f1f1ef';
const model = new THREE.Mesh(mergeGeometries(parts), projMaterial({ color: white, roughness: .88, metalness: 0 }));
model.castShadow = model.receiveShadow = true; root.add(model);
// the front cover: lifts away at "steps it down"
const coverMat = projMaterial({ color: white, roughness: .88, transparent: true });
const cover = new THREE.Mesh(tag(box(0, 0, 0, 420, 220, 8), 0), coverMat); cover.position.set(0, 130, 130); cover.castShadow = true; root.add(cover);
// plate and plinth
const plate = new THREE.Mesh(tag(box(-500, -6, 0, 3800, 12, 1000), 0), projMaterial({ color: '#202327', roughness: .5 })); plate.receiveShadow = true; root.add(plate);
const plinth = new THREE.Mesh(tag(box(-500, -170, 0, 3900, 316, 1100), 0), projMaterial({ color: '#17181a', roughness: .5 })); plinth.receiveShadow = true; root.add(plinth);
