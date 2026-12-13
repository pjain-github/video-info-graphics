// BUILDER.AI · ACT 7 "The verdict" (110 s) — 3D mix + flat beats, red-glass theme. Cues from words.json.
// Facts as narrated: the real killer was the gap between the business described and the business it had: a forecast >4x reality, revenue cut once new management looked closely,
// a loan agreement that let lenders take the cash the moment the gap was exposed. AI valuations are often a multiple of revenue; private AI startups' revenue is rarely checkable. >$450M invested.
window.ASSETS = [];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 110.4; window.DUR = DUR;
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
const floor = (x, w, d) => mk(x, -8, 0, w, 16, d, std('#16181c', { roughness: .45 }));
const EX = 0, AUX = 9000; floor(EX, 5600, 2400); floor(AUX, 3200, 2000);

// ---- the equation: Revenue x Hype = Valuation
const revM = std('#d4eef2', { roughness: .45, emissive: new THREE.Color(CYAN2), emissiveIntensity: .5 }); const rev = rmk(-1700, 200, 0, 380, 400, 380, revM, root, 18);
const hypeM = new THREE.MeshStandardMaterial({ color: '#8f83f0', transparent: true, opacity: .42, roughness: .15, emissive: new THREE.Color(VIOLET2), emissiveIntensity: .6, depthWrite: false }); const hype = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), hypeM); root.add(hype);
const valM = std('#f1e7d2', { roughness: .45, emissive: new THREE.Color(AMBER2), emissiveIntensity: .5 }); const val = rmk(1700, 400, 0, 380, 800, 380, valM, root, 18);
const PART = Array.from({ length: 40 }, (_, i) => { const m = rmk(0, 0, 0, 46, 46, 46, std('#a79df5', { emissive: new THREE.Color(VIOLET2), emissiveIntensity: 1.1, roughness: .4 }), root, 8); const a = i * 2.399, e = ((i * 37) % 17) / 17 * 1.3 - .1; m.userData = { v: [Math.cos(a) * Math.cos(e), Math.sin(e) + .6, Math.sin(a) * Math.cos(e)], s: 500 + (i % 5) * 160 }; m.visible = false; return m; });
// ---- the auditors: two block people at a desk over a ledger
const desk = new THREE.Group(); root.add(desk); rmk(AUX, 150, 150, 1100, 30, 420, WHITE, root, 8); [-480, 480].forEach(dx => rmk(AUX + dx, 70, 150, 30, 140, 380, GREY, root, 4)); rmk(AUX, 180, 140, 520, 10, 320, std('#f4f1e8'), root, 3);
const aud = [-330, 330].map((x, i) => { const h = human(root, { tie: std(i ? '#3fb8c9' : '#8f83f0'), hair: ['#2a2c31', '#6b4e2e'][i] }); h.G.position.set(AUX + x, 0, -150); rmk(AUX + x, 88, -150, 160, 22, 150, GREY, root, 6); return h; });
let Q = {}, CAMF = t => { };
function cues() {
  Q = { so: T('so'), killed: T('killed'), story: T('story'), chat: T('chatbot'), lots: T('lots'), gap: T('gap'), actually: T('actually'), forecast: T('forecast'), reality: T('reality'), rev: T('revenue'), cut: T('cut'), loan: T('loan'), lenders: T('lenders'), exposed: T('exposed'),
    matters: T('matters'), multiple: T('multiple'), pumped: T('pumped'), under: T('underneath'), audit: T('audit'), falling: T('falling'), inv: T('investors'), four: T('four'), quest: T('question'), coming: T('coming'), priv: T('private'), outs: T('outsider'), check: T('check'),
    next: T('next'), ask: T('ask', 1), smart: T('smart'), real: T('real', 2), hype: T('hype'), only: T('only'), curious: T('curious'), think: T('think'), flag: T('flag'), comments: T('comments'), bytes: T('bytesplained'), subs: T('subscribe'), caseT: T('case') };
  CAMF = makeCam([[0, 0, 400, 0, 0, 14, 3700], [Q.matters - .5, 0, 400, 0, 0, 14, 3700], [Q.matters + 2, 0, 520, 0, -6, 14, 3600], [Q.audit - .5, 0, 620, 0, 6, 14, 3800], [Q.falling + 1.5, 0, 560, 0, 6, 14, 3800], [Q.inv - .5, 0, 560, 0, 6, 14, 3800],
    [Q.next - 1.6, AUX + 500, 300, 0, 14, 16, 2300], [Q.next + 4, AUX + 520, 300, 0, 16, 16, 2000], [100, AUX + 520, 300, 0, 16, 16, 2000]]);
}
const popT = () => Q.falling, showEq = t => env(t, Q.matters + .6, Q.inv - .3, .6, .6);
function setState(t) {
  const pulse = .5 + .5 * Math.sin(t * 4.2), on = ss(seg(t, Q.multiple - 1.2, Q.multiple - .4)) * (1 - ss(seg(t, Q.inv - .5, Q.inv))), real = 1 - .62 * ss(seg(t, Q.under - .6, Q.under + .8));
  rev.scale.set(1, Math.max(.001, pop(t, Q.matters + .5, .6) * real), 1); rev.position.y = 200 * rev.scale.y; rev.visible = t > Q.matters + .4 && t < Q.inv; revM.emissiveIntensity = .5 * real + (1 - real) * .15; revM.color.set(real < .6 ? '#8a9a9e' : '#d4eef2');
  const R = lerp(160, 470, eo(seg(t, Q.pumped - .6, Q.pumped + 1.5))), burst = t >= popT(); hype.visible = t > Q.multiple - 1.0 && !burst; hype.scale.setScalar(Math.max(1, R * (t > Q.multiple - 1 ? pop(t, Q.multiple - 1.0, .7) : 1))); hype.position.set(0, hype.scale.x + 8, 0); hypeM.emissiveIntensity = .6 + .3 * pulse * on;
  const vh = lerp(.7, 1.9, eo(seg(t, Q.pumped - .6, Q.pumped + 1.5))), col = eo(seg(t, popT(), popT() + 1.4)), vs = burst ? lerp(vh, .12, col) : vh; val.scale.set(1, Math.max(.001, pop(t, Q.matters + .9, .6) * vs), 1); val.position.y = 400 * val.scale.y; val.visible = t > Q.matters + .8 && t < Q.inv; valM.emissiveIntensity = (.5 + .3 * pulse) * (1 - col * .7);
  PART.forEach(m => { const dt = t - popT(); if (dt < 0 || dt > 2.6) { m.visible = false; return; } const { v, s } = m.userData; m.visible = true; m.position.set(v[0] * s * dt, Math.max(24, 330 + v[1] * s * dt - 900 * dt * dt), v[2] * s * dt); m.rotation.set(dt * 4, dt * 5, 0); m.scale.setScalar(Math.max(.01, 1 - dt / 2.6)); });
  aud.forEach((h, i) => { const ty = Math.sin(t * 6 + i * 2) * 5; h.pose({ sit: 1, sitH: 100, lean: 5, armL: [55 + ty, 8, 80], armR: [55 - ty, -8, 80], head: Math.sin(t * .8 + i) * 9, nod: 8 }); });
  drawBg(t);
}
function labels(t) {
  const a = showEq(t); if (a > 0) { const nm = (x, y, s, sub, k) => { const p = projP([x, y, 380]); if (p) nameTag(p, a * k, s, sub, { px: 34 }); };
    nm(-1700, -10, 'Revenue', 'WHAT COMES IN', ss(seg(t, Q.matters + 1.0, Q.matters + 1.6))); nm(0, -10, 'Hype multiple', 'THE WORD “AI”', ss(seg(t, Q.multiple, Q.multiple + .6))); nm(1700, -10, 'Valuation', 'WHAT THE MARKET PAYS', ss(seg(t, Q.matters + 1.2, Q.matters + 1.8)));
    [[-870, '×'], [870, '=']].forEach(([x, s]) => { const p = projP([x, 300, 0]); if (p) txt(s, p[0], p[1], F.thin(150), RED2, a * ss(seg(t, Q.multiple, Q.multiple + .8)), { center: true, shadow: 16 }); });
    const pc = projP([0, 700, 0]); if (pc) pill('POP', pc[0], pc[1] + 40, env(t, popT(), popT() + 1.8, .1, .4), { px: 70, rot: -6 }); }
}
async function flat(t) {
  const cov = Math.max(1 - ss(seg(t, Q.matters - .8, Q.matters - .2)), ss(seg(t, Q.inv - .3, Q.inv + .2)) * (1 - ss(seg(t, Q.next - 1.8, Q.next - 1.2))), ss(seg(t, Q.curious - .6, Q.curious)));
  flatBg(cov);
  // 1 · two suspects: the fake AI is a red herring; the revenue gap is the real answer
  const sc = (x, kick, title, a, col, grey) => { if (a <= 0) return; const w = 700, y = 240; g.save(); g.globalAlpha = a * (grey ? .55 : 1); glass(x, y, w, 250, 1, { r: 20, glow: grey ? 'rgba(130,140,160,.3)' : 'rgba(255,59,74,.45)', edge: grey ? 'rgba(130,140,160,.4)' : 'rgba(255,59,74,.55)' }); g.restore(); kicker(kick, x + 40, y + 62, a, grey ? MUTED : RED2, { px: 20, ls: 7 }); txt(title, x + 40, y + 168, BOLD(70), grey ? 'rgba(220,226,235,.6)' : '#f6f7f9', a, { ls: -1 }); };
  const aA = env(t, Q.so, Q.gap - .5, .4, .5), aB = env(t, Q.gap - .6, Q.matters - .6, .5, .5);
  sc(180, 'SUSPECT #1', 'THE FAKE AI', aA, null, true); sc(1040, 'SUSPECT #2', 'THE REVENUE', aB * eo(seg(t, Q.gap - .6, Q.gap)), null, false);
  pill('RED HERRING', 530, 560, env(t, Q.story - .3, Q.gap - .2, .2, .4), { px: 60, rot: -4 }); kicker('NOT THE STORY THE INTERNET SHARED', 180, 640, env(t, Q.story - .2, Q.gap - .5, .3, .4), RED2, { px: 20, ls: 6 }); txt('Not a chatbot secretly run by humans.', 180, 700, F.med(32), MUTED, env(t, Q.chat - .6, Q.gap - .5, .3, .4), {}); txt('Lots of real software companies mix people and AI.', 180, 750, F.med(32), MUTED, env(t, Q.lots - .2, Q.gap - .6, .3, .4), {});
  // the gap: amber forecast vs cyan reality
  const bk = ss(seg(t, Q.forecast - .6, Q.forecast + .3)), grow = eo(seg(t, Q.forecast - .4, Q.forecast + 1.0)), grow2 = eo(seg(t, Q.reality - .8, Q.reality + .4)), ba = env(t, Q.forecast - .6, Q.loan - .5, .4, .5);
  if (ba > 0) { const base = 940; g.save(); g.globalAlpha = ba; g.fillStyle = AMBER2; g.shadowColor = AMBER2; g.shadowBlur = 20; rr(1130, base - 400 * grow, 260, 400 * grow, 14); g.fill(); g.fillStyle = CYAN2; g.shadowColor = CYAN2; rr(1480, base - 400 * .23 * grow2, 260, 400 * .23 * grow2, 14); g.fill(); g.restore();
    txt('FORECAST', 1260, base + 44, F.mono(22), MUTED, ba, { center: true, ls: 3 }); txt('REALITY', 1610, base + 44, F.mono(22), MUTED, ba, { center: true, ls: 3 }); txt('4×+', 1440, base - 440, F.thin(110), RED2, ba * ss(seg(t, Q.reality, Q.reality + .6)), { center: true, shadow: 14 }); }
  listRows(t, 96, 560, 900, [{ t0: Q.rev - .1, text: 'Revenue cut the moment new management looked', col: ORANGE2, px: 30 }, { t0: Q.loan - .1, text: 'A loan that let lenders take the cash', col: ORANGE2, px: 32 }, { t0: Q.exposed - .5, text: '…the second the gap was exposed', col: RED2, big: false, px: 32 }], Q.matters - .7, { gap: 118, h: 98 });
  textBeat(t, Q.gap - .1, Q.actually + .6, 'WHAT MADE IT COLLAPSE SO FAST', [], { px: 60 }); kicker('THE GAP BETWEEN THE BUSINESS IT DESCRIBED', 96, 215, env(t, Q.gap - .2, Q.forecast - .2, .3, .3), RED2, { px: 22, ls: 6 }); txt('and the business it actually had.', 96, 300, BOLD(60), '#f6f7f9', env(t, Q.gap, Q.forecast - .2, .3, .3), { ls: -1, shadow: 14 });
  // 2 · why it matters (3D equation on the stage)
  headline(t, Q.matters - .1, Q.multiple - .6, 'WHY THIS MATTERS', 'Way beyond', 'one startup', 'top', { px: 86, d2: .5, dim: .3 });
  kicker('IN AN AI BOOM', W / 2, 170, env(t, Q.multiple - .6, Q.pumped - .3, .4, .4), RED2, { center: true, px: 24, ls: 10 }); txt('valued as a multiple of revenue', W / 2, 250, BOLD(60), '#f6f7f9', env(t, Q.multiple - .5, Q.pumped - .3, .4, .4), { center: true, ls: -1, shadow: 14 });
  { const k1 = env(t, Q.pumped - .5, Q.audit - .3, .4, .4), k2 = env(t, Q.audit - .3, Q.inv - .3, .4, .4); kicker('SO WHAT IF…', W / 2, 150, k1, RED2, { center: true, px: 24, ls: 10 }); txt('the multiple is pumped up by the word “AI”', W / 2, 235, BOLD(56), '#f6f7f9', k1 * ss(seg(t, Q.pumped - .4, Q.pumped)), { center: true, ls: -1, shadow: 14 }); txt('and the revenue underneath isn’t real?', W / 2, 310, BOLD(56), RED2, k1 * ss(seg(t, Q.under - .8, Q.under - .3)), { center: true, ls: -1, shadow: 14 });
    kicker('THE WHOLE THING IS JUST', W / 2, 150, k2, RED2, { center: true, px: 24, ls: 10 }); txt('one audit away from falling.', W / 2, 250, BOLD(84), RED2, k2 * ss(seg(t, Q.audit - .2, Q.audit + .3)), { center: true, ls: -2, shadow: 16 }); }
  gcard(t, Q.inv - .1, Q.quest - .3, 'left', { kick: 'INVESTORS PUT IN', big: '$450M+', label: 'Into Builder.ai', note: 'As reported' });
  dimmer(t, Q.quest - .4, Q.priv - .8, .5); textBeat(t, Q.quest - .3, Q.priv - .8, 'THE QUESTION NOBODY ASKED IN TIME', ['Is the money actually coming in?'], { red: [0], px: 88, at: [Q.coming - Q.quest - 1.9] });
  textBeat(t, Q.priv - .3, Q.next - 1.5, 'WORRY EVERYONE', ['Private AI startups are valued on', 'revenue figures almost no outsider can check.'], { red: [1], px: 60, at: [.1, Q.outs - Q.priv - .6] });
  // 3 · the auditors and the ledger
  { const a = env(t, Q.next - .5, Q.curious - .5, .6, .6); if (a > 0) { const x = 1040, y = 250, w = 780, h = 560; g.save(); glass(x, y, w, h, a, { r: 22 }); g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(x + 50, y + 54, 34, 3); g.restore(); kicker('THE LEDGER · ILLUSTRATIVE', x + 100, y + 64, a, RED2, { px: 18, ls: 5 });
      [['Revenue booked', 'recognised'], ['Receivables', 'owed to us'], ['Cash received', 'actually in the bank']].forEach(([s, sub], i) => { const yy = y + 160 + i * 120, last = i === 2, gl = last ? ss(seg(t, Q.real, Q.real + .6)) : 0; g.save(); g.globalAlpha = a; g.fillStyle = last ? `rgba(63,184,201,${.1 + .3 * gl})` : 'rgba(255,255,255,.05)'; g.shadowColor = CYAN2; g.shadowBlur = 24 * gl; rr(x + 40, yy - 44, w - 80, 96, 12); g.fill(); g.restore(); txt(s, x + 70, yy + 6, BOLD(40), last && gl > .3 ? CYAN2 : '#f4f5f6', a, { ls: -.5 }); txt(sub, x + 70, yy + 38, F.mono(20), MUTED, a, { ls: 2 }); }); } }
  kicker('SO NEXT TIME YOU HEAR ABOUT A BILLION-DOLLAR AI STARTUP', 96, 210, env(t, Q.next - .2, Q.smart - .3, .3, .3), RED2, { px: 20, ls: 6 }); txt('ask yourself one question.', 96, 290, BOLD(60), '#f6f7f9', env(t, Q.ask - .3, Q.smart - .3, .3, .3), { ls: -1, shadow: 14 });
  txt('Not “how smart is the AI?”', 96, 420, BOLD(52), 'rgba(220,226,235,.5)', env(t, Q.smart - .2, Q.curious - .6, .3, .4), { shadow: 10 }); txt('“How real is the revenue?”', 96, 500, BOLD(64), RED2, env(t, Q.real - .6, Q.curious - .6, .3, .4), { shadow: 14, ls: -1 });
  txt('Hype can raise money.', 96, 930, BOLD(56), '#f6f7f9', env(t, Q.hype - .1, Q.curious - .6, .3, .4), { shadow: 12, ls: -1 }); txt('Only revenue can keep it.', 96, 1000, BOLD(56), RED2, env(t, Q.only - .1, Q.curious - .6, .3, .4), { shadow: 12, ls: -1 });
  // 4 · outro
  textBeat(t, Q.curious - .2, Q.bytes - .6, 'I’M CURIOUS', ['What do you think?', 'Which red flag would you have spotted first?'], { red: [1], px: 72, at: [Q.think - Q.curious - .6, Q.flag - Q.curious - 2.3] }); txt('Tell me in the comments.', W / 2, 700, F.med(36), MUTED, env(t, Q.comments - .3, Q.bytes - .6, .3, .3), { center: true });
  endCard(t, Q.bytes - .4, 109.9, { title: 'Follow the money', kind: 'BYTESPLAINED  ·  THE BUILDER.AI CASE', sources: ['Forecast vs actual, round-tripping allegations: Bloomberg (VerSe denies; nobody charged)', 'Creditor list, uncollected sales: Financial Times · The “700 engineers” claim: The Pragmatic Engineer', 'Subpoenas: Bloomberg Law, Bloomberg · India ED complaint: as reported', 'Illustrative visuals · AI-generated clips labelled · Figures as reported'] });
}
window.render = async t => { CAMF(t); setState(t); renderer.shadowMap.needsUpdate = true; post.composer.render(); g.clearRect(0, 0, W, H); labels(t); await flat(t); idLabel(t, t < 34 ? 'ALLEGATIONS DENIED · FIGURES AS REPORTED' : 'ILLUSTRATIVE · FIGURES AS REPORTED', 1 - ss(seg(t, Q.bytes - .4, Q.bytes))); dipBlack(t, 109.7, 110.4); };
window.TEXTS = () => [];
Promise.all(loads).then(() => { cues(); window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
