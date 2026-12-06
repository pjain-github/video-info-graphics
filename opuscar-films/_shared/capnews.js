// ================================================================ CAPTION NEWS kit (red-glass version)
// Captions-first news that reads with the sound off, borrowed as grammar from the Opuscar "Caption News" style and
// rebuilt in our theme: red keyword blocks (red = text), white bold type, our 3D block world as the "footage" (animated in the meaning colours).
// Grammar: one caption line at a time, slammed in chunks, one keyword on a red block, a smaller context line under it;
// a channel bug top-left, a source tag under it whenever a number is on screen, a credit chip top-right on clips;
// hard cuts on a 120 BPM half-beat grid (every cut at a multiple of 0.5 s); a hook number within 0.15 s; rolling counters;
// a freeze frame (flash, punch, grey, brackets, timecode); a document with a highlighter; split screen; punch-in with a
// circle callout; lower third for place/date only; a verdict; an end card with every source.
// Needs HEAD, C2D, RG.
const CN = { x: 120, y: 948, sy: 1012, px: 92, gap: 22 };
const BLK = BOLD;   // captions use the theme's headline weight (800): one font family, one red, one glass
// gradients that keep the type readable over any shot
function capGrads(a = 1, top = true) {
  g.save(); g.globalAlpha = a; let gr = g.createLinearGradient(0, 560, 0, H); gr.addColorStop(0, 'rgba(4,5,8,0)'); gr.addColorStop(1, 'rgba(4,5,8,.84)'); g.fillStyle = gr; g.fillRect(0, 560, W, H - 560);
  gr = g.createRadialGradient(0, H, 40, 0, H, 900); gr.addColorStop(0, 'rgba(4,5,8,.55)'); gr.addColorStop(1, 'rgba(4,5,8,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  if (top) { gr = g.createLinearGradient(0, 0, 0, 200); gr.addColorStop(0, 'rgba(4,5,8,.55)'); gr.addColorStop(1, 'rgba(4,5,8,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, 200); }
  g.restore();
}
// channel bug: red block with the channel, dark block with the topic
function capBug(a, chan, topic) {
  if (a <= 0) return; const k = eo(Math.min(1, a)); g.save(); g.globalAlpha = a; g.translate((1 - k) * -40, 0);
  const cw = width(chan, BLK(24), 1) + 28, tw = width(topic, SEMI(20), 4) + 30; g.fillStyle = RED2; g.fillRect(96, 52, cw, 46); g.fillStyle = 'rgba(10,11,14,.82)'; g.fillRect(96 + cw, 52, tw, 46);
  g.restore(); txt(chan, 110, 84, BLK(24), '#fff', a, { ls: 1 }); txt(topic, 96 + cw + 15, 83, SEMI(20), '#f4f5f6', a, { ls: 4 });
}
// source tag under the bug: slides in 0.2 s
function sourceTag(t, a0, a1, label) {
  const a = env(t, a0, a1, .2, .2); if (a <= 0) return; const k = eo(seg(t, a0, a0 + .2)), x = 96 - (1 - k) * 60;
  const lw = width(label, F.med(21), .5) + 26; g.save(); g.globalAlpha = a; g.fillStyle = '#f4f5f6'; g.fillRect(x, 108, 112, 36); g.fillStyle = 'rgba(10,11,14,.86)'; g.fillRect(x + 112, 108, lw, 36); g.restore();
  txt('SOURCE', x + 12, 133, BLK(17), '#0b0c10', a, { ls: 2 }); txt(label, x + 112 + 13, 133, F.med(21), '#f4f5f6', a, { ls: .5 });
}
// credit chip top-right (clips, photos)
function creditChip(t, a0, a1, text) { const a = env(t, a0, a1, .15, .15); if (a <= 0) return; const w = width(text, F.mono(19), 1) + 28; g.save(); g.globalAlpha = a * .55; g.fillStyle = '#000'; g.fillRect(W - 96 - w, 52, w, 38); g.restore(); txt(text, W - 96 - 14, 78, F.mono(19), '#f4f5f6', a, { right: true, ls: 1 }); }
// one caption line. chunks: [{s, at, key, roll: [from, to, t0, t1, fmt]}]; each chunk slams in at its time; keyword on a red block
function capLine(t, a0, a1, chunks, sub, o = {}) {
  const out = a1 - .001; if (t < a0 || t > out) return; const px = o.px || CN.px, sc = o.scale || 1, P = px * sc, y = o.y || CN.y;
  let x = CN.x; g.save();
  for (const c of chunks) {
    const at = c.at ?? a0; if (t < at) break; const k = seg(t, at, at + .12), s1 = lerp(1.18, 1, eo(k));
    let s = c.s; if (c.roll) { const [f0, f1, r0, r1, fmt] = c.roll; s = fmt(lerp(f0, f1, eo(seg(t, r0, r1)))); }
    const sw = width(c.s.replace(/./g, m => m), BLK(P), -1), rw = Math.max(sw, width(s, BLK(P), -1));
    g.save(); g.translate(x, y - P * .35); g.scale(s1, s1); g.translate(-x, -(y - P * .35));
    if (c.key) { g.fillStyle = RED2; g.fillRect(x - 14, y - P * .86, rw + 28, P * 1.08); }
    g.font = BLK(P); g.letterSpacing = '-1px'; g.fillStyle = '#fff'; g.shadowColor = c.key ? 'transparent' : 'rgba(0,0,0,.55)'; g.shadowBlur = c.key ? 0 : 16; g.fillText(s, x, y); g.restore();
    x += rw + (c.key ? 28 : 0) + CN.gap;
  }
  g.restore();
  if (sub) { const st = o.subAt ?? (chunks[0].at ?? a0) + .25; txt(sub, CN.x, (o.sy || CN.sy), F.med(38), '#f1f2f4', ss(seg(t, st, st + .15)), { shadow: 12 }); }
}
// lower third: place, date or speaker only
function lowerThird(t, a0, a1, label, line) { const a = env(t, a0, a1, .2, .2); if (a <= 0) return; const k = eo(seg(t, a0, a0 + .3)), lw = width(label, BLK(28), 2) + 36;
  g.save(); g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(120, 742, lw * k, 52); g.fillStyle = 'rgba(10,11,14,.84)'; g.fillRect(120, 794, (width(line, F.med(28)) + 36) * k, 44); g.restore();
  txt(label, 138, 778, BLK(28), '#fff', a * k, { ls: 2 }); txt(line, 138, 825, F.med(28), '#f4f5f6', a * k); }
