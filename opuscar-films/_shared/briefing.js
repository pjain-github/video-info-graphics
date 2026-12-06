// ================================================================ BRIEFING BOARD kit (red-glass version)
// Grammar borrowed from the Opuscar "Engineering Briefing Board" style, rebuilt in our theme: one continuous dark slate
// wall in the room (frame, tray, ghosts of erased work); our white block models stand on ledges pinned with magnets;
// ink draws itself with fixed meanings: WHITE = names and facts, GREY = measurement (axes, dimension lines,
// measured numbers), ORANGE = overrun lines; RED = text only (late labels, stamps, the verdict keyword).
// The camera rides the lines from fact to fact; each tested item gets a held judgement frame; the whole wall is seen
// only once, in the final pull-back. No cuts, no fades.
// Board coordinates: model units on the board face (x right, y up, z = BZ). Ink and lettering are 2D, projected from
// the board, so they stay crisp at any zoom. Needs HEAD, GEOM, GUTIL, C2D, RG.
const BZ = 22, INK_W = '#eef0f2', INK_B = '#aab2be';   // white = names and facts, theme grey = measurement, ORANGE2 = overrun lines, RED2 = text only (late labels, stamps, verdict keyword)
const bP = (x, y, z = BZ) => projP([x, y, z]);
const bScale = (x, y) => { const a = bP(x, y), b = bP(x + 100, y); return a && b ? Math.hypot(b[0] - a[0], b[1] - a[1]) / 100 : 0; };
// the wall: slate board with ghosts and window falloff, aluminium frame, marker tray with markers, dark wall behind
function buildBoard(par, cx, cy, bw, bh) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = Math.round(2048 * bh / bw); const x = c.getContext('2d'), rnd = mulberry(7);
  let gr = x.createLinearGradient(0, 0, c.width, c.height); gr.addColorStop(0, '#2a2e36'); gr.addColorStop(.55, '#1d2027'); gr.addColorStop(1, '#16181d'); x.fillStyle = gr; x.fillRect(0, 0, c.width, c.height);
  x.lineCap = 'round'; for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(230,235,245,${.012 + rnd() * .03})`; x.lineWidth = 2 + rnd() * 14; x.beginPath(); let px = rnd() * c.width, py = rnd() * c.height; x.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (rnd() - .5) * 260; py += (rnd() - .5) * 90; x.lineTo(px, py); } x.stroke(); }
  x.font = `500 64px ${FN}`; ['Q3 grid plan', 'kV?', '→ ??', 'site B', 'MVA'].forEach(s => { x.fillStyle = 'rgba(230,235,245,.035)'; x.fillText(s, rnd() * c.width * .9, 100 + rnd() * (c.height - 150)); });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const board = new THREE.Mesh(rbox(bw, bh, 40, 6), new THREE.MeshStandardMaterial({ map: tex, roughness: .55, metalness: 0 })); board.position.set(cx, cy, BZ - 20); board.receiveShadow = true; par.add(board);
  const AL = std('#8b8f97', { roughness: .35, metalness: .6 }), T = 40;
  rmk(cx, cy + bh / 2 + T / 2, BZ - 10, bw + 2 * T, T, 60, AL, par, 6); rmk(cx, cy - bh / 2 - T / 2, BZ - 10, bw + 2 * T, T, 60, AL, par, 6);
  rmk(cx - bw / 2 - T / 2, cy, BZ - 10, T, bh, 60, AL, par, 6); rmk(cx + bw / 2 + T / 2, cy, BZ - 10, T, bh, 60, AL, par, 6);
  rmk(cx, cy - bh / 2 - T - 14, BZ + 40, bw * .9, 22, 110, AL, par, 5);                                       // tray
  [['#eef0f2', -1600], ['#eef0f2', -1500], ['#aab2be', -300], ['#ff3b4a', 1100], ['#2a2c31', 1700]].forEach(([col, dx]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 150, 12), std(col, { roughness: .5 })); m.rotation.z = Math.PI / 2; m.position.set(cx + dx, cy - bh / 2 - T, BZ + 50); m.castShadow = true; par.add(m); });
  rmk(cx, cy, BZ - 60, bw * 4, bh * 3, 20, std('#101115', { roughness: .9 }), par, 2);                          // the room wall
  return board;
}
// a ledge to stand a model on, and a magnet (both 3D)
const ledge = (par, x, y, w) => rmk(x, y - 8, BZ + 70, w, 16, 150, std('#8b8f97', { roughness: .35, metalness: .6 }), par, 4);
function magnet(par, x, y) { const m = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 16, 24), std('#202227', { roughness: .3, metalness: .5 })); m.rotation.x = Math.PI / 2; m.position.set(x, y, BZ + 8); m.castShadow = true; par.add(m); return m; }
// a model lowered from the camera side onto the board: lands, bounces, settles
const landZ = (t, t0) => t < t0 ? 900 : lerp(900, 0, back(seg(t, t0, t0 + .45), 1.6));
// ---- ink (2D, projected). k: 0..1 drawn. A wet glint sits on the tip while drawing.
function inkPath(pts, k, col, w = 7, a = 1, o = {}) {
  if (k <= 0 || a <= 0) return; const sp = pts.map(p => bP(p[0], p[1])); if (sp.some(q => !q)) return; const sc = bScale(pts[0][0], pts[0][1]);
  let L = 0; const seg2 = []; for (let i = 1; i < sp.length; i++) { const d = Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]); seg2.push(d); L += d; }
  let rem = L * clamp(k, 0, 1); g.save(); g.globalAlpha = a * .92; g.strokeStyle = col; g.lineWidth = Math.max(1.2, w * sc); g.lineCap = 'round'; g.lineJoin = 'round'; if (o.dash) g.setLineDash(o.dash.map(v => v * sc));
  g.beginPath(); g.moveTo(sp[0][0], sp[0][1]); let tip = sp[0];
  for (let i = 1; i < sp.length && rem > 0; i++) { const d = seg2[i - 1], f = Math.min(1, rem / d); tip = [lerp(sp[i - 1][0], sp[i][0], f), lerp(sp[i - 1][1], sp[i][1], f)]; g.lineTo(tip[0], tip[1]); rem -= d; }
  g.stroke(); g.restore();
  if (k < 1) { g.save(); g.globalAlpha = a * .8; g.fillStyle = '#fff'; g.beginPath(); g.arc(tip[0], tip[1], Math.max(1.5, w * sc * .45), 0, 7); g.fill(); g.restore(); }
  return tip;
}
function arrowHead(x, y, dir, size, col, a = 1) { const p = bP(x, y), sc = bScale(x, y); if (!p || a <= 0) return; const s = size * sc; g.save(); g.globalAlpha = a; g.fillStyle = col; g.translate(p[0], p[1]); g.rotate(dir); g.beginPath(); g.moveTo(0, 0); g.lineTo(-s, -s * .45); g.lineTo(-s, s * .45); g.closePath(); g.fill(); g.restore(); }
// lettering written on glyph by glyph (k 0..1) in the theme's fonts: o.font(px) (default F.med); o.bold for titles and verdicts
function inkText(s, x, y, size, col, k, o = {}) {
  if (k <= 0) return; const p = bP(x, y), sc = bScale(x, y); if (!p || sc <= 0) return; const n = Math.ceil(s.length * clamp(k, 0, 1)), shown = s.slice(0, n);
  g.save(); g.globalAlpha = (o.a ?? 1) * .94; g.translate(p[0], p[1]); g.rotate((o.tilt ?? 0) * Math.PI / 180); g.font = o.font ? o.font(size * sc) : o.bold ? BOLD(size * sc) : F.med(size * sc); if (o.bold) g.letterSpacing = '-1px'; g.fillStyle = col;
  if (o.ghost) { g.filter = `blur(${Math.max(1, 3 * sc)}px)`; g.globalAlpha = .09; }
  const full = g.measureText(s).width, xx = o.right ? -full : o.center ? -full / 2 : 0; g.fillText(shown, xx, 0);
  if (k < 1 && !o.ghost) { const w = g.measureText(shown).width; g.fillStyle = '#fff'; g.beginPath(); g.arc(xx + w + 3 * sc, -size * sc * .3, 4 * sc, 0, 7); g.fill(); }
  g.restore();
}
// a tag pinned to the board, in red glass: dark glass chip, red accent dash, bold white words (one to three)
function boardTag(s, x, y, a, o = {}) { const p = bP(x, y), sc = bScale(x, y); if (!p || a <= 0) return; const px = (o.px || 44) * sc, w = width(s, BOLD(px), 1) + px * 2.1, h = px * 1.8;
  const k = eo(Math.min(1, a * 1.3)); g.save(); g.translate(p[0], p[1] + (1 - k) * -14 * sc); glass(0, -h / 2, w, h, a, { r: 10 * sc });
  g.globalAlpha = a; g.fillStyle = o.col || RED2; g.fillRect(px * .45, -1.5 * sc, px * .6, 3 * sc); g.font = BOLD(px); g.letterSpacing = '1px'; g.fillStyle = '#f4f5f6'; g.textBaseline = 'middle'; g.fillText(s, px * 1.3, 2 * sc); g.restore(); }
// a stamp: the theme's red pill, thudding onto the board (lands large and settles; the film jolts its camera)
function boardStamp(s, x, y, a, o = {}) { const p = bP(x, y), sc = bScale(x, y); if (!p || a <= 0) return; const k = clamp(a, 0, 1), sz = lerp(1.5, 1, eo(Math.min(1, k * 3)));
  pill(s, p[0], p[1], Math.min(1, k * 3), { px: (o.px || 60) * sc * sz, rot: o.rot ?? -6 }); }
// a white tick (pass)
function inkTick(x, y, size, k, a = 1) { inkPath([[x - size * .5, y], [x - size * .1, y - size * .45], [x + size * .6, y + size * .55]], k, INK_W, 9, a); }
// a card pinned to the board (secondary layer: sources, sums), styled like gcard: glass, red dash + kicker, white lines
function boardCard(x, y, w, h, title, lines, a, o = {}) { const p = bP(x, y + h), q = bP(x + w, y), sc = bScale(x, y); if (!p || !q || a <= 0) return;
  const W2 = q[0] - p[0], H2 = q[1] - p[1]; g.save(); g.translate(p[0], p[1]); glass(0, 0, W2, H2, a, { r: 14 * sc });
  g.globalAlpha = a; g.fillStyle = RED2; g.fillRect(40 * sc, 62 * sc, 34 * sc, 3 * sc); g.font = SEMI(26 * sc); g.letterSpacing = 5 * sc + 'px'; g.fillText(title, 90 * sc, 72 * sc); g.letterSpacing = '0px';
  lines.forEach((l, i) => { const b = i === 0 && o.boldFirst; g.font = (o.mono ? F.mono : b ? BOLD : F.med)((o.lpx || 34) * sc); g.fillStyle = b ? '#f4f5f6' : 'rgba(232,236,242,.9)'; g.fillText(l, 40 * sc, (140 + i * (o.lh || 52)) * sc); }); g.restore(); }
