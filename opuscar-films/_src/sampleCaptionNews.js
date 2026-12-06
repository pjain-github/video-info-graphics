// SAMPLE (30 s): CAPTION NEWS grammar in the red-glass theme. "The Waiting Game": the $700B AI build-out is waiting
// on transformers. Our 3D block sets are the footage, cut hard on a 120 BPM half-beat grid; captions are the lead.
// Facts (from the George video's checked sources): ~$700B Big Tech capex 2026 (as reported); 128-week average lead time
// (Wood Mackenzie, 2025); 160+ weeks for the biggest units (Reuters, Jul 2026); ~80% of US supply imported (Wood Mackenzie, 2025).
window.ASSETS = [];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 30; window.DUR = DUR;
{{C2D}}
{{RG}}
{{CN}}
post.bloom.strength = .55; post.bloom.radius = .55;
const root = new THREE.Group(); root.scale.setScalar(S); scene.add(root);
const house = new THREE.DirectionalLight('#fff6ea', 1.3); house.castShadow = true;
Object.assign(house.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: .5, far: 80 });
house.shadow.mapSize.set(4096, 4096); house.shadow.bias = -.0003; house.shadow.normalBias = .002;
scene.add(house, house.target); scene.add(new THREE.HemisphereLight('#dfe7f2', '#141414', .16));
mk(0, -8, 0, 80000, 16, 40000, std('#16181c', { roughness: .45 }));
const WHITE = std('#ecebe7', { roughness: .7 });

// ---- sets (each a stage on the floor; the camera cuts between them)
const HALL = 0, TOW = 5000, XF = 10000, BARS = 15000, CR = 20000;
const hall = rackRows(root, HALL, 0, 6, 11);
const TNAMES = ['Alphabet', 'Amazon', 'Meta', 'Microsoft'], towers = TNAMES.map((n, i) => rmk(TOW - 480 + i * 320, 300, 0, 200, 600, 200, WHITE, root, 14));
const xfG = new THREE.Group(); xfG.position.set(XF, 0, 0); root.add(xfG); const xf = blockTransformer(xfG, { s: 1.4 }); const xfRing = floorRing(XF, 0, 420, root);
const WK = 3.6, barL = rmk(BARS - 330, 0, 0, 220, 1, 220, WHITE, root, 10), barRm = glowMat('#ff2436', '#ecebe7'), barR = rmk(BARS + 330, 0, 0, 220, 1, 220, barRm, root, 10);
const crates = Array.from({ length: 10 }, (_, i) => { const imp = i < 8, m = imp ? glowMat('#ff2436', '#ecebe7') : std('#ecebe7', { roughness: .7 });
  const q = rmk(CR - 440 + (i % 5) * 220, 80, (Math.floor(i / 5) - .5) * 260, 160, 160, 160, m, root, 12); return [q, m, imp]; });

