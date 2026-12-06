// REFERENCE (54 s): the projection-room look rebuilt in the unified red-glass theme. Same nine beats as the old
// references/videos/red-glass/projectionRoomStyle.mp4 (Acts 2-7 of the transformer video), 6 s each, a dip to black between them:
// the money, the power line, the 160+ week wait, the wrong steel, the supply pipe, the order book, the loop, imports,
// the factory map. One red, one font family, glass cards; readouts alternate sides and the model moves to the free side.
// Facts (George video sources): ~$700B Big Tech capex 2026 (as reported); 160+ weeks for the biggest units (Reuters,
// Jul 2026); ~80% of US supply imported (Wood Mackenzie, 2025); Cleveland-Cliffs is the only US maker of GOES (US DOE);
// Siemens Energy Charlotte: ~24 units/yr at start, ~57 at full capacity, production from early 2027 (Siemens Energy).
window.ASSETS = [];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 54; window.DUR = DUR;
{{C2D}}
{{RG}}
post.bloom.strength = .55; post.bloom.radius = .55;
const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const house = new THREE.DirectionalLight('#fff6ea', 1.3); house.castShadow = true;
Object.assign(house.shadow.camera, { left: -14, right: 14, top: 12, bottom: -12, near: .5, far: 60 });
house.shadow.mapSize.set(4096, 4096); house.shadow.bias = -.0003; house.shadow.normalBias = .002;
scene.add(house, house.target); scene.add(new THREE.HemisphereLight('#dfe7f2', '#141414', .16));
mk(25000, -8, 0, 90000, 16, 30000, std('#16181c', { roughness: .45 }));
const WHITE = std('#ecebe7', { roughness: .7 }), LGREY = std('#c9cbd0', { roughness: .75 });
const ST = i => i * 6000, B = i => [i * 6, i * 6 + 6];                 // stage x, beat window

// ---- S0 the money: four company blocks send money into AI data centers
const CO = ['Alphabet', 'Amazon', 'Meta', 'Microsoft'], coX = i => ST(0) - 1050 + i * 260;
const coB = CO.map((n, i) => rmk(coX(i), 160, 260, 190, 320, 70, WHITE, root, 10));
const dc = new THREE.Group(); dc.position.set(ST(0) + 650, 0, -150); root.add(dc); rmk(0, 300, 0, 300, 600, 300, WHITE, dc, 18);
const dcStrip = new THREE.Mesh(new THREE.BoxGeometry(304, 8, 304), redMat(1.4)); dcStrip.material.emissive.set(CYAN2); dcStrip.position.y = 560; dc.add(dcStrip);
const racks0 = rackRows(root, ST(0) + 200, 650, 1, 6); racks0.strips.forEach(q => q.material.emissive.set(CYAN2));
const L0 = CO.map((n, i) => redLink([coX(i), 330, 260], [ST(0) + 560, 420, -150], 380, 6, root));
// ---- S1 the power line into the transformer
const X1 = ST(1), tw = [-1500, -700, 100].map(dx => latticeTower(root, X1 + dx, 0, 700));
const xf1 = new THREE.Group(); xf1.position.set(X1 + 1000, 0, 0); root.add(xf1); blockTransformer(xf1, { s: 1.25 });
const wires = [0, 1].map(side => { const pts = []; tw.forEach((tt, i) => { const a = tt.arms[side]; if (i) pts.push([a[0] - 400, a[1] - 70, a[2]]); pts.push(a); });
  pts.push([X1 + 600, 470, side ? 120 : -120]); pts.push([X1 + 1000 + (side ? 112 : -112), 480, -50]); return redPath(pts, 4, root, { packets: 5, col: AMBER2 }); });
