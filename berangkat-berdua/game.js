'use strict';
/* Berangkat Berdua. Aturan dan angka berasal dari prototipe kotak (mockup/duren versi 4) yang sudah disetujui.
   Selama dilihat bayangan diam. Dia hanya berubah tempat kalau seluruh pohonnya di luar pandangan. */
// ===== Angka yang boleh diubah =====
const ATUR = {
  duren: 7,               // jumlah yang harus dibawa pulang
  lama: 300,              // detik, dari jam 2 sampai jam 4
  jalan: 2.5,             // meter per detik
  jatuh: [9, 17],         // meter, jarak duren jatuh darimu
  muncul: [1, 2],         // setelah duren ke berapa bayangan pertama dan kedua mulai ada
  intip: [.2, .34],       // meter, bagian badan yang kelihatan di samping batang
  lebar: .2,              // radian, setengah lebar sorot yang dihitung mengenai badan
  jangkau: 10,            // meter, sejauh ini sorotmu mengenai sosok
  sadar: .9,              // detik kena sorot sampai dia menyelinap pergi, lalu ada di belakangmu
  ikut: 15,               // detik dia ada di belakangmu
  balik: [1.1, 1.9],      // radian dari arah hadap saat dia datang: jarinya mulai kelihatan, lalu kamu ditangkap (pelan atau cepat sama saja)
  goda: [2.2, 3.2],       // detik sampai godaan pertama, lalu jeda antar godaan
  ubah: [.45, .9],        // peluang dia berubah setelah kamu berpaling, dari duren 0 sampai duren terakhir
  caranya: [.5, .8],      // di bawah angka pertama: ganti sisi di pohon yang sama; di bawah angka kedua: pindah pohon; sisanya: hilang
  berpaling: [.8, 2.2],   // detik di luar pandangan sebelum dia berubah
  kembali: [[8, 14], [3, 6]], // detik sampai yang hilang muncul lagi, dari duren 0 sampai duren terakhir
  dekat: [11, 6],         // meter, sedekat ini dia berani pindah, dari duren 0 sampai duren terakhir
  takutUdin: 4.5,         // meter, bayangan pergi kalau Udin sedekat ini
  condong: [8, 3],        // meter, mulai condong keluar sampai condong penuh saat kamu mendekat
  buah: 3,                // duren yang tergeletak bersamaan
  umpan: .65,             // peluang duren yang baru jatuh ditunggui bayangan
  janji: 12,              // detik duren yang ditunjuk Udin dijamin aman
  temanDekat: .45,        // peluang Udin mencari di dekat duren yang aman
  jebak: 3.6,             // meter, duren jadi jebakan kalau dia sedekat ini dengannya
  sempat: .4,             // detik dia harus pernah terlihat dari jarak jauh sebelum bisa menarikmu
  tarik: 2.3,             // meter, sedekat ini ke duren jebakan kamu ditarik
  ranting: 4,             // meter, bunyi ranting patah sebagai tanda terakhir
};
const T = {
  id: { judul: 'Berangkat Berdua', menu: 'Menu', a1: 'Kamu dan Udin mencari duren jatuh malam-malam. Dengarkan bunyinya, lalu cari di rumput pakai senter. Kalau bingung, senter Udin.',
    a2: '<b>Sebelum mendekat, periksa pohon di dekat durennya.</b> Kalau ada yang mengintip dari baliknya, cari duren lain atau usir dia.', a3: '<b>Senter bisa mengusir dia,</b> tapi sesudah itu dia ada di belakangmu. Apa pun yang kamu dengar, jangan menoleh ke belakang sampai jangkriknya bunyi lagi. Di dekat Udin dia tidak berani.',
    mulai: 'Masuk kebun', semua: 'Semua game horor', kPc: 'W A S D berjalan, tetikus menoleh, klik atau F untuk senter, P jeda.', kHp: 'Geser sisi kiri layar untuk berjalan, sisi kanan untuk menoleh.', awas: 'Tanpa jump scare. Paling terasa malam hari, pakai earphone.',
    jeda: 'Jeda', peka: 'Kepekaan', volume: 'Volume', terang: 'Kecerahan', lanjut: 'Lanjut', keluar: 'Ke layar awal', bahasa: 'English', mutu: ['Gambar: ringan', 'Gambar: bagus'], senter: 'Senter',
    arah: ['di depanmu', 'di belakangmu', 'di depan kirimu', 'di depan kananmu', 'di kirimu', 'di kananmu', 'di belakang kirimu', 'di belakang kananmu'],
    tunggu: 'Tunggu ada yang jatuh.', jatuh: 'Gedebuk, @.', diam: 'Dia di belakangmu. Jangan menoleh ke belakang.', tetap: 'Yang ini tidak mau pergi.', sunyi: 'Jangan menoleh', ayo: 'Udin: “Ayo pulang.”', silau: 'Udin: “Silau, woi!”', silauDuren: 'Udin: “Silau, woi! Itu ada duren @.”',
    dapat1: 'Dapat satu. Mulai sekarang, periksa dulu pohonnya.', dapat: 'Dapat #.', cukup: 'Cukup. Kembali ke gerobak.', kembali: 'Kembali ke gerobak, @.', terdekat: 'Yang paling dekat @.', goda: { langkah: 'Ada langkah kaki di belakangmu.', siul: 'Ada yang bersiul, dekat sekali.', panggil: 'Dari belakang: “Eh, tunggu aku!”', bahu: 'Ada yang menepuk bahumu.' }, menoleh: 'Kamu menoleh.', pergi: 'Dia sudah pergi.', pagar: 'Pagar kebun. Jangan lebih jauh.',
    udinBerdua: 'Udin pulang berdua.', duluan: 'Udin jalan duluan.', hilang: 'Kamu hilang.', masih: 'Kamu masih di kebun.', kKalah: 'Udin tidak mencarimu. Menurut dia, kamu berjalan di sebelahnya sampai rumah.', menang: 'Pulang berdua.', kMenang: 'Tujuh duren dan satu teman. Yang di balik pohon tidak ikut. Belum.', ulang: 'Coba lagi', lagi: 'Main lagi', jml: 'duren' },
  en: { judul: 'Two Went Out', menu: 'Menu', a1: 'You and Udin are out at night, looking for fallen durians. Listen for the thud, then search the grass with your flashlight. If you get lost, shine it on Udin.',
    a2: '<b>Before you get close, check the tree next to the durian.</b> If someone is peeking from behind it, find another one or drive it off.', a3: '<b>Your light can drive it away,</b> but then it will be right behind you. Whatever you hear, do not look back until the crickets start again. It does not dare come near Udin.',
    mulai: 'Enter the orchard', semua: 'All horror games', kPc: 'W A S D to walk, mouse to look, click or F for the flashlight, P to pause.', kHp: 'Drag the left side of the screen to walk, the right side to look.', awas: 'No jump scares. Best at night, with earphones.',
    jeda: 'Paused', peka: 'Sensitivity', volume: 'Volume', terang: 'Brightness', lanjut: 'Continue', keluar: 'Back to title', bahasa: 'Bahasa Indonesia', mutu: ['Graphics: light', 'Graphics: high'], senter: 'Light',
    arah: ['ahead of you', 'behind you', 'ahead, to your left', 'ahead, to your right', 'to your left', 'to your right', 'behind you, to the left', 'behind you, to the right'],
    tunggu: 'Wait for one to fall.', jatuh: 'Thud, @.', diam: 'It is behind you. Do not look back.', tetap: 'This one will not leave.', sunyi: 'Don’t look back', ayo: 'Udin: “Let’s go home.”', silau: 'Udin: “Hey, my eyes!”', silauDuren: 'Udin: “Hey, my eyes! There’s a durian @.”',
    dapat1: 'Got one. From now on, check the tree first.', dapat: 'That makes #.', cukup: 'That is enough. Back to the cart.', kembali: 'Back to the cart, @.', terdekat: 'The nearest one is @.', goda: { langkah: 'There are footsteps behind you.', siul: 'Someone is whistling, very close.', panggil: 'From behind: “Hey, wait for me!”', bahu: 'Something taps your shoulder.' }, menoleh: 'You looked back.', pergi: 'It is gone.', pagar: 'The orchard fence. No further.',
    udinBerdua: 'Udin is not walking home alone.', duluan: 'Udin goes on ahead.', hilang: 'You are gone.', masih: 'You are still in the orchard.', kKalah: 'Udin never came looking. He says you walked beside him all the way home.', menang: 'Two went home.', kMenang: 'Seven durians and one friend. The one behind the tree did not come along. Not yet.', ulang: 'Try again', lagi: 'Play again', jml: 'durians' },
};
const R = 28, $ = id => document.getElementById(id), hp = matchMedia('(pointer:coarse)').matches;
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sudut = q => Math.atan2(Math.sin(q), Math.cos(q)), isi = (t, a, b) => t.replace('#', a).replace('@', b);
const acak = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const benih = b => () => (b = b * 16807 % 2147483647) / 2147483647;
// ===== Pengaturan tersimpan =====
const P = { peka: 1, vol: 1, terang: 1, mutu: hp ? 0 : 1, bhs: /^(id|ms|jv|su)/i.test(navigator.language) ? 'id' : 'en' };
try { const s = JSON.parse(localStorage.getItem('berangkat_berdua') || '{}'); for (const k in P) if (typeof s[k] === typeof P[k]) P[k] = s[k]; } catch (e) {}
try { const b = localStorage.getItem('bahasa_horor'); if (T[b]) P.bhs = b; } catch (e) {} // pilihan bahasa bersama halaman horor
if (!T[P.bhs]) P.bhs = 'id'; let L = T[P.bhs];
const simpan = () => { try { localStorage.setItem('berangkat_berdua', JSON.stringify(P)); } catch (e) {} };
// ===== Bunyi: jangkrik, angin, langkah, duren jatuh, ranting. Tidak ada suara hantu. =====
let ac = null, induk, gKrik, gAngin; const stok = {};
function siapkanSuara() {
  if (ac) return ac.resume();
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC(); induk = ac.createGain(); induk.gain.value = P.vol * .8; induk.connect(ac.createDynamicsCompressor()).connect(ac.destination);
  const n = ac.sampleRate * 6, b = ac.createBuffer(2, n, ac.sampleRate); // paduan jangkrik, kiri dan kanan sedikit berbeda
  for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (const [f, jd, g0, v] of [[4100, .75, k * .11, .5], [4700, 1, .3 + k * .2, .25], [3650, 1.5, .7 - k * .3, .3], [5200, .6, .15 + k * .25, .1]]) for (let i = 0; i < n; i++) { const t = i / ac.sampleRate, q = (t + g0) % jd; if (q < .27) d[i] += Math.sin(t * f * 6.2832) * Math.sin(q % .09 / .09 * Math.PI) ** 2 * v; } }
  const s = ac.createBufferSource(); s.buffer = b; s.loop = true; gKrik = ac.createGain(); gKrik.gain.value = 0; s.connect(gKrik).connect(induk); s.start();
  for (const n in window.REKAMAN || {}) { if (n === 'korek') continue; const b = Uint8Array.from(atob(REKAMAN[n]), c => c.charCodeAt(0)).buffer; Promise.resolve(ac.decodeAudioData(b)).then(b => { stok[n] = b;
    if (n === 'angin') { const s = ac.createBufferSource(); gAngin = ac.createGain(); s.buffer = b; s.loop = true; s.loopStart = .05; s.loopEnd = b.duration - .15; s.connect(gAngin).connect(induk); gAngin.gain.value = 0; s.start(); } }).catch(() => {}); }
}
function sambung(b, keras, arah, laju = 1) { const s = ac.createBufferSource(), v = ac.createGain(), p = ac.createStereoPanner(); s.buffer = b; s.playbackRate.value = laju; v.gain.value = keras; p.pan.value = clamp(arah, -1, 1); s.connect(v).connect(p).connect(induk); s.start(); }
function bunyi(lama, f, keras, arah = 0) { if (!ac) return; const n = Math.round(ac.sampleRate * lama), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = f(i / ac.sampleRate); sambung(b, keras, arah); }
const kanan = (x, z) => { const a = x - px, b = z - pz, d = Math.hypot(a, b) || 1; return (Math.cos(yaw) * a - Math.sin(yaw) * b) / d; };
const daun = (keras, arah) => { const r = stok['tanah' + (1 + Math.random() * 5 | 0)]; if (ac && r) sambung(r, keras, arah, rnd(.92, 1.08)); };
const gedebuk = (x, z) => { let l = 0; bunyi(.7, t => { l += (Math.random() * 2 - 1 - l) * .25; return Math.sin(6.2832 * (52 * t - 14 * t * t)) * Math.exp(-t * 9) + l * Math.exp(-t * 11) * .8; }, .85, kanan(x, z)); };
const ranting = a => bunyi(.12, t => (Math.random() * 2 - 1) * (Math.exp(-t * 160) + (t > .045 ? Math.exp(-(t - .045) * 120) * .7 : 0)), .55, a);
const kedip = () => bunyi(.03, t => (Math.random() * 2 - 1) * Math.exp(-t * 260), .35);
const ambil = () => bunyi(.25, t => Math.sin(t * 190 * 6.2832) * Math.exp(-t * 18), .5);
// ===== Pembuat bentuk: kumpulan segitiga berwarna =====
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), W = h => new THREE.Color(h), campur = (a, b, t) => a.clone().lerp(b, t);
class Bentuk {
  constructor() { this.p = []; this.c = []; }
  t(v, w) { if (v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).lengthSq() < 1e-14) return this; v.forEach((q, i) => { this.p.push(q.x, q.y, q.z); const k = Array.isArray(w) ? w[i] : w; this.c.push(k.r, k.g, k.b); }); return this; }
  k(a, b, c, d, w) { const q = Array.isArray(w) ? w : [w, w, w, w]; return this.t([a, b, c], [q[0], q[1], q[2]]).t([a, c, d], [q[0], q[2], q[3]]); }
  // tabung mengikuti titik-titik [x, y, z, jari-jari, gepeng]
  tabung(ti, n, warna) { const cin = ti.map(([x, y, z, r, s = 1]) => [...Array(n)].map((_, i) => { const a = i / n * 6.2832; return V3(x + Math.cos(a) * r, y, z + Math.sin(a) * r * s); }));
    for (let j = 0; j < ti.length - 1; j++) for (let i = 0; i < n; i++) { const e = (i + 1) % n; this.k(cin[j][i], cin[j + 1][i], cin[j + 1][e], cin[j][e], warna(j, i)); } return this; }
  kotak(x, y, z, w, h, d, warna) { const e = new THREE.BoxGeometry(w, h, d).toNonIndexed().attributes.position; for (let i = 0; i < e.count; i += 3) this.t([0, 1, 2].map(j => V3(x + e.getX(i + j), y + e.getY(i + j), z + e.getZ(i + j))), typeof warna === 'function' ? warna(i) : warna); return this; }
  geo(lembut) { const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); e.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); e.computeVertexNormals();
    if (lembut) { const p = this.p, n = e.attributes.normal, m = new Map(), kn = i => [0, 1, 2].map(k => Math.round(p[i * 3 + k] * 1e4)).join(); for (let i = 0; i < n.count; i++) { const k = kn(i), v = m.get(k) || V3(0, 0, 0); v.x += n.getX(i); v.y += n.getY(i); v.z += n.getZ(i); m.set(k, v); } for (let i = 0; i < n.count; i++) { const v = m.get(kn(i)).clone().normalize(); n.setXYZ(i, v.x, v.y, v.z); } } return e; }
}
const bahanWarna = o => new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, ...o });
const kanvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const bulat = (u, henti) => kanvas(u, u, q => { const l = q.createRadialGradient(u / 2, u / 2, 0, u / 2, u / 2, u / 2); henti.forEach(([a, w]) => l.addColorStop(a, w)); q.fillStyle = l; q.fillRect(0, 0, u, u); });
// ===== Panggung =====
const rd = new THREE.WebGLRenderer({ canvas: $('c3'), antialias: true, powerPreference: 'high-performance' }); rd.toneMapping = THREE.ACESFilmicToneMapping; rd.shadowMap.enabled = true; rd.shadowMap.type = THREE.PCFShadowMap;
const KABUT = W('#34495e'), sc = new THREE.Scene(); sc.background = KABUT; sc.fog = new THREE.Fog(KABUT, 4, 36);
const cam = new THREE.PerspectiveCamera(68, 1, .05, 120); cam.rotation.order = 'YXZ'; sc.add(cam);
sc.add(new THREE.HemisphereLight('#6f93b8', '#10170f', .42));
const bulanL = new THREE.DirectionalLight('#a9c8ee', .95); bulanL.position.set(18, 30, -44); bulanL.shadow.mapSize.set(2048, 2048); Object.assign(bulanL.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: 1, far: 120 }); bulanL.shadow.bias = -.0008; bulanL.shadow.normalBias = .05; bulanL.shadow.autoUpdate = false; sc.add(bulanL, bulanL.target);
const senter = new THREE.SpotLight('#ffe9c4', 0, 34, .37, .75, 1.35); senter.castShadow = true; senter.shadow.mapSize.set(hp ? 512 : 1024, hp ? 512 : 1024); senter.shadow.camera.near = .3; senter.shadow.bias = -.002; senter.shadow.autoUpdate = false; cam.add(senter, senter.target);
// Langit dan bulan
const langit = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 16), new THREE.MeshBasicMaterial({ map: kanvas(4, 256, q => { const l = q.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, '#060b16'); l.addColorStop(.32, '#15263a'); l.addColorStop(.5, '#34495e'); l.addColorStop(1, '#34495e'); q.fillStyle = l; q.fillRect(0, 0, 4, 256); }), side: THREE.BackSide, fog: false, depthWrite: false })); langit.renderOrder = -3; sc.add(langit);
const bulanM = new THREE.Group(); { const h = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), new THREE.MeshBasicMaterial({ map: bulat(256, [[0, '#cfe2ff80'], [.12, '#b0ccf048'], [.3, '#9cc0ee1c'], [.6, '#9cc0ee07'], [1, '#9cc0ee00']]), transparent: true, fog: false, depthWrite: false }));
  const t = kanvas(256, 256, q => { q.fillStyle = '#f4f1df'; q.beginPath(); q.arc(128, 128, 126, 0, 7); q.fill(); q.globalCompositeOperation = 'source-atop'; const r = benih(5); for (let i = 0; i < 26; i++) { q.fillStyle = `rgba(150,155,150,${.1 + r() * .16})`; q.beginPath(); q.arc(r() * 256, r() * 256, 8 + r() * 34, 0, 7); q.fill(); } });
  const b = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ map: t, transparent: true, fog: false, depthWrite: false, toneMapped: false })); h.renderOrder = -2; b.renderOrder = -1; bulanM.add(h, b); sc.add(bulanM); }
