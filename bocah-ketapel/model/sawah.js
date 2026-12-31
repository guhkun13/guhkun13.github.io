// Sawah kecil sore hari. Empat warna utama: jingga (langit), hijau (padi), cokelat (tanah, kayu), krem (hanya tikus).
import { T, V, mat, gabung, bola, batang, X, KR, kotak, jala } from './dasar.js';
const acakBenih = n => () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
export const WARNA = { kabut: '#c9683a', tanah: '#4a2e1e', kayu: '#38211a' };
const TANAH = ['#4a2e1e', '#53341f', '#432a1c'], HIJAU = ['#3c6a2c', '#477a30', '#2f5a2a'], GELAP = '#22301c';

export function buatIkatPadi() {
  const L = [], a = acakBenih(77);
  for (let i = 0; i < 13; i++) { const q = i * 2.4, r = 0.05 + a() * 0.1, x = Math.sin(q), z = Math.cos(q); L.push([X([x * r, 0, z * r], [x * r * 0.7, 0.45, z * r * 0.7], 0.03, 0.03, 4), '#a8782a'], [X([x * r * 0.7, 0.45, z * r * 0.7], [x * (r + 0.17), 0.8 - a() * 0.12, z * (r + 0.17)], 0.035, 0.05, 4), '#d99a2b']); }
  L.push([new T.CylinderGeometry(0.15, 0.15, 0.08, 9).translate(0, 0.42, 0), '#7a2f1c']);
  return gabung(L);
}
export function buatGundukan() {
  const a = acakBenih(5), L = [[new T.ConeGeometry(0.62, 0.36, 8).translate(0, 0.16, 0), '#c08a55']];
  for (let i = 0; i < 9; i++) { const q = i * 0.7; L.push([bola(0.09 + a() * 0.08, 0.08, 0.1, Math.sin(q) * 0.5, 0.06 + a() * 0.1, Math.cos(q) * 0.5, 5), i % 2 ? '#d6a06a' : '#9c683c']); }
  return gabung(L);
}

