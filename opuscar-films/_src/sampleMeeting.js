// SAMPLE (20 s, reference for future episodes): block people in a meeting room, merged RED GLASS x projection-room theme.
// Six seated figures at a table, a presenter walks in (walk cycle), points at a projected screen, the room votes, one holdout.
window.ASSETS = [];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 20; window.DUR = DUR;
{{C2D}}
{{RG}}
post.bloom.strength = .55; post.bloom.radius = .55;
const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const house = new THREE.DirectionalLight('#fff6ea', 1.25); house.castShadow = true;
Object.assign(house.shadow.camera, { left: -10, right: 10, top: 9, bottom: -9, near: .5, far: 40 });
house.shadow.mapSize.set(4096, 4096); house.shadow.bias = -.0003; house.shadow.normalBias = .002;
scene.add(house, house.target); scene.add(new THREE.HemisphereLight('#dfe7f2', '#141414', .16));

// ---- room: floor, back wall with the projected screen, table, chairs
mk(0, -8, 0, 40000, 16, 40000, std('#16181c', { roughness: .45 }));
const WHITE = std('#ecebe7', { roughness: .7 }), GREY = std('#c9cbd0', { roughness: .75 }), DARK = std('#2a2d33', { roughness: .6 });
rmk(-1110, 380, 0, 40, 760, 1500, std('#1d2025', { roughness: .6 }), root, 6);
const scrC = document.createElement('canvas'); scrC.width = 1280; scrC.height = 680; const scrT = new THREE.CanvasTexture(scrC); scrT.colorSpace = THREE.SRGBColorSpace;
const scr = new THREE.Mesh(new THREE.PlaneGeometry(1000, 530), new THREE.MeshBasicMaterial({ map: scrT, toneMapped: false })); scr.rotation.y = Math.PI / 2; scr.position.set(-1088, 420, 0); root.add(scr);
rmk(0, 165, 0, 1100, 18, 330, WHITE, root, 6); rmk(-420, 80, 0, 40, 150, 220, GREY, root, 6); rmk(420, 80, 0, 40, 150, 220, GREY, root, 6);
const SEATS = [];
[-330, 0, 330].forEach(x => [-1, 1].forEach(side => { const z = side * 300; rmk(x, 84, z, 110, 14, 110, GREY, root, 5); rmk(x, 160, z + side * 58, 110, 150, 14, GREY, root, 5); rmk(x, 40, z, 16, 80, 16, DARK, root, 3); SEATS.push([x, z, side]); }));

// ---- people
const LOOK = [['#ecebe7', '#4a4f58', '#3a3d44'], ['#e2ded6', '#2f3238', '#7a5a3a'], ['#ecebe7', '#5c6370', '#1e1f22'], ['#d9dcdf', '#3a3d44', '#c9b28a'], ['#ecebe7', '#2a2c31', '#3a3d44'], ['#e6e4df', '#50555e', '#1e1f22']];
const seated = SEATS.map(([x, z, side], i) => { const h = human(root, { color: LOOK[i][0], legs: LOOK[i][1], hair: LOOK[i][2] }); h.G.position.set(x, 0, z + side * 6); h.G.rotation.y = side > 0 ? Math.PI : 0; return h; });
const HOLD = 3;                                                          // the holdout (near side, middle)
const pres = human(root, { color: '#f2f1ed', legs: '#2a2c31', hair: '#1e1f22', tie: redMat(2.2) });
const ringP = floorRing(0, 0, 150, root, AMBER2), ringH = floorRing(SEATS[HOLD][0], SEATS[HOLD][1], 170, root, VIOLET2);
const P0 = [1150, 640], P1 = [-720, 330], WALK = [1.4, 7.4], STEP = 120;
const pathK = t => eio(seg(t, WALK[0], WALK[1]));
const presXZ = t => { const k = pathK(t); return [lerp(P0[0], P1[0], k), lerp(P0[1], P1[1], k)]; };