// Tanah berdaun kering
{ const t = kanvas(512, 512, q => { const r = benih(3); q.fillStyle = '#3b3626'; q.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { q.fillStyle = ['#2a2a1c', '#4d4430', '#5f4a2c', '#33351f', '#6e5a38'][r() * 5 | 0]; q.globalAlpha = .25 + r() * .4; q.save(); q.translate(r() * 512, r() * 512); q.rotate(r() * 6.3); q.beginPath(); q.ellipse(0, 0, 2 + r() * 7, 1 + r() * 2.4, 0, 0, 7); q.fill(); q.restore(); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(36, 36); t.anisotropy = 4; const m = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshLambertMaterial({ map: t })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; sc.add(m); }
// Duren: kulit berduri hijau kekuningan
const buatDuren = (n, k) => { const b = new Bentuk(), r = benih(8), a = W('#6f7a2c'), c = W('#b5a94a'), u = W('#e3d58a'); for (let i = 0; i < n; i++) { const y = 1 - (i + .5) / n * 2, q = Math.sqrt(1 - y * y), f = i * 2.39996, v = V3(Math.cos(f) * q, y, Math.sin(f) * q), s = V3(-Math.sin(f), 0, Math.cos(f)), w = v.clone().cross(s), p = V3(v.x * .15, .2 + v.y * .185, v.z * .15), uj = p.clone().addScaledVector(v, .05 + r() * .015), wr = campur(a, c, r());
    const t = [0, 1, 2, 3].map(j => p.clone().addScaledVector(s, Math.cos(j * 1.5708) * k).addScaledVector(w, Math.sin(j * 1.5708) * k)); for (let j = 0; j < 4; j++) b.t([t[j], uj, t[(j + 1) % 4]], [wr, u, wr]); }
  b.tabung([[0, .03, 0, .08], [0, .1, 0, .135], [0, .2, 0, .155], [0, .3, 0, .135], [0, .38, 0, .05]], 10, () => a); b.tabung([[0, .36, 0, .022], [.01, .46, 0, .016], [.02, .5, 0, .02]], 6, () => W('#5a4526')); return b.geo(); }, GDUREN = buatDuren(hp ? 90 : 150, .03);
// Pohon duren: batang lurus tinggi. r = jari-jari, dipakai juga untuk tabrakan dan untuk menghitung siapa yang tertutup
const POHON = []; for (let i = 0; i < 4000 && POHON.length < 150; i++) { const x = rnd(-40, 40), z = rnd(-40, 40); if (Math.hypot(x, z) < 7.5 || Math.abs(x) < 2.8 && z < 0 || POHON.some(p => Math.hypot(p.x - x, p.z - z) < 4.6)) continue; POHON.push({ x, z, r: rnd(.28, .5) }); }
const o3 = new THREE.Object3D(), banyak = (geo, b, arr, atur, bayang) => { const m = new THREE.InstancedMesh(geo, b, arr.length); arr.forEach((a, i) => { o3.position.set(0, 0, 0); o3.rotation.set(0, 0, 0); o3.scale.set(1, 1, 1); atur(o3, a, i); o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); }); m.frustumCulled = false; m.castShadow = bayang; m.receiveShadow = true; sc.add(m); return m; };
{ const r = benih(12), k = [W('#5a4a3a'), W('#524335'), W('#604f3f'), W('#544a3a')], b = new Bentuk(); b.tabung([[0, -.1, 0, 1.6], [0, .22, 0, 1.24], [0, .7, 0, 1.13], [0, 1.6, 0, 1.08], [0, 3, 0, 1.02], [0, 5.5, 0, .92], [0, 9, 0, .78], [0, 14, 0, .5]], 14, (j, i) => campur(k[i * 3 % 4], W('#26301c'), j ? .1 * (i % 3) : .5));
  banyak(b.geo(true), bahanWarna(), POHON, (o, p, i) => { o.position.set(p.x, 0, p.z); o.rotation.y = i * 2.4; o.scale.set(p.r, 1, p.r); }, true);
  const g = new THREE.IcosahedronGeometry(1, 1), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), s = .8 + .32 * Math.abs(Math.sin(x * 9.1 + y * 5.3) * Math.cos(z * 8.7 - y * 6.1)); q.setXYZ(i, x * s, y * s, z * s); } g.computeVertexNormals();
  banyak(g, new THREE.MeshLambertMaterial({ color: '#17231a', flatShading: true }), [...POHON, ...POHON, ...POHON], (o, p) => { const s = 1.4 + r() * 1.5; o.position.set(p.x + (r() - .5) * 3.2, 7.6 + r() * 5, p.z + (r() - .5) * 3.2); o.rotation.set(r() * 6, r() * 6, 0); o.scale.set(s, s * .6, s); }, false);
  const da = new Bentuk(); for (let i = 0; i < 3; i++) { const a = i * 2.1; da.k(V3(0, 5.4 + i, 0), V3(Math.cos(a) * 2.6, 6.8 + i, Math.sin(a) * 2.6), V3(Math.cos(a) * 2.6, 6.72 + i, Math.sin(a) * 2.6), V3(0, 5.15 + i, 0), k[1]); } banyak(da.geo(), bahanWarna(), POHON, (o, p, i) => { o.position.set(p.x, 0, p.z); o.rotation.y = i * 1.7; }, false);
  banyak(buatDuren(34, .06), bahanWarna(), POHON.filter((_, i) => i % 2).flatMap(p => [p, p]), (o, p) => { const a = r() * 6.3; o.position.set(p.x + Math.cos(a) * (.8 + r()), 5.9 + r() * 1.3, p.z + Math.sin(a) * (.8 + r())); o.rotation.y = r() * 6; o.scale.setScalar(1.15); }, false); }