// ---- shots: [t0, t1, from cam, to cam]; cam = [tx, ty, tz, yaw, pitch, dist]. Cuts land on multiples of 0.5 s.
const SH = [
  [0.0, 2.0, [HALL, 120, 0, -32, 16, 2300], [HALL, 120, 0, -27, 14, 2050]],           // 1 hook: the data hall
  [2.0, 3.5, [TOW, 300, 0, -18, 10, 2300], [TOW, 300, 0, -14, 10, 2150]],             // 2 the capex towers
  [3.5, 5.5, [HALL + 200, 160, 350, 12, 6, 1000], [HALL + 200, 160, 350, 16, 6, 920]],  // 3 under the sting
  [5.5, 8.5, [XF, 230, 0, -38, 12, 1700], [XF, 230, 0, -30, 11, 1520]],               // 4 the transformer
  [8.5, 11.0, [XF, 230, 0, -30, 11, 1350], [XF, 230, 0, -30, 11, 1350]],              // 5 freeze (punched in)
  [11.0, 14.5, [XF - 300, 200, -300, 30, 14, 2400], [XF - 300, 200, -300, 34, 14, 2300]], // 6 behind the document
  [14.5, 18.0, [BARS, 330, 0, 0, 6, 2300], [BARS, 330, 0, 0, 6, 2200]],               // 7 split: two waits
  [18.0, 21.0, [CR, 80, 0, -18, 26, 1900], [CR, 80, 0, -14, 26, 1800]],               // 8 imports (punch at 19.0)
  [21.0, 24.0, [HALL, 120, 0, 0, 8, 1500], [HALL, 120, 0, 0, 8, 1500]],               // 9 clip (3D hidden)
  [24.0, 27.0, [XF, 200, 0, 22, 4, 1050], [XF, 200, 0, 28, 4, 950]],                  // 10 verdict
  [27.0, 30.0, [XF, 200, 0, 28, 4, 950], [XF, 200, 0, 30, 4, 930]],                   // 11 end card
];
const tgt = new THREE.Vector3(), stage = document.getElementById('stage');
function shotAt(t) { for (const s of SH) if (t < s[1]) return s; return SH[SH.length - 1]; }
function setCamera(t) {
  const [t0, t1, A, B] = shotAt(t), k = seg(t, t0, t1); let [tx, ty, tz, yaw, pit, d] = A.map((v, i) => lerp(v, B[i], k));
  if (t >= 19.0 && t < 21.0) d *= lerp(1, .78, eo(seg(t, 19.0, 19.3)));                        // punch-in on the culprit
  const a = deg(yaw), e = deg(pit); tgt.set(tx * S, ty * S, tz * S);
  camera.position.set(tgt.x + d * S * Math.sin(a) * Math.cos(e), tgt.y + d * S * Math.sin(e), tgt.z + d * S * Math.cos(a) * Math.cos(e)); camera.lookAt(tgt); camera.updateMatrixWorld();
  house.target.position.copy(tgt); house.position.set(tgt.x - 3, 12, tgt.z + 5);
  post.dof.focus = d * S; post.dof.aper = .5; post.dof.maxCoc = 4; post.dof.aoAmt = .6;
  stage.style.filter = t >= 8.5 && t < 11.0 ? 'grayscale(1) contrast(1.12) brightness(.92)' : 'none';  // the freeze
}
function setState(t) {
  towers.forEach((q, i) => { const k = pop(t, 2.05 + i * .12, .4); q.scale.y = k; q.position.y = 300 * k; });
  xfRing.set(ss(seg(t, 5.8, 6.3)), .5 + .5 * Math.sin(t * 4));
  const lk = eo(seg(t, 14.8, 16.0)), hl = Math.max(1, 52 * WK * lk), hr = Math.max(1, 160 * WK * eo(seg(t, 15.0, 16.6)));
  barL.scale.y = hl; barL.position.y = hl / 2; barR.scale.y = hr; barR.position.y = hr / 2; setG(barRm, .75 * ss(seg(t, 15.6, 16.4)), '#ff2436');
  crates.forEach(([q, m, imp], i) => { const k = pop(t, 18.05 + i * .06, .35); q.scale.setScalar(k); if (imp) setG(m, .8 * ss(seg(t, 18.9, 19.3)), '#ff2436'); });
  hall.strips.forEach(s => s.material.emissiveIntensity = 1.6 + .5 * Math.sin(t * 3));
  drawBg(t);
}

// ---- the clip (AI-generated, full bleed, with its credit)
const CLIP = { dir: 'c4', n: 117, a: 21.0, b: 24.0 };
async function clipIm(t) { if (t < CLIP.a || t >= CLIP.b) return null; return clipFrame({ dir: CLIP.dir, n: CLIP.n, a: 0 }, (t - CLIP.a) * 1.0 + .5); }
const money = v => '$' + Math.round(v) + 'B', wks = v => Math.round(v) + ' weeks', pct = v => '~' + Math.round(v) + '%';

