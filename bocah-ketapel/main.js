import { T, V, mat, buatPenggambar } from './model/dasar.js';
import { buatSawah, buatIkatPadi, buatGundukan } from './model/sawah.js';
import { buatTikus } from './model/tikus.js';
import { buatKetapel, KANTONG } from './model/ketapel.js';
import * as A from './inti/aturan.js';
import * as S from './suara/index.js';
import { muatRasa, buatPanel } from './panel.js';

const $ = i => document.getElementById(i), { awal, R } = await muatRasa();
const tenang = matchMedia('(prefers-reduced-motion: reduce)');
const kanvas = $('kanvas'), gambar = buatPenggambar(kanvas), scene = new T.Scene(), kamera = new T.PerspectiveCamera(60, 1, 0.05, 400);
kamera.rotation.order = 'YXZ'; scene.add(kamera);
const sawah = buatSawah(scene), ketapel = buatKetapel(); kamera.add(ketapel.akar);
const ukur = () => { gambar.setSize(innerWidth, innerHeight, false); kamera.aspect = innerWidth / innerHeight; kamera.updateProjectionMatrix(); };
addEventListener('resize', ukur); ukur();

// ---------- benda yang mengikuti keadaan ----------
const padiMesh = Array.from({ length: A.JUMLAH_PADI }, () => { const m = new T.Mesh(PADI(), mat); scene.add(m); return m; });
function PADI() { return PADI.g ||= buatIkatPadi(); }
const gGundukan = buatGundukan(), tikusMesh = new Map(), gundukan = new Map();
const gBatu = new T.DodecahedronGeometry(0.075), mBatu = new T.MeshLambertMaterial({ color: '#e0cdb8', emissive: '#3a2a20', fog: false }), batuMesh = new Map();
const mEkor = new T.MeshBasicMaterial({ color: '#ffe6bd', transparent: true, opacity: 0.45, depthWrite: false, fog: false }), gEkor = new T.CylinderGeometry(0.045, 0.004, 1, 5).rotateX(Math.PI / 2).translate(0, 0, -0.5);
const N = 220, serpih = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshLambertMaterial({ emissive: '#22150d' }), N), butir = Array.from({ length: N }, () => ({ u: 0 })), o3 = new T.Object3D(), warna = new T.Color(); let noButir = 0;
serpih.frustumCulled = false; for (let i = 0; i < N; i++) { serpih.setMatrixAt(i, o3.matrix.makeScale(0, 0, 0)); serpih.setColorAt(i, warna.set('#fff')); } scene.add(serpih);
function sembur(x, y, z, n, w, kuat, besar) { for (let i = 0; i < n; i++) { const q = Math.random() * 6.283, k = kuat * (0.3 + Math.random() * 0.7), j = noButir++ % N; butir[j] = { x, y, z, vx: Math.sin(q) * k, vz: Math.cos(q) * k, vy: kuat * (0.6 + Math.random() * 0.9), u: 0.9 + Math.random() * 0.5, b: besar * (0.6 + Math.random() * 0.8) }; serpih.setColorAt(j, warna.set(w[i % w.length])); } serpih.instanceColor.needsUpdate = true; }
const LUMPUR = ['#2f1b12', '#3b2417', '#5d3b25'], GABAH = ['#f0b43c', '#ffd271', '#d99a2b'];
const lintasan = Array.from({ length: 8 }, (_, i) => { const m = new T.Mesh(new T.SphereGeometry(1, 6, 5), new T.MeshBasicMaterial({ color: '#fff3d8', transparent: true, opacity: 0.85 - i * 0.09, depthWrite: false, fog: false })); m.visible = false; scene.add(m); return m; });

