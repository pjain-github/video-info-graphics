
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, ...o });
const glowMat = (hex, base = '#f1f1ef') => std(base, { emissive: new THREE.Color(hex), emissiveIntensity: 0 });
const mk = (x, y, z, w, hh, d, mat, par = root) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; par.add(m); return m; };
const pop = (t, t0, d = .35) => Math.max(.001, back(seg(t, t0, t0 + d), 2.2));
const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const deg = THREE.MathUtils.degToRad;
const setG = (m, k, hex) => { m.emissiveIntensity = k; if (hex) m.emissive.set(hex); };
