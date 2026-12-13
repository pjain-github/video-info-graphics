// BUILDER.AI · ACT 1 "Cold open" (94 s). Red-glass theme. Every cue is a word start from output/audio/builder-ai/act1.mp3
// (parts act1_VO01..04, joined with 0.35 s gaps). Facts as in the fact-checked script: funds taken by lenders (May 2025),
// ~$5M left in India and restricted, ~$1.5B valuation, Microsoft and Qatar's sovereign wealth fund as backers.
// Flat beats (clips + glass tile, insolvency, question, title) cover the 3D stages; the camera never cuts.
//   Stage A (x=0): four account blocks. Stage B (x=8000): the chatbot avatar block. Stage C (x=16000): the iceberg.
window.ASSETS = ['microsoft.png', 'builder-ai.jpg'];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const OFF = 40.07, DUR = OFF + 94.4; window.DUR = DUR;      // OFF: the new context hook (parts 1-2) runs first; the cold open below keeps its own clock t - OFF
{{C2D}}
{{RG}}
post.bloom.strength = .6; post.bloom.radius = .55;
const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const house = new THREE.DirectionalLight('#fff6ea', 1.25); house.castShadow = true;
Object.assign(house.shadow.camera, { left: -16, right: 16, top: 14, bottom: -14, near: .5, far: 40 });
house.shadow.mapSize.set(4096, 4096); house.shadow.radius = 4; house.shadow.bias = -.0003; house.shadow.normalBias = .002;
scene.add(house, house.target); scene.add(new THREE.HemisphereLight('#dfe7f2', '#141414', .16));
const WHITE = std('#ecebe7', { roughness: .7 }), GREY = std('#c9cbd0', { roughness: .75 }), DARK = std('#23262d', { roughness: .6 });
const BX = 8000, CX = 16000;
const floor = (x, w, d) => mk(x, -8, 0, w, 16, d, std('#16181c', { roughness: .45 }));
floor(0, 5600, 2600); floor(BX, 3000, 2000);

// ---- stage A: four account blocks (Singapore already seized, UK and US flip dark, India lit but locked)
const AX = { sg: -1500, uk: -500, us: 500, in: 1500 };
function acct(x) {
  const G = new THREE.Group(); G.position.set(x, 0, 0); root.add(G); rmk(0, 14, 0, 440, 28, 440, GREY, G, 8);
  const mat = std('#ecebe7', { roughness: .7, emissive: new THREE.Color(ORANGE2), emissiveIntensity: 0 });
  rmk(0, 150, 0, 300, 244, 300, mat, G, 16); rmk(0, 150, 152, 200, 16, 6, DARK, G, 3);
  const coins = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.CylinderGeometry(95, 95, 18, 40), std('#e9a23b', { roughness: .4, metalness: .5, emissive: new THREE.Color(AMBER2), emissiveIntensity: .5 })); m.position.set(0, 290 + i * 22, 0); m.castShadow = true; G.add(m); return m; });
  return { G, mat, coins };
}
const A = { sg: acct(AX.sg), uk: acct(AX.uk), us: acct(AX.us), in: acct(AX.in) };
const DK = new THREE.Color('#15171c'), LT = new THREE.Color('#ecebe7');
function darken(a, k, spin) { a.G.rotation.y = spin ? k * Math.PI * 2 : 0; a.mat.color.copy(LT).lerp(DK, k); a.mat.emissiveIntensity = .12 * k; a.coins.forEach(c => { c.scale.y = Math.max(.001, 1 - k); c.visible = k < .98; }); }
const ring = (x, col) => floorRing(x, 0, 330, root, col);
const R = { sg: ring(AX.sg, ORANGE2), uk: ring(AX.uk, ORANGE2), us: ring(AX.us, ORANGE2), in: ring(AX.in, CYAN2) };
const lock = new THREE.Group(); lock.position.set(AX.in, 0, 270); root.add(lock);
const lmat = std('#e08a4a', { roughness: .4, metalness: .5, emissive: new THREE.Color(ORANGE2), emissiveIntensity: .55 });
rmk(0, 110, 0, 170, 140, 80, lmat, lock, 18); const shackle = new THREE.Mesh(new THREE.TorusGeometry(52, 14, 12, 32, Math.PI), lmat); shackle.position.set(0, 180, 0); shackle.castShadow = true; lock.add(shackle); rmk(0, 110, 42, 18, 40, 6, DARK, lock, 3);