// ---- screen content: a glass card with red bars (projected light on the wall)
function drawScreen(t) {
  const c = scrC.getContext('2d'), w = 1280, h = 680, on = ss(seg(t, 7.8, 8.6)); c.fillStyle = '#07080c'; c.fillRect(0, 0, w, h); if (on <= 0) { scrT.needsUpdate = true; return; }
  c.globalAlpha = on; c.fillStyle = '#10131b'; c.beginPath(); c.roundRect(40, 40, w - 80, h - 80, 28); c.fill(); c.strokeStyle = 'rgba(130,155,255,.3)'; c.lineWidth = 3; c.stroke();
  c.font = `600 28px ${FN}`; c.letterSpacing = '8px'; c.fillStyle = '#ff3b4a'; c.fillText('THE PROPOSAL', 100, 130); c.letterSpacing = '0px';
  c.font = `800 64px ${FN}`; c.fillStyle = '#f4f5f6'; c.fillText('Build one more', 100, 215); c.fillStyle = '#ff3b4a'; c.fillText('data center.', 100, 290);
  const vals = [.28, .4, .55, .78, 1], bk = t2 => eo(seg(t, 8.8 + t2 * .25, 9.6 + t2 * .25));
  vals.forEach((v, i) => { const bh = 260 * v * bk(i), x = 720 + i * 92; c.fillStyle = i === 4 ? AMBER2 : 'rgba(236,235,231,.85)'; c.beginPath(); c.roundRect(x, 590 - bh, 62, bh, 8); c.fill(); });
  c.font = `400 22px ${MN}`; c.fillStyle = 'rgba(220,226,235,.6)'; c.fillText('AI CAPEX · ILLUSTRATIVE', 100, 590); c.globalAlpha = 1; scrT.needsUpdate = true;
}

// ---- beats
const READ = [[.3, 3.4, 'top'], [4.0, 8.0, 'right'], [13.0, 17.4, 'left'], [17.6, 19.4, 'center']];
const OFF = buildOff(READ);
const cam = (t, tx, ty, tz, yaw, pit, d) => [t, [tx, ty, tz, yaw, pit, d]];
const CAM = track([
  cam(0, 100, 170, 200, 30, 22, 3000), cam(3.0, 150, 170, 220, 26, 20, 2800),
  cam(4.4, 350, 180, 300, 22, 16, 2200), cam(7.4, -250, 180, 250, 20, 16, 2200),
  cam(8.6, -560, 260, 120, 46, 12, 2150), cam(12.6, -560, 260, 120, 52, 12, 2050),
  cam(13.6, -60, 170, 0, 10, 24, 2250), cam(17.2, -60, 170, 0, 4, 24, 2150),
  cam(18.0, -60, 170, 0, 2, 28, 2600), cam(20, -60, 170, 0, 0, 29, 2500),
]);
const tgt = new THREE.Vector3();
function setCamera(t) {
  const [tx, ty, tz, yaw, pit, d] = CAM(t), a = deg(yaw), e = deg(pit);
  const [kk, kv] = OFF(t), rxv = Math.cos(a), rzv = -Math.sin(a), uxv = -Math.sin(e) * Math.sin(a), uyv = Math.cos(e), uzv = -Math.sin(e) * Math.cos(a);
  tgt.set(tx * S, ty * S, tz * S); tgt.x += (rxv * kk - uxv * kv) * d * S; tgt.y += (-uyv * kv) * d * S; tgt.z += (rzv * kk - uzv * kv) * d * S;
  camera.position.set(tgt.x + d * S * Math.sin(a) * Math.cos(e), tgt.y + d * S * Math.sin(e), tgt.z + d * S * Math.cos(a) * Math.cos(e)); camera.lookAt(tgt); camera.updateMatrixWorld();
  house.target.position.copy(tgt); house.position.set(tgt.x - 2, 14, tgt.z + 5);
  post.dof.focus = d * S; post.dof.aper = .6; post.dof.maxCoc = 4; post.dof.aoAmt = .6;
}