// ---- S2 the wait: ~1 year then 160+ weeks (1 week = 12 units)
const X2 = ST(2), WK = 12, barAm = glowMat(CYAN2, '#d9e6ea'), barA = rmk(X2 - 960 + 26 * WK, 50, 0, 52 * WK, 100, 200, barAm, root, 8), barBm = glowMat(ORANGE2, '#e08a4a'), barB = rmk(X2 - 960, 50, 0, 1, 100, 200, barBm, root, 8);
const ticks2 = [52, 160].map(w => mk(X2 - 960 + w * WK, 150, -130, 6, 300, 6, std('#8a8d94')));
// ---- S3 the wrong steel: random crystals (runs hot) vs aligned GOES crystals
const X3 = ST(3), PA = X3 - 600, PB = X3 + 600, hotM = glowMat(ORANGE2, '#c9b4a6'), plA = rmk(PA, 10, 0, 1040, 20, 720, hotM, root, 6), goodM = glowMat(CYAN2, '#d9dbdf'), plB = rmk(PB, 10, 0, 1040, 20, 720, goodM, root, 6);
// each crystal is a small arrow (its magnetic direction): shaft + head, pointing +x (the way the field should flow)
const arrowGeo = mergeGeometries([new THREE.BoxGeometry(46, 8, 12).translate(-6, 0, 0), new THREE.ConeGeometry(13, 24, 4).rotateZ(-Math.PI / 2).translate(28, 0, 0)]);
const rnd = mulberry(11), crA = [], crB = [], arrowM = std('#3a3d44', { roughness: .6 });
for (let i = 0; i < 48; i++) { const gx = (i % 8) * 118 - 413, gz = Math.floor(i / 8) * 112 - 280;
  const a = new THREE.Mesh(arrowGeo, arrowM); a.position.set(PA + gx + (rnd() - .5) * 30, 28, gz + (rnd() - .5) * 26); a.rotation.y = rnd() * Math.PI * 2; a.castShadow = true; root.add(a); crA.push(a);
  const b = new THREE.Mesh(arrowGeo, arrowM); b.position.set(PB + gx, 28, gz); b.userData.r0 = rnd() * Math.PI * 2; b.castShadow = true; root.add(b); crB.push(b); }
// the magnetic field made visible: particles flowing left -> right across each plate
const flowA = [], flowB = [], heat = [];
for (let i = 0; i < 24; i++) { const lane = i % 6, z = lane * 116 - 290, ph = Math.floor(i / 6) / 4;
  const ma = new THREE.Mesh(new THREE.SphereGeometry(20, 12, 10), redMat(2.6)); ma.material.emissive.set(ORANGE2); root.add(ma); flowA.push([ma, z, ph, lane]);
  const mb = new THREE.Mesh(new THREE.SphereGeometry(20, 12, 10), redMat(2.6)); mb.material.emissive.set(CYAN2); root.add(mb); flowB.push([mb, z, ph, lane]); }
for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(rbox(30, 30, 30, 7), redMat(3)); m.material.emissive.set(ORANGE2); root.add(m); heat.push([m, PA + (rnd() - .5) * 900, (rnd() - .5) * 620, rnd()]); }
// ---- S4 the supply pipe: a flood of demand into a straw of steel supply
const X4 = ST(4), pipeM = new THREE.MeshStandardMaterial({ color: '#ecebe7', transparent: true, opacity: .22, roughness: .3, side: THREE.DoubleSide, depthWrite: false });
const pipe = new THREE.Mesh(new THREE.CylinderGeometry(230, 230, 1500, 48, 1, true), pipeM); pipe.rotation.z = Math.PI / 2; pipe.position.set(X4 - 500, 260, 0); root.add(pipe);
const cone = new THREE.Mesh(new THREE.CylinderGeometry(60, 230, 300, 48, 1, true), pipeM); cone.rotation.z = Math.PI / 2; cone.position.set(X4 + 400, 260, 0); root.add(cone);
const strawM = glowMat(VIOLET2, '#8a80d8'), straw = new THREE.Mesh(new THREE.CylinderGeometry(55, 55, 1100, 32), strawM); straw.rotation.z = Math.PI / 2; straw.position.set(X4 + 1100, 260, 0); straw.castShadow = true; root.add(straw);
const floodM = glowMat(AMBER2, '#efd9b4'), flood = Array.from({ length: 18 }, (_, i) => rmk(0, 0, 0, 110, 110, 110, floodM, root, 10)); setG(floodM, .45, AMBER2);
// ---- S5 the order book: slots full for years, some of them ghosts
const ORDM = glowMat(AMBER2, '#efd9b4'); setG(ORDM, .4, AMBER2); const X5 = ST(5), GH = [3, 6, 7, 11], slots = Array.from({ length: 14 }, (_, i) => { const ghost = GH.includes(i);
  const m = ghost ? new THREE.MeshStandardMaterial({ color: '#ecebe7', transparent: true, opacity: .14, depthWrite: false }) : ORDM; const q = rmk(X5 - 1000 + i * 154, 70, 0, 124, 124, 124, m, root, 10);
  if (ghost) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(124, 124, 124)), new THREE.LineBasicMaterial({ color: VIOLET2 })); q.add(e); } return [q, ghost]; });
