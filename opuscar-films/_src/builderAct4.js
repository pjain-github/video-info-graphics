// BUILDER.AI · ACT 4 "Clue 2: the revenue that wasn't" (150 s) — BRIEFING BOARD grammar, red-glass theme. One dark wall, ink, stamps; the camera rides the ink.
// Facts as narrated: 2024 emergency loan; per Bloomberg, lenders were told to expect ~$220M in sales; the real figure disclosed later ~ $50M (more than 4x too high);
// ALLEGED round-tripping with VerSe Innovation 2021-24 (documents reviewed by Bloomberg, "people familiar"); VerSe DENIES (baseless, defamatory; ~$80M for tech, ~$53M paid back for advertising); nobody charged;
// FT: sales booked but uncollected for long periods (alleged); early 2025 someone checked; ~3 months start to finish; set off by one clause in a loan agreement.
window.ASSETS = [];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 150.4; window.DUR = DUR;
{{C2D}}
{{RG}}
{{CN}}
{{BB}}
{{BLD}}
post.bloom.strength = .4; post.bloom.radius = .5; post.vig.uniforms.amt.value = .55;
const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const house = new THREE.DirectionalLight('#fff3e2', 1.35); house.castShadow = true;
Object.assign(house.shadow.camera, { left: -9, right: 9, top: 8, bottom: -8, near: .5, far: 40 });
house.shadow.mapSize.set(4096, 4096); house.shadow.bias = -.0004; house.shadow.normalBias = .003;
scene.add(house, house.target); scene.add(new THREE.HemisphereLight('#dfe7f2', '#141414', .22));
mk(0, -8, 900, 30000, 16, 8000, std('#141518', { roughness: .5 }));
buildBoard(root, 0, 1750, 5200, 2900);
const WHITE = std('#ecebe7', { roughness: .7 }), GREY = std('#c9cbd0', { roughness: .75 });
const AMB = '#e9a23b', CYN = '#3fb8c9', VIO = '#8f83f0';

// ---- the bars (forecast vs actual), on a ledge. 1 $M = 5 board units
const fM = glowMat(AMBER2, '#f1e3c4'), aM = glowMat(CYAN2, '#d4eef2');
const forecast = new THREE.Group(); root.add(forecast); ledge(root, -1650, 1400, 1300); const fb = rmk(0, 0, 0, 380, 1100, 200, fM, forecast, 14);
const actual = new THREE.Group(); root.add(actual); const ab = rmk(0, 0, 0, 380, 250, 200, aM, actual, 14);
// ---- the two companies for the schematic
const coA = new THREE.Group(); root.add(coA); ledge(root, 500, 1350, 760); rmk(0, 150, 0, 420, 300, 200, WHITE, coA, 16); const coB = new THREE.Group(); root.add(coB); ledge(root, 2000, 1350, 760); rmk(0, 150, 0, 420, 300, 200, GREY, coB, 16);
const mags = [magnet(root, 150, 1100), magnet(root, 850, 1100), magnet(root, 1650, 1100), magnet(root, 2350, 1100)];

