// SAMPLE MIX (40 s): the AI-circle sample with flat beats between the 3D ones (plain text, generated news card, framed
// video clip). The 3D scene runs on its own clock t3 = M(t); flat beats cover it with flatBg. Based on the 30 s sample:: "The AI money runs in a circle", in the merged RED GLASS x projection-room theme.
// Three white blocks (Nvidia, OpenAI, Oracle) on a dark floor, joined one by one by glowing red links with money packets,
// then the wider web (Microsoft, AMD, CoreWeave). Glass cards alternate left / right / top. Figures as reported in 2025.
window.ASSETS = [];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 40; window.DUR = DUR;
{{C2D}}
{{RG}}
post.bloom.strength = .6; post.bloom.radius = .55;
const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const house = new THREE.DirectionalLight('#fff6ea', 1.25); house.castShadow = true;
Object.assign(house.shadow.camera, { left: -16, right: 16, top: 14, bottom: -14, near: .5, far: 40 });
house.shadow.mapSize.set(4096, 4096); house.shadow.radius = 4; house.shadow.bias = -.0003; house.shadow.normalBias = .002;
scene.add(house, house.target); scene.add(new THREE.HemisphereLight('#dfe7f2', '#141414', .14));

// ---- the room
mk(0, -8, 0, 40000, 16, 40000, std('#16181c', { roughness: .45 }));
const WHITE = std('#ecebe7', { roughness: .7 }), GREY = std('#c9cbd0', { roughness: .75 });
// ---- the three companies (model units; 1 unit = S world units)
const NV = [-900, 0, 420], OA = [0, 0, -560], OR = [900, 0, 420];
const nvG = new THREE.Group(); nvG.position.set(...NV); root.add(nvG);                         // Nvidia: a chip, dies on a package
rmk(0, 25, 0, 380, 50, 380, WHITE, nvG, 12); for (let i = 0; i < 9; i++) rmk(-110 + (i % 3) * 110, 66, -110 + Math.floor(i / 3) * 110, 84, 34, 84, GREY, nvG, 8);
rmk(0, 150, 0, 200, 130, 200, WHITE, nvG, 14);
const oaG = new THREE.Group(); oaG.position.set(...OA); root.add(oaG);                         // OpenAI: a tall monolith
rmk(0, 280, 0, 240, 560, 240, WHITE, oaG, 18); rmk(0, 20, 0, 340, 40, 340, GREY, oaG, 10);
const orG = new THREE.Group(); orG.position.set(...OR); root.add(orG);                         // Oracle: a data hall with rack rows
rmk(0, 12, 0, 560, 24, 360, GREY, orG, 8); for (let i = 0; i < 6; i++) rmk(-200 + i * 80, 110, 0, 50, 176, 270, WHITE, orG, 8);
// ---- the wider web (phase 4)
const MS = [-1900, 0, -900], AM = [1900, 0, -900], CW = [0, 0, 1400];
const msG = new THREE.Group(); msG.position.set(...MS); root.add(msG); rmk(0, 120, 0, 240, 240, 240, WHITE, msG, 16);
const amG = new THREE.Group(); amG.position.set(...AM); root.add(amG); rmk(0, 25, 0, 300, 50, 300, WHITE, amG, 10); rmk(0, 80, 0, 150, 60, 150, GREY, amG, 10);
const cwG = new THREE.Group(); cwG.position.set(...CW); root.add(cwG); for (let i = 0; i < 4; i++) rmk(-120 + i * 80, 90, 0, 50, 180, 200, WHITE, cwG, 8);
const sats = [msG, amG, cwG];

const RCOL = [CYAN2, VIOLET2, ORANGE2, CYAN2, VIOLET2, ORANGE2];   // chips / models / cloud: each player its own colour; money links stay amber
const rings = [NV, OA, OR, MS, AM, CW].map(([x, , z], i) => floorRing(x, z, i < 3 ? 330 : 240, root, RCOL[i]));
const up = (p, y) => [p[0], y, p[2]];
const L1 = redLink(up(NV, 200), up(OA, 420), 520, 8, root), L2 = redLink(up(OA, 420), up(OR, 180), 520, 8, root), L3 = redLink(up(OR, 180), up(NV, 200), 200, 8, root);
const S1 = redLink(up(MS, 240), up(OA, 480), 420, 5, root), S2 = redLink(up(OA, 480), up(AM, 110), 420, 5, root), S3 = redLink(up(NV, 220), up(CW, 180), 300, 5, root), S4 = redLink(up(OA, 300), up(CW, 180), 380, 5, root);

// ---- beats
const B = { head: [0.3, 3.7], nv: [3.9, 9.3], or: [9.5, 15.0], loop: [15.2, 20.6], web: [20.9, 26.0], end: [26.2, 29.3] };
const READ = [[B.head[0], B.head[1], 'top'], [B.nv[0], B.nv[1], 'left'], [B.or[0], B.or[1], 'right'], [B.loop[0], B.loop[1], 'top'], [B.web[0], B.web[1], 'left'], [B.end[0], B.end[1], 'center']];
const OFF = buildOff(READ);

