// ================================================================ EPISODE HELPERS (Builder.ai films, red-glass theme)
// Needs HEAD, GEOM, GUTIL, C2D, RG. Cues come from words.json (scripts/act_words.py N --out <film>/words.json): T('word', n) = start of the nth (0-based) spoken word.
let WD = [];
loads.push(fetch('words.json').then(r => r.json()).then(j => { WD = j; }).catch(() => { }));
const nrm = s => s.toLowerCase().replace(/[^\w$%'.-]/g, '').replace(/^[.-]+|[.-]+$/g, '');
function T(w, n = 0, edge = 's') { const k = nrm(w); let c = 0; for (const x of WD) if (x.w === k && c++ === n) return x[edge]; console.warn('no cue for', w, n); return 0; }
// clip frames, played slowly and ping-ponged: frameAt({dir, n}, t, a0)
async function frameAt(c, t, a0) { const P = (c.n - 1) / 30, u = (((t - a0) % (2 * P)) + 2 * P) % (2 * P), ft = u < P ? u : 2 * P - u; return clipFrame({ dir: c.dir, n: c.n, a: 0 }, ft); }
const dimmer = (t, a, b, k = .55, fi = .4, fo = .4) => { const d = k * env(t, a, b, fi, fo); if (d > 0) { g.save(); g.globalAlpha = d; g.fillStyle = '#04050a'; g.fillRect(0, 0, W, H); g.restore(); } };
// the label top-left (what the film is, and what the picture is)
function idLabel(t, sub, a = 1) { const k = ss(seg(t, 0, .4)) * a; txt('Bytesplained  ·  The $1.5B AI startup', 96, 82, F.med(28), '#eef1f4', k, { ls: 1 }); txt(sub, 96, 118, F.mono(20), 'rgba(225,230,236,.6)', k, { ls: 2 }); }
// glass rows landing on cues: items [{t0, text, col, big, tag}], x/y0/w, fade out at t1
function listRows(t, x, y0, w, items, t1, o = {}) {
  const fo = 1 - ss(seg(t, t1 - .5, t1)), h = o.h || 104, gap = o.gap || 128;
  items.forEach((it, i) => { const k = eo(seg(t, it.t0, it.t0 + .45)) * fo; if (k <= 0) return; const xx = x - (1 - k) * 60, y = y0 + i * gap; glass(xx, y, w, h, k, { r: 16 });
    g.save(); g.globalAlpha = k; g.fillStyle = it.col || RED2; g.shadowColor = it.col || RED2; g.shadowBlur = 14; rr(xx + 18, y + 18, 6, h - 36, 3); g.fill(); g.restore();
    txt(it.text, xx + 52, y + (it.tag ? 50 : 64), BOLD(it.big ? 40 : (it.px || 34)), it.big ? RED2 : '#f4f5f6', k, { ls: -.5 }); if (it.tag) txt(it.tag, xx + 52, y + 84, F.mono(20), MUTED, k, { ls: 2 }); });
}
// a company / person chip, optionally with a real logo on a white tile
function chipAt(t, a0, a1, x, y, w, name, sub, logo, o = {}) {
  const a = env(t, a0, a1, .35, .4); if (a <= 0) return; const k = eo(seg(t, a0, a0 + .45)), h = o.h || 140; x += (1 - k) * (o.dx ?? 60); glass(x, y, w, h, a);
  if (logo) { const im = IMGS[logo]; g.save(); g.globalAlpha = a; g.fillStyle = '#f4f5f6'; rr(x + 28, y + 28, 250, h - 56, 14); g.fill(); if (im && im.naturalWidth) { const ww = 200, hh = Math.min(h - 80, ww * im.naturalHeight / im.naturalWidth), w2 = hh * im.naturalWidth / im.naturalHeight; g.drawImage(im, x + 28 + (250 - w2) / 2, y + h / 2 - hh / 2, w2, hh); } g.restore(); txt(sub, x + 304, y + h / 2 + 8, F.mono(22), MUTED, a, { ls: 3 }); }
  else { txt(name, x + 36, y + h / 2 - 2, BOLD(34), '#f4f5f6', a, { ls: -.5 }); txt(sub, x + 36, y + h / 2 + 38, F.mono(22), MUTED, a, { ls: 3 }); }
}
// a small source line at the bottom of the frame
const srcLine = (t, a0, a1, s) => txt(s, W / 2, H - 64, F.mono(20), 'rgba(225,230,236,.6)', env(t, a0, a1, .4, .4), { center: true, ls: 2 });
// a generic 3D camera rig: keys [t, tx, ty, tz, yaw, pitch, dist]
function makeCam(keys) { const f = track(keys.map(k => [k[0], k.slice(1)])), v = new THREE.Vector3(); return t => { const [tx, ty, tz, yaw, pit, d] = f(t), a = deg(yaw), e = deg(pit); v.set(tx * S, ty * S, tz * S);
  camera.position.set(v.x + d * S * Math.sin(a) * Math.cos(e), v.y + d * S * Math.sin(e), v.z + d * S * Math.cos(a) * Math.cos(e)); camera.lookAt(v); camera.updateMatrixWorld();
  house.target.position.copy(v); house.position.set(v.x - 3, 15, v.z + 5); post.dof.focus = d * S; post.dof.aper = .5; post.dof.maxCoc = 4; post.dof.aoAmt = .5; }; }