const VOTE = [13.5, 13.9, 14.3, null, 14.7, 15.1];                       // hand-up times; null = the holdout
function setState(t) {
  // presenter: walk, stop, turn to the room, point at the screen
  const [px, pz] = presXZ(t), walking = t > WALK[0] && t < WALK[1] + .15, dist = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]) * pathK(t);
  pres.G.position.set(px, 0, pz);
  const walkYaw = Math.atan2(P1[0] - P0[0], P1[1] - P0[1]), faceYaw = deg(28), turn = eio(seg(t, 7.5, 8.2));
  pres.G.rotation.y = lerp(walkYaw, faceYaw, turn);
  const point = eio(seg(t, 8.5, 9.1)) * (1 - eio(seg(t, 12.4, 13.0)));
  pres.pose({ walk: walking ? dist / STEP * Math.PI : undefined, amp: Math.min(1, seg(t, WALK[0], WALK[0] + .4)) * (1 - seg(t, WALK[1] - .3, WALK[1])),
    armL: point > 0 ? [lerp(0, 18, point), lerp(-4, -82, point), lerp(0, 8, point)] : undefined, head: lerp(0, -40, point) });
  ringP.at(px, pz); ringP.set(ss(seg(t, 1.6, 2.2)) * (1 - ss(seg(t, 12.6, 13.2))), .5 + .5 * Math.sin(t * 4));
  // seated: heads follow the presenter, then the vote
  seated.forEach((h, i) => { const [sx, sz, side] = SEATS[i], body = side > 0 ? Math.PI : 0;
    let look = Math.atan2(px - sx, pz - sz) - body; look = Math.atan2(Math.sin(look), Math.cos(look)); const lk = clamp(THREE.MathUtils.radToDeg(look), -75, 75) * ss(seg(t, 1.8 + i * .15, 2.6 + i * .15));
    const v = VOTE[i] === null ? 0 : eio(seg(t, VOTE[i], VOTE[i] + .45));
    h.pose({ sit: 1, armL: [lerp(22, 168, v), lerp(-6, -8, v), lerp(68, 6, v)], armR: [22, 6, 68], head: lerp(lk, 0, ss(seg(t, 13.0, 13.6))) + (i === HOLD ? -14 * ss(seg(t, 15.4, 16)) : 0), nod: i === HOLD ? 12 * ss(seg(t, 15.4, 16)) : 0, lean: 4 }); });
  ringH.set(ss(seg(t, 15.5, 16.1)), .5 + .5 * Math.sin(t * 4.4));
  drawScreen(t); drawBg(t);
}

const headTop = i => { const [x, z] = SEATS[i]; return projP([x, 380, z]); };
function overlay(t) {
  g.clearRect(0, 0, W, H);
  const id = ss(seg(t, 0, .4)) * (1 - ss(seg(t, 19.2, 19.8)));
  txt('Bytesplained  ·  Reference', 96, 82, F.med(28), '#eef1f4', id, { ls: 1 });
  txt('CAST: BLOCK PEOPLE · ILLUSTRATIVE', 96, 118, F.mono(20), 'rgba(225,230,236,.6)', id, { ls: 2 });
  headline(t, .3, 3.4, 'REFERENCE · CAST', 'Block people,', 'in the room.', 'top', { px: 88 });
  { const [px, pz] = presXZ(t), q = projP([px, 400, pz]); if (q) pin(t, 2.4, 7.6, q, { text: 'The presenter', sub: 'walk cycle', col: AMBER2, dx: 40, len: 90 }); }
  gcard(t, 4.0, 8.0, 'right', { kick: 'THE CAST', big: '7', label: 'Six seated, one walking', note: 'One reusable block-figure rig', w: 520 });
  { const q = projP([-1088, 720, 0]); if (q) pin(t, 9.4, 12.6, q, { text: 'Projected screen', sub: 'live canvas on the wall', col: '#fff', dx: 60, len: 70 }); }
  VOTE.forEach((v, i) => { const q = headTop(i); if (!q) return; if (v !== null) pill('YES', q[0], q[1] - 20, env(t, v + .3, 17.4, .25, .3), { col: '#e9ecef', px: 20, rot: -3 }); else pill('NO', q[0], q[1] - 20, env(t, 15.6, 17.4, .25, .3), { px: 22 }); });
  gcard(t, 13.0, 17.4, 'left', { kick: 'THE VOTE', big: '5 of 6', label: 'Hands up for the proposal', note: 'Illustrative', w: 520 });
  headline(t, 17.6, 19.4, 'ONE HOLDOUT', 'Who said no,', 'and why?', 'center', { px: 100, dim: .45, d2: .6 });
  dipBlack(t, 19.3, 20);
}
window.render = async t => { setCamera(t); setState(t); renderer.shadowMap.needsUpdate = true; post.composer.render(); overlay(t); };
window.TEXTS = () => [];
Promise.all(loads).then(() => { window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
