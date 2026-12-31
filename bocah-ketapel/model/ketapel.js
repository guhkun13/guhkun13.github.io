// Ketapel kayu di tangan pemain. Dipasang pada kamera; titik bidik ada di antara dua cabangnya.
import { T, V, gabung, bola, X, KR, mat } from './dasar.js';
const KULIT = '#b9713f', K = '#5a3520';
export const KANTONG = V(0, -0.115, -0.62); // tempat batu lepas, relatif terhadap kamera
export function buatKetapel() {
  const akar = new T.Group(), Z = -0.72, ujung = [V(-0.13, -0.075, Z), V(0.13, -0.075, Z)];
  const L = [[X([0, -0.46, Z], [0, -0.25, Z], 0.024, 0.026), K], [X([0, -0.26, Z], [-0.13, -0.06, Z], 0.024, 0.018), K], [X([0, -0.26, Z], [0.13, -0.06, Z], 0.024, 0.018), K],
    [bola(0.045, 0.06, 0.045, 0.012, -0.36, Z + 0.01, 7), KULIT], ...[0, 1, 2, 3].map(i => [X([-0.03, -0.325 - i * 0.026, Z + 0.035], [0.035, -0.325 - i * 0.026, Z + 0.045], 0.014, 0.014, 5), KULIT]), [X([0.02, -0.38, Z + 0.02], [0.2, -0.72, -0.35], 0.036, 0.055), KULIT], [X([0.14, -0.6, -0.5], [0.24, -0.82, -0.28], 0.075, 0.085), '#7a2f1c']];
  for (const u of ujung) L.push([new T.TorusGeometry(0.021, 0.007, 5, 8).rotateX(Math.PI / 2).translate(u.x, u.y, u.z), '#22120c']);
  akar.add(new T.Mesh(gabung(L), mat));
  const matKaret = new T.MeshLambertMaterial({ color: '#7a2f1c' }), gk = new T.CylinderGeometry(1, 1, 1, 5).rotateX(Math.PI / 2);
  const karet = ujung.map(() => { const m = new T.Mesh(gk, matKaret); akar.add(m); return m; });
  const kantong = new T.Group(); kantong.add(new T.Mesh(gabung([KR(0.07, 0.034, 0.014, 0, 0, 0.012, '#2c1810')]), mat)); const batu = new T.Mesh(new T.DodecahedronGeometry(0.02), new T.MeshLambertMaterial({ color: '#cdb9a4' })); batu.position.z = -0.012; kantong.add(batu);
  const jari = new T.Mesh(gabung([[bola(0.03, 0.026, 0.03, 0.006, -0.012, 0.036, 6), KULIT], [X([0.01, -0.02, 0.05], [-0.16, -0.2, 0.2], 0.026, 0.045), KULIT]]), mat); kantong.add(jari); akar.add(kantong);
  const p = V(), n = V(); let kini = 0, laju = 0;
  akar.traverse(o => { o.frustumCulled = false; });
  return { akar, gerak(tarik, adaBatu, dt, t) {
    if (tarik > 0) { kini = tarik; laju = 0; } else { laju += (-kini * 900 - laju * 22) * dt; kini += laju * dt; if (Math.abs(kini) > 1.2) kini = 0; } // karet bergetar sesudah dilepas
    batu.visible = adaBatu; jari.visible = tarik > 0;
    p.copy(KANTONG); p.z += kini * 0.2; p.y -= Math.max(0, kini) * 0.02; if (tarik >= 1) p.x += Math.sin(t * 45) * 0.0012;
    kantong.position.copy(p);
    karet.forEach((m, i) => { n.copy(p); n.x += i ? 0.032 : -0.032; const u = ujung[i], d = u.distanceTo(n), r = 0.0065 / Math.sqrt(Math.max(0.6, d / 0.14)); m.position.copy(u).add(n).multiplyScalar(0.5); m.scale.set(r, r, d); m.quaternion.setFromUnitVectors(V(0, 0, 1), n.sub(u).normalize()); });
    akar.position.set(0, Math.sin(t * 1.7) * 0.003, 0);
  } };
}