// ---------- keadaan ----------
let G = A.baru(1), mulai = false, jeda = true, bebas = false, yaw = 0, naik = -0.09, tarik = -1, jedaTembak = 0, antre = false, zoom = false;
let sisa = 0, henti = 0, guncang = 0, film = null, akhir = 0, waktu = 0, pulih = 0;
const MATA = V(0, 1.95, 0), arah = V(), asal = V(), q0 = new T.Quaternion(), pk = V(), tuju = V(), lama = V(), mLihat = new T.Matrix4();
const pilih = L => L[Math.random() * L.length | 0];
const UCAP = {
  kena: ['Kena!', 'Nah, begitu!', 'Pulang sana!', 'Mantap!', 'Jitu!', 'Lari dia!'], balik: ['Padinya balik!', 'Eh, taruh lagi!', 'Itu buat bayar sekolah!'], jauh: ['Wah, jauh sekali!', 'Mata elang!'],
  rendah: ['Kurang tinggi sedikit!', 'Bidik lebih ke atas!'], tinggi: ['Ketinggian!', 'Lewat di atasnya!'], samping: ['Waduh, geser sedikit!', 'Nyaris!'], hilang: ['Yah, padinya dibawa!', 'Lepas satu ikat!'], gali: ['Dia masuk tanah! Lihat gundukannya!'],
};
let jamUcap = 0, jamUmum = 0;
const ucap = (k, paksa) => { if (!paksa && jamUcap > 0.9) return; $('ucap').textContent = pilih(UCAP[k]); $('ucap').classList.add('ada'); jamUcap = 1.5; };
const umum = (a, b, t = 2.2) => { $('umum').innerHTML = a + (b ? `<small>${b}</small>` : ''); $('umum').classList.add('ada'); jamUmum = t; };
const layar = isi => { $('layar').hidden = !isi; if (isi) $('layar').innerHTML = `<div>${isi}</div>`; };
const BUKA = '<h1>Bocah Ketapel</h1><p>Padi hasil panen diincar tikus. Usir mereka dengan ketapelmu.</p><p class="klik">Klik untuk mulai berjaga</p>';

