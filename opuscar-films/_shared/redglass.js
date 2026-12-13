// ================================================================ RED GLASS (merged theme)
// Projection-room blocks + the red/glass graphic language: dark rounded glass cards with a soft
// glow edge, bold headlines whose second line is red, tracked red kickers, tilted red pills,
// glowing floor rings under the subject and light-tube links between blocks (animation colours by meaning; red is for text).
// Needs: HEAD (THREE, scene, S, g, W, H, F, FN, txt, width, env, seg, eo, ss, projP) and C2D.
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
// THEME TOKENS: one red, one family (Helvetica Neue) in fixed weights, one glass. Every kit (capnews, briefing) uses these.
const RED2 = '#ff3b4a', ORANGE2 = '#ff8a3d', RED_D = '#e9a23b', MUTED = 'rgba(220,226,235,.66)', GLASS = 'rgba(13,15,21,.84)', EDGE = 'rgba(130,155,255,.20)';
const BOLD = px => `800 ${px}px ${FN}`, SEMI = px => `600 ${px}px ${FN}`;   // headlines + captions / kickers; values use F.thin, labels F.med, notes F.mono
// PALETTE: RED IS FOR TEXT (big values, headline keywords, kickers, stamps, highlighter); the ANIMATION (3D models, links,
// rings, particles, glows) uses the other colours by meaning, two or three per scene: AMBER = electricity, money flowing,
// demand; CYAN = working, delivered, efficient, domestic; VIOLET = materials, fields, ghosts / speculative; ORANGE = delay,
// shortage, heat, risk. RED_D (the default 3D glow for redLink / redPath / floorRing / rackRows) is therefore amber; pass a
// colour to pick another. Red in 3D only by rare exception.
const AMBER2 = '#e9a23b', CYAN2 = '#3fb8c9', VIOLET2 = '#8f83f0';
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
// a dark glass panel: rounded, faint cool glow, thin edge, top sheen
function glass(x, y, w, h, a, o = {}) {
  if (a <= 0) return; const r = o.r ?? 18; g.save(); g.globalAlpha = a;
  g.shadowColor = o.glow || 'rgba(70,100,255,.30)'; g.shadowBlur = 34; g.fillStyle = GLASS; rr(x, y, w, h, r); g.fill(); g.shadowBlur = 0;
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgba(255,255,255,.06)'); gr.addColorStop(.35, 'rgba(255,255,255,0)'); g.fillStyle = gr; rr(x, y, w, h, r); g.fill();
  g.lineWidth = 1.5; g.strokeStyle = o.edge || EDGE; rr(x, y, w, h, r); g.stroke(); g.restore();
}
const kicker = (s, x, y, a, col = RED2, o = {}) => txt(s, x, y, SEMI(o.px || 20), col, a, { ls: o.ls ?? 6, ...o });
// a small tilted pill, red outline + red text (like a stamp): AFFECTED / INVESTS / BUYS
function pill(s, x, y, a, o = {}) {
  if (a <= 0) return; const col = o.col || RED2, px = o.px || 22, k = eo(Math.min(1, a * 1.4));
  const w = width(s, BOLD(px), 2) + 30, h = px + 18; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate((o.rot ?? -4) * Math.PI / 180); g.scale(.7 + .3 * k, .7 + .3 * k);
  g.shadowColor = col; g.shadowBlur = 16; g.fillStyle = 'rgba(20,6,9,.9)'; rr(-w / 2, -h / 2, w, h, 7); g.fill(); g.shadowBlur = 0;
  g.lineWidth = 2.5; g.strokeStyle = col; rr(-w / 2, -h / 2, w, h, 7); g.stroke();
  g.font = BOLD(px); g.letterSpacing = '2px'; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 1, 1); g.restore();
}
// headline: kicker, bold white line, bold red line. pos: 'top' | 'center' | 'left' | 'right'
function headline(t, a0, a1, kick, l1, l2, pos = 'top', o = {}) {
  const a = env(t, a0, a1, .4, .4); if (a <= 0) return; const px = o.px || 96;
  const x = pos === 'left' ? 110 : pos === 'right' ? W - 110 : W / 2, y = pos === 'top' ? 250 : 470, al = pos === 'left' ? {} : pos === 'right' ? { right: true } : { center: true };
  if (o.dim) { g.save(); g.globalAlpha = a * o.dim; g.fillStyle = '#04050a'; g.fillRect(0, 0, W, H); g.restore(); }
  scrim(a * .9, pos === 'center' ? 'center' : pos);
  kicker(kick, x, y - px - 18, a * ss(seg(t, a0, a0 + .5)), RED2, al);
  const k1 = eo(seg(t, a0 + .1, a0 + .6)), k2 = eo(seg(t, a0 + (o.d2 ?? .5), a0 + (o.d2 ?? .5) + .5));
  txt(l1, x, y + (1 - k1) * 24, BOLD(px), '#f6f7f9', a * k1, { ls: -2, shadow: 20, ...al });
  if (l2) { g.save(); g.shadowColor = 'rgba(255,40,60,.45)'; g.shadowBlur = 30; g.restore(); txt(l2, x, y + px * 1.08 + (1 - k2) * 24, BOLD(px), RED2, a * k2, { ls: -2, shadow: 20, ...al }); }
}
// glass readout card: kicker, red big value (+unit), bold label, mono note. pos: left | right | top
function gcard(t, t0, t1, pos, o) {
  const a = env(t, t0, t1, .35, .3); if (a <= 0) return; const k = eo(seg(t, t0, t0 + .45));
  const cw = o.w || 600, bpx = o.bigPx || 120, lab = wrapLines(o.label || '', BOLD(34), cw - 80), nts = o.note ? wrapLines(o.note, F.mono(22), cw - 80) : [];
  const ch = 70 + (o.big ? bpx + 18 : 0) + lab.length * 42 + (nts.length ? 18 + nts.length * 30 : 0) + 36;
  const x = pos === 'left' ? 96 : pos === 'right' ? W - 96 - cw : W / 2 - cw / 2, y = (pos === 'top' ? 140 : H / 2 - ch / 2 + 20) + (1 - k) * 28;
  glass(x, y, cw, ch, a); g.save(); g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(x + 40, y + 32, 34 * k, 3); g.restore();
  kicker(o.kick, x + 40 + 34 * k + 14, y + 42, a, RED2, { px: 20, ls: 5 });
  let yy = y + 70;
  if (o.big) { const bw = txt(o.big, x + 34, yy + bpx * .82, F.thin(bpx), RED2, a, { shadow: 18 }); if (o.unit) txt(o.unit, x + 34 + bw + 10, yy + bpx * .82, F.light(44), RED2, a); yy += bpx + 18; }
  lab.forEach(l => { txt(l, x + 40, yy + 30, BOLD(34), '#f4f5f6', a, { ls: -.5 }); yy += 42; });
  if (nts.length) { yy += 18; nts.forEach(l => { txt(l, x + 40, yy + 18, F.mono(22), 'rgba(220,226,235,.66)', a, { ls: .5 }); yy += 30; }); }
}
// glass list card (reference "their words" list): rows of [name, sub], each with a red dot
function glist(t, t0, t1, pos, kick, rows, o = {}) {
  const a = env(t, t0, t1, .35, .3); if (a <= 0) return; const cw = o.w || 560, rh = 86, ch = 78 + rows.length * rh + 20;
  const x = pos === 'left' ? 96 : W - 96 - cw, y = H / 2 - ch / 2 + 30; glass(x, y, cw, ch, a); kicker(kick, x + 40, y + 50, a, RED2, { px: 18, ls: 5 });
  rows.forEach(([n, s], i) => { const st = t0 + .3 + i * (o.step || .45), k = eo(seg(t, st, st + .4)), ry = y + 78 + i * rh, rx = x + 28 + (1 - k) * 20;
    g.save(); g.globalAlpha = a * k; g.fillStyle = 'rgba(255,255,255,.04)'; rr(x + 24, ry, cw - 48, rh - 14, 12); g.fill(); g.shadowColor = RED2; g.shadowBlur = 14; g.fillStyle = RED2; g.beginPath(); g.arc(rx + 26, ry + 36, 7, 0, 7); g.fill(); g.restore();
    txt(n, rx + 50, ry + 34, BOLD(28), '#f4f5f6', a * k); txt(s, rx + 50, ry + 62, F.mono(20), 'rgba(220,226,235,.66)', a * k, { ls: .5 }); });
}
// name tag under a block: bold name + mono sub, centred on a projected point
function nameTag(p, a, name, sub, o = {}) {
  if (!p || a <= 0) return; const [x, y] = p; txt(name, x, y, BOLD(o.px || 30), '#f6f7f9', a, { center: true, shadow: 12, ls: -.5 });
  if (sub) txt(sub, x, y + 30, F.mono(20), 'rgba(220,226,235,.7)', a, { center: true, ls: 1, shadow: 8 });
}
function dipBlack(t, a, b) { const k = ss(seg(t, a, b)); if (k > 0) { g.save(); g.globalAlpha = k; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.restore(); } }

