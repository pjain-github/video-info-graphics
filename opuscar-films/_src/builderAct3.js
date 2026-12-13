// BUILDER.AI · ACT 3 "Clue 1: the 700 engineers story" (110 s) — CAPTION NEWS grammar, red-glass theme. Cues from words.json.
// Facts as narrated: viral claim that the "AI" was ~700 engineers in India; The Pragmatic Engineer spoke to former engineers;
// Natasha was a real LLM-based system helping generate code and manage projects; the company's 2021 marketing mentioned a "network of geeks";
// people built most apps with the company's tools and AI; marketing may have leaned on "AI", but a studio using people and AI is not by itself a fraud.
window.ASSETS = [];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 110.7; window.DUR = DUR;
{{C2D}}
{{RG}}
{{CN}}
{{BLD}}
post.bloom.strength = .5; post.bloom.radius = .5;
const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const house = new THREE.DirectionalLight('#fff6ea', 1.25); house.castShadow = true;
Object.assign(house.shadow.camera, { left: -16, right: 16, top: 14, bottom: -14, near: .5, far: 40 });
house.shadow.mapSize.set(4096, 4096); house.shadow.radius = 4; house.shadow.bias = -.0003; house.shadow.normalBias = .002;
scene.add(house, house.target); scene.add(new THREE.HemisphereLight('#dfe7f2', '#141414', .16));
const WHITE = std('#ecebe7', { roughness: .7 }), GREY = std('#c9cbd0', { roughness: .75 }), DARK = std('#23262d', { roughness: .6 });
mk(0, -8, 0, 7000, 16, 3000, std('#16181c', { roughness: .45 }));
const CL = { r6: { dir: 'r6', n: 236 } };

// ---- the developers: three block people seated at laptops (the humans who built the apps)
const DEVX = [-620, 0, 620], devs = DEVX.map((x, i) => {
  const h = human(root, { tie: i === 1 ? std('#3fb8c9') : null, hair: ['#3a3d44', '#6b4e2e', '#2a2c31'][i] }); h.G.position.set(x, 0, -90); h.G.rotation.y = -.08 + i * .08;
  rmk(x, 88, -120, 150, 22, 150, GREY, root, 6); rmk(x, 150, 215, 340, 22, 170, WHITE, root, 6); [-150, 150].forEach(dx => rmk(x + dx, 70, 215, 20, 140, 150, GREY, root, 4));
  rmk(x, 180, 200, 170, 8, 110, DARK, root, 3); const sc = rmk(x, 232, 150, 170, 70, 6, std('#12161d', { roughness: .3, emissive: new THREE.Color(CYAN2), emissiveIntensity: .35 }), root, 3); sc.rotation.x = -.18; return h; });