mk(X5, 4, 0, 2300, 8, 260, std('#2a2d33', { roughness: .6 }));
// ---- S6 the loop: long waits -> panic ordering -> inflated backlog -> longer quoted waits
const X6 = ST(6), LOOPN = ['Long lead times', 'Panic ordering', 'Inflated backlog', 'Longer quoted lead times'], lp = i => { const a = Math.PI / 2 - i * Math.PI / 2; return [X6 + 650 * Math.cos(a), 0, -650 * Math.sin(a)]; };
const nodes = LOOPN.map((n, i) => { const [x, , z] = lp(i); return rmk(x, 70, z, 140, 140, 140, WHITE, root, 14); });
const LCOL = [ORANGE2, AMBER2, VIOLET2, ORANGE2], rings6 = LOOPN.map((n, i) => { const [x, , z] = lp(i); return floorRing(x, z, 150, root, LCOL[i]); });
const L6 = LOOPN.map((n, i) => { const a = lp(i), b = lp((i + 1) % 4); return redLink([a[0], 140, a[2]], [b[0], 140, b[2]], 180, 6, root); });
// ---- S7 imports: about 80% of supply
const X7 = ST(7), crates = Array.from({ length: 10 }, (_, i) => { const imp = i < 8, m = imp ? glowMat(ORANGE2, '#e08a4a') : glowMat(CYAN2, '#cfe6ea'); return [rmk(X7 - 440 + (i % 5) * 220, 80, (Math.floor(i / 5) - .5) * 260, 160, 160, 160, m, root, 12), m, imp]; });
// ---- S8 the factory map: Siemens Energy, Charlotte, N.C.
const X8 = ST(8), US = await (await fetch('us.json')).json(), mapG = new THREE.Group(); mapG.position.x = X8; root.add(mapG);
const stateM = std('#a9adb5', { roughness: .8 });
US.forEach(st => st.rings.forEach(ring => { const cx = ring.reduce((a, p) => a + p[0], 0) / ring.length, cz = ring.reduce((a, p) => a + p[1], 0) / ring.length, k = .992; const sh = new THREE.Shape();
  ring.forEach(([x, z], i) => { const X = cx + (x - cx) * k, Z = cz + (z - cz) * k; i ? sh.lineTo(X, -Z) : sh.moveTo(X, -Z); }); const gm = new THREE.ExtrudeGeometry(sh, { depth: 14, bevelEnabled: false });
  gm.rotateX(-Math.PI / 2); gm.translate(0, -8, 0); const q = new THREE.Mesh(gm, stateM); q.castShadow = q.receiveShadow = true; mapG.add(q); }));
const CLT = [X8 + 1147, 162], facM = glowMat(CYAN2, '#cfe6ea'), fac = rmk(CLT[0], 40, CLT[1], 90, 80, 90, facM, root, 10), facRing = floorRing(CLT[0], CLT[1], 120, root, CYAN2);
const HIT = [X8 + 1248, 70], hitM = glowMat(CYAN2, '#cfe6ea'), hit = rmk(HIT[0], 40, HIT[1], 80, 70, 80, hitM, root, 10), CLF = [X8 + 1115, -335], clfM = glowMat(VIOLET2, '#b9b2ee'), clf = rmk(CLF[0], 40, CLF[1], 80, 70, 80, clfM, root, 10);

