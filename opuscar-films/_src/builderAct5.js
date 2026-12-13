// BUILDER.AI · ACT 5 "The trigger" (164 s) — 3D mix + flat beats, red-glass theme. Cues from words.json.
// Facts as narrated: Oct 2024 $50M secured loan from lenders led by Viola Credit; Feb 2025 Duggal steps down as CEO (stays on the board), Manpreet Ratia takes over;
// H2 2024 sales estimates cut ~25%; full-year far below what lenders were told; May 2025 lenders sweep ~$37M, ~$5M left mostly in India; the Singapore money is taken too;
// insolvency in several countries, ~1,000 jobs lost, US holding company files Chapter 7 in Delaware (liabilities up to $100M vs assets under $10M);
// per the FT: ~$85M owed to Amazon, ~$30M to Microsoft, 200+ creditors incl. a private intelligence firm, a top US litigation firm and a crisis PR agency.
window.ASSETS = ['amazon.png', 'microsoft.png', 'viola-credit.png'];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 164.6; window.DUR = DUR;
{{C2D}}
{{RG}}
{{CN}}
{{BLD}}
post.bloom.strength = .6; post.bloom.radius = .55;
const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const house = new THREE.DirectionalLight('#fff6ea', 1.25); house.castShadow = true;
Object.assign(house.shadow.camera, { left: -16, right: 16, top: 14, bottom: -14, near: .5, far: 40 });
house.shadow.mapSize.set(4096, 4096); house.shadow.radius = 4; house.shadow.bias = -.0003; house.shadow.normalBias = .002;
scene.add(house, house.target); scene.add(new THREE.HemisphereLight('#dfe7f2', '#141414', .16));
const WHITE = std('#ecebe7', { roughness: .7 }), GREY = std('#c9cbd0', { roughness: .75 }), DARK = std('#23262d', { roughness: .6 });
mk(300, -8, 0, 7600, 16, 3000, std('#16181c', { roughness: .45 }));
const AX = 1000;
// lenders (left), the Builder.ai accounts tray with amber cubes (right), chains between them
const LEN = [[-1800, 0, -620], [-1800, 0, 0], [-1800, 0, 620]], lenG = LEN.map(([x, y, z]) => { const G = new THREE.Group(); G.position.set(x, y, z); root.add(G); rmk(0, 14, 0, 380, 28, 380, GREY, G, 8); rmk(0, 150, 0, 300, 260, 300, GREY, G, 16); return G; });
const tray = new THREE.Group(); tray.position.set(AX, 0, 0); root.add(tray); rmk(0, 14, 0, 620, 28, 480, GREY, tray, 8); rmk(0, 80, 0, 520, 110, 400, WHITE, tray, 14);
const cubeM = std('#e9a23b', { roughness: .4, metalness: .5, emissive: new THREE.Color(AMBER2), emissiveIntensity: .5 });
const CPOS = Array.from({ length: 12 }, (_, i) => [-190 + (i % 4) * 126, 190, -110 + Math.floor(i / 4) * 110]);
const cubes = CPOS.map(p => { const c = rmk(0, 0, 0, 84, 84, 84, cubeM, root, 10); c.position.set(AX + p[0], p[1], p[2]); return c; });
const chM = lenG.map((_, i) => redLink([LEN[i][0] + 160, 280, LEN[i][2]], [AX - 300, 260, (i - 1) * 130], 360, 8, root));
const chainAll = chM; const ring = floorRing(AX, 0, 420, root, AMBER2);
const lock = new THREE.Group(); lock.position.set(-380, 0, 0); root.add(lock); const lmat = std('#e08a4a', { roughness: .4, metalness: .5, emissive: new THREE.Color(ORANGE2), emissiveIntensity: .55 });
rmk(0, 110, 0, 170, 140, 80, lmat, lock, 18); const shackle = new THREE.Mesh(new THREE.TorusGeometry(52, 14, 12, 32, Math.PI), lmat); shackle.position.set(0, 180, 0); lock.add(shackle);
// the claw, hanging from a gantry
const claw = new THREE.Group(); root.add(claw); rmk(0, 0, 0, 220, 70, 220, DARK, claw, 10); const clawRod = rmk(0, 0, 0, 22, 100, 22, GREY, claw, 4); const jawM = std('#8b8f97', { roughness: .35, metalness: .6 });
const jl = rmk(-70, -90, 0, 34, 150, 220, jawM, claw, 6), jr = rmk(70, -90, 0, 34, 150, 220, jawM, claw, 6);
const clawMat = std('#8b8f97'); rmk(AX, 2300, 0, 2400, 40, 120, std('#2a2d34'), root, 6);
const indiaLock = new THREE.Group(); root.add(indiaLock); const il = std('#e08a4a', { roughness: .4, metalness: .5, emissive: new THREE.Color(ORANGE2), emissiveIntensity: .6 }); rmk(0, 60, 0, 120, 100, 60, il, indiaLock, 14); const sh2 = new THREE.Mesh(new THREE.TorusGeometry(38, 11, 10, 28, Math.PI), il); sh2.position.set(0, 110, 0); indiaLock.add(sh2); indiaLock.position.set(AX + 250, 190, 110);

