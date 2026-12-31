// Tikus sawah berkaki empat, menghadap +Z, panjang badan sekitar 1 meter supaya terbaca dari jauh.
// Warnanya krem terang dan tidak ikut kabut: tikus harus selalu paling kontras.
import { T, V, gabung, bola, batang, X, KR } from './dasar.js';
const BULU = '#fff0cf', PERUT = '#ffffff', MUDA = '#f3a68c', GELAP = '#2a1710';
export const matTikus = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, fog: false, emissive: '#4a3a26' });
const matKilau = new T.MeshBasicMaterial({ color: '#ffffff', fog: false });
const L = [
  [bola(0.27, 0.25, 0.4, 0, 0.36, -0.1, 9), BULU], [bola(0.2, 0.15, 0.33, 0, 0.27, -0.06, 8), PERUT],
  [bola(0.21, 0.2, 0.24, 0, 0.44, 0.33, 9), BULU], [new T.ConeGeometry(0.13, 0.3, 7).rotateX(Math.PI / 2).translate(0, 0.39, 0.6), BULU], [bola(0.05, 0.045, 0.045, 0, 0.4, 0.75, 6), MUDA],
  KR(0.07, 0.09, 0.03, 0, 0.3, 0.62, PERUT),
];
for (const s of [-1, 1]) L.push([new T.CylinderGeometry(0.14, 0.14, 0.04, 9).rotateX(Math.PI / 2).translate(s * 0.18, 0.66, 0.25), BULU], [new T.CylinderGeometry(0.09, 0.09, 0.05, 9).rotateX(Math.PI / 2).translate(s * 0.18, 0.66, 0.26), MUDA], [bola(0.05, 0.06, 0.05, s * 0.13, 0.52, 0.5, 7), GELAP]);
const badan = gabung(L), kaki = gabung([[batang(V(0, 0, 0), V(0, -0.2, 0.02), 0.06, 0.045), BULU], [bola(0.05, 0.035, 0.09, 0, -0.21, 0.05, 6), MUDA]]);
const ekor = gabung([X([0, 0, 0], [0.05, 0.02, -0.26], 0.045, 0.038, 5), X([0.05, 0.02, -0.26], [-0.03, 0.1, -0.5], 0.038, 0.028, 5), X([-0.03, 0.1, -0.5], [0.05, 0.26, -0.68], 0.028, 0.012, 5)].map(g => [g, MUDA]));
const kilau = new T.SphereGeometry(0.024, 6, 5), bintang = new T.OctahedronGeometry(0.075);
const bulat = new T.CircleGeometry(0.42, 14).rotateX(-Math.PI / 2), matBayang = new T.MeshBasicMaterial({ color: '#160c08', transparent: true, opacity: 0.45, depthWrite: false });

export function buatTikus() {
  const akar = new T.Group(), miring = new T.Group(), tubuh = new T.Group(), bayang = new T.Mesh(bulat, matBayang);
  bayang.position.y = 0.03; bayang.scale.z = 1.4; miring.position.set(0, 0.16, -0.3); tubuh.position.set(0, -0.16, 0.3); miring.add(tubuh); akar.add(miring, bayang); tubuh.add(new T.Mesh(badan, matTikus));
  const kk = [[-0.15, 0.24], [0.15, 0.24], [-0.17, -0.3], [0.17, -0.3]].map(([x, z]) => { const m = new T.Mesh(kaki, matTikus); m.position.set(x, 0.24, z); tubuh.add(m); return m; });
  const e = new T.Mesh(ekor, matTikus); e.position.set(0, 0.34, -0.46); tubuh.add(e);
  for (const s of [-1, 1]) { const k = new T.Mesh(kilau, matKilau); k.position.set(s * 0.145, 0.55, 0.54); tubuh.add(k); }
  const pusing = new T.Group(); for (let i = 0; i < 3; i++) { const b = new T.Mesh(bintang, matKilau); b.position.set(Math.sin(i * 2.094) * 0.34, 0, Math.cos(i * 2.094) * 0.34); pusing.add(b); } pusing.position.y = 0.95; akar.add(pusing);
  let tegak = 0;
  return { akar, gerak(r, t, dt) {
    const lari = r.st === 'lari' || r.st === 'kabur' || r.st === 'takut', s = Math.sin(r.sejak * (r.st === 'takut' ? 26 : 19));
    kk.forEach((k, i) => { k.rotation.x = lari ? (i === 0 || i === 3 ? s : -s) * 0.9 : r.st === 'terpental' ? (i < 2 ? -1 : 1) : 0; });
    e.rotation.y = Math.sin(t * 7 + r.id) * 0.35;
    const mau = r.st === 'endus' || r.st === 'muncul' ? 1 : r.st === 'ambil' ? 0.45 : 0; tegak += (mau - tegak) * Math.min(1, dt * 13);
    miring.rotation.set(-tegak * 0.85 + (mau ? Math.sin(t * 22) * 0.035 : 0), 0, 0);
    if (r.st === 'terpental') miring.rotation.x = -r.t * 11; else if (r.st === 'pusing') miring.rotation.z = Math.sin(r.t * 9) * 0.25;
    miring.position.y = 0.16 + (lari ? Math.abs(s) * 0.05 : 0) + (r.st === 'terpental' ? 0.2 : 0);
    pusing.visible = r.st === 'pusing'; pusing.rotation.y = t * 6; bayang.position.y = 0.03 - r.y;
    miring.visible = r.st !== 'gali'; bayang.visible = miring.visible;
  } };
}
