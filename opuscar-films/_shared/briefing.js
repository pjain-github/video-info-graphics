// ================================================================ BRIEFING BOARD kit (red-glass version)
// Grammar borrowed from the Opuscar "Engineering Briefing Board" style, rebuilt in our theme: one continuous dark slate
// wall in the room (frame, tray, ghosts of erased work); our white block models stand on ledges pinned with magnets;
// ink draws itself with fixed meanings: WHITE = names and facts, STEEL BLUE = measurement (axes, dimension lines,
// measured numbers), RED = the decision only (an overrun, a stamp, the key word of the verdict; two or three per frame).
// The camera rides the lines from fact to fact; each tested item gets a held judgement frame; the whole wall is seen
// only once, in the final pull-back. No cuts, no fades.
// Board coordinates: model units on the board face (x right, y up, z = BZ). Ink and lettering are 2D, projected from
// the board, so they stay crisp at any zoom. Needs HEAD, GEOM, GUTIL, C2D, RG.
const BZ = 22, INK_W = '#eef0f2', INK_B = '#9db8e2', MARK = '"Marker Felt", "Noteworthy", "Helvetica Neue", sans-serif';
const bP = (x, y, z = BZ) => projP([x, y, z]);
const bScale = (x, y) => { const a = bP(x, y), b = bP(x + 100, y); return a && b ? Math.hypot(b[0] - a[0], b[1] - a[1]) / 100 : 0; };
// the wall: slate board with ghosts and window falloff, aluminium frame, marker tray with markers, dark wall behind
function buildBoard(par, cx, cy, bw, bh) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = Math.round(2048 * bh / bw); const x = c.getContext('2d'), rnd = mulberry(7);
  let gr = x.createLinearGradient(0, 0, c.width, c.height); gr.addColorStop(0, '#2a2e36'); gr.addColorStop(.55, '#1d2027'); gr.addColorStop(1, '#16181d'); x.fillStyle = gr; x.fillRect(0, 0, c.width, c.height);
  x.lineCap = 'round'; for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(230,235,245,${.012 + rnd() * .03})`; x.lineWidth = 2 + rnd() * 14; x.beginPath(); let px = rnd() * c.width, py = rnd() * c.height; x.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (rnd() - .5) * 260; py += (rnd() - .5) * 90; x.lineTo(px, py); } x.stroke(); }
  x.font = '64px "Marker Felt", sans-serif'; ['Q3 grid plan', 'kV?', '→ ??', 'site B', 'MVA'].forEach(s => { x.fillStyle = 'rgba(230,235,245,.035)'; x.fillText(s, rnd() * c.width * .9, 100 + rnd() * (c.height - 150)); });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const board = new THREE.Mesh(rbox(bw, bh, 40, 6), new THREE.MeshStandardMaterial({ map: tex, roughness: .55, metalness: 0 })); board.position.set(cx, cy, BZ - 20); board.receiveShadow = true; par.add(board);
  const AL = std('#8b8f97', { roughness: .35, metalness: .6 }), T = 40;
  rmk(cx, cy + bh / 2 + T / 2, BZ - 10, bw + 2 * T, T, 60, AL, par, 6); rmk(cx, cy - bh / 2 - T / 2, BZ - 10, bw + 2 * T, T, 60, AL, par, 6);
  rmk(cx - bw / 2 - T / 2, cy, BZ - 10, T, bh, 60, AL, par, 6); rmk(cx + bw / 2 + T / 2, cy, BZ - 10, T, bh, 60, AL, par, 6);
  rmk(cx, cy - bh / 2 - T - 14, BZ + 40, bw * .9, 22, 110, AL, par, 5);                                       // tray
  [['#eef0f2', -1600], ['#eef0f2', -1500], ['#7d9cd0', -300], ['#ff3b4a', 1100], ['#2a2c31', 1700]].forEach(([col, dx]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 150, 12), std(col, { roughness: .5 })); m.rotation.z = Math.PI / 2; m.position.set(cx + dx, cy - bh / 2 - T, BZ + 50); m.castShadow = true; par.add(m); });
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
// marker lettering written glyph by glyph (k 0..1), with a seeded tilt; or printed (o.font)
function inkText(s, x, y, size, col, k, o = {}) {
  if (k <= 0) return; const p = bP(x, y), sc = bScale(x, y); if (!p || sc <= 0) return; const n = Math.ceil(s.length * clamp(k, 0, 1)), shown = s.slice(0, n);
  g.save(); g.globalAlpha = (o.a ?? 1) * .94; g.translate(p[0], p[1]); g.rotate((o.tilt ?? -.6) * Math.PI / 180); g.font = o.font ? o.font(size * sc) : `400 ${size * sc}px ${MARK}`; g.fillStyle = col;
  if (o.ghost) { g.filter = `blur(${Math.max(1, 3 * sc)}px)`; g.globalAlpha = .09; }
  const full = g.measureText(s).width, xx = o.right ? -full : o.center ? -full / 2 : 0; g.fillText(shown, xx, 0);
  if (k < 1 && !o.ghost) { const w = g.measureText(shown).width; g.fillStyle = '#fff'; g.beginPath(); g.arc(xx + w + 3 * sc, -size * sc * .3, 4 * sc, 0, 7); g.fill(); }
  g.restore();
}
// a printed tag pinned to the board (dark glass, one to three words) with a magnet dot
function boardTag(s, x, y, a, o = {}) { const p = bP(x, y), sc = bScale(x, y); if (!p || a <= 0) return; const px = (o.px || 44) * sc, w = width(s, BOLD(px), 1) + px * 1.4, h = px * 1.7;
  const k = eo(Math.min(1, a * 1.3)); g.save(); g.translate(p[0], p[1]); g.rotate((o.rot ?? -1.5) * Math.PI / 180); g.translate(0, (1 - k) * -20 * sc); glass(0, -h / 2, w, h, a, { r: 8 * sc, glow: 'rgba(0,0,0,.5)' });
  g.globalAlpha = a; g.fillStyle = '#202227'; g.beginPath(); g.arc(px * .5, 0, px * .22, 0, 7); g.fill(); g.font = BOLD(px); g.letterSpacing = '1px'; g.fillStyle = o.col || '#f4f5f6'; g.textBaseline = 'middle'; g.fillText(s, px * .95, 2 * sc); g.restore(); }
// a pitted red stamp that thuds onto the board
function boardStamp(s, x, y, a, o = {}) { const p = bP(x, y), sc = bScale(x, y); if (!p || a <= 0) return; const px = (o.px || 90) * sc, k = seg(a, 0, 1), sz = lerp(1.6, 1, eo(Math.min(1, k * 3)));
  const w = width(s, BLK2(px), 4) + px * .9, h = px * 1.45; g.save(); g.translate(p[0], p[1]); g.rotate((o.rot ?? -7) * Math.PI / 180); g.scale(sz, sz); g.globalAlpha = Math.min(1, k * 3) * .92;
  g.strokeStyle = RED2; g.lineWidth = 6 * sc; rr(-w / 2, -h / 2, w, h, 8 * sc); g.stroke(); g.lineWidth = 2 * sc; rr(-w / 2 + 9 * sc, -h / 2 + 9 * sc, w - 18 * sc, h - 18 * sc, 5 * sc); g.stroke();
  g.font = BLK2(px); g.letterSpacing = '4px'; g.fillStyle = RED2; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 3 * sc);
  g.globalCompositeOperation = 'destination-out'; const r = mulberry(s.length * 13); for (let i = 0; i < 60; i++) { g.globalAlpha = .5; g.beginPath(); g.arc((r() - .5) * w, (r() - .5) * h, (1 + r() * 3) * sc, 0, 7); g.fill(); } g.restore(); }
const BLK2 = px => `900 ${px}px ${FN}`;
// a white tick (pass)
function inkTick(x, y, size, k, a = 1) { inkPath([[x - size * .5, y], [x - size * .1, y - size * .45], [x + size * .6, y + size * .55]], k, INK_W, 9, a); }
// a printed card pinned with two magnets (secondary layer: sources, sums)
function boardCard(x, y, w, h, title, lines, a, o = {}) { const p = bP(x, y + h), q = bP(x + w, y), sc = bScale(x, y); if (!p || !q || a <= 0) return;
  g.save(); g.translate(p[0], p[1]); g.rotate((o.rot ?? .8) * Math.PI / 180); const W2 = q[0] - p[0], H2 = q[1] - p[1]; glass(0, 0, W2, H2, a, { r: 10 * sc, glow: 'rgba(0,0,0,.55)' });
  g.globalAlpha = a; g.fillStyle = '#202227'; [[24, 24], [W2 - 24, 24]].forEach(([mx, my]) => { g.beginPath(); g.arc(mx * 1, my * 1, 10 * sc, 0, 7); g.fill(); });
  g.font = SEMI(30 * sc); g.letterSpacing = 4 * sc + 'px'; g.fillStyle = o.col || RED2; g.fillText(title, 40 * sc, 80 * sc); g.letterSpacing = '0px';
  lines.forEach((l, i) => { g.font = (o.mono ? F.mono : F.med)((o.lpx || 34) * sc); g.fillStyle = 'rgba(232,236,242,.9)'; g.fillText(l, 40 * sc, (140 + i * (o.lh || 52)) * sc); }); g.restore(); }