// ---------------- 3D pieces (model units; add to `root`, which is scaled by S)
const rbox = (w, h, d, r = 10) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - .01, h / 2 - .01, d / 2 - .01));
const rmk = (x, y, z, w, h, d, mat, par, r = 10) => { const m = new THREE.Mesh(rbox(w, h, d, r), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; par.add(m); return m; };
const redMat = (k = 0) => new THREE.MeshStandardMaterial({ color: '#2a0a0e', emissive: new THREE.Color(RED_D), emissiveIntensity: k, roughness: .5 });
// a glowing tube that arcs from a to b (default amber; pass col); grow(k) reveals it along its length; packets flow along it
function redLink(a, b, lift = 420, r = 7, par, col) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), M = A.clone().lerp(B, .5); M.y += lift;
  const curve = new THREE.QuadraticBezierCurve3(A, M, B), geo = new THREE.TubeGeometry(curve, 96, r, 10, false), mat = redMat(0);
  if (col) mat.emissive.set(col); const mesh = new THREE.Mesh(geo, mat); par.add(mesh); const n = geo.index.count;
  const packets = Array.from({ length: 5 }, () => { const m = new THREE.Mesh(rbox(26, 26, 26, 5), redMat(4)); if (col) m.material.emissive.set(col); par.add(m); m.visible = false; return m; });
  return { curve, mesh, mat, packets, mid: curve.getPoint(.5),
    set(k, glow, flow = 0, speed = .35) { mesh.visible = k > .002; geo.setDrawRange(0, Math.floor(n * clamp(k, 0, 1) / 60) * 60); mat.emissiveIntensity = glow;
      packets.forEach((p, i) => { const u = ((flow * speed + i / packets.length) % 1); p.visible = flow > 0 && glow > .2 && u < k; if (p.visible) { p.position.copy(curve.getPoint(u)); p.rotation.set(u * 6, u * 9, 0); p.material.emissiveIntensity = 3.5 * Math.min(1, glow); } }); } };
}
// a glowing ring on the floor around a block (the reference's red circle, laid flat in 3D)
function floorRing(x, z, rad, par, col) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(rad, 5, 8, 96), redMat(0)); if (col) m.material.emissive.set(col); m.rotation.x = -Math.PI / 2; m.position.set(x, 4, z); par.add(m);
  const disk = new THREE.Mesh(new THREE.CircleGeometry(rad, 64), new THREE.MeshBasicMaterial({ color: col || RED_D, transparent: true, opacity: 0, depthWrite: false })); disk.rotation.x = -Math.PI / 2; disk.position.set(x, 2, z); par.add(disk);
  return { at(x, z) { m.position.set(x, 4, z); disk.position.set(x, 2, z); }, set(k, pulse = 0) { const s = Math.max(.001, k) * (1 + .04 * pulse); m.scale.setScalar(s); disk.scale.setScalar(s); m.visible = k > .002; m.material.emissiveIntensity = 2.2 * k * (1 + .5 * pulse); disk.material.opacity = .07 * k * (1 + pulse); } };
}