// ---- stage B: the chatbot avatar, a white block head (two halves) with two dots and a smile
const avG = new THREE.Group(); avG.position.set(BX, 0, 0); root.add(avG); rmk(0, 14, 0, 760, 28, 600, GREY, avG, 8);
const hl = new THREE.Group(), hr = new THREE.Group(); avG.add(hl, hr);
rmk(-105, 250, 0, 210, 360, 300, WHITE, hl, 20); rmk(105, 250, 0, 210, 360, 300, WHITE, hr, 20); rmk(-100, 320, 152, 54, 70, 10, DARK, hl, 8); rmk(100, 320, 152, 54, 70, 10, DARK, hr, 8);
for (let i = 0; i < 7; i++) { const u = (i - 3) / 3, q = rmk(u * 135, 200 - 48 * (1 - u * u), 152, 38, 16, 8, DARK, i < 3 ? hl : hr, 4); q.rotation.z = -u * .45; }
const crackM = std('#ff8a3d', { emissive: new THREE.Color(ORANGE2), emissiveIntensity: 3, roughness: .5 }); const crack = rmk(0, 250, 0, 10, 366, 306, crackM, avG, 3);

// ---- stage C: the iceberg (tip above the water, the mass below, four panels on the mass that light up)
const water = mk(CX, -700, 0, 9000, 1400, 5000, std('#2c6f82', { transparent: true, opacity: .46, roughness: .1, metalness: .2, depthWrite: false, emissive: new THREE.Color('#1d5160'), emissiveIntensity: .35 })); water.castShadow = water.receiveShadow = false;
rmk(CX, 150, 0, 520, 300, 420, WHITE, root, 24); rmk(CX, -560, 0, 1700, 1120, 1300, std('#b9bcc4', { roughness: .75 }), root, 30);
const PAN = [[-400, -300, AMBER2], [400, -300, ORANGE2], [-400, -780, VIOLET2], [400, -780, CYAN2]];
const panM = PAN.map(([px, py, col]) => { const m = std('#2a2d34', { roughness: .6, emissive: new THREE.Color(col), emissiveIntensity: 0 }); rmk(CX + px, py, 656, 600, 340, 14, m, root, 8); return m; });
const CUES = [72.0, 74.9, 77.5, 81.3];                   // the four things, on the narrator's words

// ---- camera: holds and drifts; the long pan between stages happens under a flat beat
const cam = (t, tx, ty, tz, yaw, pit, d) => [t, [tx, ty, tz, yaw, pit, d]];
const CAM = track([
  cam(0, 0, 140, 0, -8, 20, 3800), cam(21, 0, 140, 0, -8, 20, 3800), cam(32.8, 0, 140, 0, 9, 20, 3500),
  cam(36.0, BX, 330, 0, -10, 12, 1600), cam(57.0, BX, 330, 0, 8, 12, 1450), cam(61.8, BX, 330, 0, 8, 12, 1450),
  cam(64.0, CX, 120, 0, -6, 12, 3300), cam(64.6, CX, 120, 0, -6, 12, 3300), cam(67.6, CX - 620, -380, 0, -6, 8, 3900), cam(84.8, CX - 620, -380, 0, -14, 9, 3700), cam(90, CX - 620, -380, 0, -14, 9, 3700),
]);
const tgt = new THREE.Vector3();
function setCamera(t) {
  const [tx, ty, tz, yaw, pit, d] = CAM(t), a = deg(yaw), e = deg(pit); tgt.set(tx * S, ty * S, tz * S);
  camera.position.set(tgt.x + d * S * Math.sin(a) * Math.cos(e), tgt.y + d * S * Math.sin(e), tgt.z + d * S * Math.cos(a) * Math.cos(e)); camera.lookAt(tgt); camera.updateMatrixWorld();
  house.target.position.copy(tgt); house.position.set(tgt.x - 3, 15, tgt.z + 5);
  post.dof.focus = d * S; post.dof.aper = .5; post.dof.maxCoc = 4; post.dof.aoAmt = .5;
}
function setState(t) {
  const pulse = .5 + .5 * Math.sin(t * 4.2);
  Object.keys(A).forEach((k, i) => { const p = pop(t, 21.2 + i * .2, .6); A[k].G.scale.set(1, p, 1); });
  darken(A.sg, 1, false); darken(A.uk, ss(seg(t, 23.2, 23.7)), true); darken(A.us, ss(seg(t, 25.0, 25.5)), true); darken(A.in, 0, false);
  R.sg.set(ss(seg(t, 21.3, 21.9)), pulse); R.uk.set(ss(seg(t, 23.7, 24.2)), pulse); R.us.set(ss(seg(t, 25.5, 26.0)), pulse); R.in.set(ss(seg(t, 27.0, 27.6)), pulse);
  const ly = lerp(900, 0, back(seg(t, 31.4, 31.85), 1.6)); lock.position.y = t < 31.4 ? 900 : ly; lock.visible = t >= 31.4; lmat.emissiveIntensity = .55 + .35 * pulse * ss(seg(t, 31.9, 32.4));
  const ap = pop(t, 38.9, .7); avG.scale.set(1, ap, 1); const ck = eo(seg(t, 57.2, 58.4));
  crack.scale.set(1, Math.max(.001, ck), 1); crack.visible = ck > .01; hl.position.x = -ck * 46; hr.position.x = ck * 46; hl.rotation.z = ck * .07; hr.rotation.z = -ck * .05; hl.position.y = -ck * 10; hr.position.y = -ck * 4;
  panM.forEach((m, i) => { m.emissiveIntensity = 1.8 * ss(seg(t, CUES[i], CUES[i] + .6)) * (.8 + .2 * pulse); });
  drawBg(t);
}

