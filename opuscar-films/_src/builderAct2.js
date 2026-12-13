// BUILDER.AI · ACT 2 "The pitch" (114 s). Cues from words.json (T('word', n)). Facts as narrated: Engineer.ai founded 2016 and renamed;
// founder Sachin Dev Duggal, "Chief Wizard"; Natasha builds apps from reusable blocks; Microsoft partnership and stake (2023);
// Qatar's sovereign wealth fund led a $250M round; $450M+ raised; ~$1.5B reported valuation; WSJ question in 2019.
window.ASSETS = ['microsoft.png', 'builder-ai.jpg'];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 114.4; window.DUR = DUR;
{{C2D}}
{{RG}}
{{BLD}}
post.bloom.strength = .6; post.bloom.radius = .55;
const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const house = new THREE.DirectionalLight('#fff6ea', 1.25); house.castShadow = true;
Object.assign(house.shadow.camera, { left: -16, right: 16, top: 14, bottom: -14, near: .5, far: 40 });
house.shadow.mapSize.set(4096, 4096); house.shadow.radius = 4; house.shadow.bias = -.0003; house.shadow.normalBias = .002;
scene.add(house, house.target); scene.add(new THREE.HemisphereLight('#dfe7f2', '#141414', .16));
const WHITE = std('#ecebe7', { roughness: .7 }), GREY = std('#c9cbd0', { roughness: .75 }), DARK = std('#23262d', { roughness: .6 });
const floor = (x, w, d) => mk(x, -8, 0, w, 16, d, std('#16181c', { roughness: .45 }));
const BX = 8000, CX = 16000; floor(BX, 3600, 2200); floor(CX, 5200, 2600);

// ---- stage B: "order software like a pizza": an idea splits into four blocks that snap onto a phone app
const phone = new THREE.Group(); phone.position.set(BX + 500, 0, 0); root.add(phone); rmk(0, 20, 0, 560, 40, 420, GREY, phone, 8);
rmk(0, 420, 0, 400, 780, 56, WHITE, phone, 30); const scrM = std('#12161d', { roughness: .3, emissive: new THREE.Color(CYAN2), emissiveIntensity: 0 }); rmk(0, 420, 30, 350, 700, 8, scrM, phone, 14);
const FEAT = [['login', -85, 560], ['payments', 85, 560], ['chat', -85, 330], ['maps', 85, 330]];
const featM = FEAT.map(() => std('#cfe9ee', { roughness: .4, emissive: new THREE.Color(CYAN2), emissiveIntensity: .55 }));
const feat = FEAT.map((f, i) => { const m = rmk(0, 0, 0, 150, 150, 60, featM[i], root, 14); return m; });
const idea = rmk(BX - 700, 800, 0, 230, 230, 230, WHITE, root, 20);
// ---- stage C: money links into Builder.ai
const bld = new THREE.Group(); bld.position.set(CX, 0, 0); root.add(bld); rmk(0, 150, 0, 380, 300, 300, WHITE, bld, 18); rmk(0, 14, 0, 520, 28, 420, GREY, bld, 8);
const msG = new THREE.Group(); msG.position.set(CX - 1500, 0, 380); root.add(msG); rmk(0, 140, 0, 300, 280, 300, GREY, msG, 16); rmk(0, 14, 0, 420, 28, 420, GREY, msG, 8);
const qaG = new THREE.Group(); qaG.position.set(CX + 1500, 0, 380); root.add(qaG); rmk(0, 140, 0, 300, 280, 300, GREY, qaG, 16); rmk(0, 14, 0, 420, 28, 420, GREY, qaG, 8);
const tower = rmk(CX + 3000, 500, -300, 260, 1000, 260, std('#f1e7d2', { roughness: .45, emissive: new THREE.Color(AMBER2), emissiveIntensity: .4 }), root, 16);
const ringB = floorRing(CX, 0, 360, root, AMBER2), ringM = floorRing(CX - 1500, 380, 300, root, CYAN2), ringQ = floorRing(CX + 1500, 380, 300, root, CYAN2);
const LM = redLink([CX - 1500, 340, 380], [CX - 100, 370, 40], 340, 8, root), LQ = redLink([CX + 1500, 340, 380], [CX + 100, 370, 40], 340, 8, root);