function overlay(t, im) {
  g.clearRect(0, 0, W, H);
  if (im && im.naturalWidth) { const z = 1.04 + .05 * seg(t, CLIP.a, CLIP.b); g.drawImage(im, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z); }
  capGrads(1, true);
  // shot furniture
  const P = q => projP(q);
  if (t >= 2.0 && t < 3.5) TNAMES.forEach((n, i) => nameTag(P([TOW - 480 + i * 320, -20, 160]), ss(seg(t, 2.3 + i * .1, 2.5 + i * .1)), n, null, { px: 30 }));
  if (t >= 5.5 && t < 8.5) { const q = P([XF + 60, 470, 0]); if (q) pin(t, 6.0, 8.5, q, { text: 'Large power transformer', sub: 'custom-built, mostly by hand', col: '#ff3b4a', dx: 120, len: 120 }); }
  if (t >= 14.5 && t < 18.0) { splitDivider(t, 14.5, 18.0);
    const cA = ss(seg(t, 15.2, 15.5)), cB = ss(seg(t, 15.4, 15.7));
    txt('A FEW YEARS AGO', W / 4, 210, SEMI(26), '#f4f5f6', cA, { center: true, ls: 6 }); txt('~' + Math.round(lerp(0, 52, eo(seg(t, 14.8, 16.0)))) + ' wk', W / 4, 300, F.thin(96), '#f4f5f6', cA, { center: true });
    txt('BIGGEST UNITS · 2026', W * .75, 210, SEMI(26), RED2, cB, { center: true, ls: 6 }); txt(Math.round(lerp(0, 160, eo(seg(t, 15.0, 16.6)))) + '+ wk', W * .75, 300, F.thin(96), '#ff4d4d', cB, { center: true }); }
  if (t >= 18.0 && t < 21.0) callout(t, 19.3, 21.0, P([CR - 440 + 220, 90, -130]), 150, 'Imported');
  // the document
  docPage(t, 11.0, 14.5, { head: 'Supply chain · electric T&D · 2025', title: 'Mind the gap', hlAt: 11.6, hlLine: 2,
    lines: [null, null, 'Power transformers: about 128 weeks on average.', null, null, null], foot: 'GENERATED PAGE · SUMMARY OF WOOD MACKENZIE REPORTING, 2025' });
  // freeze
  freezeFx(t, 8.5, 11.0, '00:00:08:15');
  // bug, source tags, credit
  capBug(ss(seg(t, 5.4, 5.6)) * (1 - ss(seg(t, 26.8, 27.0))), 'BYTESPLAINED', 'THE WAITING GAME');
  sourceTag(t, 0.1, 3.5, 'Company guidance, as reported · 2026'); sourceTag(t, 11.0, 14.5, 'Wood Mackenzie · 2025'); sourceTag(t, 14.5, 18.0, 'Reuters · Jul 2026');
  sourceTag(t, 18.0, 21.0, 'Wood Mackenzie · 2025');
  creditChip(t, 21.0, 24.0, 'CLIP · AI-GENERATED · ILLUSTRATIVE');
  lowerThird(t, 21.3, 23.5, 'THE US GRID', 'Data centers queue for power · 2026');
  // captions (they cross cuts; they change at most every ~2.5 s)
  capLine(t, 0.0, 3.5, [{ s: 'Big Tech will spend', at: .06 }, { s: '$700B', key: true, at: .13, roll: [0, 700, .13, .6, money] }], 'on AI data centers this year', { subAt: .5 });
  capLine(t, 5.5, 8.5, [{ s: 'But it can’t switch on', at: 5.56 }, { s: 'without this', key: true, at: 6.2 }], 'One machine sits between the grid and the chips');
  capLine(t, 8.6, 11.0, [{ s: 'So how long', at: 8.7 }, { s: 'is the wait?', key: true, at: 9.2 }]);
  capLine(t, 11.0, 14.5, [{ s: 'The average wait:', at: 11.05 }, { s: '128 weeks', key: true, at: 11.5, roll: [0, 128, 11.5, 12.1, wks] }], 'Almost two and a half years');
  capLine(t, 14.5, 18.0, [{ s: 'For the biggest units:', at: 14.55 }, { s: '160+ weeks', key: true, at: 15.4 }], 'Step-up transformers that connect power plants to the grid');
  capLine(t, 18.0, 21.0, [{ s: 'And most of them are', at: 18.05 }, { s: 'imported', key: true, at: 19.0 }], '~80% of US power-transformer supply');
  capLine(t, 21.0, 23.5, [{ s: 'The grid can’t', at: 21.1 }, { s: 'keep up', key: true, at: 21.6 }], 'Every new AI campus needs one');
  capLine(t, 24.0, 25.5, [{ s: 'The $700B AI boom', at: 24.05 }], null, { scale: 1.2 });
  capLine(t, 25.5, 27.0, [{ s: 'is waiting on', at: 25.5 }, { s: 'a transformer.', key: true, at: 25.95 }], null, { scale: 1.2 });
  sting(t, 3.5, 5.5, 'THE WAITING GAME', 'AI  ·  POWER  ·  2026');
  endCard(t, 27.0, 30.0, { title: 'The Waiting Game', kind: 'BYTESPLAINED  ·  CAPTION NEWS FORMAT', sources: ['Capex: Big Tech guidance, as reported, 2026', 'Lead times: Wood Mackenzie, 2025 · Reuters, Jul 2026', 'Imports: Wood Mackenzie, 2025', 'Clip: AI-generated, illustrative · 3D scenes not to scale'] });
  dipBlack(t, 29.4, 30);
}
window.render = async t => { setCamera(t); setState(t); renderer.shadowMap.needsUpdate = true; post.composer.render(); overlay(t, await clipIm(t)); };
window.TEXTS = () => [];
Promise.all(loads).then(() => { window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
