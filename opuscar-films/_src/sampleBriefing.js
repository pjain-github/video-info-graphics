// SAMPLE (36 s): ENGINEERING BRIEFING BOARD grammar in the red-glass theme. "The Transformer Decides".
// Question on the wall: can a new AI campus switch on in two years (104 weeks, illustrative)? Four transformer waits are
// tested against that deadline, each drawn to one scale (1 week = 10 board units) and judged in a held frame; three are
// stamped LATE; the verdict is written; the camera pulls back once to show the whole wall.
// Facts (George video sources): ~1 year a few years ago; 128-week average (Wood Mackenzie, 2025);
// 160+ weeks for the biggest step-up units (Reuters, Jul 2026); some buyers quoted four years (Reuters, Jul 2026).
window.ASSETS = [];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 36; window.DUR = DUR;
{{C2D}}
{{RG}}
{{BB}}
post.bloom.strength = .4; post.bloom.radius = .5; post.vig.uniforms.amt.value = .55;
const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const house = new THREE.DirectionalLight('#fff3e2', 1.35); house.castShadow = true;
Object.assign(house.shadow.camera, { left: -9, right: 9, top: 8, bottom: -8, near: .5, far: 40 });
house.shadow.mapSize.set(4096, 4096); house.shadow.bias = -.0004; house.shadow.normalBias = .003;
scene.add(house, house.target); scene.add(new THREE.HemisphereLight('#dfe7f2', '#141414', .22));
mk(0, -8, 900, 30000, 16, 8000, std('#141518', { roughness: .5 }));

// ---- the wall (board x -2600..2600, y 300..3200)
buildBoard(root, 0, 1750, 5200, 2900);
// ---- scale: week w -> board x
const X0 = -1700, PW = 10, wx = w => X0 + w * PW, DL = 104, XDL = wx(DL);
const ROWS = [ // [y, weeks, model scale, label, number, start time]
  [2100, 52, .62, 'A FEW YEARS AGO · ABOUT 1 YEAR', '52 WK', 8.0],
  [1620, 128, .76, 'POWER TRANSFORMER · 2025 AVG', '128 WK', 12.0],
  [1140, 160, .9, 'BIGGEST STEP-UP UNITS · 2026', '160+ WK', 16.0],
  [660, 208, 1.02, 'QUOTED TO SOME BUYERS', '4 YEARS', 20.0],
];
const models = ROWS.map(([y, , s]) => { const grp = new THREE.Group(); root.add(grp); ledge(root, -2250, y - 150, 520); const m = blockTransformer(grp, { s }); const mags = [magnet(root, -2470, y - 190), magnet(root, -2030, y - 190)]; return { grp, mags, y }; });
// the AI campus model (top right)
const camp = new THREE.Group(); root.add(camp); ledge(root, 1700, 2600, 820);
rmk(0, 70, 0, 620, 140, 180, std('#ecebe7', { roughness: .7 }), camp, 10); for (let i = 0; i < 5; i++) rmk(-220 + i * 110, 175, 0, 60, 70, 140, std('#c9cbd0', { roughness: .75 }), camp, 6);
const campStrip = new THREE.Mesh(new THREE.BoxGeometry(600, 6, 8), redMat(1.4)); campStrip.position.set(0, 142, 92); camp.add(campStrip);
const campMags = [magnet(root, 1340, 2570), magnet(root, 2060, 2570)];