// ---- readouts: alternate sides; the model moves to the free side
const READ = [[...B(0), 'right'], [...B(1), 'top'], [...B(2), 'left'], [...B(3), 'top'], [...B(4), 'right'], [...B(5), 'right'], [...B(6), 'top'], [...B(7), 'left'], [...B(8), 'right']].map(([a, b, p]) => [a + .3, b - .3, p]);
const OFF = buildOff(READ);
// ---- camera: one hold-and-drift per beat; it changes stage only inside the dip to black
const SH = [
  [[ST(0) - 200, 220, 100, -24, 16, 3000], [ST(0) - 200, 220, 100, -17, 15, 2850]],
  [[X1 - 250, 330, 0, -26, 9, 3500], [X1 - 150, 330, 0, -20, 9, 3350]],
  [[X2 - 220, 110, 0, -14, 16, 3200], [X2 - 220, 110, 0, -9, 15, 3100]],
  [[X3, 30, 60, -3, 44, 2750], [X3, 30, 60, 2, 44, 2650]],
  [[X4 + 350, 240, 0, -22, 12, 3400], [X4 + 400, 240, 0, -15, 12, 3300]],
  [[X5, 90, 0, -16, 16, 2300], [X5, 90, 0, -10, 16, 2200]],
  [[X6, 80, 380, -6, 52, 4300], [X6, 80, 380, 4, 53, 4200]],
  [[X7, 80, 0, -20, 26, 2000], [X7, 80, 0, -13, 26, 1900]],
  [[X8 + 450, 0, -50, -6, 56, 4500], [X8 + 500, 0, -50, -2, 54, 4250]],
];
const tgt = new THREE.Vector3();
function setCamera(t) {
  const i = Math.min(8, Math.floor(t / 6)), k = seg(t, i * 6, i * 6 + 6), [A, Bc] = SH[i], [tx, ty, tz, yaw, pit, d] = A.map((v, j) => lerp(v, Bc[j], eio(k) * .6 + k * .4));
  const a = deg(yaw), e = deg(pit), [kk, kv] = OFF(t), rxv = Math.cos(a), rzv = -Math.sin(a), uxv = -Math.sin(e) * Math.sin(a), uyv = Math.cos(e), uzv = -Math.sin(e) * Math.cos(a);
  tgt.set(tx * S, ty * S, tz * S); tgt.x += (rxv * kk - uxv * kv) * d * S; tgt.y += (-uyv * kv) * d * S; tgt.z += (rzv * kk - uzv * kv) * d * S;
  camera.position.set(tgt.x + d * S * Math.sin(a) * Math.cos(e), tgt.y + d * S * Math.sin(e), tgt.z + d * S * Math.cos(a) * Math.cos(e)); camera.lookAt(tgt); camera.updateMatrixWorld();
  house.target.position.copy(tgt); house.position.set(tgt.x - 3, 16, tgt.z + 5);
  post.dof.focus = d * S; post.dof.aper = .5; post.dof.maxCoc = 4; post.dof.aoAmt = .55;
}
function setState(t) {
  const lt = i => t - i * 6;                                            // local time inside beat i
  coB.forEach((q, i) => { const k = pop(lt(0), .2 + i * .12, .4); q.scale.y = k; q.position.y = 160 * k; });
  L0.forEach((L, i) => L.set(eio(seg(lt(0), .9 + i * .15, 1.9 + i * .15)), 2.2 * ss(seg(lt(0), .9, 1.3)), t, .4));
  dc.scale.y = Math.max(.001, lerp(.55, 1, eo(seg(lt(0), 1.6, 4.0)))); racks0.strips.forEach(s => s.material.emissiveIntensity = 1.4 + .5 * Math.sin(t * 3));
  wires.forEach((w, i) => w.set(eio(seg(lt(1), .4 + i * .15, 2.4 + i * .15)), 2.0 * ss(seg(lt(1), .4, .9)), t, .22));
  const wk = lerp(52, 160, eo(seg(lt(2), 1.0, 3.2))) * ss(seg(lt(2), .9, 1.0)), rb = Math.max(1, (wk - 52) * WK);
  barB.scale.x = rb; barB.position.x = X2 - 960 + 52 * WK + rb / 2; setG(barBm, .75 * ss(seg(lt(2), 1.0, 1.6)), ORANGE2); setG(barAm, .4 * ss(seg(lt(2), .2, .8)), CYAN2); barB.visible = wk > 52.5;
  ticks2[0].visible = true; ticks2[1].visible = wk >= 159;
  { const l3 = lt(3), on = t > 17.6 && t < 24.4, fk = ss(seg(l3, 1.2, 1.8)), ak = (i) => eio(seg(l3, 1.4 + (i % 8) * .05, 2.6 + (i % 8) * .05));
    setG(hotM, (.32 + .1 * Math.sin(t * 5)) * ss(seg(l3, 2.2, 3.2)), ORANGE2); setG(goodM, .3 * ss(seg(l3, 2.6, 3.4)), CYAN2);
    crB.forEach((q, i) => { q.rotation.y = lerp(q.userData.r0, 0, ak(i)); });                 // GOES: the crystals swing into line
    flowB.forEach(([m, z, ph, lane]) => { const u = (l3 * .45 + ph) % 1; m.position.set(PB - 520 + u * 1040, 46, z); m.visible = on && fk > 0 && l3 > 2.6; m.scale.setScalar(fk); });
    flowA.forEach(([m, z, ph, lane]) => { const u = (l3 * .22 + ph) % 1, k = 1 - ss(seg(u, .35, .75));      // ordinary: slow, zig-zag, dies out
      m.position.set(PA - 520 + u * 1040, 46, z + 46 * Math.sin(u * 40 + lane * 2)); m.visible = on && fk > 0 && k > .02; m.scale.setScalar(Math.max(.001, fk * k)); });
    heat.forEach(([m, x, z, ph]) => { const u = (l3 * .5 + ph) % 1; m.position.set(x, 40 + u * 560, z); m.visible = on && l3 > 2.0; m.scale.setScalar(Math.max(.001, (1 - u) * ss(seg(l3, 2.0, 2.8)))); m.rotation.set(u * 5, u * 7, 0); }); }
  flood.forEach((q, i) => { const lane = i % 3, row = Math.floor(i / 3), u = ((lt(4) * .18 + row / 6) % 1); const x = lerp(X4 - 1180, X4 + 260, u), y = 180 + lane * 80, z = (lane - 1) * 110;
    q.position.set(Math.min(x, X4 + 230 - lane * 30), y + (x > X4 + 200 ? 10 * Math.sin(t * 20 + i) : 0), z); q.visible = t > 23.5 && t < 30.5; });
  setG(strawM, .8 * ss(seg(lt(4), .8, 1.4)), VIOLET2);
  slots.forEach(([q, ghost], i) => { const k = pop(lt(5), .25 + i * .09, .3); q.scale.setScalar(k); });
  rings6.forEach((r, i) => r.set(ss(seg(lt(6), .3 + i * .2, .7 + i * .2)) * .8, .5 + .5 * Math.sin(t * 4 + i)));
  L6.forEach((L, i) => L.set(eio(seg(lt(6), .9 + i * .45, 1.6 + i * .45)), 1.8 * ss(seg(lt(6), .9 + i * .45, 1.3 + i * .45)), t * (1 + ss(seg(lt(6), 3, 5))), .45));
  crates.forEach(([q, m, imp], i) => { q.scale.setScalar(pop(lt(7), .2 + i * .06, .35)); setG(m, (imp ? .7 : .6) * ss(seg(lt(7), 1.0, 1.4)), imp ? ORANGE2 : CYAN2); });
  fac.scale.setScalar(pop(lt(8), 1.2, .4)); setG(facM, .9 * ss(seg(lt(8), 1.4, 1.8)), CYAN2); facRing.set(ss(seg(lt(8), 1.4, 1.9)), .5 + .5 * Math.sin(t * 4));
  hit.scale.setScalar(pop(lt(8), 2.2, .4)); setG(hitM, .7 * ss(seg(lt(8), 2.3, 2.7)), CYAN2); clf.scale.setScalar(pop(lt(8), 2.6, .4)); setG(clfM, .7 * ss(seg(lt(8), 2.7, 3.1)), VIOLET2);
  drawBg(t);
}