// title sting: a red ruled page wipes in, the title slams, the page wipes off left (the title then lives on as the bug)
function sting(t, a0, a1, title, dateline) {
  if (t < a0 || t > a1) return; const kin = eo(seg(t, a0, a0 + .2)), kout = eio(seg(t, a1 - .32, a1)), x0 = W * (1 - kin) - W * kout;
  g.save(); g.fillStyle = RED2; g.fillRect(x0, 0, W, H); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2;
  for (let i = 0; i < 14; i++) { const y = 120 + i * 66, kk = eo(seg(t, a0 + .12 + i * .015, a0 + .4 + i * .015)); g.beginPath(); g.moveTo(x0 + 80, y); g.lineTo(x0 + 80 + (W - 160) * kk, y); g.stroke(); }
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.moveTo(x0 + 150, 0); g.lineTo(x0 + 150, H); g.moveTo(x0 + 158, 0); g.lineTo(x0 + 158, H); g.stroke(); g.restore();
  const ks = seg(t, a0 + .18, a0 + .3); if (ks > 0) { g.save(); g.translate(x0 + 230, 600); g.scale(lerp(1.25, 1, eo(ks)), lerp(1.25, 1, eo(ks))); g.font = BLK(170); g.letterSpacing = '-4px'; g.fillStyle = '#fff'; g.globalAlpha = ks; g.fillText(title, 0, 0); g.restore(); }
  txt(dateline, x0 + 236, 680, SEMI(34), '#0b0c10', ss(seg(t, a0 + .5, a0 + .65)), { ls: 8 });
}
// freeze frame: white flash, brackets, timecode (the film greys the 3D with CSS and punches its camera)
function freezeFx(t, a0, a1, tc) {
  if (t < a0 || t > a1) return; const fl = 1 - seg(t, a0, a0 + .08); if (fl > 0) { g.save(); g.globalAlpha = fl; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.restore(); }
  const a = ss(seg(t, a0 + .05, a0 + .2)) * (1 - ss(seg(t, a1 - .1, a1))); g.save(); g.globalAlpha = a; g.strokeStyle = '#fff'; g.lineWidth = 5; const L = 70, x0 = 260, y0 = 170, x1 = W - 260, y1 = 780;
  for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * L, y); g.lineTo(x, y); g.lineTo(x, y + dy * L); g.stroke(); }
  g.fillStyle = RED2; g.beginPath(); g.arc(x1 - 230, y0 + 52, 10, 0, 7); g.fill(); g.restore();
  txt(tc, x1 - 210, y0 + 62, F.mono(30), '#fff', a, { ls: 2 });
}
// a document page in red glass: right of centre, bleeding off the right edge; a red highlighter sweeps the key sentence
function docPage(t, a0, a1, o) {
  const a = env(t, a0, a1, .15, .2); if (a <= 0) return; const k = eo(seg(t, a0, a0 + .18)), x = 620 + (1 - k) * 160, y = 150, w = W - 620 + 60, h = 700;
  glass(x, y, w, h, a, { r: 22 }); g.save(); g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(x + 70, y + 62, 34, 3); g.restore();
  kicker(o.head.toUpperCase(), x + 118, y + 72, a, RED2, { px: 18, ls: 5 });
  txt(o.title, x + 70, y + 160, BOLD(54), '#f4f5f6', a, { ls: -1 });
  const lh = 56; let yy = y + 250; const hk = eo(seg(t, o.hlAt, o.hlAt + .5));
  o.lines.forEach((l, i) => { if (l === null) { g.save(); g.globalAlpha = a * .1; g.fillStyle = '#fff'; g.fillRect(x + 70, yy - 22, w - 300 - (i % 3) * 120, 16); g.restore(); }
    else { g.save(); g.font = F.med(36); const lw = g.measureText(l).width; g.restore(); if (i === o.hlLine) { g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,59,74,.38)'; g.fillRect(x + 64, yy - 38, (lw + 12) * hk, 50); g.restore(); } txt(l, x + 70, yy, F.med(36), '#f4f5f6', a); } yy += lh; });
  txt(o.foot, x + 70, y + h - 40, F.mono(18), MUTED, a, { ls: 1 });
}
// circle callout on a projected point, with a leader and a label
function callout(t, a0, a1, p, r, label) { const a = env(t, a0, a1, .15, .2); if (a <= 0 || !p) return; const k = eo(seg(t, a0, a0 + .35));
  g.save(); g.globalAlpha = a; g.strokeStyle = RED2; g.lineWidth = 6; g.shadowColor = RED2; g.shadowBlur = 14; g.beginPath(); g.arc(p[0], p[1], r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.stroke();
  g.shadowBlur = 0; g.lineWidth = 3; g.beginPath(); g.moveTo(p[0] + r * .7, p[1] - r * .7); g.lineTo(p[0] + r * .7 + 90 * k, p[1] - r * .7 - 90 * k); g.stroke(); g.restore();
  txt(label, p[0] + r * .7 + 100, p[1] - r * .7 - 96, BLK(36), '#fff', a * ss(seg(t, a0 + .25, a0 + .4)), { shadow: 14 }); }
// split-screen divider dropping from the top
function splitDivider(t, a0, a1) { const a = env(t, a0, a1, .05, .2); if (a <= 0) return; const k = eo(seg(t, a0, a0 + .3)); g.save(); g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(W / 2 - 3, 0, 6, H * k); g.restore(); }
// end card: title, rule, format line, sources
function endCard(t, a0, a1, o) { const a = env(t, a0, a1, .3, .01); if (a <= 0) return; g.save(); g.globalAlpha = a * .86; g.fillStyle = '#05060a'; g.fillRect(0, 0, W, H); g.restore();
  txt(o.title, W / 2, 400, BLK(130), '#fff', a, { center: true, ls: -3 }); g.save(); g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(W / 2 - 120, 450, 240, 5); g.restore();
  txt(o.kind, W / 2, 520, SEMI(26), RED2, a, { center: true, ls: 8 }); o.sources.forEach((s, i) => txt(s, W / 2, 620 + i * 40, F.mono(22), 'rgba(225,230,236,.78)', a, { center: true, ls: .5 })); }