// ---- camera: [t, [tx, ty, d, yaw, roll]] on the board plane; one continuous move
const cam = (t, x, y, d, yaw = 0, roll = 0) => [t, [x, y, d, yaw, roll]];
const jf = (r, right) => { const L = -2500, w = right - L; return [(L + right) / 2, r[0] + 30, w * .8]; };   // judgement frame: whole row from the model to its end
const J = ROWS.map((r, i) => jf(r, [XDL + 520, wx(128) + 780, wx(160) + 820, wx(208) + 900][i]));
const CAM = track([
  cam(0.0, 1700, 2720, 900, -6, -2.5), cam(0.5, 1650, 2740, 1000, -5, -1), cam(1.3, 1350, 2780, 1350, -3, 0),
  cam(2.2, -1200, 2880, 1850, 3, 0), cam(3.8, -1250, 2860, 1800, 3, 0), cam(4.6, -1500, 2700, 1500, 2, 0),
  cam(5.3, -1450, 2480, 1150, 0, 0), cam(6.0, -900, 2480, 1150, -2, 0), cam(6.7, 250, 2480, 1250, -3, 0),
  cam(7.2, -640, 2250, 1500, 0, -1), cam(7.8, -660, 1700, 2300, 0, -1.6),
  ...ROWS.flatMap((r, i) => { const t0 = r[5], j = J[i]; return [cam(t0 + .05, -2250, r[0] + 20, 780, -8, 0), cam(t0 + .6, -2230, r[0] + 20, 820, -6, 0),
    ...(i === 3 ? [cam(t0 + 1.5, j[0] + 420, j[1], j[2] * 1.02, 2, .4), cam(t0 + 2.0, j[0], j[1], j[2], 0, 0)] : [cam(t0 + 1.3, j[0], j[1], j[2], 0, 0)]),
    cam(t0 + 3.9, j[0] + 30, j[1], j[2] * .965, 0, 0)]; }),
  cam(24.5, J[3][0] + 30, J[3][1], J[3][2] * .96), cam(25.2, 700, 900, 1900, -2, 0), cam(26.2, 1500, 1320, 2050, -3, 0), cam(28.6, 1560, 1320, 1980, -3, 0),
  cam(29.4, 1500, 1400, 2300, -2, 0), cam(32.6, 0, 1760, 4450, 0, 0), cam(36, 0, 1760, 4380, 0, 0),
]);
const tgt = new THREE.Vector3();
function setCamera(t) {
  let [tx, ty, d, yaw, roll] = CAM(t); const br = 2.2 * Math.sin(t * 1.3) + 1.4 * Math.sin(t * 2.1 + 1);            // hand-held breath (board units)
  const stampHit = ROWS.slice(1).reduce((m, r, i) => Math.max(m, Math.exp(-Math.pow((t - (r[5] + 2.35)) / .06, 2))), 0); // a jolt on each stamp
  tx += br + stampHit * 6; ty += br * .6 - stampHit * 5;
  const a = deg(yaw); tgt.set(tx * S, ty * S, BZ * S);
  camera.position.set(tgt.x + d * S * Math.sin(a), tgt.y, tgt.z + d * S * Math.cos(a)); camera.up.set(0, 1, 0); camera.lookAt(tgt); camera.rotateZ(deg(roll)); camera.updateMatrixWorld();
  house.target.position.copy(tgt); house.position.set(tgt.x - 5, tgt.y + 5, tgt.z + 7);
  post.dof.focus = d * S; post.dof.aper = .35; post.dof.maxCoc = 3; post.dof.aoAmt = .5;
}
function setState(t) {
  models.forEach((m, i) => { const t0 = ROWS[i][5] + .05; m.grp.position.set(-2250, m.y - 150, BZ + 70 + landZ(t, t0)); m.grp.visible = t > t0 - .3;
    m.mags.forEach((q, k) => { const kk = pop(t, t0 + .35 + k * .1, .25); q.scale.setScalar(kk); q.visible = t > t0 + .3; }); });
  camp.position.set(1700, 2600, BZ + 70 + landZ(t, .02)); campMags.forEach((q, k) => { q.scale.setScalar(pop(t, .32 + k * .1, .25)); });
  drawBg(t);
}