// ---- 3D labels (projected)
function labels(t) {
  const nm = (x, n, s, a) => nameTag(projP([x, -10, 470]), a, n, s, { px: 30 });
  if (t < 33.4) { const fo = 1 - ss(seg(t, 32.6, 33.2));
    nm(AX.sg, 'Singapore', 'SEIZED', ss(seg(t, 21.3, 21.9)) * fo); nm(AX.uk, 'United Kingdom', 'ACCOUNT', ss(seg(t, 21.5, 22.1)) * fo); nm(AX.us, 'United States', 'ACCOUNT', ss(seg(t, 21.7, 22.3)) * fo);
    nm(AX.in, 'India', t > 31.8 ? 'RESTRICTED' : 'ACCOUNT', ss(seg(t, 21.9, 22.5)) * fo);
    const val = (x, s, a, y = 480) => { const p = projP([x, y, 0]); if (p) txt(s, p[0], p[1], F.thin(112), RED2, a * fo, { center: true, shadow: 18 }); };
    val(AX.uk, '$0', ss(seg(t, 23.9, 24.3))); val(AX.us, '$0', ss(seg(t, 25.9, 26.3))); val(AX.in, '~$5M', ss(seg(t, 27.8, 28.3)), 520);
    const pl = projP([AX.in, 380, 270]); if (pl) pill('RESTRICTED', pl[0], pl[1] + 40, env(t, 31.9, 33.0, .2, .4)); }
  const ap = projP([BX, 560, 0]); if (ap) pill('UNICORN', ap[0], ap[1], env(t, 44.4, 48.0, .2, .3)); if (ap) pill('COLLAPSED', ap[0], ap[1] + 20, env(t, 57.3, 60.4, .2, .3));
  const tip = projP([CX, 420, 0]); if (tip) { nameTag(tip, env(t, 63.6, 67.9, .4, .4), '“The AI was fake”', 'THE TIP', { px: 34 }); pill('MOSTLY WRONG', tip[0] + 330, tip[1] + 40, env(t, 66.0, 67.9, .2, .3)); }
  PAN.forEach(([px, py], i) => { const p = projP([CX + px, py, 680]); if (p) txt('0' + (i + 1), p[0], p[1] + 34, F.thin(110), '#f6f7f9', ss(seg(t, CUES[i], CUES[i] + .5)) * env(t, 70, 84.6, .01, .5), { center: true, shadow: 14 }); });
}