// Rumput pendek, daun kering, batu
{ const r = benih(77), tebar = n => Array.from({ length: n }, () => { const a = r() * 6.283, d = Math.sqrt(r()) * 34; return { x: Math.cos(a) * d, z: Math.sin(a) * d }; }), a = new Bentuk();
  for (let i = 0; i < 7; i++) { const u = r() * 6.3, c = Math.cos(u), s = Math.sin(u), h = .16 + r() * .24, x = (r() - .5) * .34, z = (r() - .5) * .34, l = .013, t = (k, y, d) => V3(x + c * d - s * l * k, y, z + s * d + c * l * k), w0 = W('#1a2411'), w1 = W(i % 3 ? '#66753e' : '#8a8048'), wm = campur(w0, w1, .5); a.k(t(-1, 0, 0), t(1, 0, 0), t(.8, h * .6, h * .12), t(-.8, h * .6, h * .12), [w0, w0, wm, wm]); a.t([t(-.8, h * .6, h * .12), t(.8, h * .6, h * .12), t(0, h, h * .42)], [wm, wm, w1]); }
  banyak(a.geo(), bahanWarna(), tebar(hp ? 2200 : 4800), (o, p) => { o.position.set(p.x, 0, p.z); o.rotation.y = r() * 6.3; o.scale.setScalar(.7 + r() * .8); }, false);
  const d = new Bentuk(); d.k(V3(-.07, .012, 0), V3(0, .03, .03), V3(.08, .012, 0), V3(0, .02, -.03), W('#8a6a3c')); banyak(d.geo(), bahanWarna(), tebar(hp ? 700 : 1800), (o, p) => { o.position.set(p.x, 0, p.z); o.rotation.y = r() * 6.3; o.scale.setScalar(.8 + r()); }, false);
  const s = new THREE.DodecahedronGeometry(.16, 0); banyak(s, new THREE.MeshLambertMaterial({ color: '#6b6a5c', flatShading: true }), tebar(80), (o, p) => { o.position.set(p.x, .05, p.z); o.rotation.y = r() * 6; o.scale.set(.7 + r() * .7, .4 + r() * .4, 1); }, true); }
// Pagar bambu mengelilingi kebun
{ const b = new Bentuk(), k = [W('#8a7440'), W('#6f5c32'), W('#7d6a3a')], n = 96, P0 = i => [Math.cos(i / n * 6.2832) * (R + .5), Math.sin(i / n * 6.2832) * (R + .5)]; for (let i = 0; i < n; i++) { const [x, z] = P0(i), [u, v] = P0(i + 1); b.tabung([[x, 0, z, .045], [x, 1.15 + (i * 7 % 5) * .05, z, .04]], 6, (j, i) => k[i % 3]); for (const y of [.45, .9]) b.k(V3(x, y, z), V3(u, y, v), V3(u, y + .07, v), V3(x, y + .07, z), k[i % 3]); } const m = new THREE.Mesh(b.geo(), bahanWarna()); m.castShadow = m.receiveShadow = true; sc.add(m); }
// Gerobak kayu dengan lampu petromaks
const lampuG = new THREE.PointLight('#ffb765', 9, 9, 1.6); { const b = new Bentuk(), k = [W('#7a5a34'), W('#6a4c2a'), W('#8a683e'), W('#5c4226')], q = i => k[(i * 7 >> 2) % 4], r = benih(4);
  for (let x = -.7; x < .7; x += .2) b.kotak(x + .1, .78, 0, .18, .05, 2.2, k[r() * 4 | 0]); for (const s of [-1, 1]) { for (const y of [.88, 1.03]) b.kotak(s * .74, y, 0, .04, .12, 2.24, k[r() * 4 | 0]); for (const y of [.88, 1.03]) b.kotak(0, y, s * 1.1, 1.5, .12, .04, k[r() * 4 | 0]); b.kotak(s * .55, .84, 1.75, .06, .06, 1.4, q); }
  b.tabung([[0, .8, -1, .03], [0, 2.1, -1, .028]], 6, () => k[1]); b.kotak(0, 2.1, -.88, .05, .05, .3, k[1]); b.kotak(0, .5, 0, 1.7, .06, .06, k[3]); const m = new THREE.Mesh(b.geo(), bahanWarna()); m.castShadow = m.receiveShadow = true; sc.add(m);
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * .88, .5, 0); g.rotation.y = Math.PI / 2; const bn = new THREE.MeshLambertMaterial({ color: '#3a2c1c' }); const t = new THREE.Mesh(new THREE.TorusGeometry(.46, .04, 8, 28), bn); t.castShadow = true; g.add(t); for (let i = 0; i < 6; i++) { const j = new THREE.Mesh(new THREE.BoxGeometry(.9, .035, .035), bn); j.rotation.z = i * Math.PI / 6; g.add(j); } sc.add(g); }
  const l = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, .16, 10), new THREE.MeshBasicMaterial({ color: '#ffe2a8', fog: false })); l.position.set(0, 1.92, -.76); const tp = new THREE.Mesh(new THREE.ConeGeometry(.12, .08, 12), new THREE.MeshLambertMaterial({ color: '#3c4648' })); tp.position.set(0, 2.05, -.76); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: bulat(128, [[0, '#ffc47a70'], [.12, '#ffa85030'], [.3, '#ff963a10'], [.6, '#ff8a2a04'], [1, '#ff8a2a00']]), blending: THREE.AdditiveBlending, fog: false, depthWrite: false })); h.scale.set(2.2, 2.2, 1); h.position.copy(l.position); lampuG.position.set(0, 1.9, -.76); sc.add(l, tp, h, lampuG); }
