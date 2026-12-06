const V = a => new THREE.Vector3(a[0], a[1], a[2]);
function tag(g, kind, sFn = null, z = 0) {
  const n = g.attributes.position.count, a = new Float32Array(n * 4), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < n; i++) { a[i * 4] = kind; a[i * 4 + 1] = sFn ? sFn(p.getX(i), p.getY(i), p.getZ(i), uv.getX(i), uv.getY(i)) : 0; a[i * 4 + 2] = z; }
  g.setAttribute('aData', new THREE.BufferAttribute(a, 4)); return g;
}
const box = (cx, cy, cz, w, h, d) => new THREE.BoxGeometry(w, h, d).translate(cx, cy, cz);
function rod(a, b, r, seg = 6) {
  const A = V(a), B = V(b), L = A.distanceTo(B), g = new THREE.CylinderGeometry(r, r, L, seg, 1, false);
  g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()));
  return g.translate(A.x, A.y, A.z);
}
