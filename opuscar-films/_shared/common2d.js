// ---------------------------------------------------------------- 2D layer: documentary readouts, pins, identity label
const g = document.getElementById('ov').getContext('2d');
const FN = '"Helvetica Neue", Helvetica, Arial, sans-serif', MN = '"SF Mono", Menlo, Consolas, monospace';
const F = { thin: px => `200 ${px}px ${FN}`, light: px => `300 ${px}px ${FN}`, med: px => `500 ${px}px ${FN}`, mono: px => `400 ${px}px ${MN}` };
const INKC = '#201300';
const AMBER = '#ffa13d', CYAN = '#19d3f3', CORAL = '#ff6a82', CREAM = '#f4f5f6', RED = '#ff4d3d';
const projP = p => { const v = new THREE.Vector3(p[0] * S, p[1] * S, p[2] * S).project(camera); return v.z < 1 ? [(v.x * .5 + .5) * W, (-v.y * .5 + .5) * H] : null; };
const fmt = n => Math.round(n).toLocaleString('en-US');
const env = (t, a, b, fi = .3, fo = .25) => Math.min(eo(seg(t, a, a + fi)), 1 - ss(seg(t, b - fo, b)));
function txt(s, x, y, font, col, a = 1, o = {}) {
  if (a <= .001) return 0; g.save(); g.globalAlpha = a; g.font = font; g.fillStyle = col; g.textBaseline = 'alphabetic'; if (o.ls) g.letterSpacing = o.ls + 'px';
  if (o.shadow) { g.shadowColor = 'rgba(0,0,0,.65)'; g.shadowBlur = o.shadow; }
  const w = g.measureText(s).width, xx = o.right ? x - w : o.center ? x - w / 2 : x; g.fillText(s, xx, y); g.restore(); return w;
}
const width = (s, font, ls = 0) => { g.save(); g.font = font; g.letterSpacing = ls + 'px'; const w = g.measureText(s).width; g.restore(); return w; };
const LAY = { left: [-.2, 0], right: [.2, 0], top: [0, -.17], center: [0, -.2] };     // model offsets (fractions of the view) that keep the animation clear of the text
function buildOff(READ) {
  const rs = [...READ].sort((a, b) => a[0] - b[0]); let prev = LAY[rs[0][2]], lastT = 0; const keys = [[0, [...prev]]];
  rs.forEach(([t0, , pos]) => { const nv = LAY[pos]; if (nv[0] === prev[0] && nv[1] === prev[1]) return; const ta = Math.max(lastT + .05, t0 - .7), tb = Math.max(ta + .05, t0 + .3); keys.push([ta, [...prev]], [tb, [...nv]]); prev = nv; lastT = tb; });
  keys.push([lastT + 500, [...prev]]); return track(keys);
}
function scrim(a, pos = 'left') { if (a <= 0) return; const c = { left: [330, 560, 700], right: [W - 330, 560, 700], top: [W / 2, 300, 820], center: [W / 2, 520, 900] }[pos]; const gr = g.createRadialGradient(c[0], c[1], 40, c[0], c[1], c[2]); gr.addColorStop(0, `rgba(4,5,8,${.62 * a})`); gr.addColorStop(.55, `rgba(4,5,8,${.34 * a})`); gr.addColorStop(1, 'rgba(4,5,8,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function wrapLines(text, font, maxW) { g.save(); g.font = font; const out = []; let cur = ''; for (const w of text.split(' ')) { const tryL = cur ? cur + ' ' + w : w; if (g.measureText(tryL).width > maxW && cur) { out.push(cur); cur = w; } else cur = tryL; } if (cur) out.push(cur); g.restore(); return out; }
// readout: index + name, one figure (+unit), one label, one source line. It sits left, right, top-centre or centre, and settles in 0.35 s.
function readout(t, t0, t1, pos, o) {
  if (o.noText) return 0; const a = env(t, t0, t1); if (a <= 0) return a; const k = eo(seg(t, t0, t0 + .35));
  const ax = pos === 'left' ? 96 : pos === 'right' ? W - 96 : W / 2, Y = (pos === 'top' ? 300 : pos === 'center' ? 520 : 560) + (1 - k) * 26 * (pos === 'top' ? -1 : 1);
  const al = pos === 'left' ? {} : pos === 'right' ? { right: true } : { center: true };
  const big = typeof o.big === 'function' ? o.big(t) : o.big;
  const bw = 46 * k + 2; g.save(); g.globalAlpha = a; g.fillStyle = o.col; g.fillRect(pos === 'left' ? ax : pos === 'right' ? ax - bw : ax - bw / 2, Y - 122, bw, 2); g.restore();
  const iw = width(o.idx, F.mono(20), 2), nw = o.name ? width(o.name, F.med(24), 3) : 0, tw = iw + (nw ? 24 + nw : 0), sx = pos === 'left' ? ax : pos === 'right' ? ax - tw : ax - tw / 2;
  txt(o.idx, sx, Y - 136, F.mono(20), 'rgba(235,238,242,.72)', a, { ls: 2 }); if (o.name) txt(o.name, sx + iw + 24, Y - 135, F.med(24), '#eef1f4', a, { ls: 3 });
  const mw = pos === 'top' || pos === 'center' ? 900 : 560;
  if (big !== undefined) {
    const bpx = o.bigPx || (pos === 'center' ? 170 : 128), bwid = width(big, F.thin(bpx)), uw = o.unit ? width(o.unit, F.thin(60)) + 8 : 0, tot = bwid + uw;
    const bx = pos === 'left' ? ax - 6 : pos === 'right' ? ax - tot : ax - tot / 2;
    txt(big, bx, Y + 4, F.thin(bpx), '#ff3b4a', a, { shadow: 18 }); if (o.unit) txt(o.unit, bx + bwid + 8, Y + 4, F.thin(60), '#ff3b4a', a, { shadow: 12 });
    let yy = Y + 54 + (bpx > 128 ? 34 : 0); if (o.label) wrapLines(o.label, F.med(32), mw).forEach(l => { txt(l, ax, yy, F.med(32), CREAM, a, { shadow: 10, ...al }); yy += 40; });
    const nt = typeof o.note === 'function' ? o.note(t) : o.note; if (nt) wrapLines(nt, F.light(o.note && typeof o.note === 'function' && t >= 43 ? 26 : 21), mw).forEach(l => { txt(l, ax, yy + 4, F.light(typeof o.note === 'function' && t >= 43 ? 26 : 21), typeof o.note === 'function' && t >= 43 ? '#ffb4a8' : 'rgba(225,230,236,.78)', a, { ls: 1, ...al }); yy += 34; });
  } else {
    const L = o.lines || []; L.forEach((l, i) => { const st = t0 + (o.at ? o.at[i] : i * .12); txt(l, ax - (pos === 'left' ? 3 : 0), Y + 6 + i * 78, F.light(70), '#fff', a * eo(seg(t, st, st + .35)), { shadow: 16, ...al }); });
    if (o.note) txt(o.note, ax, Y + 6 + L.length * 78 + 14, F.light(21), 'rgba(225,230,236,.78)', a, { ls: 1, ...al });
  }
  return a;
}
// pin: a hairline from a point on the model up to a tag on a dark plate
function pin(t, t0, t1, p, o) {
  const a = env(t, t0, t1, .25, .25); if (a <= 0 || !p) return; const [x, y] = p, left = !!o.left;
  let w = width(o.text, F.med(30)); if (o.sub) w = Math.max(w, width(o.sub, F.med(22)));
  let x2 = x + (o.dx || 0), y2 = y - (o.len || 110) * eo(seg(t, t0, t0 + .35));
  const MX0 = 70, MX1 = W - 70, MY0 = 150, MY1 = H - 110;                      // safe area: tags never leave the frame or sit on the identity label
  let lx = left ? x2 - 12 : x2 + 12; const rx = () => (left ? lx - w - 10 : lx - 10);
  if (rx() < MX0) { x2 += MX0 - rx(); lx = left ? x2 - 12 : x2 + 12; } if (rx() + w + 20 > MX1) { x2 -= rx() + w + 20 - MX1; lx = left ? x2 - 12 : x2 + 12; }
  y2 = Math.min(MY1 - 50, Math.max(MY0 + 30, y2));
  g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
  g.strokeStyle = o.col || '#fff'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); g.fillStyle = o.col || '#fff'; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); g.restore();
  const ta = a * seg(t, t0 + .12, t0 + .32);
  g.save(); g.globalAlpha = ta * .7; g.fillStyle = '#05060a'; g.fillRect(rx(), y2 - 26, w + 20, o.sub ? 70 : 42); g.restore();
  txt(o.text, lx, y2 + 6, F.med(30), '#fff', ta, { shadow: 8, right: left }); if (o.sub) txt(o.sub, lx, y2 + 38, F.med(22), 'rgba(240,242,245,.88)', ta, { shadow: 8, right: left });
}
const IMGS = {}; const loads = (window.ASSETS || ['logo.png']).map(n => new Promise(res => { const im = new Image(); im.onload = im.onerror = res; im.src = n; IMGS[n] = im; }));
const SERIF = '"Iowan Old Style", Georgia, "Times New Roman", serif';
function hlWrap(text, hl, font, x, y, maxW, lh, a) {          // wrapped text with a highlighter band behind the key phrase
  g.save(); g.font = font; const words = text.split(' '), lines = []; let cur = []; for (const w of words) { const tl = [...cur, w].join(' '); if (g.measureText(tl).width > maxW && cur.length) { lines.push(cur); cur = [w]; } else cur.push(w); } if (cur.length) lines.push(cur);
  const hw = hl.split(' '); const flat = words.join(' '); const start = flat.indexOf(hl); let pos = 0;
  lines.forEach((ln, i) => { let xx = x; ln.forEach((w, k) => { const idx = pos; const inHl = start >= 0 && idx >= start && idx + w.length <= start + hl.length; const ww = g.measureText(w + ' ').width;
    if (inHl) { g.fillStyle = `rgba(255,214,10,${.34 * a})`; g.fillRect(xx - 3, y + i * lh - lh * .78, ww + 1, lh * .98); } xx += ww; pos += w.length + 1; }); xx = x; g.fillStyle = `rgba(244,245,246,${a})`; g.fillText(ln.join(' '), x, y + i * lh); });
  g.restore(); return lines.length;
}
// LEGACY: the serif news card of Acts 1-7. New films use newsCard() from redglass.js (the red-glass theme).
function article(t, a0, a1, x, y, w, o) {
  const a = env(t, a0, a1, .3, .3); if (a <= 0) return; g.save(); g.globalAlpha = a;
  const pad = 30; let yy = y + pad; const body = w - pad * 2;
  const hL = (() => { g.font = `700 32px ${SERIF}`; let n = 1, cur = ''; for (const wd of o.head.split(' ')) { const tl = cur ? cur + ' ' + wd : wd; if (g.measureText(tl).width > body - 12 && cur) { n++; cur = wd; } else cur = tl; } return n; })();
  const hh = 40 + hL * 40 + (o.deck ? 70 : 0) + (o.hl ? 150 : 0) + 58 + 50;
  g.fillStyle = 'rgba(12,13,16,.94)'; g.fillRect(x, y, w, hh); g.strokeStyle = '#2b2e35'; g.lineWidth = 1.5; g.strokeRect(x, y, w, hh); g.fillStyle = '#ff4d3d'; g.fillRect(x, y, 6, hh);
  g.fillStyle = '#ff4d3d'; g.font = F.mono(17); g.letterSpacing = '3px'; g.fillText(o.src.toUpperCase(), x + pad + 6, yy + 12); g.letterSpacing = '0px'; g.fillStyle = 'rgba(225,230,236,.6)'; g.font = F.mono(16); g.fillText(o.date.toUpperCase(), x + pad + 6, yy + 38); yy += 74;
  g.font = `700 32px ${SERIF}`; const n = hlWrap(o.head, o.hlHead || '', `700 32px ${SERIF}`, x + pad + 6, yy, body - 6, 40, 1); yy += n * 40 + 4;
  if (o.deck) { g.fillStyle = 'rgba(225,230,236,.78)'; g.font = `italic 400 22px ${SERIF}`; g.fillText(o.deck, x + pad + 6, yy + 4); yy += 44; }
  if (o.hl) { g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(x + pad + 6, yy - 14, body - 6, 1); const nl = hlWrap(o.hl, o.hlKey || '', `400 24px ${SERIF}`, x + pad + 6, yy + 22, body - 6, 34, 1); yy += nl * 34 + 20; }
  g.fillStyle = 'rgba(225,230,236,.5)'; g.font = F.mono(15); g.letterSpacing = '1px'; g.fillText(o.link, x + pad + 6, y + hh - 22); g.restore();
}
// anchors (world, model units)
const wA = (x, y, z) => [x, y, z];
function typed(text, t0, t1, t) { const w = text.split(' '), n = w.length; const k = Math.floor(n * seg(t, t0, t1) + .999); return w.slice(0, k).join(' '); }
function plateCard(t, a, b, x, y, wd, hh, tagText, lines, srcText, accent, tt) {
  const al = env(t, a, b, .35, .3); if (al <= 0) return; const k = eo(seg(t, a, a + .35));
  g.save(); g.globalAlpha = al; g.translate(0, (1 - k) * 24); g.fillStyle = 'rgba(8,9,12,.78)'; g.fillRect(x, y, wd, hh); g.fillStyle = accent; g.fillRect(x, y, 6, hh);
  g.fillStyle = accent; g.font = F.mono(21); g.letterSpacing = '4px'; g.fillText(tagText, x + 36, y + 48); g.letterSpacing = '0px';
  g.fillStyle = '#f4f5f6'; g.font = F.light(54); lines.forEach((l, i) => g.fillText(l, x + 36, y + 120 + i * 66));
  g.fillStyle = 'rgba(225,230,236,.7)'; g.font = F.mono(20); g.letterSpacing = '1px'; g.fillText(srcText.toUpperCase(), x + 36, y + hh - 28); g.restore();
}
function titleCard(t, a0, a1, big, sub, col) {                 // a centred title that lands on the narration, then hands over to the readout
  const a = env(t, a0, a1, .45, .55); if (a <= 0) return; const k = eo(seg(t, a0, a0 + 1.1));
  g.save(); g.globalAlpha = a * .6; g.fillStyle = '#04050a'; g.fillRect(0, 0, W, H); g.restore();
  g.save(); g.globalAlpha = a; g.font = F.thin(150); g.letterSpacing = lerp(70, 12, k) + 'px'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 24; g.fillText(big, W / 2, 520 + (1 - k) * 40); g.restore();
  g.save(); g.globalAlpha = a; g.fillStyle = col; g.fillRect(W / 2 - 90 * k, 566, 180 * k, 3); g.restore();
  txt(sub, W / 2, 636 + (1 - ss(seg(t, a0 + .7, a0 + 1.3))) * 20, F.med(40), col, a * ss(seg(t, a0 + .7, a0 + 1.3)), { center: true, ls: 14 });
}
function askCard(t, a0, a1, text, col) { const a = env(t, a0, a1, .3, .35); if (a <= 0) return; g.save(); g.globalAlpha = a * .93; g.fillStyle = '#04050a'; g.fillRect(0, 0, W, H); g.restore();
  txt(text, W / 2, 560, F.light(110), '#fff', a * eo(seg(t, a0, a0 + .6)), { center: true, shadow: 22 }); g.save(); g.globalAlpha = a; g.fillStyle = col; g.fillRect(W / 2 - 60 * eo(seg(t, a0, a0 + .6)), 612, 120 * eo(seg(t, a0, a0 + .6)), 3); g.restore(); }