// ---- camera (target x,y,z, yaw, pitch, distance): holds and drifts, moves only when the subject changes
const cam = (t, tx, ty, tz, yaw, pit, d) => [t, [tx, ty, tz, yaw, pit, d]];
const CAM = track([
  cam(0, 0, 160, 120, -24, 26, 4300), cam(3.4, 0, 160, 120, -16, 25, 4000),
  cam(4.4, -450, 220, -70, 40, 16, 2900), cam(8.9, -450, 220, -70, 47, 16, 2750),
  cam(10.0, 450, 220, -70, -40, 16, 2900), cam(14.6, 450, 220, -70, -47, 16, 2750),
  cam(15.7, 0, 120, 260, 0, 19, 3400), cam(17.6, 0, 120, 260, -4, 20, 3350), cam(19.0, 0, 160, 80, -8, 30, 3700), cam(20.5, 0, 160, 80, -4, 31, 3650),
  cam(21.6, 0, 120, 200, 8, 46, 6200), cam(25.8, 0, 120, 200, 16, 46, 6000),
  cam(26.8, 0, 120, 120, 20, 40, 5200), cam(30, 0, 120, 120, 24, 38, 4900),
]);
const tgt = new THREE.Vector3();
function setCamera(t) {
  const [tx, ty, tz, yaw, pit, d] = CAM(t), a = deg(yaw), e = deg(pit);
  const [kk, kv] = OFF(t), rxv = Math.cos(a), rzv = -Math.sin(a), uxv = -Math.sin(e) * Math.sin(a), uyv = Math.cos(e), uzv = -Math.sin(e) * Math.cos(a);
  tgt.set(tx * S, ty * S, tz * S); tgt.x += (rxv * kk - uxv * kv) * d * S; tgt.y += (-uyv * kv) * d * S; tgt.z += (rzv * kk - uzv * kv) * d * S;
  camera.position.set(tgt.x + d * S * Math.sin(a) * Math.cos(e), tgt.y + d * S * Math.sin(e), tgt.z + d * S * Math.cos(a) * Math.cos(e)); camera.lookAt(tgt); camera.updateMatrixWorld();
  house.target.position.copy(tgt); house.position.set(tgt.x - 3, 15, tgt.z + 5);
  post.dof.focus = d * S; post.dof.aper = .5; post.dof.maxCoc = 4; post.dof.aoAmt = .5;
}

// ---- state
function setState(t) {
  [nvG, oaG, orG].forEach((q, i) => { const k = pop(t, .5 + i * .25, .6); q.scale.set(1, k, 1); });
  sats.forEach((q, i) => { const k = pop(t, B.web[0] + .2 + i * .3, .6); q.scale.set(k, k, k); q.visible = k > .01; });
  const pulse = .5 + .5 * Math.sin(t * 4.2), loopOn = ss(seg(t, 17.2, 18.0));
  rings[0].set(ss(seg(t, 4.0, 4.6)), pulse * (t < 9.3 || loopOn ? 1 : 0)); rings[1].set(ss(seg(t, 5.0, 5.6)), pulse * (t < 15 || loopOn ? 1 : 0)); rings[2].set(ss(seg(t, 10.4, 11.0)), pulse);
  [3, 4, 5].forEach((i, j) => rings[i].set(ss(seg(t, B.web[0] + .4 + j * .3, B.web[0] + 1 + j * .3)) * .8, pulse * .6));
  const flow = t;                                                       // packets run once a link is drawn, faster when the loop closes
  L1.set(eio(seg(t, 4.6, 5.8)), 2.4 * ss(seg(t, 4.6, 5.0)), flow + 2 * loopOn * (t - 17.2), .32);
  L2.set(eio(seg(t, 10.0, 11.2)), 2.4 * ss(seg(t, 10.0, 10.4)), flow + 2 * loopOn * (t - 17.2), .32);
  L3.set(eio(seg(t, 15.8, 17.2)), 2.4 * ss(seg(t, 15.8, 16.2)), flow + 2 * loopOn * (t - 17.2), .32);
  [S1, S2, S3, S4].forEach((L, i) => { const a = B.web[0] + .9 + i * .35; L.set(eio(seg(t, a, a + 1.0)), 1.5 * ss(seg(t, a, a + .4)), flow, .4); });
  drawBg(t);
}