let Q = {}, CAM = null;
function cues() {
  Q = { number: T('number'), emerg: T('emergency'), exp: T('expected'), dol: T('dollars'), fifty: T('fifty'), more: T('more'), four: T('four'), hold: T('hold'), wrong: T('wrong'), typo: T('typo'), sheet: T('spreadsheet'), rep: T('reporters'), rt: T('round-tripping'), strik: T('striking'),
    explain: T('explain'), imagine: T('imagine'), bill: T('bill'), bill2: T('bill', 1), goes: T('goes'), comes: T('comes'), rev: T('revenue'), value: T('value'), bb: T('bloomberg', 1), y21: T('twenty-one'), rt2: T('round-tripping', 1), precise: T('precise'),
    denies: T('denies'), base: T('baseless'), eighty: T('eighty'), f53: T('fifty-three'), nobody: T('nobody'), only: T('only'), booked: T('booked'), unc: T('uncollected'), ft: T('financial'), whatever: T('whatever'), rocket: T('rocket-ship'), fraction: T('fraction'), early: T('early'),
    checked: T('checked'), nextq: T('three'), clause: T('clause'), clause2: T('clause', 1), lets: T('let\'s') };
  const cam = (t, x, y, d, yaw = 0, roll = 0) => [t, [x, y, d, yaw, roll]];
  CAM = track([cam(0, -1500, 2150, 3400), cam(Q.emerg + 1, -1650, 2100, 2800, -2), cam(Q.exp, -1700, 2020, 2500), cam(Q.more - .3, -1500, 2000, 2200), cam(Q.hold, -1300, 1950, 1800), cam(Q.wrong, -1200, 2000, 1900),
    cam(Q.typo - .2, -1500, 2500, 2400), cam(Q.rep - .3, -1500, 2400, 2800), cam(Q.rt - .4, 100, 1900, 4200), cam(Q.rt + 1.4, 1150, 1700, 3600), cam(Q.explain + 1, 1250, 1750, 3300, 2), cam(Q.rev + 1.5, 1250, 1620, 3100), cam(Q.value + 1, 1250, 1620, 3100),
    cam(Q.bb - .5, 1200, 1800, 3400), cam(Q.rt2 + 1, 1300, 1700, 3200, 2), cam(Q.denies - .3, 1900, 1500, 2200), cam(Q.denies + .8, 1900, 1400, 2100, 2), cam(Q.eighty + 5, 1800, 1000, 2300), cam(Q.nobody - .2, 800, 820, 2800), cam(Q.nobody + 2, 700, 900, 2800),
    cam(Q.only - .2, -1500, 1900, 2700), cam(Q.whatever - .5, -1700, 1900, 2300), cam(Q.rocket - .3, -400, 1800, 3900), cam(Q.early - .5, -1700, 2200, 2400), cam(Q.checked + 1, -1900, 2250, 2000), cam(Q.nextq - .2, 0, 1750, 4600), cam(160, 0, 1750, 4400)]);
}
const tgt = new THREE.Vector3();
function setCamera(t) {
  let [tx, ty, d, yaw, roll] = CAM(t); const br = 2.2 * Math.sin(t * 1.3) + 1.4 * Math.sin(t * 2.1 + 1), hit = Math.max(Math.exp(-Math.pow((t - Q.denies) / .08, 2)), Math.exp(-Math.pow((t - Q.checked) / .08, 2)));
  tx += br + hit * 8; ty += br * .6 - hit * 6; const a = deg(yaw); tgt.set(tx * S, ty * S, BZ * S);
  camera.position.set(tgt.x + d * S * Math.sin(a), tgt.y, tgt.z + d * S * Math.cos(a)); camera.up.set(0, 1, 0); camera.lookAt(tgt); camera.rotateZ(deg(roll)); camera.updateMatrixWorld();
  house.target.position.copy(tgt); house.position.set(tgt.x - 5, tgt.y + 5, tgt.z + 7); post.dof.focus = d * S; post.dof.aper = .35; post.dof.maxCoc = 3; post.dof.aoAmt = .5;
}
function setState(t) {
  const fh = lerp(.05, 1, eo(seg(t, Q.exp, Q.dol + .4))), ah = lerp(.05, 1, eo(seg(t, Q.fifty - .3, Q.fifty + .9)));
  forecast.position.set(-2000, 1400 + 550 * fh + 70, BZ + 70 + landZ(t, Q.emerg + 1)); fb.scale.y = fh; forecast.visible = t > Q.emerg + .8; setG(fM, .7 * ss(seg(t, Q.dol, Q.dol + .6)), AMBER2);
  actual.position.set(-1350, 1400 + 125 * ah + 70, BZ + 70 + landZ(t, Q.fifty - .6)); ab.scale.y = ah; actual.visible = t > Q.fifty - .6; setG(aM, .6 * ss(seg(t, Q.fifty + .4, Q.fifty + 1)), CYAN2);
  coA.position.set(500, 1350 + 0, BZ + 70 + landZ(t, Q.imagine)); coA.visible = t > Q.imagine - .3; coB.position.set(2000, 1350, BZ + 70 + landZ(t, Q.imagine + .3)); coB.visible = t > Q.imagine;
  mags.forEach((q, i) => { q.scale.setScalar(pop(t, Q.imagine + .5 + i * .1, .25)); q.visible = t > Q.imagine + .4; }); drawBg(t); }