// ---- stage D: the founder's conference, built from blocks (stage, screen, podium, spotlights, a dark audience)
const DX = 24000; floor(DX, 4200, 3200);
rmk(DX, 20, -300, 2000, 40, 700, std('#2a2d34', { roughness: .5 }), root, 8); rmk(DX + 380, 90, -250, 200, 180, 120, WHITE, root, 10);
const screenM = std('#10151f', { roughness: .3, emissive: new THREE.Color('#2a3d66'), emissiveIntensity: .9 }); rmk(DX, 640, -640, 1700, 820, 40, screenM, root, 12);
[[-560, 760, 340, 200, CYAN2], [-60, 700, 360, 280, VIOLET2], [440, 800, 300, 160, AMBER2], [-300, 560, 600, 90, AMBER2], [300, 520, 520, 120, CYAN2]].forEach(([x, y, w, h, c]) => rmk(DX + x, y, -612, w, h, 12, std('#1a2030', { emissive: new THREE.Color(c), emissiveIntensity: .8 }), root, 6));
const presenter = human(root, { tie: std('#ff3b4a'), hair: '#2a2c31' }); presenter.G.position.set(DX + 80, 40, -280); presenter.G.rotation.y = -.15;
const crowdM = std('#23262d', { roughness: .85 }), cr = mulberry(21);
for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const x = DX + (c - 4) * 330 + (cr() - .5) * 90, z = 500 + r * 330, sc = .9 + cr() * .25; rmk(x, 80 * sc, z, 150 * sc, 160 * sc, 110 * sc, crowdM, root, 18); rmk(x, 205 * sc, z, 92 * sc, 92 * sc, 92 * sc, crowdM, root, 22); }
[[-700, CYAN2], [0, AMBER2], [700, VIOLET2]].forEach(([x, c]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(60, 260, 1500, 24, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .09, depthWrite: false, side: THREE.DoubleSide })); m.position.set(DX + x, 760, -250); root.add(m); });

let Q = {};
function cues() { Q = { y2016: T('twenty', 0), rename: T('renamed'), founder: T('founder,'), wiz: T('chief'), pizza: T('pizza.'), how: T('how', 1), natasha: T('natasha'), apps: T('delivery'), store: T('online'),
  breaks: T('breaks'), blocks: T('building', 1), snaps: T('snaps'), hands: T('hands'), faster: T('faster'), great: T('sounds'), hold: T('hold'), inv: T('investors'),
  ms: T('microsoft'), msEnd: T('teams.', 0, 'e'), qa: T("qatar's"), round: T('two-hundred-and-fifty-million-dollar'), allin: T('all'), more: T('four'), worth: T('worth'), see: T('so', 1), almost: T('almost.'), warn: T('warning.'),
  wsj: T('wall'), q: T('how', 2), pushed: T('pushed'), kept: T('money'), collapsed: T('collapsed'), decided: T('decided'), great2: T('great', 1), real: T('real') }; }