function mulaiBaru() {
  G = A.baru(Math.random() * 1e9 | 0); film = null; henti = guncang = sisa = 0; tarik = -1; jedaTembak = 0.2; antre = zoom = false; akhir = 0; pulih = 0;
  for (const P of [tikusMesh, gundukan, batuMesh]) { for (const m of P.values()) scene.remove(m.akar || m); P.clear(); }
  filmHud(false); layar(''); $('umum').classList.remove('ada'); $('ucap').classList.remove('ada'); padiLama = '';
}
function lanjut() { jeda = false; layar(''); $('rasa').hidden = true; S.mulai(); S.diam(false); if (!mulai) { mulai = true; mulaiBaru(); } }
function berhenti() { if (!mulai || jeda) return; jeda = true; batalTarik(); S.diam(true); layar('<h1>Jeda</h1><p class="klik">Klik untuk lanjut</p>'); }
// Mouse dikunci saat klik. Chrome menolak sebentar sesudah Esc, jadi dicoba dua kali; kalau tetap ditolak, bidikan mengikuti posisi mouse.
let sibuk = false;
async function kunci() {
  if (sibuk) return; sibuk = true; S.mulai();
  const coba = () => new Promise(ya => { const beres = v => { document.removeEventListener('pointerlockchange', a); document.removeEventListener('pointerlockerror', b); clearTimeout(j); ya(v); }, a = () => beres(!!document.pointerLockElement), b = () => beres(false), j = setTimeout(b, 1500); document.addEventListener('pointerlockchange', a); document.addEventListener('pointerlockerror', b); try { const p = kanvas.requestPointerLock(); p?.catch?.(b); } catch { b(); } });
  let ok = await coba(); if (!ok && mulai) { layar('<h1>Jeda</h1><p class="klik">Sebentar...</p>'); await new Promise(r => setTimeout(r, 1300)); ok = await coba(); }
  bebas = !ok; sibuk = false; lanjut();
}
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && !sibuk && !bebas) berhenti(); });
addEventListener('blur', () => { if (bebas) berhenti(); else batalTarik(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { document.exitPointerLock?.(); berhenti(); } });

function setelan() {
  if ($('rasa').hidden) { $('rasa').hidden = false; if (mulai) { berhenti(); layar('<h1>Jeda</h1><p class="klik">Klik di sini untuk mencoba</p>'); } document.exitPointerLock?.(); } else $('rasa').hidden = true;
}
buatPanel($('rasa'), awal, R, setelan);
$('layar').addEventListener('mousedown', e => { if (e.button === 0 && siap) { e.preventDefault(); kunci(); } });
addEventListener('keydown', e => {
  if (e.code === 'F1') { e.preventDefault(); setelan(); }
  if (e.code === 'KeyM' && !e.repeat) umum(S.gantiBisu() ? 'Suara mati' : 'Suara nyala', '', 1);
  if (e.code === 'Escape' && bebas) berhenti();
});
addEventListener('contextmenu', e => e.preventDefault());
const JANGKA = 1.15;
addEventListener('mousemove', e => {
  if (jeda || film) return;
  if (bebas) { yaw = -(e.clientX / innerWidth - 0.5) * 2 * JANGKA; naik = -(e.clientY / innerHeight - 0.5) * 1.1 - 0.05; } else { const k = 0.0019 * R.peka / (zoom ? R.zoom : 1); yaw -= e.movementX * k; naik -= e.movementY * k; }
  yaw = Math.max(-JANGKA, Math.min(JANGKA, yaw)); naik = Math.max(-0.6, Math.min(0.75, naik));
});
addEventListener('mousedown', e => {
  if (jeda || e.target.closest?.('#rasa,#layar')) return;
  if (e.button === 2) { if (!film && !akhir) zoom = !zoom; return; }
  if (e.button !== 0) return;
  if (film) { film.lewati = true; return; }
  if (akhir) { if (akhir > 0.9) mulaiBaru(); return; }
  antre = true; // karet menarik sendiri; klik yang datang terlalu cepat ditembakkan begitu siap
});
function batalTarik() { antre = false; if (tarik >= 0) { tarik = -1; S.lepasKaret(); } }
function arahkan() { kamera.position.copy(MATA); kamera.rotation.set(naik, yaw, 0); kamera.updateMatrixWorld(); asal.copy(KANTONG).applyMatrix4(kamera.matrixWorld); // titik lepas ada di bawah titik bidik; arahnya dibuat bertemu 60 m di depan
  arah.set(0, 0, -60).applyMatrix4(kamera.matrixWorld).sub(asal).normalize(); }
function lepas() {
  tarik = -1; antre = false; jedaTembak = R.jeda; arahkan(); S.lepas(1);
  const b = A.tembak(G, R, asal, arah), lamaTerbang = R.kameraBatu > 0 && !tenang.matches ? A.ramalTerakhir(G, R, b.id) : 0;
  if (lamaTerbang) { film = { id: b.id, t: 0, laju: Math.min(1, lamaTerbang / (R.kameraBatu * 0.5)), kena: null }; pk.copy(kamera.position); lama.copy(asal).addScaledVector(arah, 5); filmHud(true); }
}
const filmHud = ya => { $('hud').classList.toggle('film', ya); $('film').hidden = !ya; };

// ---------- kejadian dari aturan ----------
const tikusKe = id => G.tikus.find(r => r.id === id) || { x: 0, y: 0, z: -20 };
const pan = r => { const s = Math.atan2(r.x, -r.z) + yaw; return Math.sin(s); }, jauh = r => Math.hypot(r.x, r.z);
function kejadian(k) {
  const r = k.r ? tikusKe(k.r) : k;
  switch (k.apa) {
    case 'gelombang': S.kentongan(k.ke + 1); umum(`Gelombang ${k.ke + 1}: ${A.GELOMBANG[k.ke].length} tikus`, ['Tembak saat tikusnya berhenti mengendus', 'Ada penggali. Tunggu di ujung gundukannya', 'Yang terakhir. Dari segala arah!'][k.ke], 2.6); break;
    case 'bersih': umum('Aman sebentar', `Berikutnya ${A.GELOMBANG[G.ke].length} tikus. Dengarkan kentongan`); break;
    case 'muncul': S.kresek(jauh(r), pan(r)); break;
    case 'endus': S.cicit(jauh(r) * 1.6, pan(r)); break;
    case 'gali': S.gali(jauh(r), pan(r)); sembur(r.x, 0.1, r.z, 14, ['#c08a55', '#d6a06a'], 2.2, 0.1); if (!G.sudahGali) { G.sudahGali = true; ucap('gali', true); } break;
    case 'keluar': S.gali(jauh(r), pan(r)); sembur(r.x, 0.1, r.z, 20, ['#c08a55', '#d6a06a'], 3, 0.11); break;
    case 'ambil': S.kresek(jauh(r), pan(r)); sembur(r.x, 0.5, r.z, 6, GABAH, 1.3, 0.06); break;
    case 'hilang': S.padiHilang(); ucap('hilang', true); break;
    case 'kena':
      S.kena(R); S.cicit(jauh(r) * 0.5, pan(r)); henti = R.henti; guncang = tenang.matches ? 0 : R.getar; sembur(k.x, k.y, k.z, k.bawa ? 34 : 16, GABAH, 3, 0.075); if (film?.id === k.b) film.kena = r;
      ucap(k.bawa ? 'balik' : k.jarak > 27 ? 'jauh' : 'kena', true); break;
    case 'jatuh': sembur(k.x, 0.05, k.z, 18, LUMPUR, 2.6, 0.1); S.tanah(jauh(k), pan(k)); break;
    case 'tanah': sembur(k.x, 0.05, k.z, 7, LUMPUR, 1.8, 0.07); S.tanah(jauh(k), pan(k)); if (k.dekat < 2.2 && k.selip) ucap(k.selip); break;
    case 'menang': case 'kalah': G.usai = k.apa; G.usaiPada = waktu + (film ? 0 : 0.6); break;
  }
}
function tutupPermainan() {
  akhir = 0.01; batalTarik(); $('umum').classList.remove('ada'); const n = A.sisaPadi(G), jitu = G.tembakan ? Math.round(G.kena / G.tembakan * 100) : 0;
  if (G.usai === 'menang') { S.menang(); layar(`<h1>${n === A.JUMLAH_PADI ? 'Padinya utuh!' : 'Panen selamat!'}</h1><p>${n} dari ${A.JUMLAH_PADI} ikat padi terjaga</p><p>${G.kena} tikus diusir dengan ${G.tembakan} batu, ${jitu}% kena</p><p class="klik">Klik untuk berjaga lagi</p>`); } else { S.kalah(); layar(`<h1>Padinya habis</h1><p>Sampai gelombang ${G.ke + 1}, ${G.kena} tikus sempat kamu usir</p><p class="klik">Klik untuk coba lagi</p>`); }
}

// ---------- gambar ----------
const IKAT = '<path d="M9 30 10 17Q4 14 2 4q5 1 8 8Q9 5 11 0q2 5 1 12 3-7 8-8-2 10-8 13l1 13z"/>'; let padiLama = '', keLama = '';
function hud() {
  const s = G.padi.map(p => p.st === 'pulang' ? 'rumah' : p.st).join(); if (s !== padiLama) { padiLama = s; $('padi').innerHTML = s.split(',').map(c => `<svg viewBox="0 0 22 30" class="${c}">${IKAT}</svg>`).join(''); $('padi').setAttribute('aria-label', A.sisaPadi(G) + ' ikat padi tersisa'); }
  const n = A.GELOMBANG[G.ke].length, t = A.sisaTikus(G), kunciKe = G.ke + '/' + t; if (kunciKe !== keLama) { keLama = kunciKe; $('ke').innerHTML = `Gelombang ${G.ke + 1} dari ${A.GELOMBANG.length}<b>${t ? `Sisa ${t} dari ${n} tikus` : 'Tikus habis'}</b><i><span style="width:${t / n * 100}%"></span></i>`; }
  const k = tarik < 0 ? 0 : Math.min(1, tarik / R.tarik); $('bidik').querySelector('.isi').style.strokeDashoffset = 113 * (1 - k); $('bidik').classList.toggle('penuh', k >= 1);
}
function samakan(P, daftar, buat) { const ada = new Set(daftar.map(d => d.id)); for (const [id, m] of P) if (!ada.has(id)) { scene.remove(m.akar || m); P.delete(id); } for (const d of daftar) if (!P.has(d.id)) { const m = buat(d); P.set(d.id, m); scene.add(m.akar || m); } }
function gambarDunia(dt, dtMain, u) {
  samakan(tikusMesh, G.tikus, buatTikus);
  for (const r of G.tikus) { const m = tikusMesh.get(r.id); r.gx = r.px + (r.x - r.px) * u; r.gy = r.py + (r.y - r.py) * u; r.gz = r.pz + (r.z - r.pz) * u; m.akar.position.set(r.gx, r.gy, r.gz); m.akar.rotation.y = r.h; m.gerak(r, waktu, dtMain); }
  const galian = G.tikus.filter(r => r.st === 'gali' || r.st === 'muncul'); samakan(gundukan, galian, () => new T.Mesh(gGundukan, mat));
  for (const r of galian) { const m = gundukan.get(r.id), diam = r.lagiMuncul; m.position.set(r.gx + (diam ? Math.sin(waktu * 50) * 0.04 : 0), 0, r.gz); m.scale.setScalar(r.st === 'muncul' ? Math.max(0.01, 1.2 - r.t * 0.8) : diam ? 1.8 : 1.4); m.rotation.y = waktu * 2; if (r.st === 'gali' && dtMain && Math.random() < dtMain * 14) sembur(r.gx, 0.1, r.gz, 1, ['#c08a55'], 1.6, 0.1); }
  G.padi.forEach((p, i) => { const m = padiMesh[i], r = p.st === 'dibawa' && G.tikus.find(q => q.bawa === i); m.visible = p.st !== 'hilang'; if (r) { m.position.set(r.gx - Math.sin(r.h) * 0.42, 0.58, r.gz - Math.cos(r.h) * 0.42); m.rotation.set(Math.PI / 2, r.h, 0, 'YXZ'); m.scale.setScalar(0.85); } else { m.position.set(p.x, p.y, p.z); m.rotation.set(0, i, p.st === 'pulang' ? p.t * 6 * (p.t < 1.5 ? 1 : 0) : 0); m.scale.setScalar(1.1); } });
  samakan(batuMesh, G.batu, () => { const g = new T.Group(); g.add(new T.Mesh(gBatu, mBatu), new T.Mesh(gEkor, mEkor)); return g; });
  for (const b of G.batu) { const m = batuMesh.get(b.id); m.position.set(b.px + (b.x - b.px) * u, b.py + (b.y - b.py) * u, b.pz + (b.z - b.pz) * u); m.lookAt(m.position.x + b.vx, m.position.y + b.vy, m.position.z + b.vz); m.children[1].scale.z = film ? 0.7 : 2.2; m.children[1].visible = b.t > 0.04; m.children[0].rotation.x = b.t * 20; }
  for (let i = 0; i < N; i++) { const p = butir[i]; if (!(p.u > 0)) continue; p.u -= dtMain; p.vy -= 9.8 * dtMain; p.x += p.vx * dtMain; p.y += p.vy * dtMain; p.z += p.vz * dtMain; if (p.y < 0.03) { p.y = 0.03; p.vx = p.vz = p.vy = 0; } o3.position.set(p.x, p.y, p.z); o3.rotation.set(p.u * 5, i, 0); o3.scale.setScalar(p.u > 0 ? p.b * Math.min(1, p.u * 4) : 0); o3.updateMatrix(); serpih.setMatrixAt(i, o3.matrix); }
  serpih.instanceMatrix.needsUpdate = true;
}
function gambarKamera(dt, u) {
  if (film) {
    const b = G.batu.find(q => q.id === film.id), r = film.kena, m = Math.min(1, dt * 14);
    if (b) { const x = b.px + (b.x - b.px) * u, y = b.py + (b.y - b.py) * u, z = b.pz + (b.z - b.pz) * u, vh = Math.hypot(b.vx, b.vy, b.vz); tuju.set(x - b.vx / vh * 1.5 + b.vz / vh * 0.35, Math.max(0.45, y - b.vy / vh * 1.5 + 0.28), z - b.vz / vh * 1.5 - b.vx / vh * 0.35); film.t < 0.12 ? pk.lerp(tuju, 0.35) : pk.copy(tuju); lama.lerp(q3.set(x + b.vx * 0.12, y + b.vy * 0.12, z + b.vz * 0.12), m); }
    else if (r) { const d = Math.hypot(r.x, r.z) || 1; tuju.set(r.x - r.x / d * 2.9 + 0.9, 1.05, r.z - r.z / d * 2.9); pk.lerp(tuju, Math.min(1, dt * 5)); lama.lerp(q3.set(r.gx ?? r.x, 0.5 + (r.gy ?? 0) * 0.7, r.gz ?? r.z), m); }
    kamera.position.copy(pk); kamera.up.set(0, 1, 0); kamera.quaternion.setFromRotationMatrix(mLihat.lookAt(pk, lama, kamera.up)); kamera.fov += (58 - kamera.fov) * m; ketapel.akar.visible = false;
  } else {
    arahkan();
    if (pulih > 0) { pulih = Math.max(0, pulih - dt); const s = 1 - pulih / 0.2, h = s * s * (3 - 2 * s); q0.copy(kamera.quaternion); kamera.quaternion.copy(qFilm).slerp(q0, h); kamera.position.lerpVectors(pk, MATA, h); }
    if (guncang > 0) { const g = R.getarKuat * Math.PI / 180 * guncang / (R.getar || 1); kamera.rotation.x += Math.sin(waktu * 95) * g; kamera.rotation.y += Math.sin(waktu * 83 + 1) * g; }
    const f = zoom ? 2 * Math.atan(TAN30 / R.zoom) * 180 / Math.PI : 60; kamera.fov += (f - kamera.fov) * (tenang.matches ? 1 : Math.min(1, dt * 16)); const p = perbesar(); ketapel.akar.scale.set(p, p, 1); // ketapel tetap sebesar semula di layar
    ketapel.akar.visible = pulih <= 0;
  }
  guncang = Math.max(0, guncang - dt); kamera.updateProjectionMatrix();
}
const TAN30 = Math.tan(Math.PI / 6), perbesar = () => Math.tan(kamera.fov * Math.PI / 360) / TAN30;
const q3 = V(), qFilm = new T.Quaternion();
function gambarLintasan() {
  const ada = tarik >= 0 && !film && R.prediksi > 0; if (ada) arahkan(); const v = R.vMaks, p = perbesar();
  lintasan.forEach((m, i) => { m.visible = ada; if (!ada) return; const t = R.prediksi * (i + 1.2) / 8; m.position.set(asal.x + arah.x * v * t, asal.y + arah.y * v * t - R.gravitasi * t * t / 2, asal.z + arah.z * v * t); m.scale.setScalar((0.004 * m.position.distanceTo(asal) + 0.008) * p); });
}

let siap = false, lalu = performance.now();
function bingkai(kini) {
  requestAnimationFrame(bingkai); const dt = Math.min(R.batasBingkai, Math.max(0, (kini - lalu) / 1000)); lalu = kini;
  if (uji?.beku) return;
  let dtMain = 0;
  if (!jeda) {
    waktu += dt; jedaTembak = Math.max(0, jedaTembak - dt); 
    if (!film && !akhir) { if (tarik >= 0) tarik += dt; else if (jedaTembak <= 0) { tarik = 0; S.tarikKaret(R.tarik); } if (antre && tarik >= R.tarik) lepas(); }
    if ((jamUcap -= dt) <= 0) $('ucap').classList.remove('ada'); if ((jamUmum -= dt) <= 0) $('umum').classList.remove('ada');
    let skala = uji?.laju || 1; if (film) { film.t += dt; skala = film.kena ? 0.4 : film.laju; }
    dtMain = henti > 0 ? 0 : dt * skala; henti = Math.max(0, henti - dt); sisa += dtMain;
    while (sisa >= A.LANGKAH) { sisa -= A.LANGKAH; A.langkah(G, R); const K = G.kejadian; G.kejadian = []; K.forEach(kejadian); }
    if (film && (film.lewati || film.t >= R.kameraBatu - 0.2 || !film.kena && !G.batu.some(b => b.id === film.id))) { qFilm.copy(kamera.quaternion); pulih = film.lewati ? 0 : 0.2; film = null; filmHud(false); }
    if (G.usai && !akhir && !film && waktu >= G.usaiPada) tutupPermainan(); if (akhir) akhir += dt;
  }
  const u = sisa / A.LANGKAH; gambarDunia(dt, dtMain, u); gambarKamera(dt, u); ketapel.gerak(tarik < 0 ? 0 : Math.max(0.01, Math.min(1, tarik / R.tarik)), jedaTembak <= 0 || tarik >= 0, Math.min(dt, 0.02), waktu); gambarLintasan(); sawah.gerak(waktu, tenang.matches); hud(); gambar.render(scene, kamera);
}
const uji = new URLSearchParams(location.search).has('uji') ? { laju: 1, get G() { return G; }, R, get film() { return film; }, get jeda() { return jeda; }, get bebas() { return bebas; }, get akhir() { return akhir; }, get tarik() { return tarik; }, get siapTembak() { return tarik >= R.tarik; }, get zoom() { return zoom; }, arah: (y, n) => { yaw = y; naik = n; }, bidik: () => [yaw, naik], kamera, A } : null;
if (uji) window.__uji = uji;
layar(BUKA); siap = true; window.__siap = true; requestAnimationFrame(bingkai);