let Q = {};
function cues() {
  Q = { welcome: T('welcome'), trap: T('trapdoor'), opens: T('opens'), oct: T('october'), loan: T('fifty-million-dollar'), viola: T('viola'), secured: T('secured'), mean: T('mean'), plain: T('plain'), cash: T('cash'), wrong: T('wrong'), take: T('take'),
    feb: T('february'), steps: T('steps'), manp: T('manpreet'), day: T('day'), inher: T('inherited'), nums: T('numbers'), sales: T('sales'), quarter: T('quarter'), full: T('full-year'), told: T('told'), shoes: T('shoes'), lent: T('lent'), fraction: T('fraction'),
    may: T('may'), trap2: T('trapdoor', 1), t37: T('thirty-seven'), swept: T('swept'), five: T('five'), india: T('india'), sing: T('singapore'), tk2: T('take', 1), tooo: T('too'), game: T('game'), insolv: T('insolvency'), thou: T('thousand'), chap: T('chapter'),
    liab: T('liabilities'), assets: T('assets'), strangest: T('strangest'), owed0: T('owed'), owed1: T('owed', 1), list: T('list'), amazon: T('amazon'), thirty: T('thirty'), scroll: T('scrolling'), strange: T('strange'), israeli: T('israeli', 1), lit: T('litigation'), crisis: T('crisis'),
    think: T('think'), unpaid: T('unpaid'), cloud: T('cloud', 1), someone: T('someone'), q: T('questions'), inv: T('investors') };
  CAMF = makeCam([[0, 150, 330, 0, -16, 16, 4600], [27, 80, 330, 0, 4, 16, 4400], [68, 80, 330, 0, 4, 16, 4400], [Q.may, AX - 200, 520, 0, -8, 14, 3300], [Q.may + 5, AX + 100, 560, 0, 6, 14, 2900], [89, AX + 100, 560, 0, 6, 14, 2900], [100, AX + 100, 560, 0, 6, 14, 2900]]);
}
let CAMF = t => { };
const cover = t => Math.max(ss(seg(t, 27.6, 28.2)) * (1 - ss(seg(t, 68.9, 69.4))), ss(seg(t, 88.3, 88.9)));
function setState(t) {
  const pulse = .5 + .5 * Math.sin(t * 4.2);
  lenG.forEach((G, i) => G.scale.set(1, pop(t, 5.4 + i * .3, .6), 1)); tray.scale.set(1, pop(t, 5.2, .6), 1); ring.set(ss(seg(t, 6, 6.6)), pulse);
  chM.forEach((L, i) => { const a = Q.lenders0 ?? 11.8; L.set(eio(seg(t, 11.5 + i * .3, 12.8 + i * .3)), 2.2 * ss(seg(t, 11.5 + i * .3, 12 + i * .3)) * (t < Q.may + 1 ? 1 : 1 - .4 * ss(seg(t, Q.may + 1, Q.may + 1.6))), t, .3);
    L.mat.emissive.set(t > Q.may + .8 ? ORANGE2 : AMBER2); L.packets.forEach(p => p.material.emissive.set(t > Q.may + .8 ? ORANGE2 : AMBER2)); });
  const lk = pop(t, Q.secured, .6) * (t >= Q.secured ? 1 : 0); lock.scale.setScalar(Math.max(.001, lk)); lock.visible = lk > .01; lock.position.set(-480, 300 + (t < Q.secured + .6 ? lerp(800, 0, back(seg(t, Q.secured, Q.secured + .6), 1.6)) : 0), 0);
  // the claw: descends at "pull the trapdoor", grips, lifts and carries ten cubes away
  const dn = eio(seg(t, Q.trap2, Q.trap2 + 1.3)), grip = ss(seg(t, Q.trap2 + 1.4, Q.trap2 + 1.8)), up = eio(seg(t, Q.trap2 + 1.9, Q.swept + .4)), away = eio(seg(t, Q.swept + .2, Q.five - .3));
  const cy = lerp(2150, 520, dn) + lerp(0, 1100, up) , cx = AX + lerp(0, 2600, away); claw.position.set(cx, cy, 0); claw.visible = t > Q.trap2 - .8; clawRod.scale.y = Math.max(.01, (2250 - cy) / 100); clawRod.position.y = (2250 - cy) / 2;
  jl.position.x = lerp(-120, -62, grip); jr.position.x = lerp(120, 62, grip); jl.rotation.z = 0;
  cubes.forEach((c, i) => { if (i < 10 && t > Q.trap2 + 1.5) { const gx = (i % 5 - 2) * 78, gz = (Math.floor(i / 5) - .5) * 90; c.position.set(cx + gx * .5, cy - 150, gz); c.visible = away < .98; } else { c.position.set(AX + CPOS[i][0], CPOS[i][1], CPOS[i][2]); c.visible = true; } });
  indiaLock.scale.setScalar(Math.max(.001, pop(t, Q.india, .6) * (t >= Q.india ? 1 : 0))); indiaLock.visible = t >= Q.india;
  drawBg(t);
}
const bar2 = (t, a0, a1, x, y, w, h, col, k, label, big) => { const a = env(t, a0, a1, .4, .4) * 1; if (a <= 0) return; const hh = h * eo(k); g.save(); g.globalAlpha = a; g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 18; rr(x, y - hh, w, hh, 14); g.fill(); g.restore(); txt(label, x + w / 2, y + 44, F.mono(22), MUTED, a, { center: true, ls: 2 }); if (big) txt(big, x + w / 2, y - hh - 22, F.thin(80), RED2, a * ss(k), { center: true, shadow: 14 }); };
function labels(t) {
  if (t < 28) { const nk = 1 - ss(seg(t, 27, 27.8));
    LEN.forEach(([x, , z], i) => nameTag(projP([x, -10, z + 330]), ss(seg(t, 6 + i * .3, 6.6 + i * .3)) * nk, i === 1 ? 'Viola Credit' : 'Lender', i === 1 ? 'LEAD LENDER' : 'IN THE GROUP', { px: 26 }));
    nameTag(projP([AX, -10, 420]), ss(seg(t, 5.4, 6)) * nk, 'Builder.ai', 'ACCOUNTS', { px: 28 }); const pl = projP([-480, 700, 0]); if (pl) pill('SECURED LOAN', pl[0], pl[1], env(t, Q.secured + .3, Q.mean + 2, .2, .4), { px: 30 }); }
  if (t >= 69.2 && t < 88.8) { const nk = 1 - ss(seg(t, 88, 88.8)); const pc = projP([AX, 900, 0]); if (pc) pill('BREACH', pc[0] - 500, pc[1] + 120, env(t, Q.may + .8, Q.trap2 + 1.8, .15, .3), { px: 54, rot: -5 });
    const pi = projP([AX + 250, 380, 110]); if (pi) nameTag(pi, env(t, Q.india + .4, Q.sing - .3, .3, .4) * nk, 'India', 'RESTRICTED', { px: 26 }); }
}
async function flat(t) {
  flatBg(cover(t));
  // opening
  textBeat(t, Q.welcome, Q.oct - .4, 'WELCOME BACK', ['Remember that trapdoor?', 'This is where it opens.'], { red: [1], px: 84, at: [Q.trap - Q.welcome - .6, Q.opens - Q.welcome - 1.1] }); dimmer(t, Q.welcome, Q.oct - .4, .55);
  gcard(t, Q.loan - .3, Q.secured - .3, 'right', { kick: 'OCTOBER 2024 · THE LOAN', big: '$50M', label: 'Secured loan from a group of lenders', note: 'Led by Viola Credit · as reported' });
  chipAt(t, Q.viola - .3, Q.secured - .3, 96, 280, 560, null, 'LEAD LENDER', 'viola-credit.png', { dx: -60 });
  kicker('THE DETAIL THAT MATTERS', W / 2, 190, env(t, Q.secured - 2.6, Q.secured - .3, .3, .3), RED2, { center: true, px: 24, ls: 10 });
  listRows(t, 96, 290, 880, [{ t0: Q.plain - .3, text: 'Secured: lenders have rights over the cash', col: AMBER2, px: 31 }, { t0: Q.wrong - .5, text: 'If things go wrong…', col: ORANGE2 }, { t0: Q.take - .2, text: '…they can take it', col: RED2, big: true }], 28, { gap: 124 });
  // Feb 2025
  kicker('FEBRUARY 2025', W / 2, 200, env(t, Q.feb - .3, Q.day - .3, .4, .4), RED2, { center: true, px: 28, ls: 12 });
  chipAt(t, Q.steps - .5, Q.day + 4.2, 330, 300, 760, 'Sachin Dev Duggal', 'STEPS DOWN AS CEO · STAYS ON THE BOARD', null, { dx: -60, h: 150 });
  chipAt(t, Q.manp - .3, Q.day + 4.2, 330, 490, 760, 'Manpreet Ratia', 'TAKES OVER AS CEO', null, { dx: 60, h: 150 });
  textBeat(t, Q.day - .3, Q.nums - .4, 'DAY ONE', ['He wants to know', 'exactly what he’s inherited.'], { red: [1], px: 80, at: [.1, Q.inher - Q.day - 1.0] });
  kicker('SO THE NEW LEADERSHIP GOES THROUGH THE NUMBERS', W / 2, 200, env(t, Q.nums - .3, Q.shoes - .6, .3, .4), RED2, { center: true, px: 22, ls: 7 });
  const bA = seg(t, Q.sales, Q.sales + 1.4), bB = seg(t, Q.quarter - .6, Q.quarter + .6), bC = seg(t, Q.full, Q.full + 1.4);
  if (t > Q.sales - .4 && t < Q.shoes - .6) { const fo = env(t, Q.sales - .4, Q.shoes - .6, .4, .4); g.save(); g.globalAlpha = 1; g.restore();
    bar2(t, Q.sales - .4, Q.shoes - .6, 450, 800, 220, 440, t > Q.quarter ? ORANGE2 : AMBER2, bA * (1 - .25 * eo(bB)), 'H2 2024 SALES ESTIMATE', null); txt('cut by about a quarter', 560, 870, F.med(30), t > Q.quarter ? ORANGE2 : MUTED, env(t, Q.quarter - .2, Q.shoes - .6, .3, .4), { center: true });
    bar2(t, Q.full - .4, Q.shoes - .6, 900, 800, 220, 440, AMBER2, bC, 'WHAT LENDERS WERE TOLD', null); bar2(t, Q.full + .2, Q.shoes - .6, 1350, 800, 220, 440 * .22, CYAN2, bC, 'THE FULL-YEAR PICTURE', null); txt('nowhere near', 1460, 700, BOLD(46), RED2, env(t, Q.told - 1.4, Q.shoes - .6, .3, .4), { center: true }); }
  // lenders' shoes
  textBeat(t, Q.shoes - .4, Q.may - .4, 'PUT YOURSELF IN THE LENDERS’ SHOES', ['You lent $50M on one forecast…', 'and the real number is a fraction of it.'], { red: [1], px: 66, at: [Q.lent - Q.shoes + .2, Q.fraction - Q.shoes - 1.9] });
  // trapdoor beat (3D time)
  kicker('MAY 2025', W / 2, 190, env(t, Q.may - .2, Q.trap2 - .4, .3, .3), RED2, { center: true, px: 26, ls: 10 });
  gcard(t, Q.t37 - .2, Q.five - .5, 'left', { kick: 'SWEPT OUT OF THE ACCOUNTS', big: '~$37M', label: 'Taken by the lenders', note: 'As reported · May 2025' });
  gcard(t, Q.five - .2, Q.sing - .4, 'left', { kick: 'LEFT BEHIND', big: '~$5M', label: 'Mostly stuck in India', note: 'Restricted by local rules' });
  chipAt(t, Q.sing - .3, Q.game - .5, 96, 400, 760, 'Singapore → staff pay', 'MONEY TO PAY STAFF', null, { dx: -60, h: 150 }); pill('TAKEN TOO', 700, 640, env(t, Q.tk2, Q.game - .5, .2, .3), { px: 56, rot: -4 });
  // game over
  textBeat(t, Q.game - .3, Q.insolv - .4, 'THAT’S IT', ['Game over.'], { red: [0], px: 150, at: [.2] });
  listRows(t, 96, 260, 860, [{ t0: Q.insolv - .1, text: 'Insolvency proceedings', tag: 'IN SEVERAL COUNTRIES', col: ORANGE2 }, { t0: Q.thou - .2, text: '~1,000 jobs lost', tag: 'AROUND A THOUSAND PEOPLE', col: ORANGE2 }, { t0: Q.chap - .2, text: 'US holding company: Chapter 7', tag: 'DELAWARE', col: ORANGE2 }], Q.strangest - .4, { gap: 128, h: 108 });
  const k1 = seg(t, Q.liab, Q.liab + 1.2), k2 = seg(t, Q.assets, Q.assets + 1.0); bar2(t, Q.liab - .4, Q.strangest - .4, 1240, 860, 240, 500, ORANGE2, k1, 'LIABILITIES', 'up to $100M'); bar2(t, Q.assets - .4, Q.strangest - .4, 1620, 860, 240, 500 * .1, CYAN2, k2, 'ASSETS', '< $10M');
  textBeat(t, Q.strangest - .3, Q.list - .4, 'THE STRANGEST PART', ['It isn’t how much it owed.', 'It’s who it owed.'], { red: [1], px: 84, at: [Q.owed0 - Q.strangest - 1.0 + .4, Q.owed1 - Q.strangest - 1.0 - 1.0] });
  // the creditor list
  kicker('THE CREDITOR LIST · FINANCIAL TIMES', 96, 220, env(t, Q.list - .3, Q.think - .5, .4, .4), RED2, { px: 22, ls: 6 });
  chipAt(t, Q.amazon - .5, Q.scroll - .4, 96, 270, 760, 'Amazon', '~$85M · MOSTLY CLOUD', 'amazon.png', { dx: -60 }); chipAt(t, Q.thirty - .4, Q.scroll - .4, 96, 430, 760, 'Microsoft', '~$30M · MOSTLY CLOUD', 'microsoft.png', { dx: -60 });
  txt('Makes sense for a tech company.', 96, 640, F.med(32), MUTED, env(t, T('okay') - .2, Q.scroll - .3, .3, .3), {});
  textBeat(t, Q.scroll - .3, Q.israeli - 1.0, 'KEEP SCROLLING', ['200+ creditors…', '…and things get strange.'], { red: [1], px: 76, at: [.1, Q.strange - Q.scroll - 1.1] });
  listRows(t, W - 96 - 880, 260, 880, [{ t0: Q.israeli - .2, text: 'A private intelligence firm', tag: 'ISRAELI · CREDITOR', col: VIOLET2 }, { t0: Q.lit - .2, text: 'A top US litigation firm', tag: 'CREDITOR', col: VIOLET2 }, { t0: Q.crisis - .2, text: 'A crisis PR agency', tag: 'CREDITOR', col: VIOLET2 }], Q.think - .3, { gap: 128, h: 108 });
  textBeat(t, Q.think - .2, Q.someone - .4, 'THINK ABOUT THAT', ['An AI startup with unpaid bills', 'from an intelligence firm, litigators and crisis PR…'], { red: [1], px: 62, at: [Q.unpaid - Q.think - 1.0, .9] }); txt('…while it couldn’t pay for its own cloud.', W / 2, 760, BOLD(52), RED2, env(t, Q.cloud - 1.4, Q.someone - .4, .3, .3), { center: true, shadow: 14 });
  // someone else was asking questions
  dimmer(t, Q.someone - .3, 164.3, .6); textBeat(t, Q.someone - .2, 164.2, 'BY THEN', ['someone else was already asking questions.'], { red: [0], px: 72, at: [.1] });
  pill('NOT INVESTORS', W / 2, 700, env(t, Q.inv, 164.2, .2, .3), { px: 72, rot: -3 });
}
window.render = async t => { CAMF(t); setState(t); renderer.shadowMap.needsUpdate = true; post.composer.render(); g.clearRect(0, 0, W, H); labels(t); await flat(t);
  idLabel(t, t < 28 || (t > 69 && t < 88.5) ? 'ILLUSTRATIVE · FIGURES AS REPORTED' : 'FIGURES AS REPORTED · SOURCES ON SCREEN'); dipBlack(t, 163.9, 164.6); };
window.TEXTS = () => [];
Promise.all(loads).then(() => { cues(); window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