function overlay(t) {
  g.clearRect(0, 0, W, H);
  const P = q => projP(q), r = i => [i * 6 + .3, i * 6 + 5.7];
  txt('Bytesplained  ·  Reference', 96, 82, F.med(28), '#eef1f4', ss(seg(t, 0, .4)) * (1 - ss(seg(t, 53.3, 53.8))), { ls: 1 });
  txt('PROJECTION ROOM · RED-GLASS THEME · FIGURES AS REPORTED', 96, 118, F.mono(20), 'rgba(225,230,236,.6)', ss(seg(t, 0, .4)) * (1 - ss(seg(t, 53.3, 53.8))), { ls: 2 });
  // 0 money
  if (t < 6) CO.forEach((n, i) => nameTag(P([coX(i), -10, 400]), ss(seg(t, .5 + i * .1, .8 + i * .1)), n, null, { px: 24 }));
  gcard(t, ...r(0), 'right', { kick: 'EXHIBIT A · THE MONEY', big: '$' + Math.round(lerp(0, 700, eo(seg(t, .6, 2.2)))) + 'B', label: 'Big Tech capex, 2026', note: 'Alphabet · Amazon · Meta · Microsoft · as reported', w: 640 });
  { const q = P([ST(0) + 650, 620, -150]); if (t < 6 && q) pin(t, 2.6, 5.7, q, { text: 'AI data centers', col: CYAN2, dx: 90, len: 80 }); }
  // 1 power line
  headline(t, ...r(1), 'CASE FILE · SUSPECT #1', 'And there it is.', 'Our first suspect.', 'top', { px: 84, d2: 1.4 });
  { const q = P([X1 + 1000, 520, 0]); if (t > 6 && t < 12 && q) pin(t, 9.2, 11.7, q, { text: 'Large power transformer', sub: 'custom-built, mostly by hand', col: ORANGE2, dx: -40, len: 110, left: true }); }
  // 2 the wait
  gcard(t, ...r(2), 'left', { kick: 'LEAD TIME · EARLY 2026', big: '160+', unit: 'weeks', label: 'The biggest units, which connect power plants to the grid', note: 'Reuters, Jul 2026', w: 760 });
  if (t > 12 && t < 18) { const a = P([X2 - 960 + 52 * WK, 300, -130]), b = P([X2 - 960 + 160 * WK, 300, -130]); if (a) pin(t, 13.0, 17.7, a, { text: '~1 year', sub: 'a few years ago', col: CYAN2, dx: 0, len: 70 }); if (b) pin(t, 15.3, 17.7, b, { text: '160+ weeks', col: ORANGE2, dx: 0, len: 70 }); }
  // 3 the wrong steel
  headline(t, ...r(3), 'SUSPECT #2 · THE WRONG STEEL', 'Messy crystals waste energy.', 'Aligned ones don’t.', 'top', { px: 70, d2: 2.4 });
  if (t > 18 && t < 24) { const a = P([PA, 20, 420]), b = P([PB, 20, 420]);
    nameTag(a ? [a[0], a[1] + 46] : null, env(t, 18.6, 23.7), 'Ordinary steel', 'CRYSTALS POINT EVERY WAY → ENERGY LOST AS HEAT', { px: 30 });
    nameTag(b ? [b[0], b[1] + 46] : null, env(t, 20.6, 23.7), 'GOES (grain-oriented steel)', 'CRYSTALS ALIGNED → THE FIELD FLOWS EASILY', { px: 30 });
    const f0 = P([PA - 520, 20, -420]), f1 = P([PB + 520, 20, -420]), fa = env(t, 19.0, 23.7); if (f0 && f1 && fa > 0) { g.save(); g.globalAlpha = fa * .8; g.strokeStyle = '#e8ebf0'; g.lineWidth = 2; g.setLineDash([10, 10]);
      g.beginPath(); g.moveTo(f0[0], f0[1]); g.lineTo(f1[0], f1[1]); g.stroke(); g.restore(); txt('MAGNETIC FIELD  →', f0[0], f0[1] - 14, F.mono(20), '#e8ebf0', fa, { ls: 3 }); }
    const hp = P([PA + 120, 620, 0]); if (hp) txt('HEAT', hp[0], hp[1], SEMI(28), RED2, env(t, 20.4, 23.7), { center: true, shadow: 10 }); }
  // 4 the supply pipe
  headline(t, ...r(4), 'THE BOTTLENECK', 'Demand is a flood.', 'Supply is a straw.', 'right', { px: 72, d2: 1.4 });
  if (t > 24 && t < 30) { const a = P([X4 - 700, 500, 0]), b = P([X4 + 1250, 320, 0]); if (a) pin(t, 25.0, 29.7, a, { text: 'Demand', sub: 'data centers · EVs · renewables · grid', col: AMBER2, dx: 40, len: 90 }); if (b) pin(t, 26.2, 29.7, b, { text: 'GOES supply', sub: 'one US maker: Cleveland-Cliffs', col: VIOLET2, dx: -60, len: 110, left: true }); }
  // 5 the order book
  gcard(t, ...r(5), 'right', { kick: 'THE ORDER BOOKS', big: 'Full', label: 'for years. Some of those slots are ghosts.', note: 'Illustrative', w: 560 });
  { const q = P([X5 - 1000 + 6 * 154, 150, 0]); if (t > 30 && t < 36 && q) pin(t, 32.4, 35.7, q, { text: 'Ghost order', sub: 'booked, may never be built', col: VIOLET2, dx: -30, len: 100, left: true }); }
  // 6 the loop
  headline(t, ...r(6), 'THE LOOP', 'More fear.', 'More orders.', 'top', { px: 84, d2: 1.0 });
  if (t > 36 && t < 42) LOOPN.forEach((n, i) => { const [x, , z] = lp(i); nameTag(P([x, -10, z + 200]), env(t, 36.6 + i * .45, 41.7), n, null, { px: 26 }); });
  // 7 imports
  gcard(t, ...r(7), 'left', { kick: 'IMPORTS · US POWER TRANSFORMERS', big: '~80%', label: 'of US power-transformer supply is imported', note: 'Wood Mackenzie, 2025', w: 600 });
  { const q = P([X7 - 440 + 3 * 220, 170, 130]); if (t > 42 && t < 48 && q) pin(t, 43.4, 47.7, q, { text: 'Domestic', sub: 'about one in five', col: CYAN2, dx: 30, len: 90 }); }
  // 8 the factory map
  gcard(t, ...r(8), 'right', { kick: 'SIEMENS ENERGY · CHARLOTTE, N.C.', big: '24 → 57', unit: 'units / year', label: 'Starts at about 24; about 57 at full capacity.', note: 'Production from early 2027', w: 740 });
  { const q = P([CLT[0], 90, CLT[1]]); if (t > 48 && q) pin(t, 49.6, 53.6, q, { text: 'Charlotte, N.C.', sub: 'Siemens Energy', col: CYAN2, dx: -260, len: -150, left: true }); }
  { const a = P([HIT[0], 80, HIT[1]]), b = P([CLF[0], 80, CLF[1]]); if (t > 48 && a) pin(t, 50.6, 53.6, a, { text: 'South Boston, Va.', sub: 'Hitachi Energy', col: CYAN2, dx: -330, len: 60, left: true }); if (t > 48 && b) pin(t, 51.2, 53.6, b, { text: 'Butler, Pa.', sub: 'Cleveland-Cliffs · GOES steel', col: VIOLET2, dx: -220, len: 210, left: true }); }
  // dips between beats (no hard cuts), and the end
  for (let i = 1; i < 9; i++) { const c = i * 6, k = Math.max(ss(seg(t, c - .3, c)) * (t < c ? 1 : 0), (1 - ss(seg(t, c, c + .3))) * (t >= c ? 1 : 0)); if (k > 0) { g.save(); g.globalAlpha = k; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.restore(); } }
  dipBlack(t, 53.4, 54);
}
window.render = async t => { setCamera(t); setState(t); renderer.shadowMap.needsUpdate = true; post.composer.render(); overlay(t); };
window.TEXTS = () => [];
Promise.all(loads).then(() => { window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