export function buatSawah(scene) {
  scene.fog = new T.Fog(WARNA.kabut, 30, 135);
  // langit: gradasi jingga dengan matahari rendah, tanpa kabut
  const langit = new T.Mesh(new T.SphereGeometry(180, 24, 14), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;void main(){vec3 d=normalize(p);float h=clamp(d.y,0.,1.);vec3 c=mix(vec3(.93,.52,.24),vec3(.84,.38,.23),smoothstep(0.,.22,h));c=mix(c,vec3(.36,.2,.27),smoothstep(.16,.75,h));
      float m=dot(d,normalize(vec3(-.34,.1,-1.)));c+=vec3(.32,.2,.05)*pow(max(m,0.),18.);c=mix(c,vec3(1.,.83,.5),smoothstep(.9975,.9982,m));
      float a=sin(d.x*7.+d.y*34.)*sin(d.x*3.1-d.y*21.+1.);c=mix(c,vec3(.95,.55,.32),smoothstep(.55,.9,a)*.35*smoothstep(.05,.2,h));gl_FragColor=vec4(c,1.);}` }));
  langit.renderOrder = -1; scene.add(langit);
  scene.add(new T.HemisphereLight('#ffd9b0', '#5a3a2a', 2));
  const s = new T.DirectionalLight('#ffb469', 1.7); s.position.set(-25, 30, 22); scene.add(s);

  const a = acakBenih(20261231), L = [], rentang = (p, q) => p + a() * (q - p);
  L.push([new T.PlaneGeometry(400, 400).rotateX(-Math.PI / 2).translate(0, -0.06, -40), '#3a4a24']);
  // petak yang sudah dipanen: tanah lumpur, dibagi pematang
  for (let i = 0; i < 7; i++) for (let j = 0; j < 9; j++) L.push([new T.PlaneGeometry(4.6, 4.6).rotateX(-Math.PI / 2).translate(-13.8 + i * 4.6, 0, -3 - j * 4.6), TANAH[(i * 2 + j) % 3]]);
  for (const x of [-15.9, 15.9]) L.push(KR(0.7, 0.3, 42, x, 0.05, -21, '#5d4326'));
  L.push(KR(32, 0.3, 0.7, 0, 0.05, -41.8, '#5d4326'), KR(32, 0.1, 0.5, 0, 0.02, -26, '#5d4326'));
  // tunggul jerami, rendah supaya tikus tidak tertutup
  for (let i = 0; i < 420; i++) { const x = rentang(-15, 15), z = rentang(-41, -4); L.push([new T.ConeGeometry(0.07, 0.16, 4).translate(x, 0.07, z), i % 3 ? '#6b4a26' : '#7a5629']); }
  // bukit, pohon kelapa, rumah jauh
  for (const [x, z, w, h, c] of [[-70, -125, 60, 24, '#7d4433'], [30, -140, 80, 31, '#8b4b35'], [95, -115, 50, 20, '#75402f'], [-20, -120, 55, 13, '#6b3c2c']]) L.push([new T.ConeGeometry(w, h, 9).translate(x, h / 2 - 1, z), c]);
  for (const [x, z, h, m] of [[-27, -52, 10, 1.4], [-32, -60, 12.5, -1], [24, -58, 11, -1.6], [35, -50, 9, 1.2], [41, -66, 13, -1]]) {
    L.push([X([x, 0, z], [x + m * 0.4, h * 0.5, z], 0.28, 0.2, 6), WARNA.kayu], [X([x + m * 0.4, h * 0.5, z], [x + m, h, z], 0.2, 0.15, 6), WARNA.kayu]);
    for (let i = 0; i < 9; i++) { const q = i * 0.7; let p = V(x + m, h, z); for (const [r, y, w] of [[1.5, 0.5, 0.75], [3, -0.2, 0.55], [4, -1.5, 0.1]]) { const n = V(x + m + Math.sin(q) * r, h + y, z + Math.cos(q) * r); L.push([batang(p, n, w * 0.45, w * 0.25, 3), GELAP]); p = n; } }
  }
  for (const [x, z] of [[-44, -72], [15, -61]]) L.push(KR(7, 3, 5, x, 1.5, z, '#5a3524'), [new T.ConeGeometry(5.6, 3, 4).rotateY(Math.PI / 4).translate(x, 4.4, z), WARNA.kayu], KR(1, 1.1, 0.1, x + 1.5, 1.7, z + 2.55, '#ffc15a'));
  // orang-orangan sawah
  for (const [x, z, p] of [[-9.5, -19, 0.25], [10.5, -31, -0.3]]) {
    const M = [[X([0, 0, 0], [0, 2.3, 0], 0.06), WARNA.kayu], [X([-0.95, 1.5, 0], [0.95, 1.6, 0], 0.05), WARNA.kayu], [new T.CylinderGeometry(0.3, 0.46, 0.95, 7).translate(0, 1.25, 0), '#6d2f22'], [X([-0.2, 1.53, 0], [-0.75, 1.5, 0], 0.14, 0.17), '#6d2f22'], [X([0.2, 1.56, 0], [0.75, 1.58, 0], 0.14, 0.17), '#6d2f22'], [bola(0.23, 0.26, 0.23, 0, 2, 0, 8), '#a8782a'], [new T.ConeGeometry(0.55, 0.36, 9).translate(0, 2.3, 0), '#7a5629'], KR(0.05, 0.05, 0.03, -0.08, 2.03, 0.22, WARNA.kayu), KR(0.05, 0.05, 0.03, 0.08, 2.03, 0.22, WARNA.kayu)];
    for (const [g] of M) g.rotateY(p).translate(x, 0, z); L.push(...M);
  }
  scene.add(jala(L));

  // rumpun padi hijau di sekeliling petak
  const B = []; for (let i = 0; i < 6; i++) { const q = i * 1.05, x = Math.sin(q), z = Math.cos(q); B.push([new T.ConeGeometry(0.07, 1, 3).translate(0, 0.5, 0).rotateX(z * 0.24).rotateZ(-x * 0.24).translate(x * 0.1, 0, z * 0.1), '#ffffff']); }
  const mp = new T.MeshLambertMaterial({ vertexColors: true }), waktu = { value: 0 };
  mp.onBeforeCompile = p => { p.uniforms.waktu = waktu; p.vertexShader = 'uniform float waktu;\n' + p.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat w=instanceMatrix[3][0]*.35+instanceMatrix[3][2]*.22;transformed.x+=sin(waktu*1.6+w)*.16*position.y*position.y;'); };
  const titik = []; for (let i = 0; i < 3400; i++) { const k = i % 5; titik.push(k < 2 ? [rentang(-29, -16.4), rentang(-60, -1)] : k < 4 ? [rentang(16.4, 29), rentang(-60, -1)] : [rentang(-17, 17), rentang(-58, -42.4)]); }
  const padi = new T.InstancedMesh(gabung(B), mp, titik.length), o = new T.Object3D(), w = new T.Color();
  titik.forEach(([x, z], i) => { o.position.set(x, 0, z); o.rotation.y = a() * 6; const h = rentang(0.85, 1.25); o.scale.set(1.5, h, 1.5); o.updateMatrix(); padi.setMatrixAt(i, o.matrix); padi.setColorAt(i, w.set(HIJAU[i % 3])); });
  padi.frustumCulled = false; scene.add(padi);

  // gubuk tempat berjaga: tiang, atap rumbia, pagar bambu dengan sarung, kentongan, petromaks
  const K = WARNA.kayu, G = [], BAMBU = '#6b4a26';
  for (const x of [-2.15, 2.15]) G.push([X([x, 0, -1.25], [x, 3.3, -1.25], 0.075), K]);
  G.push([X([-2.5, 3.02, -1.25], [2.5, 3.02, -1.25], 0.07), K], [X([-2.2, 1.38, -1.25], [2.2, 1.38, -1.25], 0.04), BAMBU]);
  for (let i = 0; i < 34; i++) { const x = -2.7 + i * 0.165; G.push([new T.ConeGeometry(0.12, 0.42 + a() * 0.22, 4).rotateX(Math.PI).translate(x, 2.95, -1.5), i % 2 ? '#4d331f' : '#5d4126']); }
  G.push([kotak(5.6, 0.1, 2.2, 0, 3.2, -0.6), '#3d281a']);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) G.push(KR(0.13, 0.13, 0.03, 0.72 + i * 0.13, 1.35 - j * 0.13, -1.2, (i + j) % 2 ? '#7a2f1c' : '#2f5a2a')); // sarung kotak-kotak
  G.push(KR(0.78, 0.04, 0.14, 1.045, 1.43, -1.25, '#7a2f1c'));
  G.push([X([-1.3, 3, -1.9], [-1.3, 2.72, -1.9], 0.012, 0.012, 4), K], [new T.CylinderGeometry(0.11, 0.12, 0.62, 9).translate(-1.3, 2.4, -1.9), '#7d5228'], KR(0.045, 0.44, 0.04, -1.3, 2.4, -1.785, '#1d110c')); // kentongan
  G.push([X([1.3, 3, -1.9], [1.3, 2.8, -1.9], 0.012, 0.012, 4), K], [new T.ConeGeometry(0.2, 0.12, 9).translate(1.3, 2.77, -1.9), '#4a4038'], [new T.CylinderGeometry(0.1, 0.12, 0.12, 9).translate(1.3, 2.4, -1.9), '#4a4038']); // petromaks
  scene.add(jala(G));
  const nyala = new T.Mesh(new T.CylinderGeometry(0.075, 0.085, 0.24, 9).translate(1.3, 2.58, -1.9), new T.MeshBasicMaterial({ color: '#ffcf70', fog: false })); scene.add(nyala);
  return { gerak(t, tenang) { if (!tenang) waktu.value = t; } };
}