// C4 clip (AI-generated, illustrative): frames pre-extracted to c4/fNNN.jpg, dissolved over the model

// generic warp (real time -> animation clock) and a frame-sequence clip player (AI / real clips, pre-extracted to JPG)
const mkWarp = A => ({ warp: t => { for (let i = 0; i < A.length - 1; i++) { const [a, oa] = A[i], [b, ob] = A[i + 1]; if (t <= b) return oa + (ob - oa) * ((t - a) / (b - a || 1)); } return A[A.length - 1][1]; },
  unwarp: o => { for (let i = 0; i < A.length - 1; i++) { const [a, oa] = A[i], [b, ob] = A[i + 1]; if (o <= ob) return a + (b - a) * ((o - oa) / (ob - oa || 1)); } return A[A.length - 1][0]; } });
const CLIPS = [], clipCache = new Map();
async function clipFrame(c, tr) { const k = Math.min(c.n, Math.max(1, Math.floor((tr - c.a) * 30) + 1)), key = c.dir + k; if (!clipCache.has(key)) { const im = new Image(); im.src = c.dir + '/f' + String(k).padStart(3, '0') + '.jpg'; await new Promise(r => { im.onload = im.onerror = r; }); clipCache.set(key, im); } return clipCache.get(key); }
function drawClip(c, im, tr) { const ca = Math.min(ss(seg(tr, c.a, c.a + .45)), 1 - ss(seg(tr, c.b - .55, c.b))); if (ca <= 0 || !im || !im.naturalWidth) return; g.save(); g.globalAlpha = ca * (c.alpha || .94); g.drawImage(im, 0, 0, W * 1.17, H * 1.17); g.fillStyle = 'rgba(4,5,8,.34)'; g.fillRect(0, 0, W, H); g.restore(); txt(c.label || 'AI-GENERATED \u00b7 ILLUSTRATIVE', 96, H - 70, F.mono(18), 'rgba(235,238,242,.8)', ca, { ls: 3, shadow: 8 }); }
const clipsFor = async tr => { const out = []; for (const c of CLIPS) if (tr >= c.a - .1 && tr <= c.b + .1) out.push([c, await clipFrame(c, tr)]); return out; };
