// BUILDER.AI · ACT 6 "The investigations" (110 s) — CALM, red-glass theme: white and grey, violet for "alleged"; no stings on names, no portraits. Cues from words.json.
// Facts as narrated: before the collapse, SDNY prosecutors demanded financial statements, accounting policies and a customer list; lawyers told staff to preserve everything;
// Oct 2025 (Bloomberg) the former finance chief was subpoenaed for a grand jury, incl. communications with auditors, citing possible wire fraud, securities fraud, conspiracy;
// a subpoena is a demand for information, not an accusation; no public US charges found; Duggal denies wrongdoing; Apr 2026 India's ED filed a complaint in a Videocon money-laundering case naming Duggal an alleged key beneficiary; he denies; before an Indian court.
window.ASSETS = [];
{{HEAD}}
{{GEOM}}
{{GUTIL}}
const DUR = 109.9; window.DUR = DUR;
{{C2D}}
{{RG}}
{{CN}}
{{BLD}}
const root = new THREE.Group(); scene.add(root);
const CL = { r5: { dir: 'r5', n: 236 } };
let Q = {};
function cues() {
  Q = { welcome: T('welcome'), weeks: T('weeks'), pros: T('prosecutors'), dem: T('demanded'), fin: T('financial'), pol: T('policies'), list: T('list'), law: T('lawyers'), pres: T('preserve'), then: T('then'), oct: T('october'), sub: T('subpoenaed'), jury: T('jury'), comm: T('communications'), aud: T('auditors'),
    subp: T('subpoena'), wire: T('wire'), sec: T('securities'), cons: T('conspiracy'), clear: T('clear'), what: T('what', 1), demand: T('demand'), accus: T('accusation'), asof: T('as'), nochg: T('charges'), denied: T('denied'), wrong: T('wrongdoing', 1),
    more: T('more'), sepa: T('separate'), apr: T('april'), crimes: T('crimes'), filed: T('filed'), vid: T('videocon'), name: T('naming'), benef: T('beneficiary'), denies: T('denies'), court: T('court'), where: T('where'), courts: T('courts'), years: T('years'), evid: T('evidence', 1), answer: T('answer'), ord: T('ordinary'), dang: T('dangerous'), boom: T('boom'), than: T('than', 1), hum: T('humans') };
}
// a glass page with items; a highlighter sweeps each item on its cue
function page(t, a0, a1, o) {
  const a = env(t, a0, a1, .45, .5); if (a <= 0) return; const k = eo(seg(t, a0, a0 + .6)), x = o.x ?? 820, y = o.y ?? 190, w = o.w ?? 1010, h = o.h ?? 640 + (o.extra || 0);
  g.save(); g.translate((1 - k) * 90, 0); glass(x, y, w, h, a, { r: 22 }); g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(x + 60, y + 58, 34, 3); g.globalAlpha = 1;
  kicker(o.head, x + 108, y + 68, a, RED2, { px: 18, ls: 5 }); txt(o.title, x + 60, y + 160, BOLD(56), '#f4f5f6', a, { ls: -1 });
  o.items.forEach((it, i) => { const yy = y + 250 + i * 92, hk = eo(seg(t, it.at, it.at + .55)), st = ss(seg(t, it.at - .4, it.at - .1)); g.save(); g.font = F.med(34); const tw = g.measureText(it.text).width; g.restore();
    g.save(); g.globalAlpha = a * (.3 + .7 * st); g.fillStyle = 'rgba(255,255,255,.05)'; rr(x + 56, yy - 44, w - 112, 70, 10); g.fill(); g.restore();
    if (hk > 0) { g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(143,131,240,.38)'; g.fillRect(x + 60, yy - 40, (tw + 20) * hk, 60); g.restore(); } txt(it.text, x + 70, yy, F.med(34), '#eef1f4', a * (.4 + .6 * st), {}); });
  if (o.foot) txt(o.foot, x + 60, y + h - 38, F.mono(18), MUTED, a, { ls: 1 }); g.restore();
}
function tileChain(t) {
  const items = ['Pitch', 'Funding', 'Revenue gap', 'Loan', 'Review', 'Cash sweep', 'Insolvency', 'Investigations'], t0 = Q.evid + .6, t1 = Q.ord - .4, step = (t1 - t0) / items.length, a = env(t, Q.evid - .3, Q.ord - .2, .5, .5); if (a <= 0) return;
  items.forEach((s, i) => { const col = i % 4, row = Math.floor(i / 4), x = 150 + col * 430, y = 400 + row * 230, k = eo(seg(t, t0 + i * step - .2, t0 + i * step + .3)), lit = ss(seg(t, t0 + i * step, t0 + i * step + .3)) * (1 - .55 * ss(seg(t, t0 + (i + 1.4) * step, t0 + (i + 2) * step)));
    g.save(); g.globalAlpha = a * k; glass(x, y, 360, 150, 1, { r: 18, edge: lit > .2 ? 'rgba(233,162,59,.75)' : EDGE, glow: lit > .2 ? 'rgba(233,162,59,.4)' : 'rgba(70,100,255,.3)' }); g.restore();
    txt('0' + (i + 1), x + 30, y + 52, F.mono(22), RED2, a * k, { ls: 2 }); txt(s, x + 30, y + 112, BOLD(i === 7 ? 36 : 40), '#f4f5f6', a * k, { ls: -1 });
    if (col < 3) { g.save(); g.globalAlpha = a * k; g.strokeStyle = 'rgba(220,226,235,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + 372, y + 75); g.lineTo(x + 418, y + 75); g.lineTo(x + 404, y + 62); g.moveTo(x + 418, y + 75); g.lineTo(x + 404, y + 88); g.stroke(); g.restore(); } });
}
async function flat(t) {
  flatBg(1);
  const indiaA = Q.sepa - .5, indiaB = Q.where - .3; if (t > indiaA - .6 && t < indiaB + .8) videoBg(t, indiaA, indiaB + .3, await frameAt(CL.r5, t, indiaA), { dim: .6, push: .05 });
  // 1 · documents demanded
  textBeat(t, Q.welcome, Q.weeks - .4, 'WELCOME BACK', ['The investigations.'], { red: [0], px: 110, at: [.2] });
  kicker('IN THE WEEKS BEFORE THE COLLAPSE', 96, 330, env(t, Q.weeks - .2, Q.then - .4, .4, .5), RED2, { px: 22, ls: 6 }); txt('Federal prosecutors', 96, 430, BOLD(56), '#f6f7f9', env(t, Q.pros - .2, Q.then - .4, .4, .5), { ls: -1, shadow: 14 }); txt('in Manhattan demanded', 96, 500, BOLD(56), '#f6f7f9', env(t, Q.dem - .8, Q.then - .4, .4, .5), { ls: -1, shadow: 14 }); txt('documents.', 96, 570, BOLD(56), RED2, env(t, Q.dem - .1, Q.then - .4, .4, .5), { ls: -1, shadow: 14 });
  txt('US Attorney’s Office · Southern District of New York', 96, 650, F.mono(22), MUTED, env(t, T('southern') - .3, Q.then - .4, .4, .5), { ls: 1 });
  page(t, Q.dem - .4, Q.then - .3, { x: 960, w: 870, head: 'WEEKS BEFORE THE COLLAPSE · SDNY', title: 'Documents demanded', items: [{ text: 'Financial statements', at: Q.fin }, { text: 'Accounting policies', at: Q.pol - .3 }, { text: 'A list of its customers', at: Q.list }], extra: -100, foot: 'GENERATED PAGE · SUMMARY OF BLOOMBERG LAW REPORTING' });
  chipAt(t, Q.law - .3, Q.then - .3, 96, 740, 700, 'Preserve everything', 'THE COMPANY’S LAWYERS TOLD STAFF', null, { dx: -60 });
  // 2 · the subpoena
  textBeat(t, Q.then - .2, Q.oct + 3.6, 'OCTOBER 2025', ['Bloomberg reports:'], { red: [0], px: 80, at: [.3] });
  page(t, Q.sub - .5, Q.subp - .3, { head: 'OCTOBER 2025 · BLOOMBERG · AS REPORTED', title: 'Grand jury subpoena', items: [{ text: 'To: the former finance chief', at: Q.sub }, { text: 'Evidence to a grand jury', at: Q.jury - .3 }, { text: 'His communications with the auditors', at: Q.comm }], foot: 'GENERATED PAGE · SUMMARY OF BLOOMBERG REPORTING, OCT 2025' });
  const lw = env(t, Q.subp, Q.clear - .3, .4, .4); if (lw > 0) { txt('The subpoena referred to possible violations of laws on:', 96, 600, F.med(30), MUTED, lw, {}); [['wire fraud', Q.wire], ['securities fraud', Q.sec], ['conspiracy', Q.cons]].forEach(([s, c], i) => txt(s, 96, 680 + i * 70, BOLD(52), '#f4f5f6', lw * ss(seg(t, c - .1, c + .3)), { ls: -1 })); txt('Cited in the subpoena · not findings', 96, 910, F.mono(20), MUTED, lw, { ls: 2 }); }
  // 3 · what it means: investigation is not charges
  kicker('LET’S BE VERY CLEAR', W / 2, 190, env(t, Q.clear - .2, Q.what - .2, .3, .3), RED2, { center: true, px: 26, ls: 10 });
  { const a = env(t, Q.accus - .2, Q.more - .6, .5, .6); if (a > 0) { const k = eo(seg(t, Q.accus - .2, Q.accus + .4)), w = 1240, x = W / 2 - w / 2, y = 190 + (1 - k) * 30; glass(x, y, w, 210, a, { r: 22 }); txt('Investigation', x + 70, y + 140, BOLD(96), '#f6f7f9', a, { ls: -2 }); txt('≠ charges', x + 70 + width('Investigation ', BOLD(96), -2), y + 140, BOLD(96), RED2, a, { ls: -2 }); } }
  listRows(t, W / 2 - 560, 460, 1120, [{ t0: Q.what, text: 'What is a subpoena?', col: VIOLET2, px: 38 }, { t0: Q.demand - .2, text: 'A demand for information', col: '#aab2be', px: 38 }, { t0: Q.accus - .1, text: 'Not an accusation against any specific person', col: RED2, px: 38 }], Q.asof - .3, { gap: 120, h: 96 });
  // 4 · status
  chipAt(t, Q.asof - .2, Q.more - .6, 96, 540, 880, 'No public US charges found', 'AS OF THIS VIDEO · CONNECTED TO BUILDER.AI', null, { dx: -60, h: 150 }); chipAt(t, Q.denied - 1.8, Q.more - .6, W - 96 - 700, 540, 700, 'Sachin Dev Duggal denies wrongdoing', 'AS REPORTED', null, { dx: 60, h: 150 });
  // 5 · India: a separate thread
  kicker('ONE MORE THREAD', W / 2, 190, env(t, Q.more - .2, Q.apr - .3, .4, .4), RED2, { center: true, px: 26, ls: 10 }); txt('separate from Builder.ai’s books.', W / 2, 290, BOLD(72), '#f6f7f9', env(t, Q.sepa - .2, Q.apr - .3, .4, .4), { center: true, ls: -2, shadow: 18 });
  { const a = env(t, Q.apr - .3, Q.where - .4, .5, .5); if (a > 0) { const lx = 420, rx = 1500, y = 780, arc = eio(seg(t, Q.filed - .2, Q.filed + 1.6)); g.save(); g.globalAlpha = a;
      [[lx, 'LONDON', 'BUILDER.AI'], [rx, 'NEW DELHI', 'THE COMPLAINT']].forEach(([x, n, s], i) => { g.strokeStyle = i ? VIOLET2 : '#eef1f4'; g.lineWidth = 5; g.shadowColor = i ? VIOLET2 : '#fff'; g.shadowBlur = 16; g.beginPath(); g.ellipse(x, y, 90, 34, 0, 0, 7); g.stroke(); g.shadowBlur = 0; });
      g.strokeStyle = VIOLET2; g.lineWidth = 6; g.setLineDash([16, 14]); g.beginPath(); g.moveTo(lx + 60, y - 20); g.quadraticCurveTo((lx + rx) / 2, y - 330 * arc, lx + 60 + (rx - lx - 120) * arc, y - 20 - 0 * arc); g.stroke(); g.setLineDash([]); g.restore();
      txt('LONDON', lx, y + 80, SEMI(24), '#eef1f4', a, { center: true, ls: 6 }); txt('NEW DELHI', rx, y + 80, SEMI(24), VIOLET2, a, { center: true, ls: 6 }); } }
  listRows(t, 96, 360, 940, [{ t0: Q.apr - .1, text: 'April 2026 · India’s Enforcement Directorate', col: VIOLET2, px: 32, tag: 'FINANCIAL CRIMES AGENCY' }, { t0: Q.filed, text: 'Files a complaint', col: VIOLET2, px: 36, tag: 'LONG-RUNNING MONEY-LAUNDERING CASE' }, { t0: Q.vid - .2, text: 'Linked to the Videocon group', col: VIOLET2, px: 34, tag: 'COLLAPSED ELECTRONICS GROUP' }], Q.name - .4, { gap: 130, h: 112 });
  chipAt(t, Q.name - .3, Q.denies - .3, 96, 360, 940, 'Names Duggal as an alleged key beneficiary', 'OF FUNDS FROM MORE THAN A DECADE AGO · ALLEGED', null, { dx: -60, h: 160 }); pill('ALLEGED', 1220, 470, env(t, Q.benef, Q.where - .4, .2, .3), { col: VIOLET2, px: 40, rot: -4 });
  chipAt(t, Q.denies - .2, Q.where - .4, 96, 560, 940, 'He denies wrongdoing', 'THE CASE IS BEFORE AN INDIAN COURT', null, { dx: -60, h: 150 });
  // 6 · where does that leave the case
  textBeat(t, Q.where - .2, Q.evid - .6, 'SO WHERE DOES THAT LEAVE THE CASE?', ['The courts haven’t ruled.', 'The investigations may take years.'], { red: [1], px: 70, at: [Q.courts - Q.where + .1, Q.years - Q.where - 1.6] });
  kicker('BUT THE EVIDENCE WE ALREADY HAVE TELLS US WHAT KILLED THIS COMPANY', W / 2, 250, env(t, Q.evid - .3, Q.ord - .4, .4, .4), RED2, { center: true, px: 20, ls: 6 }); tileChain(t);
  textBeat(t, Q.ord - .2, 109.2, 'THE ANSWER IS', ['far more ordinary…', '…and far more dangerous for the whole AI boom'], { red: [1], px: 64, at: [.2, Q.dang - Q.ord - .6] }); dimmer(t, Q.ord - .3, 109.2, .5);
  txt('than a chatbot run by humans.', W / 2, 700, BOLD(60), '#f6f7f9', env(t, Q.than - .1, 109.3, .3, .3), { center: true, ls: -1, shadow: 14 });
}
window.render = async t => { g.clearRect(0, 0, W, H); renderer.setClearColor('#050607'); renderer.clear(); await flat(t); idLabel(t, 'ALLEGATIONS DENIED · INVESTIGATION IS NOT A CHARGE'); dipBlack(t, 109.2, 109.9); };
window.TEXTS = () => [];
Promise.all(loads).then(() => { cues(); window.render(QS.has('t') ? +QS.get('t') : 0); window.READY = true; });