// ---------------- blocky human (toy-block figure). Faces +z. Height ~360 units.
// h.pose({ walk: phase, sit: 0..1, armL/armR: [shoulderX, shoulderZ, elbow], head: yawDeg, nod })
function human(par, o = {}) {
  const mat = o.mat || std(o.color || '#ecebe7', { roughness: .72 }), dark = std('#3a3d44', { roughness: .8 });
  const G = new THREE.Group(); par.add(G); const hip = new THREE.Group(); hip.position.y = 175; G.add(hip);
  const part = (w, h, d, y, m = mat, parent = hip, r = 9) => { const q = new THREE.Mesh(rbox(w, h, d, r), m); q.position.y = y; q.castShadow = q.receiveShadow = true; parent.add(q); return q; };
  const torso = new THREE.Group(); hip.add(torso); part(86, 120, 46, 64, mat, torso, 14); part(70, 18, 40, 4, o.belt ? std(o.belt) : dark, torso, 6);
  if (o.tie) { const tie = part(12, 58, 6, 86, o.tie, torso, 2); tie.position.z = 24; }
  const neck = new THREE.Group(); neck.position.y = 128; torso.add(neck); const head = part(56, 60, 54, 34, mat, neck, 14);
  if (o.hair) { const hr = part(60, 18, 58, 66, std(o.hair, { roughness: .9 }), neck, 8); }
  const limb = (x, y, parent, len, w, m) => { const p = new THREE.Group(); p.position.set(x, y, 0); parent.add(p); const a = part(w, len, w, -len / 2, m, p, w / 2 - 1);
    const j = new THREE.Group(); j.position.y = -len; p.add(j); const b = part(w - 2, len - 4, w - 2, -(len - 4) / 2, m, j, w / 2 - 2); return { p, j }; };
  const armL = limb(-56, 118, torso, 62, 24, mat), armR = limb(56, 118, torso, 62, 24, mat);
  const legL = limb(-22, 0, hip, 88, 32, o.legs ? std(o.legs, { roughness: .8 }) : dark), legR = limb(22, 0, hip, 88, 32, o.legs ? std(o.legs, { roughness: .8 }) : dark);
  const d = THREE.MathUtils.degToRad;
  return { G, head, pose(s = {}) {
    const w = s.walk, sit = s.sit || 0, amp = s.amp ?? 1;
    let lT = 0, rT = 0, lK = 0, rK = 0, aL = 0, aR = 0, bob = 0;
    if (w !== undefined) { const sw = Math.sin(w) * amp; lT = d(28) * sw; rT = -d(28) * sw; lK = d(40) * Math.max(0, -Math.cos(w)) * amp; rK = d(40) * Math.max(0, Math.cos(w)) * amp; aL = -d(24) * sw; aR = d(24) * sw; bob = Math.abs(Math.cos(w)) * 6 * amp; }
    legL.p.rotation.x = lerp(-lT, -Math.PI / 2, sit); legR.p.rotation.x = lerp(-rT, -Math.PI / 2, sit); legL.j.rotation.x = lerp(lK, Math.PI / 2, sit); legR.j.rotation.x = lerp(rK, Math.PI / 2, sit);
    hip.position.y = lerp(175 + bob, s.sitH ?? 106, sit); torso.rotation.x = d(s.lean || 0);
    const A = (arm, base, pr) => { arm.p.rotation.x = pr ? -d(pr[0]) : base; arm.p.rotation.z = pr ? d(pr[1]) : 0; arm.j.rotation.x = pr ? -d(pr[2]) : -Math.abs(base) * .6; };
    A(armL, aL, s.armL); A(armR, aR, s.armR); armL.p.rotation.z -= d(4); armR.p.rotation.z += d(4);
    neck.rotation.y = d(s.head || 0); neck.rotation.x = d(s.nod || 0); } };
}