const W_ = t => t;   // (board time = film time)
function overlay(t) {
  g.clearRect(0, 0, W, H);
  // the hook: the campus and its deadline
  boardTag('AI CAMPUS', 1360, 2940, ss(seg(t, .45, .7)), { px: 46 });
  inkText('Opens in 2 years = 104 weeks', 260, 2930, 64, INK_B, seg(t, .8, 1.9), { tilt: -.8 });
  inkText('Illustrative', 1370, 2480, 38, INK_W, seg(t, 1.0, 1.4), { a: .6 });
  // the question, and an idea erased to a ghost
  inkText('Can it switch on in time?', -2450, 3010, 120, INK_W, seg(t, 1.9, 3.3), { bold: true });
  const er = ss(seg(t, 4.5, 4.9)); inkText('Just order a transformer.', -2450, 2830, 78, INK_W, seg(t, 3.2, 3.9), { a: 1 - er * .99 }); if (er > 0) inkText('Just order a transformer.', -2450, 2830, 78, INK_W, 1, { ghost: true });
  // the axis (measurement), ridden by the camera
  const ax = seg(t, 5.3, 6.6); inkPath([[X0, 2450], [wx(208) + 140, 2450]], ax, INK_B, 7); if (ax >= 1) arrowHead(wx(208) + 150, 2450, 0, 34, INK_B);
  [0, 52, 104, 156, 208].forEach((w, i) => { const k = seg(t, 5.4 + i * .25, 5.6 + i * .25); inkPath([[wx(w), 2420], [wx(w), 2480]], k, INK_B, 6); inkText(String(w), wx(w), 2505, 50, INK_B, k, { center: true, tilt: 0 }); });
  inkText('weeks after the order', X0, 2365, 48, INK_W, seg(t, 6.0, 6.8), { a: .85 });
  // the deadline: a dashed line down through every row
  inkPath([[XDL, 2440], [XDL, 400]], seg(t, 7.0, 7.9), INK_B, 6, 1, { dash: [26, 22] });
  inkText('campus opens · wk 104', XDL + 24, 2590, 54, INK_B, seg(t, 7.1, 7.7));
  // the rows: label, dimension line ridden to its length, verdict
  ROWS.forEach(([y, w, , lab, num, t0], i) => {
    boardTag(lab, X0, y - 90, ss(seg(t, t0 + .5, t0 + .8)), { px: 40 });
    const t1 = t0 + 1.0, t2 = i === 3 ? t0 + 1.6 : t0 + 1.55, k = eio(seg(t, t1, t2)), end = wx(w), xin = Math.min(end, XDL);
    inkPath([[X0, y], [X0, y + 50]], seg(t, t1 - .15, t1), INK_B, 6); inkPath([[X0, y + 25], [xin, y + 25]], Math.min(1, k * (end - X0) / (xin - X0)), INK_B, 7);
    if (end > XDL) inkPath([[XDL, y + 25], [end, y + 25]], (k * (end - X0) - (XDL - X0)) / (end - XDL), ORANGE2, 8);
    if (k >= 1) { arrowHead(end, y + 25, 0, 30, end > XDL ? ORANGE2 : INK_B); inkPath([[end, y], [end, y + 50]], 1, end > XDL ? ORANGE2 : INK_B, 6); }
    inkText(num, end + 40, y + 52, 84, end > XDL ? '#f4f5f6' : INK_B, seg(t, t2, t2 + .35), { font: F.light });
    if (end > XDL) { inkText('+' + (w - DL) + ' wk late', end + 40, y - 40, 56, RED2, seg(t, t0 + 2.0, t0 + 2.4)); boardStamp('LATE', end + 520, y + 10, seg(t, t0 + 2.3, t0 + 2.5), { px: 74, rot: -6 - i * 2 }); }
    else inkTick(end + 330, y + 30, 70, seg(t, t0 + 2.0, t0 + 2.4));
  });
  // secondary layer (the camera only meets it in the pull-back)
  boardCard(1300, 1700, 1150, 620, 'SOURCES', ['~1 year: a few years ago', '128 wk: Wood Mackenzie, 2025', '160+ wk: Reuters, Jul 2026', '4 years: Reuters, Jul 2026'], ss(seg(t, 28.8, 29.4)), { lpx: 32, lh: 54 });
  boardCard(650, 1980, 560, 300, 'THE GAP', ['128 − 104 = 24 wk'], ss(seg(t, 28.9, 29.5)), { lpx: 42, boldFirst: true });
  boardCard(1700, 390, 820, 330, 'THE TRANSFORMER DECIDES', ['Engineering briefing', 'Bytesplained · figures as reported'], ss(seg(t, 29.0, 29.6)), { lpx: 30, boldFirst: true });
  // leader to the verdict, then the verdict (the only red words)
  inkPath([[1100, 700], [1200, 880], [1020, 1060]], seg(t, 25.0, 25.8), INK_W, 6); if (t > 25.8) { const a1 = bP(1200, 880), a2 = bP(1020, 1060); if (a1 && a2) arrowHead(1020, 1060, Math.atan2(a2[1] - a1[1], a2[0] - a1[0]), 34, INK_W); }
  inkText('The', 700, 1420, 190, INK_W, seg(t, 25.9, 26.2), { bold: true }); inkText('transformer', 1090, 1420, 190, RED2, seg(t, 26.2, 27.1), { bold: true });
  inkText('sets the date.', 700, 1190, 190, INK_W, seg(t, 27.1, 28.0), { bold: true });
  dipBlack(t, 35.3, 36);
}
window.render = async t => { setCamera(t); setState(t); renderer.shadowMap.needsUpdate = true; post.composer.render(); overlay(t); };
window.TEXTS = () => [];
Promise.all(loads).then(() => { window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