const camFn = makeCam([[0, BX, 520, 0, -8, 10, 2500], [10.6, BX, 520, 0, -8, 10, 2500], [11.1, DX + 60, 300, 400, 0, 7, 2000], [27.0, DX + 40, 320, 300, 0, 5, 1500], [27.7, BX, 520, 0, -8, 10, 2500], [35, BX + 100, 520, 0, -8, 10, 2500], [40, BX + 200, 520, 0, 10, 10, 2400], [49, BX + 200, 520, 0, 10, 10, 2400], [51, CX, 700, 0, -10, 14, 3900], [64, CX, 700, 0, 8, 14, 3800], [76, CX + 1300, 760, 0, 8, 12, 4600], [100, CX + 1300, 760, 0, 8, 12, 4600]]);
function setState(t) {
  const pulse = .5 + .5 * Math.sin(t * 4.2), I = Q.breaks, sp = Q.snaps;
  const fall = t < I - .3 ? 0 : eo(seg(t, I - .3, I + .6)); idea.visible = t > I - .3 && t < Q.blocks + .5; idea.position.y = lerp(1700, 800, fall); idea.rotation.y = t * .8; idea.scale.setScalar(1 - ss(seg(t, Q.blocks - .1, Q.blocks + .5)));
  feat.forEach((m, i) => { const [, fx, fy] = FEAT[i], spread = eo(seg(t, Q.blocks, Q.blocks + .8)), snap = eo(seg(t, sp + i * .22, sp + .6 + i * .22));
    const sx = BX - 500 + (i - 1.5) * 300, sy = 800; const hx = lerp(BX - 700, sx, spread), hy = lerp(800, sy, spread);
    m.visible = t > Q.blocks - .05; m.position.set(lerp(hx, BX + 500 + fx, snap), lerp(hy, fy, snap), lerp(0, 70, snap)); m.rotation.y = (1 - snap) * Math.sin(t * 2 + i); m.scale.setScalar(Math.max(.001, spread)); });
  scrM.emissiveIntensity = .9 * ss(seg(t, Q.hands, Q.hands + .8)) * (.85 + .15 * pulse); featM.forEach(m => m.emissiveIntensity = .55 + .5 * ss(seg(t, Q.hands, Q.hands + .8)));
  const C = [Q.ms, Q.qa]; ringB.set(ss(seg(t, Q.ms - .6, Q.ms)), pulse); ringM.set(ss(seg(t, Q.ms, Q.ms + .6)), pulse); ringQ.set(ss(seg(t, Q.qa, Q.qa + .6)), pulse);
  msG.scale.set(1, pop(t, Q.ms - .5, .6), 1); qaG.scale.set(1, pop(t, Q.qa - .5, .6), 1);
  LM.set(eio(seg(t, Q.ms + .2, Q.ms + 1.4)), 2.2 * ss(seg(t, Q.ms + .2, Q.ms + .6)), t, .3); LQ.set(eio(seg(t, Q.qa + .2, Q.qa + 1.4)), 2.2 * ss(seg(t, Q.qa + .2, Q.qa + .6)), t, .3);
  const th = lerp(.05, 1, eo(seg(t, Q.worth, Q.worth + 1.6))); tower.scale.y = th; tower.position.y = 500 * th; tower.visible = t > Q.worth - .1;
  presenter.pose({ armR: [80 + 14 * Math.sin(t * 1.6), 28, 40], armL: [20, 6, 60], head: 10 * Math.sin(t * .9), nod: 3 }); presenter.G.position.x = DX + 80 + 160 * Math.sin(t * .25);
  drawBg(t);
}
function labels(t) {
  const nm = (x, z, n, s, a) => nameTag(projP([x, -10, z]), a, n, s, { px: 28 });
  nm(BX + 500, 330, 'Your app', 'FINISHED PRODUCT', ss(seg(t, Q.hands, Q.hands + .6)) * env(t, Q.hands, Q.hold + .2, .01, .5));
  FEAT.forEach(([n], i) => { const m = feat[i], p = projP([m.position.x, m.position.y + 130, m.position.z]); if (p && m.visible) txt(n, p[0], p[1], BOLD(26), '#e8f7fa', ss(seg(t, Q.blocks + .4, Q.blocks + 1)) * env(t, 0, Q.hold + .5, .01, .5), { center: true, shadow: 10 }); });
  if (t > Q.ms - .6 && t < 92) { const fo = 1 - ss(seg(t, 77.2, 77.8));
    nm(CX, 330, 'Builder.ai', 'THE COMPANY', ss(seg(t, Q.ms - .6, Q.ms)) * fo); nm(CX - 1500, 700, 'Microsoft', 'PARTNER + STAKE', ss(seg(t, Q.ms, Q.ms + .6)) * fo); nm(CX + 1500, 700, 'Qatar’s wealth fund', 'SOVEREIGN FUND', ss(seg(t, Q.qa, Q.qa + .6)) * fo);
    const pt = projP([CX + 3000, 1080, -300]); if (pt) txt('~$1.5B', pt[0], pt[1], F.thin(120), RED2, ss(seg(t, Q.worth + 1.2, Q.worth + 1.8)) * fo, { center: true, shadow: 18 }); }
}
const cover = t => Math.max(1 - ss(seg(t, Q.rename + 1.6, Q.rename + 2.2)) * (t > 8 ? 1 : 0) * 0, 0);
async function flat(t) {
  // 0 - 26: flat opening. The 3D room is hidden under a dark backdrop until the mechanism starts (cover below).
  const conf = env(t, Q.founder - .5, Q.how - .7, .5, .35), open = Math.max(1 - ss(seg(t, Q.how - .5, Q.how)), 0) * (1 - conf), news = ss(seg(t, Q.wsj - .6, Q.wsj));   // after the 2019 card the backdrop stays solid
  flatBg(Math.max(open, news));
  const found = Q.founder - .6; dimmer(t, found, Q.how - .7, .22);
  textBeat(t, 0.3, Q.y2016 - .2, 'TO UNDERSTAND HOW THIS HAPPENS', ['We have to rewind.'], { red: [0], px: 100, at: [.2] });
  textBeat(t, Q.y2016 - .1, Q.y2016 + 4.4, 'THE YEAR', ['2016'], { red: [0], px: 170, at: [.1] });
  chipAt(t, T('company'), Q.rename + 3.0, 96, 700, 520, 'Engineer.ai', 'THE FIRST NAME', null, { dx: -60 });
  const rk = ss(seg(t, Q.rename, Q.rename + .5)); chipAt(t, Q.rename - .2, Q.rename + 3.0, W - 96 - 560, 700, 560, null, 'RENAMED', 'builder-ai.jpg', { dx: 60 });
  if (rk > 0 && t < Q.rename + 3) { g.save(); g.globalAlpha = rk * env(t, 0, Q.rename + 3.0, .01, .5); g.strokeStyle = RED2; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(640, 770); g.lineTo(640 + 240 * rk, 770); g.lineTo(640 + 240 * rk - 22, 752); g.moveTo(640 + 240 * rk, 770); g.lineTo(640 + 240 * rk - 22, 788); g.stroke(); g.restore(); }
  // founder over the AI stage clip
  kicker('THE FOUNDER', W / 2, 220, env(t, found, Q.wiz + .2, .35, .3), RED2, { center: true, px: 24, ls: 10 }); txt('Sachin Dev Duggal', W / 2, 310, BOLD(90), '#f6f7f9', env(t, found + .2, Q.wiz + .2, .4, .3), { center: true, ls: -2, shadow: 18 });
  textBeat(t, Q.wiz - .1, Q.wiz + 2.3, 'HIS JOB TITLE', ['“Chief Wizard”'], { red: [0], px: 130, at: [.1] });
  headline(t, Q.how - 4.0, Q.how - .3, 'THE PROMISE', 'Order software', 'like a pizza', 'top', { px: 92, d2: 1.4, dim: .35 });
  srcLine(t, Q.wiz, Q.wiz + 2.4, 'JOB TITLE AS REPORTED');
  // the chat: Natasha asks, you answer (flat glass bubbles over the dark room)
  const nb = env(t, Q.how - .2, Q.breaks - .4, .4, .4); if (nb > 0) { const x = 140, y = 250, w = 900, h = 190, k = eo(seg(t, Q.how, Q.how + .5)); g.save(); g.translate(0, (1 - k) * 24); glass(x, y, w, h, nb, { r: 28 }); g.globalAlpha = nb; g.fillStyle = RED2; g.fillRect(x + 40, y + 50, 34, 3); g.restore();
    kicker('NATASHA · THE AI ASSISTANT', x + 90, y + 58, nb, RED2, { px: 18, ls: 5 }); txt(typed('What do you want to build?', Q.how, Q.natasha - .2, t) || ' ', x + 40, y + 140, BOLD(50), '#f4f5f6', nb, { ls: -1 }); }
  const ans = (s, a0, y) => { const a = env(t, a0, Q.breaks - .4, .35, .4); if (a <= 0) return; const k = eo(seg(t, a0, a0 + .4)), w = 640, x = W - 140 - w + (1 - k) * 40; glass(x, y, w, 120, a, { r: 60, glow: 'rgba(63,184,201,.35)' }); txt(s, x + 50, y + 74, BOLD(40), '#e8f7fa', a, { ls: -.5 }); };
  ans('A delivery app', Q.apps - .4, 470); ans('An online store', Q.store - .4, 620);
  dimmer(t, Q.breaks - 1.0, Q.breaks - .5, 0, .01, .01);
  headline(t, Q.faster - .2, Q.great + 2.3, 'THE PITCH', 'Faster and cheaper', 'than an agency', 'top', { px: 84, d2: .7, dim: .3 });
  // freeze: hold that thought
  const fz = env(t, Q.great + 2.0, Q.inv - .3, .3, .4); if (fz > 0) { g.save(); g.globalAlpha = fz * .5; g.fillStyle = '#04050a'; g.fillRect(0, 0, W, H); g.restore(); textBeat(t, Q.great + 2.1, Q.inv - .4, 'SOUNDS GREAT, RIGHT?', ['Hold that thought.'], { red: [0], px: 110, at: [.9] }); }
  // money: cards alternate left / right / top
  gcard(t, Q.ms + .2, Q.qa - .2, 'top', { kick: 'MICROSOFT · 2023', big: 'Azure', unit: '+ Teams', bigPx: 96, label: 'Partnership and an equity stake', note: 'Announced 2023 · as reported' });
  gcard(t, Q.round - .3, Q.allin - .2, 'top', { kick: 'QATAR · LED THE ROUND', big: '$250M', label: 'A few weeks after Microsoft', note: 'Series D · reported 2023' });
  gcard(t, Q.more - .6, Q.worth - .2, 'top', { kick: 'ALL IN', big: '$450M+', label: 'Raised in total', note: 'As reported' });
  gcard(t, Q.worth + 1.0, Q.see - .2, 'top', { kick: 'WIDELY REPORTED VALUATION', big: '~$1.5B', bigPx: 110, label: 'Worth around this', note: 'Reported, not audited' });
  srcLine(t, Q.ms, Q.see - .2, 'FIGURES AS REPORTED · COMPANY AND INVESTOR ANNOUNCEMENTS');
  // almost
  const sk = env(t, Q.see - .1, Q.warn - .2, .4, .4); if (sk > 0) { g.save(); g.globalAlpha = sk * .7; g.fillStyle = '#04050a'; g.fillRect(0, 0, W, H); g.restore(); textBeat(t, Q.see - .1, Q.warn - .2, 'DID ANYONE SEE THIS COMING?', ['Well… almost.'], { red: [0], px: 120, at: [Q.almost - Q.see - .6] }); }
  // 2019
  kicker('2019', W / 2, 200, env(t, Q.wsj - .7, Q.pushed, .4, .4), RED2, { center: true, px: 28, ls: 12 });
  newsCard(t, Q.wsj - .5, Q.pushed + .2, W / 2 - 600, 250, 1200, { src: 'The Wall Street Journal', date: '2019', head: 'How much of Engineer.ai’s app-building is really done by AI?', hlHead: 'really done by AI', deck: 'A newspaper asks an uncomfortable question about the startup.', link: 'GENERATED CARD · SUMMARY OF REPORTING · THE WALL STREET JOURNAL, 2019' });
  kicker('THE COMPANY', W / 2, 360, env(t, Q.pushed, Q.kept, .3, .3), RED2, { center: true, px: 24, ls: 10 }); txt('pushed back…', W / 2, 470, BOLD(110), '#f6f7f9', env(t, Q.pushed, Q.kept, .3, .3), { center: true, ls: -3, shadow: 18 });
  kicker('MEANWHILE', W / 2, 360, env(t, Q.kept - .1, Q.collapsed - .6, .3, .3), RED2, { center: true, px: 24, ls: 10 }); txt('the money kept coming.', W / 2, 470, BOLD(110), RED2, env(t, Q.kept - .1, Q.collapsed - .6, .3, .3), { center: true, ls: -3, shadow: 18 });
  // the internet's answer
  textBeat(t, Q.collapsed - .4, Q.decided - .5, 'SIX YEARS LATER', ['Builder.ai collapses.', 'Which question is remembered?'], { red: [1], px: 76, at: [.1, 2.4] });
  pill('SUSPECT #1: THE FAKE AI', W / 2, 560, env(t, Q.decided + .4, Q.great2 - .2, .25, .3), { px: 66, rot: -3 }); kicker('THE INTERNET HAD ITS ANSWER', W / 2, 420, env(t, Q.decided, Q.great2 - .2, .3, .3), RED2, { center: true, px: 26, ls: 10 });
  textBeat(t, Q.great2 - .1, 113.6, 'THE STORY', ['A great story.', 'Just not the real one.'], { red: [1], px: 96, at: [.1, Q.real - Q.great2 - .5] });
}
window.render = async t => { setCamera0(t); setState(t); renderer.shadowMap.needsUpdate = true; post.composer.render(); g.clearRect(0, 0, W, H); labels(t); await flat(t);
  idLabel(t, 'ILLUSTRATIVE · FIGURES AS REPORTED'); dipBlack(t, 113.5, 114.3); };
let setCamera0 = t => { };
window.TEXTS = () => [];
Promise.all(loads).then(() => { cues(); setCamera0 = camFn; window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