const camFn = makeCam([[0, 520, 260, 120, 14, 16, 2300], [100, 520, 260, 120, 20, 16, 2200]]);
let Q = {};
function cues() {
  Q = { viral: T('viral'), seven: T('seven'), typing: T('typing'), millions: T('millions'), honest: T('honest'), think: T('think'), too: T('too'), problem: T('problem'), wasnt: T('wasn\'t'), true: T('true'),
    tracked: T('tracked'), different: T('different'), natasha: T('natasha'), llm: T('language'), chatgpt: T('chatgpt'), gen: T('generate'), manage: T('manage'), human: T('human'), secret: T('secret'), geeks: T('geeks'),
    built: T('built', 1), lean: T('lean'), argue: T('argue'), fraud: T('fraud'), mystery: T('mystery'), hundreds: T('hundreds'), cash: T('cash'), sink: T('sink'), what: T('what', 2), answer: T('answer'), number: T('number'), luck: T('luck', 0, 'e'), lives: T('lives'), twenties: T('twenty-twenties'),
    perfect: T('perfect'), once: T('once'), shared: T('shared'), people: T('people', 1), real: T('real', 2) };
}
const hide3d = t => 1 - env(t, Q.human - .5, Q.lean - .3, .4, .4);        // the 3D room is only visible while the developers are on screen
function setState(t) {
  devs.forEach((h, i) => { const ty = Math.sin(t * 7 + i * 2) * 6; h.pose({ sit: 1, sitH: 100, lean: 6 + (Math.sin(t * 5 + i) > 0 ? 3 : 0), armL: [58 + ty, 8, 78], armR: [58 - ty, -8, 78], head: Math.sin(t * .9 + i) * 8, nod: 6 }); });
  drawBg(t);
}
function headPt(i) { const h = devs[i]; return projP([DEVX[i], 300, -40]); }
function split(t) {
  const a = env(t, Q.human - .4, Q.lean - .3, .4, .4); if (a <= 0) return; const pw = 640, px = W - 96 - pw, py = 250;
  glass(px, py, pw, 440, a, { glow: 'rgba(63,184,201,.35)' }); g.save(); g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(px + 40, py + 54, 34, 3); g.restore();
  kicker('NATASHA  ·  AI ASSISTANT', px + 90, py + 64, a, RED2, { px: 18, ls: 5 }); txt('Natasha', px + 40, py + 160, BOLD(80), '#f6f7f9', a, { ls: -2 });
  txt('generates code, manages projects', px + 40, py + 214, F.med(28), MUTED, a); txt('an assistant: not the builder', px + 40, py + 270, F.mono(22), CYAN2, a, { ls: 2 });
  // cyan packets flow from the panel to the people (assists)
  const from = [px - 10, py + 220]; devs.forEach((_, i) => { const q = headPt(i); if (!q) return; const tx = q[0] + 10, ty = q[1] - 10; g.save(); g.globalAlpha = a * .5; g.strokeStyle = CYAN2; g.lineWidth = 3; g.setLineDash([10, 12]); g.lineDashOffset = -t * 40; g.beginPath(); g.moveTo(from[0], from[1]); g.quadraticCurveTo((from[0] + tx) / 2, Math.min(from[1], ty) - 120, tx, ty); g.stroke(); g.setLineDash([]); g.restore();
    for (let k = 0; k < 3; k++) { const u = ((t * .5 + k / 3 + i * .17) % 1), bx = lerp(from[0], tx, u), by = (1 - u) * (1 - u) * from[1] + 2 * (1 - u) * u * (Math.min(from[1], ty) - 120) + u * u * ty; g.save(); g.globalAlpha = a; g.fillStyle = CYAN2; g.shadowColor = CYAN2; g.shadowBlur = 14; g.fillRect(bx - 9, by - 9, 18, 18); g.restore(); } });
  pill('ASSISTS', px - 160, py + 130, a, { col: CYAN2, px: 30, rot: -4 });
  devs.forEach((_, i) => { const q = headPt(i); if (q) nameTag(projP([DEVX[i], -10, 330]), a, 'Developer', 'HUMAN', { px: 24 }); });
}
async function flat(t) {
  const clipOn = t < Q.honest + 7.6, clipDim = t < Q.honest ? .5 : .72;
  const solid = Math.max(ss(seg(t, Q.honest + 7.2, Q.honest + 7.8)) * (1 - ss(seg(t, Q.human - .6, Q.human - .2))), ss(seg(t, Q.lean - .5, Q.lean - .2)));
  flatBg(solid);
  if (clipOn) videoBg(t, 0, Q.honest + 7.8, await frameAt(CL.r6, t, 0), { dim: clipDim, push: .06 });
  capGrads(.9, true); capBug(ss(seg(t, .2, .5)), 'BYTESPLAINED', 'CLUE 1 · THE AI STORY');
  // --- the viral claim
  creditChip(t, .4, Q.honest, 'CLIP · AI-GENERATED · ILLUSTRATIVE');
  capLine(t, 0.1, Q.viral + 1.8, [{ s: 'One claim went', at: .15 }, { s: 'viral', key: true, at: Q.viral }], 'within days of the collapse', { subAt: 1.4 });
  capLine(t, Q.viral + 1.9, Q.seven - .3, [{ s: 'You’ve probably seen it.', at: Q.viral + 2.0 }]);
  sourceTag(t, Q.viral + 2.0, Q.perfect, 'Viral claim · unverified');
  // three violet-lit headline cards, hard cuts (paraphrased, no outlet logos)
  const cards = [[Q.seven - .5, Q.typing - .3, ['“AI” WAS', '700 ENGINEERS'], 'Viral claim'], [Q.typing - .3, Q.perfect - .2, ['HUMANS TYPING', 'OUT THE CODE'], 'Viral claim'], [Q.perfect - .2, Q.millions + .2, ['THE PERFECT', 'AI-BUBBLE STORY'], 'As told online']];
  cards.forEach(([a0, a1, lines, sub], i) => { if (t < a0 || t >= a1) return; const x = 330, y = 250 + i * 14, w = 1260, h = 420, k = eo(seg(t, a0, a0 + .12)); g.save(); g.translate((1 - k) * 40 * (i % 2 ? -1 : 1), 0);
    glass(x, y, w, h, 1, { r: 22, glow: 'rgba(143,131,240,.5)', edge: 'rgba(143,131,240,.5)' }); g.fillStyle = VIOLET2; g.fillRect(x + 50, y + 62, 34, 3); g.restore();
    g.save(); g.translate((1 - k) * 40 * (i % 2 ? -1 : 1), 0); kicker(sub.toUpperCase(), x + 100, y + 72, 1, VIOLET2, { px: 20, ls: 6 }); lines.forEach((l, j) => txt(l, x + 50, y + 200 + j * 108, BOLD(100), j ? RED2 : '#f6f7f9', 1, { ls: -3 })); g.restore(); });
  capLine(t, Q.millions - .1, Q.honest - .3, [{ s: 'Shared by', at: Q.millions - .05 }, { s: 'millions', key: true, at: Q.millions + .45, roll: [0, 9, Q.millions + .45, Q.millions + 1.3, v => (v < 1 ? '0' : Math.round(v) + ' million+')] }], null, {});
  // --- the question to the viewer
  dimmer(t, Q.honest - .3, Q.problem - .2, .35); textBeat(t, Q.honest - .2, Q.problem - .3, 'BE HONEST', ['What do you think?', 'Would you have shared it?'], { red: [1], px: 92, at: [Q.think - Q.honest + .1, Q.too - Q.honest - 1.0] });
  // --- the problem
  capLine(t, Q.problem - .1, Q.wasnt - .5, [{ s: 'There was', at: Q.problem - .05 }, { s: 'one problem', key: true, at: Q.problem + .4 }]);
  capLine(t, Q.wasnt - .5, Q.tracked - .3, [{ s: 'People who worked there', at: Q.wasnt - .4 }, { s: 'said it wasn’t true', key: true, at: Q.true - .5 }], 'Former employees · as reported', { scale: .78 });
  // --- The Pragmatic Engineer: a red-glass card (the real piece, recreated)
  kicker('THE EVIDENCE', W / 2, 190, env(t, Q.tracked - .3, Q.different - .4, .3, .3), RED2, { center: true, px: 24, ls: 10 });
  newsCard(t, Q.tracked - .2, Q.different - .3, W / 2 - 600, 250, 1200, { src: 'The Pragmatic Engineer', date: 'Newsletter · 2025', head: 'Builder.ai did not fake AI', hlHead: 'did not fake AI', deck: 'The newsletter tracked down former Builder.ai engineers.', body: 'They described a real AI system, built with human developers.', hlBody: 'a real AI system,', link: 'GENERATED CARD · SUMMARY OF THE PRAGMATIC ENGINEER REPORTING' });
  capLine(t, Q.different - .3, Q.natasha - .3, [{ s: 'They told a', at: Q.different - .25 }, { s: 'very different story', key: true, at: Q.different + .2 }]);
  // --- Natasha: a real system
  capBug(0, '', ''); kicker('NATASHA', 96, 214, env(t, Q.natasha - .2, Q.human - .6, .3, .4), RED2, { px: 22, ls: 8 }); txt('Not a person pretending to be a bot.', 96, 290, BOLD(54), '#f6f7f9', env(t, Q.natasha - .1, Q.twenties - .3, .3, .3), { shadow: 14, ls: -1 });
  listRows(t, 96, 330, 860, [{ t0: Q.twenties, text: 'A real system by the 2020s', col: CYAN2 }, { t0: Q.llm - .5, text: 'Built on large language models', col: CYAN2 }, { t0: Q.chatgpt - .2, text: 'The same kind of tech behind ChatGPT', col: CYAN2, px: 31 }, { t0: Q.gen - .1, text: 'Helps generate code', col: AMBER2 }, { t0: Q.manage - .1, text: 'And manage projects', col: AMBER2 }], Q.human - .5, { gap: 124 });
  // --- the humans
  split(t);
  headline(t, Q.human - .1, Q.secret - .3, 'AND THE HUMAN DEVELOPERS?', '', null, 'top', { px: 70 });
  capLine(t, Q.secret - .3, Q.geeks - 2.4, [{ s: 'Not exactly', at: Q.secret - .25 }, { s: 'a secret', key: true, at: Q.secret + .25 }], null, {});
  chipAt(t, Q.geeks - 1.6, Q.lean - .4, 96, 250, 860, '“network of geeks”', 'COMPANY MARKETING · 2021', null, { dx: -60 });
  capLine(t, Q.built - .4, Q.lean - .4, [{ s: 'Humans built', at: Q.built - .35 }, { s: 'most of the apps', key: true, at: Q.built + .35 }], 'using the company’s tools and AI', { subAt: Q.built + .6 });
  // --- fair read
  kicker('THE FAIR READ', W / 2, 190, env(t, Q.lean - .3, Q.mystery - .6, .3, .3), RED2, { center: true, px: 24, ls: 10 });
  listRows(t, W / 2 - 560, 250, 1120, [{ t0: Q.lean - .2, text: 'Did the marketing lean too hard on “AI”?', col: AMBER2, tag: 'YOU CAN DEFINITELY ARGUE THAT', px: 40 }, { t0: T('software') - .1, text: 'People plus AI is not, by itself, a fraud', col: CYAN2, tag: 'A SOFTWARE STUDIO THAT USES BOTH', px: 40 }], Q.mystery - .5, { h: 130, gap: 160 });
  pill('RED HERRING', W / 2, 700, env(t, Q.fraud + .3, Q.mystery - .4, .2, .3), { px: 72, rot: -3 }); kicker('SUSPECT #1: THE FAKE AI', W / 2, 620, env(t, Q.fraud + .3, Q.mystery - .4, .2, .3), MUTED, { center: true, px: 22, ls: 8 });
  // --- the real mystery
  textBeat(t, Q.mystery - .3, Q.sink - .3, 'THE REAL MYSTERY', ['Hundreds of millions in funding.', 'Out of cash almost overnight.'], { red: [1], px: 78, at: [Q.hundreds - Q.mystery + .1, Q.cash - Q.mystery - 1.1] });
  // --- the number
  textBeat(t, Q.sink - .3, Q.answer - .2, 'SO IF THE AI DIDN’T SINK IT', ['What did?'], { red: [0], px: 140, at: [Q.what - Q.sink - .6] });
  kicker('THE ANSWER IS HIDING IN', W / 2, 330, env(t, Q.answer - .1, Q.luck - .6, .3, .4), RED2, { center: true, px: 24, ls: 10 }); txt('a single number.', W / 2, 460, BOLD(130), '#f6f7f9', env(t, Q.answer + .5, Q.luck - .6, .3, .4), { center: true, ls: -4, shadow: 18 });
  txt('The one every startup lives and dies by.', W / 2, 560, F.med(36), MUTED, env(t, Q.number + .6, Q.once - .6, .3, .3), { center: true });
  // suspect #2, face-down
  const c2 = env(t, Q.once, 110.3, .5, .4); if (c2 > 0) { const k = eo(seg(t, Q.once, Q.once + .8)), x = W / 2 - 220, y = 640 - (1 - k) * 60; glass(x, y, 440, 260, c2, { r: 20, glow: 'rgba(255,59,74,.4)', edge: 'rgba(255,59,74,.5)' }); kicker('SUSPECT #2', x + 40, y + 60, c2, RED2, { px: 20, ls: 7 }); txt('FINANCE', x + 40, y + 160, BOLD(70), '#f6f7f9', c2, { ls: -1 }); txt('?', x + 380, y + 210, F.thin(120), RED2, c2, { right: true }); }
  textBeat(t, Q.once + .1, 110.3, 'AND ONCE YOU SEE IT', ['This stops looking', 'like bad luck.'], { red: [1], px: 80, at: [.1, Q.luck - Q.once - 1.2] });
}
window.render = async t => { camFn(t); setState(t); renderer.shadowMap.needsUpdate = true; post.composer.render(); g.clearRect(0, 0, W, H);
  const h3 = env(t, Q.human - .5, Q.lean - .3, .4, .4); if (h3 < 1) { g.save(); g.fillStyle = '#04050a'; g.globalAlpha = 1 - h3; g.fillRect(0, 0, W, H); g.restore(); }
  await flat(t); idLabel(t, 'ILLUSTRATIVE · AS REPORTED', 0); dipBlack(t, 110.0, 110.7); };
Promise.all(loads).then(() => { cues(); window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
window.TEXTS = () => [];