function overlay(t) {
  g.clearRect(0, 0, W, H);
  // name tags under each block
  const tag3 = (p, a, n, s) => nameTag(projP([p[0], -10, p[2] + 330]), a, n, s);
  if (t < 26.2) { const nk = 1 - ss(seg(t, 25.6, 26.2));
    tag3(NV, ss(seg(t, 4.0, 4.6)) * nk, 'Nvidia', 'CHIPS'); tag3(OA, ss(seg(t, 5.0, 5.6)) * nk * (1 - env(t, 15.0, 20.8, .3, .4)), 'OpenAI', 'MODELS'); tag3(OR, ss(seg(t, 10.4, 11.0)) * nk, 'Oracle', 'CLOUD');
    [[MS, 'Microsoft'], [AM, 'AMD'], [CW, 'CoreWeave']].forEach(([p, n], j) => nameTag(projP([p[0], -10, p[2] + 260]), ss(seg(t, B.web[0] + .5 + j * .3, B.web[0] + 1 + j * .3)) * nk, n, null, { px: 26 })); }
  // stamps on the links
  const mp = (L, dy = 60) => projP([L.mid.x, L.mid.y + dy, L.mid.z]);
  const st = (L, a, b, s, dy) => { const q = mp(L, dy), k = env(t, a, b, .25, .3); if (q) pill(s, q[0], q[1], k); };
  st(L1, 5.6, B.nv[1], 'INVESTS'); st(L2, 11.0, B.or[1], 'BUYS CLOUD'); st(L3, 16.9, B.loop[1], 'BUYS CHIPS', -90);
  // readouts
  gcard(t, B.nv[0], B.nv[1], 'left', { kick: 'NVIDIA → OPENAI', big: '$100B', label: 'Nvidia plans to invest up to this in OpenAI', note: 'Letter of intent, Sep 2025 · as reported' });
  gcard(t, B.or[0], B.or[1], 'right', { kick: 'OPENAI → ORACLE', big: '$300B', label: 'OpenAI’s cloud contract with Oracle', note: 'About five years, from 2027 · WSJ, Sep 2025' });
  gcard(t, B.loop[0], B.loop[1], 'top', { kick: 'ORACLE → NVIDIA', big: '~$40B', bigPx: 104, w: 640, label: 'Oracle’s reported Nvidia chip order', note: 'For the Abilene, Texas site · FT, May 2025' });
  glist(t, B.web[0], B.web[1], 'left', 'AND IT KEEPS GOING', [['Microsoft', '~$13B invested · OpenAI runs on Azure'], ['AMD', '6 GW of chips · AMD share warrants to OpenAI'], ['CoreWeave', 'Nvidia-backed · OpenAI contracts ~$22B']], { w: 660 });
}
// ---- film clock -> 3D clock. Flat beats: 0-10 (text, news card), 26.3-31.2 (video), 36.4-40 (question). 3D holds still under them.
const M = track([[0, [3.4]], [9.6, [3.4]], [10.0, [3.9]], [26.3, [20.2]], [26.4, [20.4]], [31.1, [20.4]], [31.2, [20.9]], [40, [29.7]]]);
const cover = t => Math.max(1 - ss(seg(t, 9.4, 10.3)), ss(seg(t, 25.9, 26.6)) * (1 - ss(seg(t, 30.9, 31.6))), .82 * ss(seg(t, 36.2, 36.8)));
const CLIP = { dir: 'c4', n: 117, a: 26.3, b: 31.2 };
async function clipIm(t) { if (t < CLIP.a - .1 || t > CLIP.b + .1) return null; return clipFrame({ dir: CLIP.dir, n: CLIP.n, a: 0 }, (t - CLIP.a) * .8 + .001); }
function flat(t, im) {
  flatBg(cover(t));
  textBeat(t, .3, 4.7, 'SEPTEMBER 22, 2025', ['Nvidia said it would invest', 'up to $100 billion', 'in OpenAI.'], { red: [1], at: [.3, 1.1, 1.9] });
  const na = env(t, 4.9, 9.7, .35, .35); if (na > 0) {
    kicker('THE DEAL', W / 2, 190, na, RED2, { center: true });
    newsCard(t, 4.9, 9.7, W / 2 - 600, 240, 1200, { src: 'Summary of reporting', date: 'September 22, 2025',
      head: 'Nvidia to invest up to $100 billion in OpenAI to build AI data centers', hlHead: 'up to $100 billion', deck: 'OpenAI will use the money to buy Nvidia systems.',
      body: 'The money goes in as investment and comes back as chip orders, a loop critics call circular.', hlBody: 'comes back as chip orders,', link: 'GENERATED CARD · REUTERS, CNBC, SEP 2025' }); }
  videoCard(t, 26.4, 31.0, im, 'All of it ends up as power demand.', 'Data centers need new lines, substations and transformers');
  textBeat(t, 36.4, 39.4, 'THE QUESTION', ['Same dollars,', 'counted twice?'], { red: [1], px: 104, at: [.1, .8] });
}
window.render = async t => { const t3 = M(t)[0]; setCamera(t3); setState(t3); renderer.shadowMap.needsUpdate = true; post.composer.render();
  overlay(t3); flat(t, await clipIm(t));
  const id = ss(seg(t, 0, .4)) * (1 - ss(seg(t, 39.2, 39.8)));
  txt('Bytesplained  ·  Sample', 96, 82, F.med(28), '#eef1f4', id, { ls: 1 });
  txt(t < 26 ? 'FIGURES AS REPORTED · ILLUSTRATIVE' : t < 31.2 ? 'AI-GENERATED CLIP LABELLED' : 'FIGURES AS REPORTED · NOT TO SCALE', 96, 118, F.mono(20), 'rgba(225,230,236,.6)', id, { ls: 2 });
  dipBlack(t, 39.3, 40); };
window.TEXTS = () => [];
Promise.all(loads).then(() => { window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