// ---- flat beats
const CL = { r1: { dir: 'r1', n: 236 }, r4: { dir: 'r4', n: 236 }, r2: { dir: 'r2', n: 236 } };
async function frameAt(c, t, a0) { const P = (c.n - 1) / 30, u = (((t - a0) % (2 * P)) + 2 * P) % (2 * P), ft = u < P ? u : 2 * P - u; return clipFrame({ dir: c.dir, n: c.n, a: 0 }, ft); }
const cover = t => Math.max(1 - ss(seg(t, 20.9, 21.6)), ss(seg(t, 32.6, 33.2)) * (1 - ss(seg(t, 38.6, 39.1))), ss(seg(t, 88.6, 89.2)));
function bankTile(t) {
  const a = env(t, 8.0, 21.4, .5, .4); if (a <= 0) return; const k = eo(seg(t, 8.0, 8.6)), x = W / 2 - 540, y = 280, w = 1080, h = 430, seized = t >= 20.3;
  g.save(); g.translate(0, (1 - k) * 26); glass(x, y, w, h, a, { r: 24 }); g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(x + 48, y + 56, 34, 3); g.globalAlpha = 1;
  kicker('BANK ACCOUNT  ·  SINGAPORE', x + 100, y + 66, a, RED2, { px: 20, ls: 5 });
  txt('Payroll transfer', x + 48, y + 170, BOLD(72), '#f6f7f9', a, { ls: -1.5 });
  txt(t < 14.2 ? 'Money moving out of Singapore' : 'Purpose: staff payroll', x + 48, y + 224, F.mono(26), MUTED, a, { ls: 1 });
  if (!seized) pill('PENDING', x + w - 150, y + 90, a, { col: AMBER2, px: 28, rot: 0 });
  const p = seized ? .93 * (1 - ss(seg(t, 20.5, 21.1))) : .93 * eio(seg(t, 9.0, 20.1)); g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,255,255,.09)'; rr(x + 48, y + 290, w - 96, 28, 14); g.fill();
  if (p > .004) { g.shadowColor = AMBER2; g.shadowBlur = 20; g.fillStyle = seized ? ORANGE2 : AMBER2; rr(x + 48, y + 290, (w - 96) * p, 28, 14); g.fill(); } g.restore();
  txt(seized ? 'TRANSFER BLOCKED' : 'PROCESSING', x + 48, y + 366, F.mono(22), 'rgba(235,238,242,.7)', a, { ls: 4 });
  if (seized) txt('by its own lenders  ·  as reported', x + w - 48, y + 366, F.mono(22), 'rgba(235,238,242,.7)', a * ss(seg(t, 20.8, 21.2)), { right: true, ls: 1 });
  g.restore();
  const ks = seg(t, 20.3, 20.5); if (ks > 0) { pill('FUNDS SEIZED', W / 2 + 250, y + 120 + (1 - eo(ks)) * -40, Math.min(1, ks * 2) * a, { px: 92, rot: -7 }); }
}
function bookTitle(t) {
  const a = env(t, 88.9, 93.6, .4, .6); if (a <= 0) return;
  kicker('THIS IS BYTESPLAINED', W / 2, 330, a * ss(seg(t, 89.2, 89.8)), RED2, { center: true, px: 26, ls: 14 });
  const gk = seg(t, 90.0, 91.0), j = (1 - gk) * 40 * Math.sin(t * 90), k1 = eo(seg(t, 90.0, 90.6)), k2 = eo(seg(t, 90.5, 91.1));
  txt('THE STARTUP THAT RAN OUT OF', W / 2 + j * .5, 470, BOLD(70), '#f6f7f9', a * k1, { center: true, ls: -1, shadow: 18 });
  if (gk < 1) { txt('REAL REVENUE', W / 2 + j - 14, 640, BOLD(168), 'rgba(63,184,201,.55)', a * k2 * (1 - gk), { center: true, ls: -4 }); txt('REAL REVENUE', W / 2 - j + 14, 640, BOLD(168), 'rgba(255,138,61,.55)', a * k2 * (1 - gk), { center: true, ls: -4 }); }
  txt('REAL REVENUE', W / 2 + j * .3, 640, BOLD(168), RED2, a * k2, { center: true, ls: -4, shadow: 24 });
  txt('LET’S OPEN THE BOOKS', W / 2, 760, SEMI(30), 'rgba(235,238,242,.85)', a * ss(seg(t, 91.8, 92.4)), { center: true, ls: 12 });
}
function teaseRows(t) {
  const rows = [['FORECAST 4× TOO BIG', AMBER2], ['A LOAN WITH A TRAPDOOR', ORANGE2], ['INTELLIGENCE FIRM AS A CREDITOR', VIOLET2], ['PROSECUTORS WANT THE BOOKS', CYAN2]], fo = 1 - ss(seg(t, 84.0, 84.6));
  rows.forEach(([s, col], i) => { const k = eo(seg(t, CUES[i], CUES[i] + .45)) * fo; if (k <= 0) return; const x = 96 - (1 - k) * 60, y = 250 + i * 128, w = 800, h = 104;
    glass(x, y, w, h, k, { r: 16 }); g.save(); g.globalAlpha = k; g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 14; rr(x + 18, y + 18, 6, h - 36, 3); g.fill(); g.restore();
    txt('0' + (i + 1), x + 52, y + 62, F.mono(26), RED2, k, { ls: 2 }); txt(s, x + 118, y + 64, BOLD(s.length > 28 ? 30 : 34), '#f4f5f6', k, { ls: -.5 }); });
}
function chip(t, a0, a1, y, name, sub, logo) {
  const a = env(t, a0, a1, .35, .4); if (a <= 0) return; const k = eo(seg(t, a0, a0 + .45)), w = 600, h = 140, x = W - 96 - w + (1 - k) * 60; glass(x, y, w, h, a);
  if (logo) { const im = IMGS[logo]; g.save(); g.globalAlpha = a; g.fillStyle = '#f4f5f6'; rr(x + 30, y + 30, 270, 80, 14); g.fill(); if (im && im.naturalWidth) { const ww = 220, hh = ww * im.naturalHeight / im.naturalWidth; g.drawImage(im, x + 55, y + 70 - hh / 2, ww, hh); } g.restore(); txt(sub, x + 326, y + 78, F.mono(22), MUTED, a, { ls: 3 }); }
  else { txt(name, x + 36, y + 66, BOLD(34), '#f4f5f6', a, { ls: -.5 }); txt(sub, x + 36, y + 106, F.mono(22), MUTED, a, { ls: 3 }); }
}
async function flat(t) {
  const jolt = t > 20.3 && t < 20.95 ? (1 - seg(t, 20.3, 20.95)) : 0; g.save(); if (jolt) g.translate(Math.sin(t * 95) * 16 * jolt, Math.cos(t * 80) * 12 * jolt);
  flatBg(cover(t));
  if (t < 9.6) videoBg(t, 0, 9.0, await frameAt(CL.r1, t, 0), { dim: .5, push: .04 });
  if (t > 7.6 && t < 21.8) videoBg(t, 8.0, 21.2, await frameAt(CL.r4, t, 8.0), { dim: .5, push: .05 });
  if (t > 32.4 && t < 39.4) videoBg(t, 33.0, 38.9, await frameAt(CL.r2, t, 33.0), { dim: .5, push: .05 });
  g.restore();
  g.save(); if (jolt) g.translate(Math.sin(t * 95) * 16 * jolt, Math.cos(t * 80) * 12 * jolt);
  textBeat(t, .2, 2.7, 'THE DATE', ['MAY 2025'], { red: [0], px: 160, at: [.2] });
  textBeat(t, 3.0, 7.8, 'PICTURE THIS', ['You’re the new CEO', 'of a London AI startup'], { red: [1], px: 84, at: [1.0, 2.4] });
  bankTile(t); g.restore();
  textBeat(t, 33.0, 35.4, 'PAYROLL', ['Can’t make payroll.'], { red: [0], px: 112, at: [.3] });
  kicker('WITHIN DAYS', W / 2, 470, env(t, 34.9, 38.7, .3, .3), RED2, { center: true, px: 24, ls: 10 }); pill('INSOLVENCY PROCEEDINGS', W / 2, 570, env(t, 36.9, 38.8, .2, .3), { px: 84, rot: -3 });
  kicker('TWO YEARS EARLIER', W / 2, 190, env(t, 41.5, 44.6, .35, .35), RED2, { center: true, px: 28, ls: 10 });
  const vk = eo(seg(t, 45.4, 47.6)); gcard(t, 44.8, 52.8, 'left', { kick: 'BUILDER.AI  ·  VALUATION', big: '$' + (1.5 * vk).toFixed(1) + 'B', label: 'Valued at around this, a “unicorn”', note: 'As reported · Series D, 2023' });
  kicker('BACKED BY', W - 96 - 600 + 4, 300, env(t, 48.4, 52.9, .3, .4), RED2, { px: 20, ls: 6 }); chip(t, 48.6, 52.9, 330, null, 'BACKER', 'microsoft.png'); chip(t, 50.4, 52.9, 490, 'Qatar Investment Authority', 'SOVEREIGN WEALTH FUND');
  headline(t, 53.0, 56.6, 'THE PITCH', 'AI that builds', 'your app for you', 'top', { px: 84, d2: .9 });
  kicker('THE INTERNET DECIDED IT KNEW WHY', W / 2, 190, env(t, 58.2, 60.7, .3, .35), RED2, { center: true, px: 26, ls: 8 });
  headline(t, 60.6, 63.6, 'THE VERDICT', '“The AI', 'was fake.”', 'top', { px: 96, d2: 1.7 });
  headline(t, 67.9, 71.5, '', 'Follow the money.', null, 'top', { px: 84 }); teaseRows(t);
  const dim = .62 * env(t, 84.4, 89.2, .4, .5); if (dim > 0) { g.save(); g.globalAlpha = dim; g.fillStyle = '#04050a'; g.fillRect(0, 0, W, H); g.restore(); }
  textBeat(t, 84.6, 89.0, 'THE QUESTION', ['How does a company', 'Microsoft bet on', 'end up here?'], { red: [2], px: 92, at: [.7, 1.8, 3.1] });
  bookTitle(t);
}