// ===== Sosok =====
const PUCAT = W('#a39a8c'), GELAP = W('#010203'), KULIT = bahanWarna(), SOROT = kanvas(8, 128, q => { const l = q.createLinearGradient(0, 0, 0, 128); l.addColorStop(0, '#ffffff'); l.addColorStop(.35, '#6a6a6a'); l.addColorStop(1, '#000000'); q.fillStyle = l; q.fillRect(0, 0, 8, 128); });
const GSOROT = new THREE.ConeGeometry(.95, 4.12, 28, 1, true); GSOROT.translate(0, -2.06, 0); GSOROT.rotateX(-Math.PI / 2);
const bSorot = o => new THREE.MeshBasicMaterial({ color: '#ffe3b4', map: SOROT, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false }), KOLAM = bulat(64, [[0, '#ffe6bc'], [.5, '#8a7a60'], [1, '#000000']]), TITIK = new THREE.MeshBasicMaterial({ color: '#fff3d8', fog: false }), KILAU = bulat(64, [[0, '#ffeec8cc'], [.2, '#ffd89a50'], [1, '#ffc87000']]);
function sosok(palsu) {
  const o = new THREE.Group(), kain = palsu ? new THREE.MeshLambertMaterial({ color: '#010203', side: THREE.DoubleSide }) : KULIT, ks = W('#a8763f'), kulit = W('#b07a4e'), baju = [W('#b8b09a'), W('#a49c86')], srg = [W('#5a2e2a'), W('#2e3a4c'), W('#6d3a30')], tb = (ke, ti, n, w, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new Bentuk().tabung(ti, n, w).geo(true), kain); m.position.set(x, y, z); m.castShadow = true; ke.add(m); return m; };
  const kaki = [-1, 1].map(a => { const k = new THREE.Group(); k.position.set(a * .1, .8, 0); tb(k, palsu ? [[0, -.8, .05, .05], [0, -.74, 0, .045], [0, -.4, 0, .05], [0, .05, 0, .09]] : [[0, -.8, .06, .07], [0, -.72, .01, .05], [0, -.4, 0, .06], [0, 0, 0, .1]], 8, () => kulit); if (!palsu) { const s = tb(k, [[0, -.8, .05, .085, 1.6], [0, -.765, .05, .08, 1.6]], 10, () => W('#24302a')); s.castShadow = false; } o.add(k); return k; });
  const atas = new THREE.Group(); atas.position.y = .8; o.add(atas);
  if (palsu) tb(atas, [[0, -.08, 0, .14, .8], [0, .15, 0, .12, .75], [0, .42, 0, .19, .6], [0, .56, 0, .2, .55], [0, .62, 0, .08], [0, .72, 0, .055]], 12, () => ks);
  else { tb(atas, [[0, -.42, 0, .25, .9], [0, -.2, 0, .22, .85], [0, .04, 0, .195, .8]], 16, (j, i) => srg[(i + j) % 3]); tb(atas, [[0, 0, 0, .2, .75], [0, .3, 0, .2, .68], [0, .5, 0, .215, .62], [0, .58, 0, .12, .8], [0, .62, 0, .06], [0, .7, 0, .055]], 14, (j, i) => j > 3 ? kulit : baju[i % 2]); }
  const tangan = [-1, 1].map(a => { const t = new THREE.Group(); t.position.set(a * .235, .52, 0); tb(t, palsu ? [[0, -.86, 0, .012], [0, -.7, 0, .035], [0, -.36, 0, .036], [0, .03, 0, .05]] : [[0, -.6, 0, .03], [0, -.5, 0, .042], [0, -.26, 0, .046], [0, -.22, 0, .068], [0, .04, 0, .072]], 8, j => !palsu && j > 2 ? baju[0] : kulit); atas.add(t); return t; });
  tb(atas, palsu ? [[0, .64, .01, .03], [0, .7, .01, .095], [0, .8, 0, .135], [0, .92, 0, .14], [0, 1, 0, .09], [0, 1.03, 0, .01]] : [[0, .66, .01, .05], [0, .7, .015, .1], [0, .78, .01, .135], [0, .88, 0, .142], [0, .96, 0, .1], [0, .99, 0, .01]], 14, () => kulit);
  const mata = []; if (!palsu) { tb(atas, [[0, .86, -.005, .149], [0, .93, 0, .14], [0, 1, -.01, .09], [0, 1.03, -.01, .01]], 14, (j, i) => W(i % 2 ? '#2c4a3c' : '#38594a')); for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.SphereGeometry(.014, 8, 6), new THREE.MeshBasicMaterial({ color: '#0c0806' })); m.position.set(s * .048, .81, .135); atas.add(m); } const n = new THREE.Mesh(new THREE.SphereGeometry(.02, 8, 6), new THREE.MeshLambertMaterial({ color: '#a87248' })); n.position.set(0, .775, .148); atas.add(n); }
  if (palsu) { for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.SphereGeometry(.017, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff6dc', fog: false })); m.position.set(s * .05, .85, .13); m.visible = false; atas.add(m); mata.push(m); } }
  const l = new THREE.Group(); l.position.set(.3, 1.03, .28); o.add(l); const s = new THREE.Mesh(GSOROT, bSorot(.2)); s.rotation.x = Math.atan(1 / 4); l.add(s); const kol = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: KOLAM, transparent: true, opacity: .3, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); kol.rotation.x = -Math.PI / 2; kol.scale.set(1.2, 2.3, 1); kol.position.set(0, -.96, 4); l.add(kol);
  l.add(new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), TITIK)); const kl = new THREE.Sprite(new THREE.SpriteMaterial({ map: KILAU, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); kl.scale.set(.5, .5, 1); l.add(kl);
  sc.add(o); return { nama: 'Udin', palsu, kain, terang: 0, ulur: 0, pergi: '', o, kaki, atas, tangan, mata, l, x: 0, z: 0, ry: 0, tx: 0, tz: 0, diam: 0, m: 0, bungkuk: 0, fase: rnd(0, 9), ada: !palsu, kena: 0, jeda: 0, tunjuk: 0, tapak: 0 };
}
const TEMAN = [sosok(false)], BUKAN = [sosok(true), sosok(true)], SEMUA = [...TEMAN, ...BUKAN]; for (const o of BUKAN) o.l.visible = false;
const bikinDuren = () => { const m = new THREE.Mesh(GDUREN, KULIT); m.castShadow = true; m.receiveShadow = true; sc.add(m); return m; };
const BUAH = Array.from({ length: ATUR.buah }, () => ({ m: bikinDuren(), x: 0, z: 0, ada: false, tJatuh: 0 })), MUATAN = Array.from({ length: ATUR.duren }, (_, i) => { const m = bikinDuren(); m.position.set((i % 3 - 1) * .42, .8 + (i > 5 ? .32 : 0), i > 5 ? 0 : (i / 3 | 0) * .6 - .4); m.rotation.y = i; return m; });
// Senter di tangan, dan senter yang tertinggal di rumput
const bikinSenter = () => { const b = new Bentuk(), g = new THREE.Group(); b.tabung([[0, 0, 0, .001], [0, 0, 0, .022], [0, .15, 0, .022], [0, .17, 0, .036], [0, .21, 0, .038]], 14, j => W(j === 2 ? '#a83a24' : j > 2 ? '#9aa0a0' : '#c04a2c')); const m = new THREE.Mesh(b.geo(true), bahanWarna({ fog: false })); m.rotation.x = -Math.PI / 2; g.add(m); return g; };
const PEGANG = bikinSenter(); { const b = new Bentuk(), k = W('#a87248'); b.tabung([[0, -.42, .3, .06], [0, -.2, .16, .05], [0, -.06, .06, .043], [0, -.02, .0, .038]], 10, j => j ? k : W('#5a5648')); for (let i = 0; i < 4; i++) b.tabung([[-.026, .008, -.02 - i * .021, .011], [.0, .028, -.02 - i * .021, .011], [.026, .008, -.02 - i * .021, .011]], 6, () => k); PEGANG.add(new THREE.Mesh(b.geo(true), bahanWarna({ fog: false }))); const kl = new THREE.Sprite(new THREE.SpriteMaterial({ map: KILAU, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: .5 })); kl.scale.set(.16, .16, 1); kl.position.z = -.22; PEGANG.add(kl); PEGANG.userData.kl = kl; cam.add(PEGANG); }
const TINGGAL = new THREE.Group(); { const m = new THREE.Mesh(GSOROT, bSorot(.3)), s = bikinSenter(); s.rotation.y = Math.PI; s.position.z = -.2; const kl = new THREE.Sprite(new THREE.SpriteMaterial({ map: KILAU, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); kl.scale.set(.6, .6, 1); TINGGAL.add(m, s, kl); TINGGAL.visible = false; sc.add(TINGGAL); }
// Kunang-kunang
const NK = 36, kPos = new Float32Array(NK * 3), kGeo = new THREE.BufferGeometry(); kGeo.setAttribute('position', new THREE.BufferAttribute(kPos, 3)); const kunang = new THREE.Points(kGeo, new THREE.PointsMaterial({ map: bulat(32, [[0, '#f4ff9c'], [.3, '#cfff5a99'], [1, '#cfff5a00']]), size: .13, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); kunang.frustumCulled = false; sc.add(kunang); const kAcak = [...Array(NK)].map(() => [rnd(-26, 26), rnd(.3, 1.8), rnd(-26, 26), rnd(0, 9)]);
// ===== Keadaan. mode: awal | main | ditarik | kalah | menang | selesai =====
let S, px = 0, pz = 3.2, yaw = 0, pit = -.15; const keys = new Set();
const bebas = (x, z, r) => Math.hypot(x, z) < R && !(Math.abs(x) < 1 + r && z > -1.3 - r && z < 2.6 + r) && !POHON.some(p => Math.hypot(p.x - x, p.z - z) < p.r * 1.15 + r);
const terhalang = (x, z) => { const a = x - px, b = z - pz, q = a * a + b * b || 1; return POHON.some(p => { const t = ((p.x - px) * a + (p.z - pz) * b) / q; return t > 0 && t < 1 && Math.hypot(px + a * t - p.x, pz + b * t - p.z) < p.r * .9; }); };
const jarak = o => Math.hypot(o.x - px, o.z - pz);
function cari(x, z, a, b, r = .6) { for (let k = 0; k < 200; k++) { const u = rnd(0, 6.283), d = rnd(a, b), X = x + Math.cos(u) * d, Z = z + Math.sin(u) * d; if (bebas(X, Z, r)) return { x: X, z: Z }; } return { x: 4, z: -4 }; }
function letak(o, x, z) { o.x = o.tx = x; o.z = o.tz = z; }
function baru() {
  px = 0; pz = 4.4; yaw = 0; pit = -.15; keys.clear();
  S = { mode: 'awal', w: 0, tm: 0, sisa: ATUR.lama, dapat: 0, nyala: true, tTeks: 0, langkah: 0, tapak: 0, tCari: 0, tinggi: 1.55, miring: 0, gelap: 0, ikut: 0, acuan: 0, kejut: 0, tutupan: 0, tGoda: 0, nGoda: 0, goda: [], langkahL: 0, tapakL: 0, colek: 0, pulang: false, kenaTotal: 0 };
  SEMUA.forEach(o => { o.ada = !o.palsu; o.diam = rnd(0, 2); o.tatap = o.kena = o.jeda = o.tunjuk = o.bungkuk = 0; o.o.rotation.z = 0; o.sadar = o.pernah = false; if (o.palsu) sinari(o, 0); o.pergi = ''; o.tLuar = o.tKembali = o.tGeser = 0; if (o.palsu) { o.l.visible = false; o.kaki[0].rotation.x = o.kaki[1].rotation.x = 0; } else { const p = cari(0, 0, 5, 9); letak(o, p.x, p.z); } });
  BUAH.forEach((b, i) => { b.ada = false; b.tJatuh = 2.5 + i * 4; }); MUATAN.forEach(m => m.visible = false); pegangSenter();
}
function pegangSenter() { cam.add(senter, senter.target); senter.position.set(.2, -.2, -.68); senter.target.position.set(0, 0, -10); }
const dekatDuren = (o, b) => Math.hypot(o.x - b.x, o.z - b.z);
const penunggu = b => BUKAN.find(o => o.ada && !o.pergi && dekatDuren(o, b) < ATUR.jebak);
const jebakan = b => b.ada && !!penunggu(b);
const terdekat = arr => arr.reduce((a, b) => !a || jarak(b) < jarak(a) ? b : a, null);
const fr = new THREE.Frustum(), mat = new THREE.Matrix4(), bola = new THREE.Sphere(new THREE.Vector3(), 1.1), maju = new THREE.Vector3(), v3 = new THREE.Vector3();
function pasangKamera() { cam.position.set(px, S.tinggi + Math.sin(S.langkah * 8) * .03, pz); const c = S.colek > 0 ? Math.sin(S.colek * 25) * S.colek * .05 : 0; S.colek = Math.max(0, S.colek - (S.dt || 0)); cam.rotation.set(pit - c, yaw, S.miring + c); cam.updateMatrixWorld(); mat.copy(cam.matrixWorld).invert().premultiply(cam.projectionMatrix); fr.setFromProjectionMatrix(mat); cam.getWorldDirection(maju); }
const nampak = (x, z) => { bola.center.set(x, .9, z); return fr.intersectsSphere(bola) && !terhalang(x, z); };
const kerucut = (x, y, z) => { v3.set(x, y, z).sub(cam.position); return v3.angleTo(maju); };
const tampak = (x, z) => { bola.center.set(x, .9, z); return fr.intersectsSphere(bola); };
// Yang mengintip: cukup satu sisi badannya yang tidak tertutup batang
const kelihatan = o => { const d = jarak(o) || 1, u = (o.z - pz) / d * .26, v = -(o.x - px) / d * .26; return [-1, 0, 1].some(k => !terhalang(o.x + u * k, o.z + v * k)); };
// Badan, bukan kaki: menyorot tanah di dekatnya tetap aman
const tersorot = o => S.nyala && jarak(o) < ATUR.jangkau && Math.min(kerucut(o.x, 1.05, o.z), kerucut(o.x, 1.5, o.z)) < ATUR.lebar && kelihatan(o);
function kata(t, lama = 3) { $('teks').textContent = t; S.tTeks = lama; }
function mode(m) { S.mode = m; S.tm = 0; }
function arah(x, z) { const q = sudut(Math.atan2(px - x, pz - z) - yaw), a = Math.abs(q), k = q > 0 ? 0 : 1; return L.arah[a < .5 ? 0 : a > 2.5 ? 1 : (a < 1.2 ? 2 : a > 1.9 ? 6 : 4) + k]; }
const sinari = (o, t) => { o.terang = t; o.kain.color.copy(GELAP).lerp(PUCAT, t); for (const m of o.mata) { m.visible = t > .25; m.scale.setScalar(.5 + t * .5); } };
const jauhUdin = (p, d) => TEMAN.every(t => !t.ada || Math.hypot(t.x - p.x, t.z - p.z) > d);
// Berdiri di balik batang, dilihat dari tempatmu saat itu, sebagian badannya mengintip ke samping
function sembunyi(o, p, mau) {
  const d = Math.hypot(p.x - px, p.z - pz) || 1, a = (p.x - px) / d, b = (p.z - pz) / d, sisi = mau || (Math.random() < .5 ? -1 : 1), bl = p.r + .42, sm = (p.r * 1.1 - .35 + rnd(...ATUR.intip)) * sisi;
  o.ada = true; o.kena = o.tLuar = 0; o.sadar = o.pernah = o.bunyi = false; o.sempat = 0; o.ulur = 0; o.pergi = ''; sinari(o, 0); o.a = a; o.b = b; o.bl = bl; o.sm = sm; o.batas = rnd(...ATUR.berpaling); o.pohon = p; o.sisi = sisi; letak(o, p.x + a * bl + b * sm, p.z + b * bl - a * sm); o.ry = Math.atan2(px - o.x, pz - o.z);
  o.o.position.set(o.x, 0, o.z); o.o.rotation.set(0, o.ry, 0); o.o.rotateZ(sisi * .1); o.atas.rotation.x = 0; for (const t of o.tangan) t.rotation.x = 0; o.l.visible = false;
}
// Dia melihatmu: menoleh, makin dekat kamu makin condong keluar, lalu tangannya terulur
function bereaksi(o, dt) {
  const d = jarak(o), n = tampak(o.x, o.z) && kelihatan(o) ? clamp((ATUR.condong[0] - d) / (ATUR.condong[0] - ATUR.condong[1]), 0, 1) : 0, p = o.pohon; o.ulur += (n - o.ulur) * Math.min(1, dt * 1.6); sinari(o, clamp(o.terang + (tersorot(o) ? 5 : -3) * dt, 0, 1));
  const sm = o.sm + o.sisi * .3 * o.ulur; letak(o, p.x + o.a * o.bl + o.b * sm, p.z + o.b * o.bl - o.a * sm); o.ry += sudut(Math.atan2(px - o.x, pz - o.z) - o.ry) * Math.min(1, dt * 2.5);
  o.o.position.set(o.x, 0, o.z); o.o.rotation.set(0, o.ry, 0); o.o.rotateZ(o.sisi * (.1 + .13 * o.ulur)); o.atas.rotation.x = .12 * o.ulur; const t = Math.max(0, o.ulur - .3) / .7; o.tangan[0].rotation.x = o.tangan[1].rotation.x = -1.25 * t;
}
// Menyelinap ke balik batang sambil memiringkan badan, lalu tidak ada lagi di situ
function mundur(o, dt) {
  const p = o.pohon, q = Math.atan2(o.x - p.x, o.z - p.z), s = sudut(Math.atan2(p.x - px, p.z - pz) - q), k = clamp(s, -1.5 * dt, 1.5 * dt); o.tPergi += dt; o.pernah = false;
  const l = Math.hypot(o.x - p.x, o.z - p.z), e = l + (o.bl - l) * Math.min(1, dt * 4); letak(o, p.x + Math.sin(q + k) * e, p.z + Math.cos(q + k) * e); o.ry += sudut(Math.atan2(px - o.x, pz - o.z) + o.sisi * 1.5 - o.ry) * Math.min(1, dt * 6); o.o.position.set(o.x, 0, o.z); o.o.rotation.set(0, o.ry, 0); for (const t of o.tangan) t.rotation.x *= 1 - Math.min(1, dt * 6);
  if (Math.abs(s) > .05 && tampak(o.x, o.z) && o.tPergi < 2.5) return;
  const kena = o.pergi === 'senter' && !S.pengikut; for (const b of BUAH) if (b.ada && b.pohon === p) b.janji = S.w + ATUR.janji; hilang(o); // durennya aman sebentar
  if (kena) { S.pengikut = o; S.ikut = ATUR.ikut; S.acuan = yaw; S.goda = acak(['langkah', 'siul', 'panggil', 'bahu']); S.tGoda = ATUR.goda[0] + 1; S.langkahL = S.langkah; S.kenaTotal++; kata(L.diam, 4); }
}
const usir = (o, sebab) => { if (!o.pergi) { o.pergi = sebab; o.tPergi = 0; } };
function tujuan(o) {
  let p; const b = acak(BUAH.filter(b => b.ada && !jebakan(b)))[0]; // Udin tidak pernah mendekati duren yang ditunggui
  if (S.pulang) p = { x: 2.2, z: 1.6 }; else if (b && Math.random() < ATUR.temanDekat) p = cari(b.x, b.z, 1.2, 2.4, .4);
  p = p || cari(px, pz, 5, 13); o.tx = p.x; o.tz = p.z; o.macet = 0;
}
function gerakSosok(o, dt) {
  o.fase += dt; o.jeda -= dt; o.tunjuk = Math.max(0, o.tunjuk - dt); let jalan = 0, hadap = o.ry, bungkuk = 0;
  if (o.tunjuk > 0) hadap = o.arahkan ? Math.atan2(o.arahkan.x - o.x, o.arahkan.z - o.z) : Math.atan2(px - o.x, pz - o.z);
  else if (o.diam > 0) { o.diam -= dt; bungkuk = Math.sin(clamp(o.diam / o.lamaDiam, 0, 1) * Math.PI) > .35 ? 1 : 0; if (o.diam <= 0) tujuan(o); }
  else {
    const a = o.tx - o.x, b = o.tz - o.z, d = Math.hypot(a, b);
    if (o.macet > .8) { const p = cari(o.x, o.z, 1.5, 4); o.tx = p.x; o.tz = p.z; o.macet = 0; o.putar = true; } // tersangkut: ambil jalan memutar dulu
    else if (d < .25 && o.putar) { o.putar = false; tujuan(o); }
    else if (d < .25) { o.diam = o.lamaDiam = rnd(2.5, 5); o.macet = 0; }
    else { const v = (S.pulang ? 1.8 : 1.15) * dt, dx = a / d * v, dz = b / d * v, x0 = o.x, z0 = o.z, n = Math.hypot(o.x + dx - px, o.z + dz - pz);
      if (!(n < 1.6 && n < jarak(o))) { if (bebas(o.x + dx, o.z + dz, .3)) { o.x += dx; o.z += dz; } else for (const s of [.8, -.8, 1.5, -1.5]) { const c = Math.cos(s), n = Math.sin(s), X = o.x + dx * c - dz * n, Z = o.z + dx * n + dz * c; if (bebas(X, Z, .3)) { o.x = X; o.z = Z; break; } } } // geser menyusuri penghalang
      jalan = Math.hypot(o.x - x0, o.z - z0); o.macet = jalan < v * .3 ? o.macet + dt : 0; hadap = Math.atan2(a, b); }
  }
  o.ry += sudut(hadap - o.ry) * Math.min(1, dt * 5); o.m += jalan; o.bungkuk += (bungkuk - o.bungkuk) * Math.min(1, dt * 4);
  const k = jalan > 0 ? Math.sin(o.m * 5) * .5 : 0; o.kaki[0].rotation.x += (k - o.kaki[0].rotation.x) * Math.min(1, dt * 14); o.kaki[1].rotation.x = -o.kaki[0].rotation.x;
  o.atas.rotation.x = o.bungkuk * .8; o.tangan[1].rotation.x = -.95; o.tangan[0].rotation.x = o.tunjuk > 0 ? -1.5 : -o.kaki[0].rotation.x * .8;
  o.o.position.set(o.x, jalan > 0 ? Math.abs(Math.sin(o.m * 5)) * .05 : 0, o.z); o.o.rotation.y = o.ry; o.l.visible = true; o.l.position.set(.3, 1.03 - o.bungkuk * .25, .28 + o.bungkuk * .3);
  o.l.rotation.y = Math.sin(o.fase * 1.7) * .5 + Math.sin(o.fase * 2.9 + 1) * .22; o.l.scale.z = .85 + Math.sin(o.fase * 1.1) * .25;
  if (jalan > 0 && (o.tapak -= dt) <= 0) { o.tapak = .55; daun(clamp(1.1 / jarak(o), .02, .3), kanan(o.x, o.z)); }
}
// Semua duren jatuh dekat pohon, jadi pohon saja belum tentu jebakan
function jatuhkan(b) {
  const jauh = (p, m) => BUAH.every(q => q === b || !q.ada || Math.hypot(q.x - p.x, q.z - p.z) > m), P = acak(POHON.filter(p => { const d = jarak(p); return d > ATUR.jatuh[0] && d < ATUR.jatuh[1] && Math.hypot(p.x, p.z) < R - 3; }));
  const ph = P.find(p => jauh(p, 9.5)); if (!ph) { b.tJatuh = 1; return; }
  const p = cari(ph.x, ph.z, ph.r + 1, ph.r + 1.7, .35); b.x = p.x; b.z = p.z; b.pohon = ph; b.janji = 0; b.ada = true; b.m.position.set(p.x, 0, p.z); b.m.rotation.y = rnd(0, 6);
  // Hanya berpindah kalau tempat lamanya sedang di luar pandangan. Batangnya sendiri menutupi tempat barunya.
  const o = acak(BUKAN.filter((o, i) => S.dapat >= ATUR.muncul[i] && !o.sadar && S.pengikut !== o && (!o.ada || !tampak(o.x, o.z) && jarak(o) > 6)))[0];
  if (o && !o.pergi && jauhUdin(ph, ATUR.takutUdin + 1.5) && jauh(p, 7) && Math.random() < ATUR.umpan) sembunyi(o, ph);
  gedebuk(p.x, p.z); kata(isi(L.jatuh, '', arah(p.x, p.z)), 3.5); if (TEMAN[0].diam > 0) TEMAN[0].diam = .1;
}
// Dia tidak berpindah pohon selama dilihat, hanya bereaksi. Begitu kamu berpaling: ganti sisi, pindah pohon, atau hilang.
const maju01 = a => a[0] + (a[1] - a[0]) * Math.min(1, S.dapat / (ATUR.duren - 1));
const luar = p => { bola.radius = 2.6; const t = tampak(p.x, p.z); bola.radius = 1.1; return !t; }; // seluruh pohon dan sekitarnya di luar pandangan
const kosong = p => BUKAN.every(q => !q.ada || q.pohon !== p) && luar(p) && jauhUdin(p, ATUR.takutUdin + 1.5);
function pindah(o) { // ke duren lain yang tidak sedang kamu dekati, atau ke pohon yang lebih dekat denganmu
  const b = acak(BUAH.filter(b => b.ada && !jebakan(b) && !(b.janji > S.w) && jarak(b) > 7 && b.pohon !== o.pohon && kosong(b.pohon)))[0], d = maju01(ATUR.dekat);
  const p = b && Math.random() < .65 ? b.pohon : acak(POHON.filter(p => jarak(p) > d && jarak(p) < d + 4 && kosong(p) && BUAH.every(b => !b.ada || Math.hypot(b.x - p.x, b.z - p.z) > ATUR.jebak + 1.2)))[0];
  if (p) sembunyi(o, p); else hilang(o);
}
function hilang(o) { o.ada = o.sadar = o.pernah = false; o.pergi = ''; sinari(o, 0); o.tKembali = rnd(maju01([ATUR.kembali[0][0], ATUR.kembali[1][0]]), maju01([ATUR.kembali[0][1], ATUR.kembali[1][1]])); }
function hidupkan(dt) {
  BUKAN.forEach((o, i) => {
    if (S.pengikut === o || S.dapat < ATUR.muncul[i]) return;
    if (!o.ada) { if ((o.tKembali -= dt) <= 0) pindah(o); return; }
    if (!o.pergi && !jauhUdin(o, ATUR.takutUdin)) usir(o, 'udin');
    if (o.pergi) return mundur(o, dt); bereaksi(o, dt);
    if (tampak(o.x, o.z)) { o.tLuar = 0; if (jarak(o) < 16 && kelihatan(o)) { o.pernah = true; if (jarak(o) > 3) o.sempat += dt; } return; }
    if (!luar(o.pohon)) return;
    if (!kelihatan(o) && jarak(o) > 5 && S.w > (o.tGeser || 0)) { const { sadar, pernah, tLuar } = o; sembunyi(o, o.pohon); Object.assign(o, { sadar, pernah, tLuar, tGeser: S.w + 1.5 }); } // tertutup batang dari arahmu: geser supaya tetap mengintip
    if (!o.pernah || (o.tLuar += dt) < o.batas) return; o.pernah = false;
    if (Math.random() < maju01(ATUR.ubah)) { const u = Math.random(); u < ATUR.caranya[0] ? sembunyi(o, o.pohon, -o.sisi) : u < ATUR.caranya[1] ? pindah(o) : hilang(o); } else o.tLuar = 0;
  });
  if (!S.pengikut) return;
  const toleh = Math.abs(yaw - S.acuan), [a, b] = ATUR.balik; S.tutupan = clamp((toleh - a) / (b - a), 0, 1) * .3; if (toleh > b) return tangkap();
  godaan(dt); if (S.langkah > S.langkahL + .5) { S.langkahL = S.langkah; S.tapakL = .24; } if (S.tapakL > 0 && (S.tapakL -= dt) <= 0) daun(.12, rnd(-.2, .2)); // langkahnya menyusul langkahmu
  if ((S.ikut -= jauhUdin({ x: px, z: pz }, ATUR.takutUdin) ? dt : dt * 3) <= 0) { hilang(S.pengikut); S.pengikut = null; S.tutupan = 0; kata(L.pergi, 2.5); }
}
// Godaan supaya kamu ingin berbalik. Semuanya bohong: tidak ada apa-apa di situ selain dia.
function godaan(dt) {
  if ((S.tGoda -= dt) > 0 || !S.goda.length) return; const g = S.goda.shift(); S.tGoda = ATUR.goda[1]; S.nGoda++; kata(L.goda[g], 2.6);
  if (g === 'langkah') for (let i = 0; i < 4; i++) setTimeout(() => { if (S.pengikut && !jeda) daun(.3 + i * .09, rnd(-.25, .25)); }, i * 430);
  else if (g === 'siul') bunyi(1.7, t => { const f = t < .7 ? 880 + t * 260 : 1080 - (t - .8) * 330, k = t < .7 ? Math.sin(t / .7 * Math.PI) : t < .8 ? 0 : Math.sin((t - .8) / .9 * Math.PI); S.fSiul = (t ? S.fSiul : 0) + 6.2832 * (f + Math.sin(t * 34) * 9) / ac.sampleRate; return (Math.sin(S.fSiul) + (Math.random() - .5) * .12) * k; }, .16, rnd(-.3, .3));
  else if (g === 'bahu') { S.colek = .5; bunyi(.16, t => Math.sin(t * 95 * 6.2832) * Math.exp(-t * 30) + (Math.random() - .5) * .3 * Math.exp(-t * 40), .7, .5); }
  else ranting(rnd(-.3, .3));
}
function tangkap() { S.sebab = 'toleh'; tutup('ditangkap'); S.kejut++; S.tutup0 = S.tutupan; let l = 0; bunyi(3, t => { l += (Math.random() * 2 - 1 - l) * .06; return (l * 1.6 + Math.sin(t * 46 * 6.2832) * .5) * Math.min(1, t / 1.8) * Math.min(1, (3 - t) * 2); }, .8); }
function periksaSorot(dt) {
  for (const o of SEMUA) { if (!o.ada) continue; if (!tersorot(o)) { o.kena = Math.max(0, o.kena - dt); continue; }
    if (o.palsu) { o.kena += dt; if (o.kena >= ATUR.sadar && !o.sadar) { o.sadar = true; if (S.pengikut) kata(L.tetap, 2.5); } if (o.sadar && !S.pengikut) usir(o, 'senter'); }
    else { o.kena += dt; if (o.kena < .35 || o.jeda > 0) continue;
      if (S.pulang) { o.jeda = 9; o.tunjuk = 2; o.arahkan = null; kata(L.ayo, 2.5); }
      else { o.jeda = 9; o.tunjuk = 3; const b = o.arahkan = terdekat(BUAH.filter(b => b.ada && !jebakan(b))); if (b) b.janji = S.w + ATUR.janji; kata(b ? isi(L.silauDuren, '', arah(b.x, b.z)) : L.silau, 3.5); } } }
}
function main(dt) {
  S.sisa -= dt; gerak(dt); pasangKamera(); gerakSosok(TEMAN[0], dt); periksaSorot(dt); hidupkan(dt); if (S.mode !== 'main') return;
  if (S.sisa <= 0) return tutup('kalah');
  if (S.pulang) { if (Math.hypot(px, pz) < 4) return tutup('menang'); if (S.tTeks <= 0) kata(isi(L.kembali, '', arah(0, 0)), .5); return; }
  for (const b of BUAH) if (!b.ada && (b.tJatuh -= dt) <= 0) jatuhkan(b);
  const b = terdekat(BUAH.filter(b => b.ada)); if (!b) return; const d = jarak(b);
  S.tCari += dt; if (S.tCari > 30) { S.tCari = 15; kata(isi(L.terdekat, '', arah(b.x, b.z)), 3); }
  if (jebakan(b)) { const o = penunggu(b); if (d < ATUR.ranting && !o.bunyi && o.sempat >= ATUR.sempat) { o.bunyi = true; ranting(kanan(o.x, o.z)); } if (d < ATUR.tarik && penunggu(b).sempat >= ATUR.sempat) return ditarik(b); }
  if (d < 1.6 && S.nyala && (d < .8 || kerucut(b.x, .2, b.z) < .5)) {
    b.ada = false; b.tJatuh = rnd(3, 6); S.tCari = 0; MUATAN[S.dapat].visible = true; S.dapat++; ambil();
    if (S.dapat >= ATUR.duren) { S.pulang = true; S.sisa = Math.max(S.sisa, 60); for (const b of BUAH) b.ada = false; TEMAN[0].diam = 0; tujuan(TEMAN[0]); kata(L.cukup, 4); } else kata(S.dapat === 1 ? L.dapat1 : isi(L.dapat, S.dapat), 3); }
}
// ===== Ditarik: senter jatuh di dekat duren, kamu diseret pelan menjauh darinya. Tidak ada yang muncul di depan muka. =====
function ditarik(b) {
  const o = penunggu(b), p = o.pohon; S.sebab = 'tarik'; tutup('ditarik'); S.x0 = px; S.z0 = pz; S.yaw0 = yaw; S.pit0 = pit; S.nyala = true;
  // Lewat samping batang di sisi tempat dia mengintip, berakhir di balik pohon
  const a = o.x - px, c = o.z - pz, t = ((p.x - px) * a + (p.z - pz) * c) / (a * a + c * c), kx = px + a * t, kz = pz + c * t; let ux = kx - p.x, uz = kz - p.z; const l = Math.hypot(ux, uz) || 1; if (l < .05) { ux = c; uz = -a; } const n = Math.hypot(ux, uz);
  S.lewatT = [p.x + ux / n * (p.r * 2 + 1.1), p.z + uz / n * (p.r * 2 + 1.1)]; S.ujungT = [o.x, o.z]; o.ada = false;
  sc.attach(senter); sc.attach(senter.target); S.lampu0 = senter.position.clone(); S.bidik0 = senter.target.position.clone(); S.bidik1 = new THREE.Vector3(px + (S.lewatT[0] - px) * 2, .25, pz + (S.lewatT[1] - pz) * 2); S.arahT = Math.atan2(S.lewatT[0] - px, S.lewatT[1] - pz); gedebuk(px, pz);
}
// ===== Dua akhir, dua-duanya tanpa kejutan: rombongan berjalan pulang =====
function rombongan(o, i, dt) { o.x = [-.6, .6][i]; o.z = -4.5 - S.tr * 1.1; o.m += dt * 1.1; o.ry = Math.PI; o.atas.rotation.x = 0; o.o.rotation.z = 0; o.tangan[1].rotation.x = -.95; const k = o.palsu ? 0 : Math.sin(o.m * 5) * .5; o.kaki[0].rotation.x = k; o.kaki[1].rotation.x = -k; o.o.position.set(o.x, 0, o.z); o.o.rotation.y = o.ry; o.l.visible = true; o.fase += dt; o.l.rotation.y = o.palsu ? 0 : Math.sin(o.fase * 1.7) * .5; }
function siapkanAkhir() { px = 0; pz = -2.4; yaw = 0; pit = -.05; S.tr = 0; S.nyala = false; S.tinggi = 1.55; S.miring = 0; for (const b of BUAH) b.ada = false; for (const o of SEMUA) { o.ada = false; o.tatap = 0; } }
const lewat = a => S.tm - S.dt < a && S.tm >= a;
const ADEGAN = {
  ditangkap() { // dua tangan menutup matamu pelan-pelan dari belakang
    const t = clamp(S.tm / 2.6, 0, 1); S.tutupan = S.tutup0 + (1 - S.tutup0) * t * t * (3 - 2 * t); S.gelap = clamp((S.tm - 2.3) / .9, 0, 1); if (S.tm > 3.8) { S.tutupan = 0; mode('kalah'); S.tm = 1.6; } },
  ditarik(dt) {
    const h = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, a = h(S.tm / .9), u = clamp((S.tm - 1) / 4, 0, 1);
    senter.position.lerpVectors(S.lampu0, v3.set(S.x0, .16, S.z0), a); senter.target.position.lerpVectors(S.bidik0, S.bidik1, a);
    S.tinggi = 1.55 - 1.2 * a; S.miring = .22 * a; pit = S.pit0 * (1 - a) + .05 * a; yaw = S.yaw0 + sudut(S.arahT + .12 - S.yaw0) * a; // menghadap ke senter yang tertinggal
    const q = u * u * (1.6 - .6 * u), B = (a, b, c) => a * (1 - q) * (1 - q) + 2 * b * q * (1 - q) + c * q * q; px = B(S.x0, S.lewatT[0], S.ujungT[0]); pz = B(S.z0, S.lewatT[1], S.ujungT[1]);
    TINGGAL.position.copy(senter.position); TINGGAL.rotation.y = S.arahT + 1.1; // menyamping, supaya sorotnya tidak menutupi layar
    if (S.tm > 1 && (S.tapak -= dt) <= 0) { S.tapak = .28; daun(.3, 0); }
    S.gelap = clamp((S.tm - 4.4) / 1, 0, 1); if (S.tm > 5.8) { mode('kalah'); S.tm = 1.6; } },
  kalah(dt) { S.gelap = S.tm < 2.5 ? clamp(S.tm / 1.5, 0, 1) : S.tm < 9.5 ? 1 - clamp((S.tm - 3) / 1.5, 0, 1) : clamp((S.tm - 9.5) / 1.5, 0, 1); if (lewat(2.4)) siapkanAkhir();
    if (S.tm > 2.5) { S.tr += dt; [TEMAN[0], BUKAN[0]].forEach((o, i) => { o.ada = true; rombongan(o, i, dt); }); }
    if (lewat(5)) kata(L.udinBerdua, 4); if (S.tm > 11.5) akhir(S.sebab === 'toleh' ? L.menoleh : S.sebab ? L.hilang : L.masih, L.kKalah); },
  menang(dt) { S.gelap = S.tm < 2.5 ? clamp(S.tm / 1.5, 0, 1) : S.tm < 13 ? 1 - clamp((S.tm - 3) / 1.5, 0, 1) : clamp((S.tm - 13) / 1.5, 0, 1);
    if (lewat(2.4)) { siapkanAkhir(); px = 2.4; pz = -2.2; const P = POHON.filter(p => p.z > 2 && !terhalang(p.x + (p.z - pz) * .06, p.z - (p.x - px) * .06) && Math.atan2(p.x - px, p.z - pz) > -.1).sort((a, b) => jarak(a) - jarak(b))[0] || POHON[0]; sembunyi(BUKAN[0], P); S.yawT = Math.atan2(px - P.x, pz - P.z); if (S.yawT < 0) S.yawT += 6.2832; }
    if (S.tm > 2.5) { S.tr += dt; TEMAN.forEach((o, i) => { o.ada = true; rombongan(o, i, dt); }); }
    if (lewat(4)) kata(L.duluan, 3); if (S.tm > 7) { const t = clamp((S.tm - 7) / 3, 0, 1); yaw = S.yawT * t * t * (3 - 2 * t); }
    if (S.tm > 14.8) akhir(L.menang, L.kMenang); },
};
function akhir(j, c) { S.hasil = S.mode; mode('selesai'); S.gelap = 1; $('teks').textContent = ''; $('judul').textContent = j; $('cerita').textContent = c; $('ulang').textContent = S.hasil === 'menang' ? L.lagi : L.ulang; $('akhir').hidden = false; $('ulang').focus({ preventScroll: true });
  if (S.hasil === 'menang') { try { const h = JSON.parse(localStorage.getItem('horor_tamat') || '[]'); if (!h.includes('berangkat-berdua')) localStorage.setItem('horor_tamat', JSON.stringify([...h, 'berangkat-berdua'])); } catch (e) {} if (window.gcount) gcount('berangkat-berdua/tamat', true); } if (document.pointerLockElement) document.exitPointerLock(); }
function tutup(m) { mode(m); lepas(); S.pengikut = null; $('atas').hidden = $('senter').hidden = $('menu').hidden = true; $('teks').textContent = ''; }
function update(dt) {
  S.dt = dt; S.w += dt; S.tm += dt; if (S.tTeks > 0 && (S.tTeks -= dt) <= 0) $('teks').textContent = '';
  if (S.mode === 'main') main(dt); else if (S.mode === 'awal') { pasangKamera(); gerakSosok(TEMAN[0], dt); } else if (ADEGAN[S.mode]) ADEGAN[S.mode](dt);
  // jangkrik diam selama ada yang menatapmu atau hampir sadar
  if (gKrik) gKrik.gain.setTargetAtTime(S.mode === 'awal' ? .05 : S.mode === 'main' && !S.pengikut ? .075 : 0, ac.currentTime, .12);
  if (gAngin) gAngin.gain.setTargetAtTime(S.pengikut ? .04 : .13, ac.currentTime, .4);
}
const tabrak = (x, z) => !bebas(x, z, .3) || SEMUA.some(o => o.ada && Math.hypot(o.x - x, o.z - z) < .5);
function gerak(dt) {
  if (keys.has('tl')) yaw += dt * 1.9; if (keys.has('tr')) yaw -= dt * 1.9;
  let f = (keys.has('u') ? 1 : 0) - (keys.has('d') ? 1 : 0), s = (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0); if (stik) { f -= stik.dy; s += stik.dx; }
  const l = Math.hypot(f, s); if (l < .12) return; const v = ATUR.jalan * dt / Math.max(1, l), dx = (-Math.sin(yaw) * f + Math.cos(yaw) * s) * v, dz = (-Math.cos(yaw) * f - Math.sin(yaw) * s) * v, jepit = tabrak(px, pz);
  if (Math.hypot(px + dx, pz + dz) > R - .4) { kata(L.pagar, 1.5); return; }
  if (jepit || !tabrak(px + dx, pz)) px += dx; if (jepit || !tabrak(px, pz + dz)) pz += dz; S.langkah += dt; if ((S.tapak -= dt) <= 0) { S.tapak = .5; daun(.22, 0); }
}
// ===== Tangan yang menutup mata: dilukis sekali, digeser dari kiri dan kanan =====
const lukisTangan = q => { // sisi telapak, hampir hitam, hanya tepinya kena cahaya
  const jari = [[190, 800, 92, -26], [385, 905, 98, -8], [580, 870, 96, 10], [765, 730, 84, 30]], warna = '#15100e';
  const bentuk = (y, p, t, m) => { q.beginPath(); q.moveTo(120, y - t * 1.05); q.bezierCurveTo(330, y - t * 1.05, 420, y - t * .9 + m * .3, 500, y - t * .95 + m * .4); q.bezierCurveTo(600, y - t * .98 + m * .6, 660, y - t * .78 + m * .8, p - 50, y - t * .66 + m); q.bezierCurveTo(p + 22, y - t * .6 + m, p + 22, y + t * .6 + m, p - 50, y + t * .66 + m); q.bezierCurveTo(660, y + t * .8 + m * .8, 600, y + t + m * .6, 500, y + t * .95 + m * .4); q.bezierCurveTo(420, y + t * .9 + m * .3, 330, y + t * 1.05, 120, y + t * 1.05); q.closePath(); };
  q.fillStyle = warna; q.fillRect(0, 60, 330, 860);
  for (const [y, p, t, m] of jari) { q.save(); bentuk(y, p, t, m); q.fillStyle = warna; q.fill(); q.clip(); q.filter = 'blur(12px)'; q.lineWidth = 20; const l = q.createLinearGradient(330, 0, p, 0); l.addColorStop(0, '#6b3a2800'); l.addColorStop(.5, '#7a4632aa'); l.addColorStop(1, '#a8654aee'); q.strokeStyle = l; bentuk(y, p, t, m); q.stroke();
    q.filter = 'blur(16px)'; q.fillStyle = '#4a2c2240'; for (const [a, b] of [[430, 590], [625, p - 130], [p - 105, p - 5]]) { q.beginPath(); q.ellipse((a + b) / 2, y + m * .7, Math.max(10, (b - a) / 2), t * .5, 0, 0, 7); q.fill(); } q.restore(); }
  q.globalCompositeOperation = 'destination-out'; for (const y of [0, 1000]) { const l = q.createLinearGradient(0, y, 0, y ? 900 : 90); l.addColorStop(0, '#000'); l.addColorStop(1, '#0000'); q.fillStyle = l; q.fillRect(0, y ? 900 : 0, 920, 100); } };
const TUTUP = ['kiri', 'kanan'].map(n => { const c = $(n); c.width = 920; c.height = 1000; lukisTangan(c.getContext('2d')); return c; });
function tanganTutup() { const p = S.tutupan, l = innerWidth, t = innerHeight * 1.12, w = Math.max(l * .66, t * .92), x = p * l * .63 - w, g = Math.sin(S.w * 9) * p * 2; TUTUP.forEach((c, i) => { c.style.display = p > .002 ? 'block' : 'none'; c.style.width = w + 'px'; c.style.height = t + 'px'; c.style.transform = i ? `translate(${-x}px,${g + t * .04}px) scaleX(-1)` : `translate(${x}px,${-g}px)`; }); }
// ===== Gambar =====
let komp = null, bloom, skala = 1, perluPanggang = true;
function susunMutu() { if (P.mutu && !komp) { komp = new THREE.EffectComposer(rd); komp.renderTarget1.samples = komp.renderTarget2.samples = 2; komp.addPass(new THREE.RenderPass(sc, cam)); bloom = new THREE.UnrealBloomPass(new THREE.Vector2(256, 256), .3, .45, .9); komp.addPass(bloom); komp.addPass(new THREE.OutputPass()); } bulanL.castShadow = !!P.mutu; perluPanggang = true; ukur(); }
function ukur() { const l = innerWidth, t = innerHeight, d = Math.min(devicePixelRatio || 1, 1.5) * skala; rd.setPixelRatio(d); rd.setSize(l, t, false); if (komp) { komp.setPixelRatio(d); komp.setSize(l, t); bloom.setSize(l * d / 4, t * d / 4); } cam.aspect = l / t; cam.fov = l < t ? 78 : 68; cam.updateProjectionMatrix(); PEGANG.position.set(l < t ? .13 : .25, -.25, -.42); PEGANG.rotation.set(.1, .12, 0); }
addEventListener('resize', ukur);
function gambar() {
  pasangKamera(); const main = S.mode === 'main' || S.mode === 'ditangkap', aw = S.mode === 'awal';
  if (aw) { cam.position.set(Math.sin(S.w * .1) * .3 + 2.4, 1.5, 6.2); cam.rotation.set(.03, .28 + Math.sin(S.w * .07) * .05, 0); }
  senter.intensity = (main || S.mode === 'ditarik') && S.nyala ? 24 : 0; PEGANG.visible = main; PEGANG.userData.kl.visible = S.nyala; PEGANG.position.y = -.25 + Math.abs(Math.sin(S.langkah * 8)) * .008;
  langit.position.copy(cam.position); bulanM.position.copy(cam.position).add(v3.set(26, 26, -72)); bulanM.lookAt(cam.position); lampuG.intensity = 9 * (1 + Math.sin(S.w * 13) * .03 + Math.sin(S.w * 31) * .02);
  for (const o of SEMUA) o.o.visible = o.ada; for (const b of BUAH) b.m.visible = b.ada; TINGGAL.visible = S.mode === 'ditarik' && S.tm > .9;
  kAcak.forEach(([x, y, z, f], i) => { kPos[i * 3] = x + Math.sin(S.w * .4 + f) * 1.2; kPos[i * 3 + 1] = Math.sin(S.w * .9 + f * 3) > -.2 ? y + Math.sin(S.w * .7 + f) * .3 : -5; kPos[i * 3 + 2] = z + Math.cos(S.w * .3 + f) * 1.2; if (Math.hypot(kPos[i * 3] - cam.position.x, kPos[i * 3 + 2] - cam.position.z) < 3.5) kPos[i * 3 + 1] = -5; }); kGeo.attributes.position.needsUpdate = true;
  $('gelap').style.opacity = S.gelap; tanganTutup(); rd.toneMappingExposure = 1.25 * P.terang;
  if (perluPanggang) { perluPanggang = false; const sm = [...SEMUA.map(o => o.o), ...BUAH.map(b => b.m), PEGANG], v = sm.map(m => m.visible); sm.forEach(m => m.visible = false); bulanL.shadow.needsUpdate = true; rd.render(sc, cam); sm.forEach((m, i) => m.visible = v[i]); } // bayangan bulan dihitung sekali, hanya dari benda yang diam
  if (++bingkai % 2 === 0 || !main) senter.shadow.needsUpdate = true; if (P.mutu && komp) komp.render(); else rd.render(sc, cam);
}
let bingkai = 1, jmlLalu = '';
function hud() { if (S.mode !== 'main') return; const m = Math.min(119, Math.floor((1 - S.sisa / ATUR.lama) * 120)), j = '0' + (2 + (m / 60 | 0)) + '.' + String(m % 60).padStart(2, '0'), s = S.pengikut ? L.sunyi : ''; if ($('jam').textContent !== j) $('jam').textContent = j; if ($('sunyi').textContent !== s) $('sunyi').textContent = s;
  const id = S.dapat + '/' + ATUR.duren; if (id !== jmlLalu) { jmlLalu = id; $('jml').innerHTML = [...Array(ATUR.duren)].map((_, i) => `<svg viewBox="0 0 24 28" class="${i < S.dapat ? 'ada' : ''}"><path d="M11 1h2v4l3-1 0 3 4 0-1 3 3 2-2 3 2 3-3 2 0 3-4 0-1 3-2-1-2 1-1-3-4 0 0-3-3-2 2-3-2-3 3-2-1-3 4 0 0-3 3 1z"/></svg>`).join(''); $('jml').setAttribute('aria-label', id + ' ' + L.jml); } }
// ===== Masukan =====
let stik = null, toleh1 = null, jeda = false; const c3 = $('c3'), bisa = () => S.mode === 'main' && !jeda, toleh = (dx, dy, k) => { yaw -= dx * k * P.peka; pit = clamp(pit - dy * k * P.peka, -1.2, 1.1); };
function lepasStik() { stik = null; $('stik').hidden = true; } function lepas() { keys.clear(); lepasStik(); toleh1 = null; }
function saklar() { if (!bisa()) return; S.nyala = !S.nyala; kedip(); }
const kunci = () => { if (hp) return; try { const p = c3.requestPointerLock(); p && p.catch && p.catch(() => {}); } catch (e) {} };
c3.addEventListener('pointerdown', e => { if (!bisa()) return; if (e.pointerType === 'mouse') { if (document.pointerLockElement) saklar(); else { toleh1 = { id: e.pointerId, x: e.clientX, y: e.clientY }; kunci(); } return; }
  e.preventDefault(); try { c3.setPointerCapture(e.pointerId); } catch (x) {} if (e.clientX < innerWidth * .5 && !stik) { stik = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0 }; const k = $('stik'); k.hidden = false; k.style.left = e.clientX + 'px'; k.style.top = e.clientY + 'px'; k.firstChild.style.transform = ''; } else if (!toleh1) toleh1 = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
document.addEventListener('pointermove', e => { if (!bisa()) return; if (document.pointerLockElement === c3) { if (Math.abs(e.movementX) < 300) toleh(e.movementX, e.movementY, .0022); return; }
  if (stik && e.pointerId === stik.id) { let x = e.clientX - stik.x0, y = e.clientY - stik.y0; const l = Math.hypot(x, y); if (l > 56) { x *= 56 / l; y *= 56 / l; } stik.dx = x / 56; stik.dy = y / 56; $('stik').firstChild.style.transform = `translate(${x}px,${y}px)`; } else if (toleh1 && e.pointerId === toleh1.id) { toleh(e.clientX - toleh1.x, e.clientY - toleh1.y, .006); toleh1.x = e.clientX; toleh1.y = e.clientY; } });
const angkat = e => { if (stik && stik.id === e.pointerId) lepasStik(); if (toleh1 && toleh1.id === e.pointerId) toleh1 = null; }; document.addEventListener('pointerup', angkat); document.addEventListener('pointercancel', angkat);
$('senter').addEventListener('pointerdown', e => { e.preventDefault(); saklar(); });
const KEY = { KeyW: 'u', ArrowUp: 'u', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', ArrowRight: 'tr' };
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey) return; if ((e.code === 'KeyP' || e.code === 'Escape') && !e.repeat) { if (jeda) lanjut(); else jedakan(); return; } if (!bisa()) return; if (e.code === 'KeyF') { if (!e.repeat) saklar(); return; } if (!KEY[e.code]) return; keys.add(KEY[e.code]); e.preventDefault(); });
addEventListener('keyup', e => { if (KEY[e.code]) keys.delete(KEY[e.code]); }); addEventListener('blur', lepas); addEventListener('contextmenu', e => e.preventDefault());
const bermain = () => ['main', 'ditangkap', 'ditarik'].includes(S.mode);
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement) { if (S.mode === 'main') jedakan(); } else if (!bermain() || jeda) document.exitPointerLock(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { jedakan(); if (ac) ac.suspend(); } else if (ac && !jeda) ac.resume(); });
// ===== Menu =====
function jedakan() { if (jeda || !bermain()) return; jeda = true; lepas(); if (ac) ac.suspend(); $('jeda').hidden = false; $('menu').hidden = true; if (document.pointerLockElement) document.exitPointerLock(); $('lanjut').focus({ preventScroll: true }); }
function lanjut() { if (!jeda) return; jeda = false; $('jeda').hidden = true; $('menu').hidden = S.mode !== 'main'; if (ac) ac.resume(); document.activeElement.blur(); if (S.mode === 'main') kunci(); }
function awal() { jeda = false; if (ac) ac.resume(); baru(); { const [x, z] = [px, pz]; px = 2.4; pz = 6.2; const p = POHON.filter(p => p.z < 0 && Math.abs(Math.atan2(px - p.x, pz - p.z) - .3) < .3 && !terhalang(p.x + .5, p.z)).sort((a, b) => jarak(a) - jarak(b))[0]; if (p) sembunyi(BUKAN[0], p); px = x; pz = z; } $('jeda').hidden = $('akhir').hidden = $('atas').hidden = $('menu').hidden = $('senter').hidden = true; $('teks').textContent = ''; $('awal').hidden = false; tulis(); }
function mulai() { siapkanSuara(); if (window.gmulai) gmulai('kebun'); jeda = false; baru(); mode('main'); jmlLalu = ''; $('awal').hidden = $('akhir').hidden = true; $('atas').hidden = $('menu').hidden = false; $('senter').hidden = !hp; document.activeElement.blur(); kata(L.tunggu, 2.5); kunci(); }
function tulis() { document.documentElement.lang = P.bhs; document.title = L.judul; for (const e of document.querySelectorAll('[data-t]')) e.textContent = L[e.dataset.t]; for (const e of document.querySelectorAll('[data-h]')) e.innerHTML = L[e.dataset.h]; $('bahasa').textContent = L.bahasa; $('mutu').textContent = L.mutu[P.mutu]; c3.setAttribute('aria-label', L.kPc); $('semua').hidden = location.protocol === 'file:'; $('semua').href = P.bhs === 'en' ? '../horor/en/' : '../horor/'; }
$('mulai').onclick = $('ulang').onclick = mulai; $('pulang').onclick = $('keluar').onclick = awal; $('lanjut').onclick = lanjut; $('menu').onclick = jedakan;
$('bahasa').onclick = () => { P.bhs = P.bhs === 'id' ? 'en' : 'id'; L = T[P.bhs]; simpan(); try { localStorage.setItem('bahasa_horor', P.bhs); } catch (e) {} tulis(); }; $('mutu').onclick = () => { P.mutu = 1 - P.mutu; skala = 1; simpan(); susunMutu(); tulis(); };
for (const [id, k] of [['aPeka', 'peka'], ['aVol', 'vol'], ['aTerang', 'terang']]) { $(id).value = P[k]; $(id).oninput = e => { P[k] = +e.target.value; simpan(); if (k === 'vol' && ac) induk.gain.value = P.vol * .8; }; }
// ===== Putaran. Kalau perangkat keteteran, ketajaman turun dulu, lalu bloom dan bayangan bulan dimatikan =====
let lalu = 0, hidup = true, lambat = 0, hitung = 0;
function putaran(w) { const ms = w - lalu, dt = Math.min(.05, ms / 1000 || 0); lalu = w; if (hidup && !document.hidden) { if (!jeda) { update(dt); if (bisa() && ms < 2000 && S.w > 2) { lambat += ms; if (++hitung >= 90) { if (lambat / hitung > 30) { if (skala > .7) { skala -= .15; ukur(); } else if (P.mutu) { P.mutu = 0; susunMutu(); tulis(); } } lambat = hitung = 0; } } } gambar(); hud(); } requestAnimationFrame(putaran); }
c3.addEventListener('webglcontextlost', e => { e.preventDefault(); jedakan(); });
susunMutu(); awal(); $('mulai').disabled = false; document.documentElement.classList.remove('memuat'); requestAnimationFrame(putaran);
window.__uji = { get S() { return S; }, P, pos: () => ({ px, pz, yaw, pit }), set(o) { if ('px' in o) px = o.px; if ('pz' in o) pz = o.pz; if ('yaw' in o) yaw = o.yaw; if ('pit' in o) pit = o.pit; }, keys, update, gambar, hud, saklar, SEMUA, TEMAN, BUKAN, BUAH, jebakan, ATUR, bebas, tersorot, letak, sembunyi, POHON, kelihatan, nampak, tampak, hidupkan, penunggu, tutup, mulai, get jeda() { return jeda; }, get skala() { return skala; }, rd, beku(v) { hidup = !v; } };