const cc = (x, y) => [x, y];
function overlay(t) {
  g.clearRect(0, 0, W, H);
  // ---- the number
  inkText('Here’s that number.', -2500, 2950, 110, INK_W, seg(t, .1, 1.4), { bold: true });
  boardTag('EMERGENCY LOAN · 2024', -2480, 2930, ss(seg(t, Q.emerg - .3, Q.emerg + .2)), { px: 44 });
  boardTag('$220M expected sales · told to lenders', -2480, 2800, ss(seg(t, Q.exp, Q.exp + .5)), { px: 40 }); inkText('Source: Bloomberg, as reported', -2480, 2690, 38, INK_B, seg(t, Q.exp + .4, Q.exp + 1.4), { a: .8 });
  boardTag('~$50M actual · disclosed later', -1560, 1880, ss(seg(t, Q.fifty + .6, Q.fifty + 1.1)), { px: 40, col: CYAN2 });
  // dimension ink between the tops, then the overrun line, then the multiple
  const dim = seg(t, Q.more, Q.more + .8); inkPath([[-1820, 2500], [-1000, 2500]], dim, INK_B, 5, .8, { dash: [20, 16] }); inkPath([[-1170, 1650], [-1000, 1650]], dim, INK_B, 5, .8, { dash: [20, 16] }); inkPath([[-1000, 1650], [-1000, 2500]], seg(t, Q.more + .5, Q.four + 1), ORANGE2, 9);
  inkText('more than', -930, 2150, 62, INK_W, seg(t, Q.more + .7, Q.four + .2)); inkText('4×', -930, 1990, 190, RED2, seg(t, Q.four, Q.four + .7), { bold: true }); inkText('too high', -930, 1830, 62, INK_W, seg(t, Q.four + .6, Q.four + 1.2));
  inkText('Not 10% off. Not 20%.', -2500, 1180, 54, INK_B, seg(t, T('not'), T('not') + 1.3), { a: .9 });
  // the gap: the orange question mark opens, then two guesses are written and erased
  const qm = seg(t, Q.wrong - .5, Q.wrong + .5); inkText('?', -450, 2150, 360, ORANGE2, qm, { bold: true });
  const er = ss(seg(t, Q.rep - .2, Q.rep + .3)); inkText('A typo?', -1300, 3130, 100, INK_W, seg(t, Q.typo, Q.typo + .8), { a: 1 - er * .99, bold: true }); inkText('A wildly optimistic spreadsheet?', -1300, 2980, 76, INK_W, seg(t, Q.sheet - 1.2, Q.sheet + .8), { a: 1 - er * .99 });
  if (er > 0) { inkText('A typo?', -1300, 3130, 100, INK_W, 1, { ghost: true, bold: true }); inkText('A wildly optimistic spreadsheet?', -1300, 2980, 76, INK_W, 1, { ghost: true }); }
  inkText('Reporters and investigators pointed to several things.', -1300, 2830, 56, INK_B, seg(t, Q.rep, Q.rep + 2), { a: .9 });
  // ---- round-tripping
  inkText('ROUND-', 300, 3050, 200, INK_W, seg(t, Q.rt - .1, Q.rt + .6), { bold: true }); inkText('TRIPPING', 1130, 3050, 200, RED2, seg(t, Q.rt + .2, Q.rt + 1.0), { bold: true }); inkText('a harmless-sounding name', 300, 2900, 52, INK_B, seg(t, Q.rt + .8, Q.rt + 1.6), { a: .9 });
  const alleged = t >= Q.bb - .2; const nA = alleged ? 'Builder.ai · London' : 'Company A', nB = alleged ? 'VerSe Innovation · India' : 'Company B';
  boardTag(nA, 250, 1900, ss(seg(t, Q.imagine + .3, Q.imagine + .8)), { px: 42 }); boardTag(nB, 1750, 1900, ss(seg(t, Q.imagine + .6, Q.imagine + 1.1)), { px: 42 });
  // invoices: A -> B then B -> A, money out and back, both report revenue, little value moves
  const i1 = seg(t, Q.bill - .3, Q.bill + 1.2), i2 = seg(t, Q.bill2 - .3, Q.bill2 + 1.2);
  inkPath([[720, 2060], [1780, 2060]], eio(i1), AMBER2, 9); if (i1 >= 1) arrowHead(1790, 2060, 0, 34, AMBER2); inkText(alleged ? 'AI services' : 'bill', 1250, 2110, 54, AMBER2, i1, { center: true });
  inkPath([[1780, 1560], [720, 1560]], eio(i2), VIOLET2, 9); if (i2 >= 1) arrowHead(710, 1560, Math.PI, 34, VIOLET2); inkText(alleged ? 'Marketing services' : 'bill', 1250, 1475, 54, VIOLET2, i2, { center: true });
  inkText('money out', 1250, 1660, 44, INK_B, seg(t, Q.goes, Q.goes + .5), { center: true, a: .9 }); inkText('money back', 1250, 1960, 44, INK_B, seg(t, Q.comes, Q.comes + .5), { center: true, a: .9 });
  const rv = seg(t, Q.rev, Q.rev + 1.4); [[500, 1030], [2000, 1030]].forEach(([x, y]) => { inkPath([[x - 180, y], [x - 180 + 360 * eo(rv), y]], 1, CYAN2, 14); inkText('revenue ▲', x, y - 70, 46, CYAN2, rv, { center: true }); });
  const cash = seg(t, Q.value - .3, Q.value + .6); inkPath([[900, 1030], [1600, 1030]], cash, INK_B, 6); inkPath([[900, 1030], [900 + 40 * cash, 1030]], 1, AMBER2, 12); inkText('real value changed hands', 1250, 970, 40, INK_B, cash, { center: true, a: .9 });
  boardTag('alleged round-tripping · 2021–24', 1100, 2350, ss(seg(t, Q.y21 - .3, Q.y21 + .2)), { px: 42 }); inkText('Documents reviewed by Bloomberg · people familiar', 1100, 2250, 38, INK_B, seg(t, Q.bb, Q.bb + 1), { a: .8 });
  if (t > Q.rt2 && t < Q.denies + 8) boardStamp('ALLEGED', 1050, 1250, seg(t, Q.rt2 + .1, Q.rt2 + .3), { px: 66, rot: -5 });
  // ---- the denial
  inkText('Be precise.', 1500, 2750, 80, INK_W, seg(t, Q.precise - .3, Q.precise + .6), { bold: true, a: 1 - ss(seg(t, Q.denies - .3, Q.denies)) });
  boardStamp('DENIES ALLEGATIONS', 2000, 1700, seg(t, Q.denies, Q.denies + .22), { px: 62, rot: -5 });
  inkText('“baseless and defamatory”', 1480, 2760, 54, INK_W, seg(t, Q.base, Q.base + 1.2), { a: 1 });
  boardCard(1300, 430, 1150, 470, 'VERSE’S VERSION', ['~$80M spent on Builder.ai’s tech services', '~$53M paid back for advertising', 'The work was real, says its CEO'], ss(seg(t, Q.eighty - .4, Q.eighty + .2)), { lpx: 34, lh: 62 });
  boardCard(-100, 430, 900, 260, 'STATUS', ['Nobody has been charged', 'over these transactions'], ss(seg(t, Q.nobody - .2, Q.nobody + .3)), { lpx: 38, boldFirst: true, lh: 66 });
  // ---- not only one partner: booked, not collected
  inkText('Only one partner?', -2480, 2650, 90, INK_W, seg(t, Q.only - 1.2, Q.only + .6), { bold: true, a: 1 - ss(seg(t, Q.booked + 2, Q.booked + 2.5)) });
  const ck = seg(t, Q.unc, Q.unc + 1.4); [[-2100, 2300, -1950, 2150], [-1900, 2000, -1750, 1850], [-1750, 2400, -1650, 2250], [-2000, 1750, -1900, 1600]].forEach(([x0, y0, x1, y1], i) => inkPath([[x0, y0], [x0 + 40, y0 - 90], [x1, y1]], seg(t, Q.unc + i * .12, Q.unc + .5 + i * .12), ORANGE2, 6));
  boardTag('booked, but uncollected for long periods', -2480, 2540, ss(seg(t, Q.booked, Q.booked + .4)), { px: 40 }); inkText('Source: Financial Times · alleged', -2480, 2440, 38, INK_B, seg(t, Q.ft, Q.ft + .8), { a: .85 });
  // ---- the result
  inkText('Valued like a rocket-ship AI platform', -1950, 3130, 74, INK_W, seg(t, Q.rocket, Q.rocket + 1.5), { bold: true }); inkText('Revenue: a fraction of what lenders were told', -1950, 2990, 60, RED2, seg(t, Q.fraction - .8, Q.fraction + 1.0));
  inkText('Early 2025', -2480, 2700, 90, INK_W, seg(t, Q.early, Q.early + .8), { bold: true, a: 1 - ss(seg(t, Q.nextq - .4, Q.nextq)) }); inkText('Someone finally checked.', -2480, 2540, 110, RED2, seg(t, Q.checked - .6, Q.checked + .5), { bold: true, a: 1 - ss(seg(t, Q.nextq - .4, Q.nextq)) });
  dipBlack(t, 149.6, 150.4);
}
async function flatOver(t) {
  dimmer(t, Q.nextq - .3, 149.7, .62);
  // the loan agreement page slides over the wall for the last 5 seconds, a highlighter on one clause
  docPage(t, Q.nextq - .3, 149.7, { head: 'Loan agreement · 2024', title: 'Events of default', hlAt: Q.clause - .2, hlLine: 3, lines: [null, null, null, 'If revenue falls below the agreed level, the lenders may call the loan.', null, null], foot: 'ILLUSTRATIVE PAGE · THE CLAUSE THAT SET IT OFF' });
  const k = env(t, Q.nextq - .3, Q.clause - .5, .4, .4); chipAt(t, Q.nextq - .2, Q.clause - .5, 96, 330, 700, 'About three months', 'FROM START TO FINISH', null, { dx: -60 });
  kicker('SET OFF BY A SINGLE CLAUSE', 96, 270, env(t, Q.clause - .3, 149.7, .4, .4), RED2, { px: 22, ls: 6 }); txt('in a loan agreement', 96, 360, BOLD(64), '#f6f7f9', env(t, Q.clause - .1, 149.7, .4, .4), { shadow: 14, ls: -1 });
  textBeat(t, Q.clause2 - .6, 149.6, 'SO WHAT WAS IN THAT CLAUSE?', ['Let’s find out.'], { red: [0], px: 96, at: [Q.lets - Q.clause2 + .3] });
}
window.render = async t => { setCamera(t); setState(t); renderer.shadowMap.needsUpdate = true; post.composer.render(); overlay(t); await flatOver(t); idLabel(t, 'ALLEGATIONS DENIED · AS REPORTED · ILLUSTRATIVE', 1 - ss(seg(t, 3, 4))); dipBlack(t, 149.6, 150.4); };
window.TEXTS = () => [];
Promise.all(loads).then(() => { cues(); window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