// ================================================================ THE HOOK (0 - 40 s): why people care, then the first crack
const DX = 40000;
floor(DX, 7600, 2800);
const OTH = [140, 210, 170, 240, 150, 190].map((h, i) => { const m = rmk(DX - 2100 + i * 330, h / 2, 0, 230, h, 230, WHITE, root, 14); return [m, h]; });
const aiMat = std('#f1e7d2', { roughness: .45, emissive: new THREE.Color(AMBER2), emissiveIntensity: 0 });
const aiT = rmk(DX + 700, 450, 0, 420, 900, 420, aiMat, root, 20);
const bubM = new THREE.MeshStandardMaterial({ color: '#e9a23b', transparent: true, opacity: .26, roughness: .15, metalness: .1, emissive: new THREE.Color(AMBER2), emissiveIntensity: .55, depthWrite: false });
const bubAI = new THREE.Mesh(new THREE.SphereGeometry(1, 56, 36), bubM); root.add(bubAI);
const bubDC = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), new THREE.MeshStandardMaterial({ color: '#c9cbd0', transparent: true, opacity: .34, roughness: .2, emissive: new THREE.Color('#8f9aa8'), emissiveIntensity: .25, depthWrite: false })); root.add(bubDC);
const crackMat = std('#ff8a3d', { emissive: new THREE.Color(ORANGE2), emissiveIntensity: 3.2, roughness: .5 }), rnd = mulberry(11);
const CRK = Array.from({ length: 9 }, (_, i) => { const a = rnd() * Math.PI * 2, e = .25 + rnd() * .9, dir = new THREE.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)).normalize();
  const m = new THREE.Mesh(new THREE.BoxGeometry(16, 16, 360), crackMat); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir); root.add(m); return { m, dir, t0: 35.3 + i * .12 }; });