// ---------------- flat (no 3D) beats: a documentary does not need blocks every second
// a clean dark backdrop that covers the 3D room (navy-black, soft centre light, like the reference)
function flatBg(a) { if (a <= 0) return; g.save(); g.globalAlpha = a; const gr = g.createRadialGradient(W / 2, H * .45, 60, W / 2, H * .45, 1100); gr.addColorStop(0, '#11141c'); gr.addColorStop(1, '#040509'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
// plain text beat: kicker + lines that land one by one; lines listed in red[] are red. Centre-aligned.
function textBeat(t, a0, a1, kick, lines, o = {}) {
  const a = env(t, a0, a1, .35, .4); if (a <= 0) return; const px = o.px || 84, lh = px * 1.12, y0 = H / 2 - (lines.length - 1) * lh / 2 + px * .3;
  kicker(kick, W / 2, y0 - px - 20, a * ss(seg(t, a0, a0 + .5)), RED2, { center: true });
  lines.forEach((l, i) => { const st = a0 + (o.at ? o.at[i] : .2 + i * .55), k = eo(seg(t, st, st + .5)), red = (o.red || []).includes(i);
    txt(l, W / 2, y0 + i * lh + (1 - k) * 22, BOLD(px), red ? RED2 : '#f6f7f9', a * k, { center: true, ls: -2, shadow: 18 }); });
  if (o.note) txt(o.note, W / 2, y0 + (lines.length - 1) * lh + 80, F.mono(22), 'rgba(220,226,235,.55)', a * ss(seg(t, a0 + .8, a0 + 1.3)), { center: true, ls: 2 });
}
// video beat: a clip inside a rounded glass frame, slow push-in, caption bar under it, label in the corner
function videoCard(t, a0, a1, im, cap, sub, label = 'AI-GENERATED · ILLUSTRATIVE') {
  const a = env(t, a0, a1, .4, .4); if (a <= 0) return; const k = eo(seg(t, a0, a0 + .6)), fw = 1200, fh = 675, x = W / 2 - fw / 2, y = 175 + (1 - k) * 30;
  glass(x - 14, y - 14, fw + 28, fh + 128, a, { r: 26 });
  if (im && im.naturalWidth) { const z = 1 + .06 * seg(t, a0, a1); g.save(); g.globalAlpha = a; rr(x, y, fw, fh, 16); g.clip(); g.drawImage(im, x - fw * (z - 1) / 2, y - fh * (z - 1) / 2, fw * z, fh * z); g.restore(); }
  txt(cap, x + 24, y + fh + 58, BOLD(34), '#f4f5f6', a, { ls: -.5 }); if (sub) txt(sub, x + 24, y + fh + 94, F.mono(22), 'rgba(220,226,235,.62)', a, { ls: 1 });
  txt(label, x + fw - 24, y + fh + 58, F.mono(20), 'rgba(235,238,242,.75)', a, { right: true, ls: 3 });
}
// Full-bleed video behind our text: the frame fills the screen, a dark layer + vignette + cool tint match it to the theme (so a bright or white clip never fights the red glass), then the caller draws headline()/textBeat()/gcard() over it (centre or top).
// o.dim = darkness of the layer (0.45 default, raise to 0.6 for light clips), o.push = slow push-in. Pair with scripts/grade_clip.sh so the clip is already dark.
function videoBg(t, a0, a1, im, o = {}) {
  const a = env(t, a0, a1, .5, .5); if (a <= 0 || !im || !im.naturalWidth) return; const z = 1 + (o.push ?? .05) * seg(t, a0, a1), sc = Math.max(W / im.naturalWidth, H / im.naturalHeight) * z, w = im.naturalWidth * sc, h = im.naturalHeight * sc;
  g.save(); g.globalAlpha = a; g.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
  g.fillStyle = `rgba(4,5,9,${o.dim ?? .45})`; g.fillRect(0, 0, W, H);                                   // darken
  const v = g.createRadialGradient(W / 2, H / 2, 280, W / 2, H / 2, 1150); v.addColorStop(0, 'rgba(4,5,9,0)'); v.addColorStop(1, 'rgba(4,5,9,.72)'); g.fillStyle = v; g.fillRect(0, 0, W, H);   // vignette
  g.fillStyle = 'rgba(14,22,40,.18)'; g.fillRect(0, 0, W, H);                                            // cool tint
  g.restore();
}

// ---------------- shared props (white blocks): a large power transformer and a data-hall rack row
// blockTransformer(par, {s}) -> Group: tank, radiator fins on both sides, three HV bushings, conservator. ~ 420 x 360 x 220 at s = 1. Base at y = 0.
function blockTransformer(par, o = {}) {
  const G = new THREE.Group(); par.add(G); const s = o.s || 1, W1 = o.mat || std('#ecebe7', { roughness: .7 }), G1 = std('#c9cbd0', { roughness: .75 }), DK = std('#3a3d44', { roughness: .6 });
  rmk(0, 130, 0, 300, 260, 200, W1, G, 14); rmk(0, 6, 0, 340, 12, 240, G1, G, 4);
  for (let i = 0; i < 7; i++) for (const side of [-1, 1]) rmk(side * 182, 120, -84 + i * 28, 40, 200, 8, G1, G, 2);
  for (let i = 0; i < 3; i++) { const x = -90 + i * 90; rmk(x, 272, -40, 34, 24, 34, DK, G, 6); for (let k = 0; k < 6; k++) rmk(x, 300 + k * 18, -40, 26 - k * 1.2, 12, 26 - k * 1.2, G1, G, 5); }
  const cons = new THREE.Mesh(new THREE.CylinderGeometry(34, 34, 240, 24), W1); cons.rotation.z = Math.PI / 2; cons.position.set(0, 320, 70); cons.castShadow = true; G.add(cons);
  rmk(-100, 285, 70, 14, 40, 14, G1, G, 3); rmk(100, 285, 70, 14, 40, 14, G1, G, 3);
  G.scale.setScalar(s); return G;
}
// rackRows(par, x, z, rows, cols) -> {racks, strips}: white racks in rows, a thin light strip (default amber) on top of each row
function rackRows(par, x0, z0, rows = 5, cols = 9, o = {}) {
  const W1 = o.mat || std('#ecebe7', { roughness: .7 }), racks = [], strips = [];
  for (let r = 0; r < rows; r++) { for (let c = 0; c < cols; c++) racks.push(rmk(x0 + (c - (cols - 1) / 2) * 78, 100, z0 + (r - (rows - 1) / 2) * 250, 64, 200, 110, W1, par, 6));
    const m = redMat(1.6), st = new THREE.Mesh(new THREE.BoxGeometry(cols * 78, 6, 10), m); st.position.set(x0, 206, z0 + (r - (rows - 1) / 2) * 250 + 40); par.add(st); strips.push(st); }
  return { racks, strips };
}

// red-glass news card (replaces the serif article card): glass, red kicker, bold headline with a red highlight band on the
// key phrase, a body line with its own highlight, mono footer naming it a generated summary and its sources
function hlLines(text, hl, font, maxW) { g.save(); g.font = font; const out = []; let cur = []; for (const w of text.split(' ')) { const tl = [...cur, w].join(' '); if (g.measureText(tl).width > maxW && cur.length) { out.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) out.push(cur); g.restore(); return out; }
function drawHl(text, hl, font, x, y, maxW, lh, col, a, k = 1) {
  const lines = hlLines(text, hl, font, maxW), start = hl ? text.indexOf(hl) : -1; let pos = 0; g.save(); g.font = font; g.globalAlpha = a;
  lines.forEach((ln, i) => { let xx = x; ln.forEach(w => { const ww = g.measureText(w + ' ').width, inHl = start >= 0 && pos >= start && pos < start + hl.length;
    if (inHl) { g.fillStyle = 'rgba(255,59,74,.38)'; g.fillRect(xx - 4, y + i * lh - lh * .74, (ww + 2) * k, lh * .92); } xx += ww; pos += w.length + 1; }); g.fillStyle = col; g.fillText(ln.join(' '), x, y + i * lh); });
  g.restore(); return lines.length; }
function newsCard(t, a0, a1, x, y, w, o) {
  const a = env(t, a0, a1, .3, .3); if (a <= 0) return; const k = eo(seg(t, a0, a0 + .4)), hk = eo(seg(t, a0 + .5, a0 + 1.1)), pad = 44, bw = w - pad * 2;
  const nh = hlLines(o.head, '', BOLD(44), bw).length, nb = o.body ? hlLines(o.body, '', F.med(30), bw).length : 0, h = 130 + nh * 54 + (o.deck ? 50 : 0) + (nb ? 30 + nb * 42 : 0) + 70;
  y += (1 - k) * 24; glass(x, y, w, h, a); g.save(); g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(x + pad, y + 46, 34, 3); g.restore();
  kicker(o.src.toUpperCase(), x + pad + 48, y + 56, a, RED2, { px: 18, ls: 5 }); txt(o.date.toUpperCase(), x + w - pad, y + 56, F.mono(18), MUTED, a, { right: true, ls: 2 });
  let yy = y + 130; drawHl(o.head, o.hlHead, BOLD(44), x + pad, yy, bw, 54, '#f4f5f6', a, hk); yy += nh * 54;
  if (o.deck) { txt(o.deck, x + pad, yy + 6, F.med(28), MUTED, a); yy += 50; }
  if (nb) { g.save(); g.globalAlpha = a * .12; g.fillStyle = '#fff'; g.fillRect(x + pad, yy, bw, 1); g.restore(); yy += 60; drawHl(o.body, o.hlBody, F.med(30), x + pad, yy, bw, 42, '#e8ebf0', a, eo(seg(t, a0 + 1.0, a0 + 1.6))); }
  txt(o.link, x + pad, y + h - 30, F.mono(18), MUTED, a, { ls: 1 });
}

// a glowing tube along any path (power lines, pipes, routes; default amber, {col} to choose): same API as redLink. pts: [[x,y,z], ...] (Catmull-Rom)
function redPath(pts, r, par, o = {}) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'centripetal'), geo = new THREE.TubeGeometry(curve, o.seg || 240, r, 8, false), mat = redMat(0);
  if (o.col) mat.emissive.set(o.col); const mesh = new THREE.Mesh(geo, mat); par.add(mesh); const n = geo.index.count, rs = 8 * 6;   // o.col: a secondary colour (quieter than red)
  const packets = Array.from({ length: o.packets ?? 6 }, () => { const m = new THREE.Mesh(rbox(r * 4, r * 4, r * 4, r * .8), redMat(4)); if (o.col) m.material.emissive.set(o.col); par.add(m); m.visible = false; return m; });
  return { curve, mesh, mat, packets, set(k, glow, flow = 0, speed = .25) { mesh.visible = k > .002; geo.setDrawRange(0, Math.floor(n * clamp(k, 0, 1) / rs) * rs); mat.emissiveIntensity = glow;
    packets.forEach((p, i) => { const u = (flow * speed + i / packets.length) % 1; p.visible = flow > 0 && glow > .2 && u < k; if (p.visible) p.position.copy(curve.getPoint(u)); }); } };
}
// a steel lattice tower (merged rods), base at y = 0, cross arm along z; returns { mesh, arms: [[x,y,z] left, right] } in local units
function latticeTower(par, x, z, h = 700, mat) {
  const gs = [], L = 6, b = 110, tp = 26, ya = h * .86, C = (r, y) => [[-r, y, -r], [r, y, -r], [r, y, r], [-r, y, r]];
  for (let i = 0; i <= L; i++) { const y = h * i / L, c = C(lerp(b, tp, i / L), y); for (let j = 0; j < 4; j++) gs.push(rod(c[j], c[(j + 1) % 4], 4, 5));
    if (i < L) { const n = C(lerp(b, tp, (i + 1) / L), h * (i + 1) / L); for (let j = 0; j < 4; j++) { gs.push(rod(c[j], n[j], 6, 5)); gs.push(rod(c[j], n[(j + 1) % 4], 3, 4)); } } }
  gs.push(rod([0, ya, -250], [0, ya, 250], 7, 6)); gs.push(rod([0, ya + 50, -150], [0, ya + 50, 150], 5, 6)); gs.push(rod([0, ya, -250], [0, h, 0], 3, 4)); gs.push(rod([0, ya, 250], [0, h, 0], 3, 4));
  const m = new THREE.Mesh(mergeGeometries(gs), mat || std('#d9dade', { roughness: .5, metalness: .3 })); m.position.set(x, 0, z); m.castShadow = true; par.add(m);
  return { mesh: m, arms: [[x, ya - 10, z - 240], [x, ya - 10, z + 240]] };
}