const BR = t => lerp(1, 1000, eo(seg(t, 27.6, 33.0))) * (t > 27.5 ? 1 : 0), AIB = [DX + 450, 0, 0], DCB = [DX - 1100, 0, 0], DR = 300;
const hcam = (t, tx, ty, tz, yaw, pit, d) => [t, [tx, ty, tz, yaw, pit, d]];
const HCAM = track([hcam(0, DX - 100, 650, 0, -14, 12, 4800), hcam(7, DX - 100, 650, 0, -8, 12, 4500), hcam(8.5, DX, 600, 0, -4, 10, 4300), hcam(15, DX, 600, 0, 4, 10, 4300),
  hcam(26.5, DX, 620, 0, 2, 10, 4800), hcam(27.8, DX - 250, 760, 0, 0, 8, 5400), hcam(40, DX - 250, 760, 0, 0, 8, 5400)]);
function hookScene(t) {
  const [tx, ty, tz, yaw, pit, d] = HCAM(t), a = deg(yaw), e = deg(pit); tgt.set(tx * S, ty * S, tz * S);
  camera.position.set(tgt.x + d * S * Math.sin(a) * Math.cos(e), tgt.y + d * S * Math.sin(e), tgt.z + d * S * Math.cos(a) * Math.cos(e)); camera.lookAt(tgt); camera.updateMatrixWorld();
  house.target.position.copy(tgt); house.position.set(tgt.x - 3, 15, tgt.z + 5); post.dof.focus = d * S; post.dof.aper = .5; post.dof.maxCoc = 4; post.dof.aoAmt = .5;
  const tw = 1 - ss(seg(t, 6.9, 7.6)), pulse = .5 + .5 * Math.sin(t * 4.2);
  OTH.forEach(([m, h], i) => { const k = pop(t, .4 + i * .12, .5) * tw; m.scale.y = Math.max(.001, k); m.position.y = h / 2 * Math.max(.001, k); m.visible = tw > .01; });
  const tw2 = 1 - ss(seg(t, 26.4, 27.2)), ah = lerp(.12, 1, eo(seg(t, 1.8, 3.8))) * tw2; aiT.scale.y = Math.max(.001, ah); aiT.position.y = 450 * Math.max(.001, ah); aiT.visible = tw2 > .01; aiMat.emissiveIntensity = (.35 + .4 * pulse) * ss(seg(t, 2.0, 3.6));
  const R = BR(t); bubAI.visible = R > 1; bubAI.scale.setScalar(Math.max(1, R)); bubAI.position.set(AIB[0], R + 8, 0); bubM.emissiveIntensity = .5 + .2 * pulse;
  const dr = DR * pop(t, 31.9, .6) * (t > 31.8 ? 1 : 0); bubDC.visible = dr > 1; bubDC.scale.setScalar(Math.max(1, dr)); bubDC.position.set(DCB[0], dr + 8, 0);
  CRK.forEach(c => { const k = eo(seg(t, c.t0, c.t0 + .5)); c.m.visible = k > .01 && R > 1; c.m.scale.set(1, 1, Math.max(.001, k)); c.m.position.set(AIB[0] + c.dir.x * R * .98, R + 8 + c.dir.y * R * .98, c.dir.z * R * .98); });
  drawBg(t);
}
function hookLabels(t) {
  const p1 = projP([DX - 1350, -10, 260]); nameTag(p1, ss(seg(t, 4.0, 4.6)) * (1 - ss(seg(t, 6.2, 6.8))), 'OTHER INDUSTRIES', 'ILLUSTRATIVE · NOT TO SCALE', { px: 28 });
  const pa = projP([DX + 700, 960, 0]); if (pa) txt('AI', pa[0], pa[1] - 10, F.thin(130), RED2, ss(seg(t, 2.8, 3.5)) * (1 - ss(seg(t, 6.2, 6.8))), { center: true, shadow: 18 });
  const R = BR(t), pb = projP([AIB[0], R * 2 + 120, 0]); if (pb && R > 40) txt('AI', pb[0], pb[1], F.thin(120), RED2, ss(seg(t, 28.2, 28.8)), { center: true, shadow: 18 });
  const pd = projP([DCB[0], -10, 330]); nameTag(pd, ss(seg(t, 32.2, 32.8)), '2000 · DOT-COM', 'THE LAST BIG BUBBLE', { px: 28 });
  const pc = projP([AIB[0], -10, R + 260]); nameTag(pc, env(t, 31.2, 36.0, .4, .5), 'AI BUBBLE?', 'CLAIM BY SOME INVESTORS · NOT SETTLED', { px: 28 });
  const pk = projP([AIB[0], R * 1.2, R]); if (pk) pill('FIRST CRACKS', pk[0] + 200, pk[1] - 20, env(t, 35.4, 39.0, .2, .4), { px: 34 });
}
function hookFlat(t) {
  headline(t, .4, 7.1, 'RIGHT NOW', 'More money into AI', 'than almost any other industry', 'top', { px: 70, d2: 3.0 });
  const rows = [['CHIPS', 8.1, ORANGE2, 0], ['MEMORY', 8.7, ORANGE2, 0], ['ELECTRONICS', 9.6, ORANGE2, 0], ['COMPANY VALUATIONS', 11.7, RED2, 1]], fo = 1 - ss(seg(t, 14.2, 14.8));
  kicker('THE PRICE OF THE BOOM', 96, 220, env(t, 7.6, 14.6, .4, .4), RED2, { px: 20, ls: 6 });
  rows.forEach(([s, c0, col, big], i) => { const k = eo(seg(t, c0 - .05, c0 + .4)) * fo; if (k <= 0) return; const x = 96 - (1 - k) * 60, y = 250 + i * 128, w = 800, h = 104;
    glass(x, y, w, h, k, { r: 16 }); g.save(); g.globalAlpha = k; g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 14; rr(x + 18, y + 18, 6, h - 36, 3); g.fill(); g.restore();
    txt(s, x + 52, y + 64, BOLD(big ? 40 : 36), big ? RED2 : '#f4f5f6', k, { ls: -.5 }); txt(big ? '▲' : '▲  MORE EXPENSIVE', x + w - 28, y + 62, F.mono(22), ORANGE2, k, { right: true, ls: 3 }); });
  const dm = .55 * env(t, 15.0, 25.2, .5, .6) ; if (dm > 0) { g.save(); g.globalAlpha = dm; g.fillStyle = '#04050a'; g.fillRect(0, 0, W, H); g.restore(); }
  textBeat(t, 15.1, 24.8, 'SOME STARTUPS', ['Very little revenue.', 'Valued at billions.'], { red: [1], px: 92, at: [.1, 3.3] });
  pill('“AI” IN THE PITCH', W / 2, 700, env(t, 21.0, 24.6, .25, .4), { px: 60, rot: -3 });
  kicker('IS THIS A BUBBLE?', W / 2, 190, env(t, 27.3, 31.0, .3, .35), RED2, { center: true, px: 30, ls: 10 });
  headline(t, 31.0, 34.0, 'THE CLAIM', 'Even bigger than', 'the dot-com bubble?', 'top', { px: 76, d2: 1.1, dim: .4 });
  const dm2 = .5 * env(t, 38.0, 39.8, .3, .2); if (dm2 > 0) { g.save(); g.globalAlpha = dm2; g.fillStyle = '#04050a'; g.fillRect(0, 0, W, H); g.restore(); }
  textBeat(t, 38.0, 39.8, 'ONE OF THEM', ['looks like this.'], { red: [0], px: 100, at: [.1] });
}
const renderHook = async t => { setCamera0 = null; hookScene(t); renderer.shadowMap.needsUpdate = true; post.composer.render(); g.clearRect(0, 0, W, H); hookLabels(t); hookFlat(t);
  const id = ss(seg(t, 0, .4)); txt('Bytesplained  ·  The $1.5B AI startup', 96, 82, F.med(28), '#eef1f4', id, { ls: 1 }); txt('ILLUSTRATIVE · NOT TO SCALE · CLAIM BY SOME INVESTORS', 96, 118, F.mono(20), 'rgba(225,230,236,.6)', id, { ls: 2 });
  dipBlack(t, 39.3, 40.05); };
let setCamera0;
const renderMain = async t => { setCamera(t); setState(t); renderer.shadowMap.needsUpdate = true; post.composer.render();
  g.clearRect(0, 0, W, H); labels(t); await flat(t);
  const id = ss(seg(t, 0, .4)) * (1 - ss(seg(t, 88.6, 89.2)));
  txt('Bytesplained  ·  The $1.5B AI startup', 96, 82, F.med(28), '#eef1f4', id, { ls: 1 });
  const lab = (t > .5 && t < 21) || (t > 33 && t < 38.9) ? 'AI-GENERATED CLIP · ILLUSTRATIVE' : t < 33 ? 'ACCOUNTS ILLUSTRATIVE · FIGURES AS REPORTED' : 'FIGURES AS REPORTED · ILLUSTRATIVE';
  txt(lab, 96, 118, F.mono(20), 'rgba(225,230,236,.6)', id, { ls: 2 });
  dipBlack(t, 93.4, 94.3); };
window.render = t => t < OFF ? renderHook(t) : renderMain(t - OFF);
window.TEXTS = () => [];
Promise.all(loads).then(() => { window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
