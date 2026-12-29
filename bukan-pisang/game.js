'use strict';
/* Bukan Pisang. Aturan dan angka berasal dari prototipe kotak (mockup/jangkrik) yang sudah disetujui.
   Selama tidur, yang bukan pisang memakai model yang sama persis dengan pisang. Hanya angin yang membedakan. */
// ===== Angka yang boleh diubah =====
const ATUR = {
  jalan: 2.6, kejar: 2.1, // m/detik: kamu, dan dia selama tidak kamu lihat
  tatap: .25,             // m/detik selagi kamu menatapnya
  kejarPulang: 1.3,       // m/detik saat semuanya bangun di perjalanan pulang
  bangun: 5.5, tangkap: 2, tidur: 10, // meter
  ambil: 1.9, lamaAmbil: 1, lamaAngin: 2.6, lamaTelat: 1.3,
};
const MALAM = [
  { target: 6, pisang: 7, palsu: 5, telat: 2, minyak: 130, jeda: [4, 7], jarak: 8.5, kabut: 34 },
  { target: 7, pisang: 8, palsu: 6, telat: 3, minyak: 145, jeda: [5, 8], jarak: 8, kabut: 30 },
  { target: 8, pisang: 9, palsu: 6, telat: 4, minyak: 165, jeda: [6, 9], jarak: 8, kabut: 26 },
];
const T = {
  id: { judul: 'Bukan Pisang', menu: 'Menu', a1: 'Malam ini kamu mencari jangkrik di hutan. Jangkriknya suka bersembunyi di bawah pohon pisang.',
    a2: 'Tapi tidak semua yang mirip pisang itu pisang. <b>Tunggu angin lewat: pisang ikut goyang.</b> Yang diam saja, atau goyangnya telat, jangan didekati.',
    mulai: 'Masuk hutan', semua: 'Semua game horor', kPc: 'W A S D berjalan, tetikus menoleh, P jeda.', kHp: 'Geser sisi kiri layar untuk berjalan, sisi kanan untuk menoleh.', awas: 'Game ini bisa mengagetkan. Pilih kejutan lembut kalau tidak suka.',
    jeda: 'Jeda', peka: 'Kepekaan', volume: 'Volume', terang: 'Kecerahan', lanjut: 'Lanjut', keluar: 'Ke layar awal', malam: 'Malam', bahasa: 'English', kejut: ['Kejutan: penuh', 'Kejutan: lembut'], mutu: ['Gambar: ringan', 'Gambar: bagus'],
    ajar0: 'Ada dua yang mirip pisang. Tunggu angin...', ajar1: 'Angin! Lihat siapa yang ikut goyang.', ajar2: 'Angin lagi. Yang tidak ikut goyang, jangan didekati.', masuk: 'Ambil # jangkrik, lalu pulang ke gubuk.',
    bangun: 'Itu bukan pisang. Mundur, jangan alihkan matamu.', cukup: 'Cukup! Pulang ke gubuk. Mereka semua sudah bangun.', dapat: 'Dapat! # lagi.', minyak: 'Minyak obormu hampir habis.',
    gumam: ['Oh, pisang.', 'Pisang. Aman.', 'Fiuh... pisang beneran.', 'Kirain X. Pisang, ternyata.', 'Pisang lagi. Syukurlah.'], mirip: ['orang melambai', 'orang berambut panjang', 'orang bertanduk', 'orang membungkuk', 'orang merentangkan tangan'],
    kalah: 'Itu bukan pisang.', kDiam: 'Kelihatannya seperti pisang. Tapi waktu angin lewat, dia diam saja.', kTelat: 'Dia memang goyang, tapi selalu terlambat dari anginnya.', hasil: 'Jangkrikmu: # dari @.',
    padam: 'Obormu padam.', kPadam: 'Sekarang mereka bisa melihatmu, dan kamu tidak bisa melihat mereka.', menang: 'Selamat sampai gubuk.', kMenang: 'Kamu membawa # jangkrik. Tapi... pohon pisang di samping gubuk itu, dari tadi ada di situ?',
    tamat: 'Tiga malam, dan kamu masih utuh.', kTamat: 'Jangkrikmu sudah cukup banyak. Besok pagi kamu lihat ke belakang rumah. Kemarin di sana belum ada pohon pisang.', ulang: 'Coba lagi', berikut: 'Malam berikutnya', lagi: 'Main lagi', jml: 'jangkrik' },
  en: { judul: 'Not a Banana', menu: 'Menu', a1: 'Tonight you are catching crickets in the forest. They like to hide under banana trees.',
    a2: 'But not everything shaped like a banana tree is one. <b>Wait for the wind: banana trees sway.</b> If it stands still, or sways too late, stay away.',
    mulai: 'Enter the forest', semua: 'All horror games', kPc: 'W A S D to walk, mouse to look, P to pause.', kHp: 'Drag the left side of the screen to walk, the right side to look.', awas: 'This game has jump scares. Choose gentle scares if you prefer.',
    jeda: 'Paused', peka: 'Sensitivity', volume: 'Volume', terang: 'Brightness', lanjut: 'Continue', keluar: 'Back to title', malam: 'Night', bahasa: 'Bahasa Indonesia', kejut: ['Scares: full', 'Scares: gentle'], mutu: ['Graphics: light', 'Graphics: high'],
    ajar0: 'Two of them look like banana trees. Wait for the wind...', ajar1: 'Wind! Watch which ones sway.', ajar2: 'Wind again. If it does not sway, stay away.', masuk: 'Catch # crickets, then go back to the hut.',
    bangun: 'That is not a banana tree. Back away, keep your eyes on it.', cukup: 'Enough! Back to the hut. They are all awake now.', dapat: 'Got one! # to go.', minyak: 'Your torch is almost out of oil.',
    gumam: ['Oh, a banana tree.', 'Banana tree. Safe.', 'Phew... a real one.', 'Looked like X. Just a banana tree.', 'Another banana tree. Thank goodness.'], mirip: ['someone waving', 'someone with long hair', 'someone with horns', 'someone hunched over', 'someone with open arms'],
    kalah: 'That was not a banana tree.', kDiam: 'It looked like one. But when the wind came, it stood still.', kTelat: 'It did sway, but always later than the wind.', hasil: 'Crickets: # of @.',
    padam: 'Your torch went out.', kPadam: 'Now they can see you, and you cannot see them.', menang: 'You made it to the hut.', kMenang: 'You brought back # crickets. But that banana tree by the hut... was it always there?',
    tamat: 'Three nights, and still in one piece.', kTamat: 'You have plenty of crickets now. In the morning you look behind your house. There was no banana tree there yesterday.', ulang: 'Try again', berikut: 'Next night', lagi: 'Play again', jml: 'crickets' },
};
const $ = id => document.getElementById(id), d2 = $('d2'), g = d2.getContext('2d'), hp = matchMedia('(pointer:coarse)').matches;
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), camp = (a, b, t) => a + (b - a) * t, halus = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const acakUrut = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const benih = b => () => (b = b * 16807 % 2147483647) / 2147483647;
// ===== Pengaturan tersimpan =====
const P = { peka: 1, vol: 1, terang: 1, mutu: hp ? 0 : 1, lembut: 0, buka: 1, bhs: /^(id|ms|jv|su)/i.test(navigator.language) ? 'id' : 'en' };
try { const s = JSON.parse(localStorage.getItem('bukan_pisang') || '{}'); for (const k in P) if (typeof s[k] === typeof P[k]) P[k] = s[k]; if (!T[P.bhs]) P.bhs = 'id'; P.buka = clamp(P.buka | 0, 1, MALAM.length); } catch (e) {}
const simpan = () => { try { localStorage.setItem('bukan_pisang', JSON.stringify(P)); } catch (e) {} };
try { const b = localStorage.getItem('bahasa_horor'); if (T[b]) P.bhs = b; } catch (e) {} // pilihan bahasa bersama halaman horor
let L = T[P.bhs], pilih = P.buka - 1;
// ===== Bunyi =====
let ac = null, induk, gAngin, gApi, gDengung, KRIK = []; const stok = {};
function siapkanSuara() {
  if (ac) return ac.resume();
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  ac = new AC(); induk = ac.createGain(); induk.gain.value = P.vol * .8; induk.connect(ac.createDynamicsCompressor()).connect(ac.destination);
  const ulang = (det, f, tuju) => { const b = ac.createBuffer(1, Math.round(ac.sampleRate * det), ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = f(i / ac.sampleRate);
    const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = b; s.loop = true; v.gain.value = 0; s.connect(v).connect(tuju || induk); s.start(0, Math.random() * det); return v; };
  for (let i = 0; i < 15; i++) { const p = new PannerNode(ac, { panningModel: 'equalpower', distanceModel: 'exponential', refDistance: 2.5, rolloffFactor: 1.35 }); p.connect(induk);
    const fr = Math.round(3900 + i * 70), jd = .6 + i % 4 * .12; KRIK.push({ p, v: ulang(jd * 2, t => { const q = t % jd; return q > .27 ? 0 : Math.sin(t * fr * 6.2832) * Math.sin(q % .09 / .09 * Math.PI) ** 2 * .5; }, p) }); }
  let l = 0, m = 0; gAngin = ulang(4, () => { l += (Math.random() * 2 - 1 - l) * .035; return l * 3; });
  gApi = ulang(2, () => { m += (Math.random() * 2 - 1 - m) * .1; return m * .8 + (Math.random() < .0006 ? Math.random() - .5 : 0) * 1.5; });
  gDengung = ulang(2, t => Math.sin(t * 41 * 6.2832) * .5 + Math.sin(t * 43 * 6.2832) * .4);
  for (const n in window.REKAMAN || {}) { const b = Uint8Array.from(atob(REKAMAN[n]), c => c.charCodeAt(0)).buffer; Promise.resolve(ac.decodeAudioData(b)).then(b => { stok[n] = b;
    if (n === 'angin') { const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = b; s.loop = true; s.loopStart = .05; s.loopEnd = b.duration - .15; s.connect(v).connect(induk); v.gain.value = 0; s.start(); gAngin.rekam = v; } }).catch(() => {}); }
}
const vol = (v, x, t = .06) => { if (ac && v) v.gain.setTargetAtTime(x, ac.currentTime, t); };
function putar(n, v, laju = 1) { if (!ac || !stok[n]) return; const s = ac.createBufferSource(), q = ac.createGain(); s.buffer = stok[n]; s.playbackRate.value = laju * rnd(.94, 1.06); q.gain.value = v; s.connect(q).connect(induk); s.start(); }
function hentak(det, f, v) { if (!ac) return; const n = ac.sampleRate * det | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = f(i / ac.sampleRate); const s = ac.createBufferSource(), q = ac.createGain(); s.buffer = b; q.gain.value = v; s.connect(q).connect(induk); s.start(); }
function debuk(v) { let l = 0, h = 0; hentak(1.1, t => { const r = Math.random() * 2 - 1; l += (r - l) * .25; h = r - l; return (Math.sin(6.2832 * (52 * t + 7 * (1 - Math.exp(-t * 18)))) + l * 1.6) * Math.exp(-t * 5) + h * .5 * Math.exp(-t * 9) * (.5 + .5 * Math.sin(t * 160)); }, v); }
const jantung = v => hentak(.4, t => Math.sin(6.2832 * 48 * t) * (Math.exp(-t * 22) + (t > .19 ? .7 * Math.exp(-(t - .19) * 24) : 0)), v);
function cring() { if (!ac) return; for (const [f, t] of [[1200, 0], [1800, .09]]) { const o = ac.createOscillator(), v = ac.createGain(), w = ac.currentTime + t; o.frequency.value = f; v.gain.setValueAtTime(.1, w); v.gain.exponentialRampToValueAtTime(.001, w + .25); o.connect(v).connect(induk); o.start(w); o.stop(w + .3); } }
// ===== Pembuat bentuk: kumpulan segitiga dengan warna, dan aL = seberapa lentur (0 pangkal, 1 ujung) =====
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
class Bentuk {
  constructor() { this.p = []; this.c = []; this.l = []; }
  t(v, w, l) { if (v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).lengthSq() < 1e-13) return this; v.forEach((q, i) => { this.p.push(q.x, q.y, q.z); const k = Array.isArray(w) ? w[i] : w; this.c.push(k.r, k.g, k.b); this.l.push(l ? l[i] : 0); }); return this; }
  k(a, b, c, d, w, l) { const W = Array.isArray(w) ? w : [w, w, w, w], Q = l || [0, 0, 0, 0]; return this.t([a, b, c], [W[0], W[1], W[2]], [Q[0], Q[1], Q[2]]).t([a, c, d], [W[0], W[2], W[3]], [Q[0], Q[2], Q[3]]); }
  // tabung mengikuti titik-titik [x,y,z,r]
  tabung(ti, n, warna) { const cin = ti.map(([x, y, z, r]) => [...Array(n)].map((_, i) => { const a = i / n * 6.2832; return V3(x + Math.cos(a) * r, y, z + Math.sin(a) * r); }));
    for (let j = 0; j < ti.length - 1; j++) for (let i = 0; i < n; i++) { const e = (i + 1) % n; this.k(cin[j][i], cin[j + 1][i], cin[j + 1][e], cin[j][e], warna(j, i)); } return this; }
  geo() { const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); e.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); e.setAttribute('aL', new THREE.Float32BufferAttribute(this.l, 1)); e.computeVertexNormals(); return e; }
}
const W = h => new THREE.Color(h), campur = (a, b, t) => a.clone().lerp(b, t);
// ===== Panggung =====
const rd = new THREE.WebGLRenderer({ canvas: $('c3'), antialias: true, powerPreference: 'high-performance' }); rd.toneMapping = THREE.ACESFilmicToneMapping; rd.shadowMap.enabled = true; rd.shadowMap.type = THREE.PCFShadowMap; rd.shadowMap.autoUpdate = false;
const KABUT = W('#2c4258'), sc = new THREE.Scene(); sc.background = KABUT; sc.fog = new THREE.Fog(KABUT, 3, 34);
const cam = new THREE.PerspectiveCamera(68, 1, .05, 120); cam.rotation.order = 'YXZ'; sc.add(cam);
const AREA = { x: 21, z0: 8, z1: -44 }, LAMPU = { x: 1.2, z: 4.2 }, GUBUK = { x: 1.6, z: 7.3, l: 1.9, d: 1.3 }, ARAHBULAN = V3(15, 22, -40);
sc.add(new THREE.HemisphereLight('#6f93b8', '#141d18', .75));
const bulanL = new THREE.DirectionalLight('#a9c8ee', 1.9); bulanL.castShadow = true; bulanL.shadow.mapSize.set(2048, 2048); Object.assign(bulanL.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 90 }); bulanL.shadow.bias = -.0008; bulanL.shadow.normalBias = .04; sc.add(bulanL, bulanL.target);
// Angin digeser di ruang dunia (+x), jadi arah hadap benda tidak berpengaruh. Dipakai juga oleh bayangannya.
const uW = { value: 0 }, KIBAR = `#include <project_vertex>
 float tg=position.y*uH; vec3 gs=vec3(uA*tg+sin(uW*9.+position.x*4.+position.y*2.)*aL*uA*.22,-uA*tg*.22+sin(uW*11.+position.z*5.)*aL*uA*.16,cos(uW*7.+position.y*3.)*aL*uA*.12);
 mvPosition+=viewMatrix*vec4(gs,0.);gl_Position=projectionMatrix*mvPosition;`;
function lentur(m, uA, uH) { m.onBeforeCompile = s => { Object.assign(s.uniforms, { uA, uH: { value: uH }, uW }); s.vertexShader = 'uniform float uA,uH,uW;attribute float aL;\n' + s.vertexShader.replace('#include <project_vertex>', KIBAR); }; m.customProgramCacheKey = () => 'kibar'; return m; }
function pekat(m) { const lama = m.onBeforeCompile; m.onBeforeCompile = s => { lama(s); s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', '#ifdef USE_FOG\n gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,vFogDepth)*.28);\n#endif'); }; m.customProgramCacheKey = () => 'kibarpekat'; return m; }
const bahanWarna = o => new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, ...o });
// Langit dan bulan
{ const c = document.createElement('canvas'); c.width = 4; c.height = 256; const q = c.getContext('2d'), l = q.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, '#070d18'); l.addColorStop(.32, '#152538'); l.addColorStop(.5, '#2c4258'); l.addColorStop(1, '#2c4258'); q.fillStyle = l; q.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -3; m.onBeforeRender = () => {}; cam.userData.langit = m; sc.add(m); }
const bulat2 = (u, henti) => { const c = document.createElement('canvas'); c.width = c.height = u; const q = c.getContext('2d'), l = q.createRadialGradient(u / 2, u / 2, 0, u / 2, u / 2, u / 2); henti.forEach(([a, w]) => l.addColorStop(a, w)); q.fillStyle = l; q.fillRect(0, 0, u, u); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const bulanM = new THREE.Group(); { const h = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), new THREE.MeshBasicMaterial({ map: bulat2(256, [[0, '#cfe2ff80'], [.12, '#b0ccf048'], [.3, '#9cc0ee1c'], [.6, '#9cc0ee07'], [1, '#9cc0ee00']]), transparent: true, fog: false, depthWrite: false }));
  const c = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d'); q.fillStyle = '#f4f1df'; q.beginPath(); q.arc(128, 128, 126, 0, 7); q.fill(); q.globalCompositeOperation = 'source-atop'; const r = benih(5); for (let i = 0; i < 26; i++) { q.fillStyle = `rgba(150,155,150,${.1 + r() * .16})`; q.beginPath(); q.arc(r() * 256, r() * 256, 8 + r() * 34, 0, 7); q.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const b = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 6.4), new THREE.MeshBasicMaterial({ map: t, transparent: true, fog: false, depthWrite: false, toneMapped: false })); h.renderOrder = -2; b.renderOrder = -1; bulanM.add(h, b); sc.add(bulanM); }
// Tanah
{ const c = document.createElement('canvas'); c.width = c.height = 512; const q = c.getContext('2d'), r = benih(3); q.fillStyle = '#3a4030'; q.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i++) { const w = ['#2a3022', '#4a5138', '#54482f', '#333a28', '#5d5a3c'][r() * 5 | 0]; q.fillStyle = w; q.globalAlpha = .25 + r() * .4; const x = r() * 512, y = r() * 512, l = 2 + r() * 9; q.save(); q.translate(x, y); q.rotate(r() * 6.3); q.fillRect(0, 0, l, 1 + r() * 3); q.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(36, 36); t.anisotropy = 4; const m = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshLambertMaterial({ map: t })); m.rotation.x = -Math.PI / 2; m.position.z = -18; m.receiveShadow = true; sc.add(m); }
// Pohon hutan: letak acak tetap, sama dengan prototipe
const POHON = []; const o3 = new THREE.Object3D(); { const r = benih(11);
  for (let i = 0; i < 34; i++) { const x = (r() * 2 - 1) * AREA.x, z = AREA.z1 + r() * (AREA.z0 - AREA.z1); if (Math.hypot(x, z) > 7 && !(Math.abs(x) < 6 && z > -18) && !(x > 0 && x < 11 && z < 0 && z > -16)) POHON.push([x, z, .15 + r() * .14]); }
  const w = AREA.x * 2, h = AREA.z0 - AREA.z1; for (let i = 0; i < 260; i++) { const k = r() * (2 * w + 2 * h), t = 1 + r() * r() * 9; let x, z; if (k < w) { x = k - AREA.x; z = AREA.z0 + t; } else if (k < 2 * w) { x = k - w - AREA.x; z = AREA.z1 - t; } else { const u = k - 2 * w; x = (u < h ? -1 : 1) * (AREA.x + t); z = AREA.z1 + u % h; } POHON.push([x, z, .17 + r() * .2]); }
  const b = new Bentuk(), kulit = [W('#3b332a'), W('#2e2821'), W('#474035'), W('#363d2e')]; b.tabung([[0, -.1, 0, 2.1], [0, .35, 0, 1.25], [.05, 2, 0, 1], [-.1, 5.5, .1, .88], [.1, 10, 0, .7], [0, 15, 0, .45]], 9, (j, i) => campur(kulit[(j * 3 + i) % 4], W('#1f2a1c'), j ? 0 : .5));
  for (let i = 0; i < 5; i++) { const a = i * 1.26, y = 6 + i * 1.3, A = V3(Math.cos(a) * .6, y, Math.sin(a) * .6), B = V3(Math.cos(a) * 7, y + 1.6, Math.sin(a) * 7); b.k(A, B, V3(B.x, B.y - .1, B.z), V3(A.x, A.y - .35, A.z), kulit[1]); }
  const m = new THREE.InstancedMesh(b.geo(), bahanWarna(), POHON.length); POHON.forEach(([x, z, t], i) => { o3.position.set(x, 0, z); o3.rotation.y = i * 2.4; o3.scale.set(t, 1, t); o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); }); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; sc.add(m);
  // tajuk gelap di atas
  const tj = new THREE.InstancedMesh((() => { const e = new THREE.IcosahedronGeometry(1, 2), q = e.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), k = .82 + .3 * Math.abs(Math.sin(x * 9.1 + y * 5.3) * Math.cos(z * 8.7 - y * 6.1)); q.setXYZ(i, x * k, y * k, z * k); } e.computeVertexNormals(); return e; })(), new THREE.MeshLambertMaterial({ color: '#101a16', flatShading: true }), POHON.length * 2); let n = 0;
  POHON.forEach(([x, z]) => { for (let j = 0; j < 2; j++) { const s = 1.5 + r() * 1.9; o3.position.set(x + (r() - .5) * 3, 11 + r() * 4.5, z + (r() - .5) * 3); o3.rotation.set(r() * 6, r() * 6, 0); o3.scale.set(s, s * .6, s); o3.updateMatrix(); tj.setMatrixAt(n++, o3.matrix); } }); tj.frustumCulled = false; sc.add(tj); }
// Rumput dan pakis pendek, ikut angin supaya arah dan saat angin terbaca
const uRumput = { value: 0 }, TANAMAN = []; { const r = benih(77);
  const buat = (b, n, sk, tg, jauh) => { const m = new THREE.InstancedMesh(b.geo(), lentur(bahanWarna(), uRumput, tg), n); m.receiveShadow = true; m.frustumCulled = false; sc.add(m); TANAMAN.push({ m, n, sk, jauh }); return m; };
  const helai = (b, x, z, h, a, lb, w0, w1) => { const c = Math.cos(a), s = Math.sin(a), t = (k, y, d) => V3(x + c * d - s * lb * k, y, z + s * d + c * lb * k), wm = campur(w0, w1, .45); b.k(t(-1, 0, 0), t(1, 0, 0), t(.8, h * .55, h * .1), t(-.8, h * .55, h * .1), [w0, w0, wm, wm], [0, 0, .25, .25]); b.t([t(-.8, h * .55, h * .1), t(.8, h * .55, h * .1), t(0, h, h * .38)], [wm, wm, w1], [.25, .25, .8]); };
  const a = new Bentuk(); for (let i = 0; i < 8; i++) helai(a, (r() - .5) * .42, (r() - .5) * .42, .5 + r() * .5, r() * 6.3, .015, W('#18220f'), W(i % 3 ? '#59693a' : '#7d7845')); buat(a, hp ? 1900 : 5200, [.75, .85], 1, .75);
  const p = new Bentuk(); for (let i = 0; i < 7; i++) { const u = i * .9, c = Math.cos(u), s = Math.sin(u); for (let j = 0; j < 5; j++) { const d = .08 + j * .085, y = .1 + Math.sin(j / 4 * 2.2) * .24, lb = .1 - j * .016, q = V3(c * d, y, s * d), e = V3(c * (d + .06), y + .01, s * (d + .06)); for (const k of [-1, 1]) p.t([q, e, V3(c * (d + .03) - s * lb * k, y - .03, s * (d + .03) + c * lb * k)], W(j % 2 ? '#2f4a2a' : '#3d5a32'), [j * .1, j * .1, .5]); } } buat(p, hp ? 200 : 420, [1, 1], .6, .8);
  // semak: gumpalan daun bulat rendah, sengaja tidak mirip pisang
  for (const [n, k] of [[hp ? 60 : 130, ['#1d2e19', '#2a4022', '#36502a']], [hp ? 45 : 90, ['#23301c', '#39431f', '#4b4a26']]]) { const e = new Bentuk(); for (let i = 0; i < 95; i++) { const u = r() * 6.283, v = Math.acos(r()), R = .75 + r() * .25, n0 = V3(Math.sin(v) * Math.cos(u), Math.cos(v) * .95, Math.sin(v) * Math.sin(u)), o = n0.clone().multiplyScalar(R * .7).add(V3(0, .1, 0)), t1 = V3(-Math.sin(u), (r() - .5) * .8, Math.cos(u)).normalize().multiplyScalar(.1 + r() * .05), nj = n0.clone().multiplyScalar(.22 + r() * .12).add(V3(0, (r() - .6) * .14, 0)), w = W(k[r() * 3 | 0]).multiplyScalar(.45 + .55 * n0.y + r() * .15); e.k(o, o.clone().addScaledVector(nj, .5).add(t1), o.clone().add(nj), o.clone().addScaledVector(nj, .5).sub(t1), w, [.1, .4, .7, .4]); }
    for (let i = 0; i < 6; i++) { const u = i * 1.05; e.tabung([[0, 0, 0, .025], [Math.cos(u) * .35, .5, Math.sin(u) * .35, .01]], 4, () => W('#2a2118')); } buat(e, n, [.55, .6], 1.4, 2.1).castShadow = true; } }
function tanam(titik) { const r = benih(500 + (Math.random() * 1e6 | 0));
  for (const { m, n, sk, jauh } of TANAMAN) { const semak = jauh > 2; for (let i = 0; i < n; i++) { let x, z, k = 0, d; do { x = (r() * 2 - 1) * (AREA.x + 4); z = AREA.z1 - 3 + r() * (AREA.z0 - AREA.z1 + 5); d = 99; for (const [a, b] of titik) d = Math.min(d, Math.hypot(a - x, b - z)); const h = Math.hypot(x - LAMPU.x, (z - LAMPU.z - 1.2) * .8); if (h < (semak ? 5.2 : 2.6)) d = 0; if (Math.abs(x - GUBUK.x) < GUBUK.l + .2 && z > GUBUK.z - GUBUK.d - .3 && z < GUBUK.z + GUBUK.d + .3) d = 0; } while (d < jauh && ++k < 12);
      let s = sk[0] + r() * sk[1]; if (d < jauh) s = .001; o3.position.set(x, 0, z); o3.rotation.set(0, r() * 6.3, 0); o3.scale.set(s, s * (semak ? .8 + r() * .5 : 1), s); o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); } m.instanceMatrix.needsUpdate = true; } }
// ===== Pohon pisang: lima bentuk, siluetnya mengikuti prototipe, ditambah daun ke depan dan belakang =====
const TG = 2.6, BENTUK = [
  [[-.44, -.3, .1], [.5, -.88, .07], [.3, -.42, .1], [-.2, -.95, .06]], [[-.2, -.12, .1], [.2, -.14, .1], [-.3, -.3, .1], [.3, -.28, .1], [.05, -.92, .05]], [[-.24, -1, .05], [.24, -1, .05], [-.4, -.4, .09], [.4, -.42, .09]],
  [[.48, -.5, .13], [.42, -.26, .12], [.3, -.86, .09], [-.22, -.52, .08]], [[-.52, -.62, .07], [.52, -.6, .07], [-.14, -.96, .06], [.18, -.9, .07], [.28, -.3, .07]]];
function daunPisang(b, ux, uy, uz, lb, r, kering) { // dari pucuk batang melengkung ke (ux,uy,uz)
  const A = V3(0, .68 * TG, 0), B = V3(ux, uy, uz), M = V3(ux * .5, Math.max(A.y, uy) + .42, uz * .5), n = 15, sm = V3(-uz, 0, ux).normalize(), tua = kering ? W('#4a3a20') : W('#24481f'), muda = kering ? W('#7a6236') : W('#5f8f3c'), tul = kering ? W('#8a7346') : W('#a9bd68');
  const ti = t => V3((1 - t) ** 2 * A.x + 2 * t * (1 - t) * M.x + t * t * B.x, (1 - t) ** 2 * A.y + 2 * t * (1 - t) * M.y + t * t * B.y, (1 - t) ** 2 * A.z + 2 * t * (1 - t) * M.z + t * t * B.z);
  for (const s of [-1, 1]) { for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, lw = t => t < .1 ? .02 : lb * Math.sin(Math.PI * Math.min(1, (t - .1) / .9) ** .62) ** .7, sobek = r() < .3 ? .45 + r() * .3 : 1, celah = r() < .35 ? .35 : 0, p0 = ti(t0), p1 = ti(t1), tp = (p, t, k) => p.clone().addScaledVector(sm, s * lw(t) * k).add(V3(0, -lw(t) * (.38 + (1 - k) * .6), 0));
      const e0 = tp(ti(t0 + celah / n), t0, 1), e1 = tp(p1, t1, sobek), w = campur(tua, muda, r() * .8); b.k(p0, e0, e1, p1, [campur(w, tul, .35), w, campur(w, tua, .5), campur(w, tul, .35)], [t0 * .5, .35 + t0 * .65, .35 + t1 * .65, t1 * .5]); } }
  for (let i = 0; i < n; i++) { const p = ti(i / n), q = ti((i + 1) / n), l = .022 * (1 - i / n) + .004, z = V3(0, -.012, 0); b.k(p.clone().addScaledVector(sm, l).add(z), p.clone().addScaledVector(sm, -l).add(z), q.clone().addScaledVector(sm, -l).add(z), q.clone().addScaledVector(sm, l).add(z), tul, [i / n * .5, i / n * .5, (i + 1) / n * .5, (i + 1) / n * .5]); } }
const MODEL = BENTUK.map((d, n) => { const r = benih(100 + n * 7), da = new Bentuk(), dp = new Bentuk(), ba = new Bentuk(), h = [W('#5a5a38'), W('#63623e'), W('#504e30'), W('#5f5535')];
  for (const [x, y, l] of d) daunPisang(da, x * TG, -y * TG, (r() - .5) * .5, l * TG * .95, r);
  daunPisang(dp, (r() - .5) * .7, 1.35, .95, .2, r); daunPisang(da, (r() - .5) * .7, 1.5, -1.05, .22, r); // depan dan belakang
  daunPisang(da, .3 * (n % 2 ? 1 : -1), .75, .22, .1, r, true); // daun kering menggantung
  ba.tabung([[0, -.05, 0, .25], [0, .25, 0, .205], [.015, .8, 0, .18], [0, 1.35, .01, .155], [0, 1.8, 0, .1]], 10, (j, i) => campur(h[(i + j * 3) % 4], W('#24261a'), j ? .1 : .45));
  if (n === 1 || n === 3) { ba.tabung([[.17, 1.62, .14, .02], [.24, 1.25, .2, .02], [.25, .98, .2, .07], [.25, .84, .2, .01]], 7, j => W(j < 1 ? '#6f8042' : '#5e2436')); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const a = i * 1.05 + j, x = .24 + Math.cos(a) * .1, z = .2 + Math.sin(a) * .1, y = 1.48 - j * .13; ba.tabung([[x, y, z, .012], [x + Math.cos(a) * .035, y + .06, z + Math.sin(a) * .035, .024], [x + Math.cos(a) * .03, y + .13, z + Math.sin(a) * .03, .008]], 5, () => W('#8c9a45')); } }
  return { daun: da.geo(), depan: dp.geo(), batang: ba.geo() }; });
// Tubuh yang bukan pisang: baru ada setelah bangun
const TUBUH = (() => { const b = new Bentuk(), r = benih(9), w = [W('#12160f'), W('#1a1d13'), W('#0c0f0b'), W('#201d14')], q = (j, i) => w[(i * 2 + j) % 4];
  for (const s of [-1, 1]) b.tabung([[s * .15, 0, .06, .075], [s * .13, .12, 0, .055], [s * .115, .42, .02, .07], [s * .09, .78, 0, .1]], 7, q);
  b.tabung([[0, .7, 0, .19], [0, 1.05, 0, .155], [0, 1.45, -.01, .215], [0, 1.6, 0, .16], [0, 1.68, 0, .075], [0, 1.74, 0, .08]], 9, q);
  b.tabung([[0, 1.66, 0, .05], [0, 1.72, .01, .14], [0, 1.82, .01, .195], [0, 1.95, 0, .205], [0, 2.07, -.01, .165], [0, 2.15, -.01, .02]], 12, q); return b.geo(); })();
const GEOMUKA = new THREE.CylinderGeometry(.222, .2, .4, 20, 1, true, -1.25, 2.5);
// Mata dan senyum. l: 0..1 seberapa lebar
function mukaKecil(q, u, l, kedip) { q.clearRect(0, 0, u, u); const X = v => u / 2 + v * u, Y = v => u / 2 + v * u;
  for (const s of [-1, 1]) { const x = X(s * .15), y = Y(-.13), h = q.createRadialGradient(x, y, 0, x, y, u * .13); h.addColorStop(0, '#ffe9a0aa'); h.addColorStop(1, '#ffb43c00'); q.fillStyle = h; q.fillRect(x - u * .14, y - u * .14, u * .28, u * .28); q.fillStyle = '#fff6cf'; q.beginPath(); q.ellipse(x, y, u * .052, u * (.045 + .012 * l) * kedip, s * .25, 0, 7); q.fill(); q.fillStyle = '#140a04'; q.beginPath(); q.arc(x, y, u * .013, 0, 7); q.fill(); }
  const lb = .035 + .335 * l, tb = .008 + .085 * l; mulut(q, X(0), Y(.13 + .02 * l), lb * u, tb * u, l > .3 ? 5 + Math.round(l * 11) : 0); }
function mulut(q, x, y, l, t, gigi) { const jalur = k => { q.beginPath(); q.moveTo(x - l, y - l * .38); q.quadraticCurveTo(x, y + l * .5 - k, x + l, y - l * .38); q.quadraticCurveTo(x, y + l * .5 + t * 2 + k, x - l, y - l * .38); }; q.fillStyle = '#1c0502'; jalur(t * .18); q.fill(); q.save(); jalur(0); q.clip();
  if (!gigi) { q.fillStyle = '#f6e6b4'; q.fillRect(x - l, y - l, l * 2, l * 3); } else { q.fillStyle = '#2a0703'; q.fillRect(x - l, y - l, l * 2, l * 3); const w = l * 2 / gigi; for (let i = 0; i < gigi; i++) { const a = x - l + i * w, m = (a + w / 2 - x) / l, tg = y + l * .06 + t - (l * .44) * m * m - l * 0; for (const s of [-1, 1]) { q.fillStyle = (i + (s > 0)) % 3 ? '#f1e2b2' : '#d9c48c'; q.beginPath(); q.moveTo(a + w * .04, tg + s * t * 2.2); q.lineTo(a + w * .96, tg + s * t * 2.2); q.lineTo(a + w * .82, tg + s * t * .04); q.lineTo(a + w * .5, tg - s * t * .1); q.lineTo(a + w * .18, tg + s * t * .04); q.fill(); } } } q.restore(); }
// ===== Jangkrik =====
const JANGKRIK = (() => { const b = new Bentuk(), c = W('#6b4322'), e = W('#8f5f30'), k = W('#3c2412'); const bola = (x, y, z, a, h, d, w) => { const s = new THREE.IcosahedronGeometry(1, 0).attributes.position; for (let i = 0; i < s.count; i += 3) b.t([0, 1, 2].map(j => V3(x + s.getX(i + j) * a, y + s.getY(i + j) * h, z + s.getZ(i + j) * d)), w); };
  bola(0, .05, 0, .028, .025, .06, c); bola(0, .055, .065, .026, .026, .025, k); bola(0, .068, -.01, .02, .014, .055, e);
  for (const s of [-1, 1]) { b.k(V3(s * .025, .05, -.01), V3(s * .055, .12, -.05), V3(s * .06, .11, -.055), V3(s * .03, .035, -.01), e); b.k(V3(s * .055, .12, -.05), V3(s * .06, 0, -.09), V3(s * .055, 0, -.095), V3(s * .06, .11, -.055), k); b.t([V3(s * .01, .075, .08), V3(s * .014, .075, .08), V3(s * .05, .13, .19)], k); b.t([V3(s * .02, .04, .03), V3(s * .024, .04, .02), V3(s * .07, 0, .05)], k); }
  return b.geo(); })(), BJANGKRIK = bahanWarna();
// ===== Gubuk tempat mulai dan pulang: panggung bambu, dinding anyaman, atap ilalang, dua obor tancap =====
const lampuL = new THREE.PointLight('#ffab5c', 34, 17, 1.5), TANCAP = []; { const r = benih(41), b = new Bentuk(), { x: gx, z: gz, l, d } = GUBUK, bambu = [W('#8a7440'), W('#6f5c32'), W('#7d6a3a')], q = (j, i) => bambu[(i + j) % 3];
  const kb = (x, y, z, w, h, t, k) => { const e = new THREE.BoxGeometry(w, h, t).toNonIndexed().attributes.position; for (let i = 0; i < e.count; i += 3) b.t([0, 1, 2].map(j => V3(x + e.getX(i + j), y + e.getY(i + j), z + e.getZ(i + j))), Array.isArray(k) ? k[r() * k.length | 0] : k); };
  for (const x of [-l + .1, l - .1]) { for (const z of [-d + .1, d - .1]) b.tabung([[x, 0, z, .065], [x, 1.2, z, .058], [x, 2.35, z, .055]], 7, q); }
  for (let x = -l; x < l; x += .16) kb(x + .08, .5, 0, .13, .06, d * 2, bambu); // lantai bilah bambu
  const any = [W('#7a6236'), W('#5e4a28'), W('#8c7444'), W('#6b5630')], u = .19; // anyaman bilik: kotak selang-seling
  for (let y = .53; y < 2.15; y += u) { for (let x = -l + .1; x < l - .1; x += u) kb(x + u / 2, y + u / 2, d - .08, u, u, .03, any); for (let z = -d + .1; z < d - .1; z += u) for (const s of [-1, 1]) kb(s * (l - .08), y + u / 2, z + u / 2, .03, u, u, any);
    for (let x = -l + .1; x < l - .1; x += u) if (Math.abs(x + u / 2 + .1) > .5) kb(x + u / 2, y + u / 2, -d + .55, u, u, .03, any); }
  kb(0, .25, -d - .22, 1, .07, .32, bambu[1]); // anak tangga
  const il = [W('#5b4a2a'), W('#6e5a34'), W('#463820'), W('#7a653c')]; // atap: ilalang berlapis, ujungnya berjumbai
  for (const s of [-1, 1]) for (let k = 0; k < 7; k++) { const t0 = k / 7, zA = s * (d + .65) * (1 - t0), yA = 2.02 + 1.35 * t0, zB = s * (d + .65) * Math.max(0, 1 - t0 - .26), yB = yA + 1.35 * .26 + .05; for (let x = -l - .45; x < l + .45; x += .11) { const a = r() * .16, w = il[r() * 4 | 0]; b.k(V3(x, yA - a, zA + s * a * .7), V3(x, yB, zB), V3(x + .13, yB, zB), V3(x + .13 * (.4 + r() * .6), yA - a * r(), zA), [campur(w, W('#1c150b'), .35), w, w, campur(w, W('#1c150b'), .35)]); } }
  b.tabung([[-l - .5, 3.37, 0, .07], [-l - .5, 3.38, 0, .07]], 6, q); kb(0, 3.4, 0, l * 2 + 1, .12, .2, il); kb(0, 1.35, -.2, l * 1.7, 1.5, .02, W('#0a0705')); // bagian dalam gelap
  const m = new THREE.Mesh(b.geo(), bahanWarna()); m.position.set(gx, 0, gz); m.castShadow = m.receiveShadow = true; sc.add(m);
  const o = new Bentuk(); for (const [x, z] of [[LAMPU.x - 2.3, LAMPU.z - 1.7], [LAMPU.x + 2.5, LAMPU.z - 1.5]]) { o.tabung([[x, 0, z, .04], [x + .02, .9, z, .038], [x + .02, .92, z, .046], [x + .02, .95, z, .038], [x, 1.75, z, .04]], 7, q); o.tabung([[x, 1.68, z, .055], [x, 1.86, z, .085], [x, 1.93, z, .05]], 8, () => W('#2a1c12')); TANCAP.push([x, 1.88, z]); }
  const om = new THREE.Mesh(o.geo(), bahanWarna()); om.castShadow = true; sc.add(om); lampuL.position.set(LAMPU.x, 2.2, LAMPU.z - 1.2); sc.add(lampuL); }
// ===== Obor di tangan =====
const api = new THREE.PointLight('#ffb070', 0, 17, 1.4), obor = new THREE.Group(), LIDAH = []; { api.position.set(.32, .12, -.55); cam.add(api); const b = new Bentuk(); b.tabung([[0, -.75, 0, .021], [0, -.3, 0, .024], [0, -.29, 0, .028], [0, -.27, 0, .024], [0, -.02, 0, .026]], 8, (j, i) => W(j === 2 ? '#6b5426' : i % 3 ? '#8d7238' : '#7a6230')); b.tabung([[0, -.06, 0, .03], [0, .03, 0, .038], [0, .06, 0, .02]], 8, () => W('#2a1c12')); obor.add(new THREE.Mesh(b.geo(), bahanWarna({ fog: false })));
  const c = document.createElement('canvas'); c.width = 64; c.height = 128; const q = c.getContext('2d'); q.filter = 'blur(3px)'; const gb = (w, k) => { q.fillStyle = w; q.beginPath(); q.moveTo(32, 128 - 116 * k); q.bezierCurveTo(32 + 34 * k, 70, 32 + 28 * k, 118, 32, 120); q.bezierCurveTo(32 - 28 * k, 118, 32 - 34 * k, 70, 32, 128 - 116 * k); q.fill(); }; gb('#ff5a12bb', 1); gb('#ff9a2add', .8); gb('#ffe08a', .55); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  for (let i = 0; i < 3; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, fog: false, depthWrite: false, transparent: true, opacity: .55 })); s.center.set(.5, .08); LIDAH.push(s); obor.add(s); }
  const hl = new THREE.Sprite(new THREE.SpriteMaterial({ map: bulat2(128, [[0, '#ffb05a30'], [.15, '#ffa04a1c'], [.35, '#ff903a0c'], [.6, '#ff8a2a04'], [1, '#ff8a2a00']]), blending: THREE.AdditiveBlending, fog: false, depthWrite: false })); hl.scale.set(.7, .7, 1); hl.position.y = .1; obor.add(hl); obor.userData.hl = hl; obor.scale.setScalar(1.55); cam.add(obor);
  for (const o of TANCAP) { o.api = [0, 1, 2].map(i => { const s = new THREE.Sprite(LIDAH[i].material.clone()); s.center.set(.5, .08); s.position.set(o[0], o[1], o[2]); sc.add(s); return s; }); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: bulat2(128, [[0, '#ffc47a70'], [.12, '#ffa85030'], [.3, '#ff963a10'], [.6, '#ff8a2a04'], [1, '#ff8a2a00']]), blending: THREE.AdditiveBlending, fog: false, depthWrite: false })); h.scale.set(3.4, 3.4, 1); h.position.set(o[0], o[1] + .2, o[2]); sc.add(h); } }
// Daun terbang dan kunang-kunang
const NDAUN = 60, dGeo = new THREE.InstancedMesh(new THREE.PlaneGeometry(.09, .045), new THREE.MeshLambertMaterial({ color: '#a9935a', side: THREE.DoubleSide, emissive: '#2a2414' }), NDAUN); dGeo.frustumCulled = false; sc.add(dGeo); const dAcak = [...Array(NDAUN)].map(() => [rnd(0, 18), rnd(.2, 3.5), rnd(-9, 9), rnd(.7, 1.3)]);
const NK = 40, kPos = new Float32Array(NK * 3), kGeo = new THREE.BufferGeometry(); kGeo.setAttribute('position', new THREE.BufferAttribute(kPos, 3)); const kunang = new THREE.Points(kGeo, new THREE.PointsMaterial({ map: bulat2(32, [[0, '#f4ff9c'], [.3, '#cfff5a99'], [1, '#cfff5a00']]), size: .16, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); kunang.frustumCulled = false; sc.add(kunang); const kAcak = [...Array(NK)].map(() => [rnd(-20, 20), rnd(.3, 2), rnd(-43, 5), rnd(0, 9)]);
// ===== Bloom =====
let komp = null, bloom; function susunMutu() { if (P.mutu && !komp) { komp = new THREE.EffectComposer(rd); komp.renderTarget1.samples = komp.renderTarget2.samples = 2; komp.addPass(new THREE.RenderPass(sc, cam)); bloom = new THREE.UnrealBloomPass(new THREE.Vector2(256, 256), .3, .45, .9); komp.addPass(bloom); komp.addPass(new THREE.OutputPass()); } bulanL.castShadow = !!P.mutu; ukur(); }
// ===== Keadaan. mode: awal | main | gelap | kaget | habis | menang =====
let S, px = 0, pz = 2, yaw = 0, pit = 0, jeda = false; const keys = new Set();
function tempat(M) { const n = M.pisang + M.palsu; for (;;) { const a = [[-2.6, -7], [4, -12.7]]; for (let k = 0; k < 1500 && a.length < n; k++) { const x = rnd(-AREA.x + 2.5, AREA.x - 2.5), z = rnd(AREA.z1 + 3, -5); if (a.every(p => Math.hypot(p[0] - x, p[1] - z) > M.jarak) && POHON.every(p => Math.hypot(p[0] - x, p[1] - z) > 1.9)) a.push([x, z]); } if (a.length === n) return a; } }
function buatTitik([x, z], i, palsu, telat) {
  const b = Math.random() * BENTUK.length | 0, G = new THREE.Group(), uA = { value: 0 }, bh = pekat(lentur(bahanWarna(), uA, 1 / TG)), dp = lentur(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }), uA, 1 / TG);
  const daun = new THREE.Mesh(MODEL[b].daun, bh), batang = new THREE.Mesh(MODEL[b].batang, bh), depan = new THREE.Mesh(MODEL[b].depan, bh); for (const m of [daun, batang, depan]) { m.castShadow = true; m.customDepthMaterial = dp; m.frustumCulled = false; G.add(m); }
  const t = { i, x, z, b, palsu, telat, G, uA, bh, dp, batang, depan, bangun: false, naik: 0, terang: false, kosong: false, hadap: Math.atan2(-x, 2 - z) + rnd(-.45, .45), lv: -1 };
  if (palsu) { t.tubuh = new THREE.Mesh(TUBUH, bahanWarna({ color: '#555' })); t.tubuh.castShadow = true; t.kv = document.createElement('canvas'); t.kv.width = t.kv.height = 256; t.tx = new THREE.CanvasTexture(t.kv); t.tx.colorSpace = THREE.SRGBColorSpace; t.muka = new THREE.Mesh(GEOMUKA, new THREE.MeshBasicMaterial({ map: t.tx, transparent: true, fog: false, depthWrite: false })); t.muka.position.y = 1.9; t.tubuh.visible = t.muka.visible = false; G.add(t.tubuh, t.muka); }
  t.krik = new THREE.Mesh(JANGKRIK, BJANGKRIK); const a = t.hadap + rnd(-.6, .6); t.krik.position.set(x + Math.sin(a) * .5, 0, z + Math.cos(a) * .5); t.krik.rotation.y = rnd(0, 6); t.krik.scale.setScalar(1.7); sc.add(t.krik);
  G.position.set(x, 0, z); G.rotation.y = t.hadap; sc.add(G); return t; }
function buang(t) { sc.remove(t.G, t.krik); t.bh.dispose(); t.dp.dispose(); if (t.palsu) { t.tubuh.material.dispose(); t.muka.material.dispose(); t.tx.dispose(); } }
function baru(n) { if (S) S.titik.forEach(buang); const M = MALAM[n], jenis = [false, true, ...acakUrut([...Array(M.pisang - 1).fill(false), ...Array(M.palsu - 1).fill(true)])]; let nt = M.telat; px = LAMPU.x; pz = LAMPU.z; yaw = 0; pit = 0; keys.clear(); sc.fog.far = M.kabut;
  S = { M, n, mode: 'awal', w: 0, tm: 0, minyak: 1, dapat: 0, langkah: 0, tapak: 0, tTeks: 0, tAngin: 3.2, riwayat: [], angin: 0, ambil: 0, pelaku: null, ajar: n ? 9 : 0, sinar: 0, detak: 0, lompat: null, takut: 0, ingat: false, titik: [] }; const TT = tempat(M); tanam(TT); S.titik = TT.map((p, i) => buatTitik(p, i, jenis[i], jenis[i] && i > 1 && nt-- > 0)); }
const jarakKe = t => Math.hypot(t.x - px, t.z - pz);
function terlihat(t, d) { const v = cam.fov * Math.PI / 360, h = Math.atan(Math.tan(v) * cam.aspect) + .12; return (-Math.sin(yaw) * (t.x - px) - Math.cos(yaw) * (t.z - pz)) / (d || 1) > Math.cos(h); }
const kuat = w => { let k = 0; for (const a of S.riwayat) { const t = (w - a) / ATUR.lamaAngin; if (t > 0 && t < 1) k = Math.max(k, Math.sin(t * Math.PI) ** .7); } return k; };
function kata(t, lama = 3) { $('teks').textContent = t; $('teks').style.opacity = 1; S.tTeks = lama; }
function mode(m) { S.mode = m; S.tm = 0; }
const isi = (t, a, b) => t.replace('#', a).replace('@', b);
function selesai(j, c, tb) { $('judul').textContent = j; $('cerita').textContent = c; $('ulang').textContent = tb; $('akhir').hidden = false; $('ulang').focus({ preventScroll: true }); }
function update(dt) {
  S.w += dt; S.tm += dt; uW.value = S.w; if (S.tTeks > 0 && (S.tTeks -= dt) <= .35) $('teks').style.opacity = 0;
  if (S.mode === 'awal') { if ((S.tAngin -= dt) <= 0) angin(); S.angin = kuat(S.w); return; }
  if (S.mode === 'main') return main(dt);
  if (S.mode === 'gelap' && S.tm > .7) { mode('kaget'); return debuk(P.lembut ? .25 : 1); }
  if (!$('akhir').hidden) return; const hasil = ' ' + isi(L.hasil, S.dapat, S.M.target);
  if (S.mode === 'kaget' && S.tm > 1.9) selesai(L.kalah, (S.pelaku.telat ? L.kTelat : L.kDiam) + hasil, L.ulang);
  else if (S.mode === 'habis' && S.tm > 3.2) selesai(L.padam, L.kPadam + hasil, L.ulang);
  else if (S.mode === 'menang' && S.tm > 2.6) { const akhir = S.n === MALAM.length - 1; selesai(akhir ? L.tamat : L.menang, akhir ? L.kTamat : isi(L.kMenang, S.dapat), akhir ? L.lagi : L.berikut); }
}
function angin() { S.riwayat.push(S.w); if (S.riwayat.length > 3) S.riwayat.shift(); S.tAngin = ATUR.lamaAngin + rnd(...S.M.jeda); }
function tabrak(x, z) { if (Math.abs(x) > AREA.x || z > AREA.z0 || z < AREA.z1 || Math.abs(x - GUBUK.x) < GUBUK.l + .3 && Math.abs(z - GUBUK.z) < GUBUK.d + .3) return true; for (const [a, b, r] of POHON) if (Math.hypot(a - x, b - z) < r * 1.25 + .25) return true; return false; }
function main(dt) {
  S.minyak = Math.max(0, S.minyak - dt / S.M.minyak); if (S.minyak < .18 && !S.ingat) { S.ingat = true; kata(L.minyak, 3); }
  if (keys.has('tl')) yaw += dt * 1.9; if (keys.has('tr')) yaw -= dt * 1.9;
  let f = (keys.has('u') ? 1 : 0) - (keys.has('d') ? 1 : 0), s = (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0); if (stik) { f -= stik.dy; s += stik.dx; }
  const l = Math.hypot(f, s);
  if (l > .12) { const v = ATUR.jalan * dt / Math.max(1, l), dx = (-Math.sin(yaw) * f + Math.cos(yaw) * s) * v, dz = (-Math.cos(yaw) * f - Math.sin(yaw) * s) * v, jepit = tabrak(px, pz);
    if (jepit || !tabrak(px + dx, pz)) px += dx; if (jepit || !tabrak(px, pz + dz)) pz += dz; S.langkah += dt * Math.min(1, l); const tp = Math.floor(S.langkah * 1.95); if (tp !== S.tapak) { S.tapak = tp; putar('tanah' + (1 + Math.random() * 5 | 0), .2); } }
  if ((S.tAngin -= dt) <= 0) { angin(); if (S.ajar < 2) kata([L.ajar1, L.ajar2][S.ajar++], 3.6); }
  S.angin = kuat(S.w); S.sinar = Math.max(0, S.sinar - dt);
  const pulang = S.dapat >= S.M.target; let dekat = 99, sasaran = null;
  for (const t of S.titik) { const d = jarakKe(t);
    if (t.palsu) {
      if (!t.bangun && (d < ATUR.bangun || pulang)) { t.bangun = true; if (!pulang) kata(L.bangun, 3.8); }
      if (!t.bangun) continue; dekat = Math.min(dekat, d);
      if (d < ATUR.tangkap) { S.pelaku = t; return tamat('gelap'); }
      const v = (terlihat(t, d) ? ATUR.tatap : pulang ? ATUR.kejarPulang : ATUR.kejar) * dt; t.x += (px - t.x) / d * v; t.z += (pz - t.z) / d * v;
      if (!pulang && d > ATUR.tidur) t.bangun = false;
    } else {
      if (!t.terang && d < 3) { t.terang = true; S.sinar = 1; const q = L.gumam; kata('“' + q[Math.random() * q.length | 0].replace('X', L.mirip[t.b]) + '”', 2); }
      if (!t.kosong && d < ATUR.ambil) sasaran = t;
    } }
  const bahaya = dekat < 9; S.takut += ((bahaya ? clamp((ATUR.tidur - dekat) / 8, 0, 1) : 0) - S.takut) * Math.min(1, dt * 4);
  if (bahaya && (S.detak -= dt) <= 0) { S.detak = camp(.42, 1.05, clamp((dekat - 2) / 7, 0, 1)); jantung(camp(.7, .22, clamp((dekat - 2) / 7, 0, 1))); }
  S.ambil = sasaran && !pulang ? S.ambil + dt / ATUR.lamaAmbil : 0;
  if (S.ambil >= 1) { S.ambil = 0; sasaran.kosong = true; S.lompat = { t: sasaran, a: sasaran.krik.position.clone(), p: 0 }; S.dapat++; cring(); if (S.dapat >= S.M.target) kata(L.cukup, 4.8); else kata(isi(L.dapat, S.M.target - S.dapat), 2); }
  if (ac) { const E = ac.listener, a = -Math.sin(yaw), b = -Math.cos(yaw); if (E.positionX) { E.positionX.value = px; E.positionZ.value = pz; E.forwardX.value = a; E.forwardZ.value = b; } else { E.setPosition(px, 0, pz); E.setOrientation(a, 0, b, 0, 1, 0); }
    KRIK.forEach((k, i) => { const t = S.titik[i]; if (t) { k.p.positionX.value = t.x; k.p.positionZ.value = t.z; } vol(k.v, !t || bahaya || pulang || t.kosong || t.bangun ? 0 : .5); });
    vol(gAngin, S.angin * (gAngin.rekam ? .4 : .9), .15); vol(gAngin.rekam, .12 + S.angin * 1.1, .15); vol(gApi, .13); vol(gDengung, S.takut * .22, .3); }
  if (S.minyak <= 0) return tamat('habis'); if (pulang && Math.hypot(px - LAMPU.x, pz - LAMPU.z) < 2.6) return tamat('menang');
}
function hening() { if (!ac) return; for (const k of KRIK) vol(k.v, 0); vol(gApi, 0); vol(gDengung, 0); vol(gAngin, 0); vol(gAngin.rekam, 0); }
function tamat(m) { mode(m); lepas(); hening(); $('teks').style.opacity = 0; S.tTeks = 0; $('atas').hidden = $('menu').hidden = true;
  if (m === 'menang') { vol(gAngin && gAngin.rekam, .15); vol(KRIK[0] && KRIK[0].v, .2); const t = S.titik.find(t => t.palsu); for (const o of S.titik) if (o !== t) o.G.visible = o.krik.visible = false; t.bangun = false; t.naik = 0; t.krik.visible = false; t.x = GUBUK.x + 3; t.z = GUBUK.z - .7; t.hadap = Math.PI; px = LAMPU.x + 1; pz = LAMPU.z - 4.2; yaw = Math.PI; pit = 0; P.buka = Math.max(P.buka, Math.min(MALAM.length, S.n + 2)); simpan(); if (S.n === MALAM.length - 1) { try { const h = JSON.parse(localStorage.getItem('horor_tamat') || '[]'); if (!h.includes('bukan-pisang')) localStorage.setItem('horor_tamat', JSON.stringify([...h, 'bukan-pisang'])); } catch (e) {} if (window.gcount) gcount('bukan-pisang/tamat', true); } }
  if (document.pointerLockElement) document.exitPointerLock(); }
// ===== Gambar =====
let LB, TI, dpr = 1, skala = 1;
function ukur() { LB = innerWidth; TI = innerHeight; dpr = Math.min(devicePixelRatio || 1, 1.5) * skala; const q = Math.min(devicePixelRatio || 1, 1.5); d2.width = LB * q; d2.height = TI * q; d2.q = q; rd.setPixelRatio(dpr); rd.setSize(LB, TI, false); if (komp) { komp.setPixelRatio(dpr); komp.setSize(LB, TI); bloom.setSize(LB * dpr / 4, TI * dpr / 4); } cam.aspect = LB / TI; cam.fov = LB < TI ? 78 : 68; cam.updateProjectionMatrix(); const s = LB < TI ? .2 : .46; obor.position.set(s, -.25, -.74); obor.rotation.z = -.12; }
addEventListener('resize', ukur);
// Wajah jump scare, dilukis sekali ke kanvas lalu diperbesar
let WAJAH = null; function lukisWajah() { const u = 1700, c = document.createElement('canvas'); c.width = c.height = u; const q = c.getContext('2d'), r = benih(21); q.translate(u / 2, u / 2);
  const daun = (a, pj, lb, w0, w1) => { q.save(); q.rotate(a); const l = q.createLinearGradient(0, 0, 0, pj); l.addColorStop(0, w0); l.addColorStop(1, w1); q.fillStyle = l; q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(lb, pj * .25, lb * .9, pj * .7, 0, pj); q.bezierCurveTo(-lb * .9, pj * .7, -lb, pj * .25, 0, 0); q.fill(); q.save(); q.clip(); q.strokeStyle = '#0a0d0644'; q.lineWidth = 2; for (let y = 0; y < pj; y += 13) { q.beginPath(); q.moveTo(-lb, y + 22); q.lineTo(0, y); q.lineTo(lb, y + 22); q.stroke(); } q.fillStyle = '#0c1008'; for (let i = 0; i < 6; i++) { const y = pj * (.2 + r() * .7), k = r() < .5 ? -1 : 1, d = lb * (.25 + r() * .3); q.beginPath(); q.moveTo(k * d, y); q.lineTo(k * lb, y + 14); q.lineTo(k * lb, y + 30 + r() * 16); q.fill(); } q.restore(); q.strokeStyle = '#7b8450'; q.lineWidth = 5; q.beginPath(); q.moveTo(0, 0); q.lineTo(0, pj * .97); q.stroke(); q.restore(); };
  q.save(); q.translate(0, -260); for (let i = 0; i < 13; i++) { const a = (i - 6) / 6; daun(a * 1.75 + (r() - .5) * .1, 540 + r() * 150, 88, '#141c0d', i % 2 ? '#38481f' : '#2a3819'); } q.restore();
  const k = q.createRadialGradient(-40, -60, 40, 0, 0, 400); k.addColorStop(0, '#8d8156'); k.addColorStop(.55, '#5b5434'); k.addColorStop(1, '#17170d'); q.fillStyle = k; q.beginPath(); q.moveTo(0, -350); q.bezierCurveTo(230, -350, 270, -120, 235, 60); q.bezierCurveTo(215, 250, 110, 385, 0, 390); q.bezierCurveTo(-110, 385, -215, 250, -235, 60); q.bezierCurveTo(-270, -120, -230, -350, 0, -350); q.fill(); q.save(); q.clip();
  for (let i = 0; i < 240; i++) { const x = -250 + r() * 500; q.strokeStyle = r() < .5 ? '#1c1a0e66' : '#a89a6433'; q.lineWidth = 1 + r() * 4; q.beginPath(); const y = -350 + r() * 600; q.moveTo(x, y); q.bezierCurveTo(x * 1.12, y + 60, x * 1.05, y + 130, x * .85, y + 120 + r() * 150); q.stroke(); } // serat pelepah
  for (const s of [-1, 1]) { const x = s * 104, y = -70, h = q.createRadialGradient(x, y, 20, x, y, 112); h.addColorStop(0, '#000'); h.addColorStop(.62, '#050402'); h.addColorStop(1, '#05040200'); q.fillStyle = h; q.beginPath(); q.ellipse(x, y, 112, 116, 0, 0, 7); q.fill(); const m = q.createRadialGradient(x, y + 6, 0, x, y + 6, 62); m.addColorStop(0, '#fffbe0'); m.addColorStop(.2, '#ffe07a'); m.addColorStop(.3, '#ff9a2a99'); m.addColorStop(1, '#ff7a1a00'); q.fillStyle = m; q.beginPath(); q.arc(x, y + 6, 62, 0, 7); q.fill(); q.fillStyle = '#000'; q.beginPath(); q.arc(x, y + 6, 5, 0, 7); q.fill(); }
  q.fillStyle = '#0a0804'; for (const s of [-1, 1]) { q.beginPath(); q.ellipse(s * 17, 62, 8, 20, s * .3, 0, 7); q.fill(); } q.restore();
  mulut(q, 0, 150, 212, 58, 17);
  q.save(); q.translate(0, -345); for (const [a, l] of [[-.95, 330], [.9, 350], [.12, 215]]) daun(a, l, 66, '#1a240f', '#465a28'); q.restore(); return c; }
function gambar() {
  g.setTransform(d2.q, 0, 0, d2.q, 0, 0); g.clearRect(0, 0, LB, TI); const m = S.mode; g.fillStyle = '#000';
  if (m === 'gelap') return g.fillRect(0, 0, LB, TI);
  if (m === 'kaget') { g.fillRect(0, 0, LB, TI); WAJAH = WAJAH || lukisWajah(); const t = S.tm, b = P.lembut, u = 1.7 * Math.min(LB * 1.5, TI * 1.12) * (b ? .6 : .3 + .8 * halus(t / .2) + t * .05), q = b ? 0 : Math.max(0, 1 - t * 1.1) * 9; g.globalAlpha = b ? halus(t / 1.2) * .65 : 1; g.save(); g.translate(LB / 2 + Math.sin(t * 61) * q, TI * .47 + Math.cos(t * 53) * q); g.rotate(b ? 0 : Math.sin(t * 3) * .05); g.drawImage(WAJAH, -u / 2, -u / 2, u, u); g.restore(); g.globalAlpha = 1; return; }
  if (m === 'habis') { g.fillRect(0, 0, LB, TI); for (let i = 0; i < 7; i++) { const t = S.tm - .6 - i * .3, x = LB * (.12 + i * .127), y = TI * (.34 + (i * 37 % 10) * .022), u = 34 + i % 3 * 12; if (t <= 0) continue; g.globalAlpha = clamp(t / .3, 0, 1); g.save(); g.translate(x - u, y - u); WAJAHK = WAJAHK || document.createElement('canvas'); WAJAHK.width = WAJAHK.height = 160; mukaKecil(WAJAHK.getContext('2d'), 160, clamp(t / 2.2, 0, 1), 1); g.drawImage(WAJAHK, 0, 0, u * 2, u * 2); g.restore(); } g.globalAlpha = 1; return; }
  const jln = Math.sin(S.langkah * 6.1), main = m === 'main', aw = m === 'awal';
  if (aw) { cam.position.set(LAMPU.x - 2.6 + Math.sin(S.w * .1) * .3, 1.5, LAMPU.z - 6); cam.rotation.set(.04, Math.PI - .32 + Math.sin(S.w * .07) * .06, 0); } else { cam.position.set(px + Math.cos(yaw) * jln * .02, 1.5 + Math.abs(jln) * .045, pz); cam.rotation.set(pit, yaw, jln * .004 + S.takut * Math.sin(S.w * 17) * .004); }
  cam.userData.langit.position.copy(cam.position); bulanM.position.copy(cam.position).add(V3(22, 17.5, -74)); bulanM.lookAt(cam.position);
  const cx = Math.round(cam.position.x * 2) / 2, cz = Math.round(cam.position.z * 2) / 2 - 6; bulanL.target.position.set(cx, 0, cz); bulanL.position.set(cx + ARAHBULAN.x, ARAHBULAN.y, cz + ARAHBULAN.z);
  const lemah = S.minyak < .18 ? .55 + .3 * Math.sin(S.w * 6) * Math.sin(S.w * 2.3) : 1, kd = 1 + Math.sin(S.w * 23) * .05 + Math.sin(S.w * 37 + 1) * .04 - S.angin * .22 * (.6 + .4 * Math.sin(S.w * 19));
  obor.visible = !aw && m !== 'menang'; api.intensity = obor.visible ? (11 + halus(S.sinar) * 6) * kd * lemah : aw ? 5 : 0; obor.position.y = -.25 + Math.abs(jln) * .012;
  LIDAH.forEach((s, i) => { const h = (.19 - i * .036) * (1 + Math.sin(S.w * (13 + i * 5) + i * 2) * .14) * (.5 + .5 * lemah); s.scale.set(.09 - i * .016 + S.angin * .02, h, 1); s.position.set(Math.sin(S.w * (9 + i * 3)) * .006, .03, .001 * i); s.material.rotation = -S.angin * Math.cos(yaw) * .75 + Math.sin(S.w * 11 + i) * .06 + .12; });
  TANCAP.forEach((o, n) => o.api.forEach((s, i) => { const f = S.w + n * 3.7; s.scale.set((.3 - i * .055) * (1 + Math.sin(f * 7 + i) * .06), (.62 - i * .12) * (1 + Math.sin(f * (12 + i * 5) + i * 2) * .13), 1); s.material.rotation = -S.angin * Math.cos(cam.rotation.y) * .7 + Math.sin(f * 9 + i) * .07; }));
  lampuL.intensity = 34 * (1 + Math.sin(S.w * 19) * .05 + Math.sin(S.w * 31 + 2) * .05 - S.angin * .2);
  uRumput.value = S.angin * (.75 + .3 * Math.sin(S.w * 6.5)) + .06 * Math.sin(S.w * 1.3);
  const dt = Math.min(.05, S.w - (S.wg || 0)); S.wg = S.w;
  for (const t of S.titik) { const w = t.telat ? S.w - ATUR.lamaTelat : S.w, k = t.palsu && !t.telat || t.bangun ? 0 : kuat(w); t.uA.value = k * (.46 + .22 * Math.sin(w * 6.5 + t.i)); t.G.position.set(t.x, 0, t.z); const terang = camp(1, .035, halus((jarakKe(t) - 3) / 2.4)); t.bh.color.setScalar(terang);
    if (t.palsu) { const d = jarakKe(t); t.naik = clamp(t.naik + (t.bangun ? dt / .45 : -dt / .6), 0, 1); const nk = halus(t.naik), ada = nk > .5; t.tubuh.visible = t.muka.visible = ada; t.batang.visible = t.depan.visible = !ada; t.bh.color.setScalar(Math.min(terang, 1 - nk * .86)); if (t.bangun) { const s = Math.atan2(px - t.x, pz - t.z); let q = (s - t.hadap) % 6.2832; if (q > Math.PI) q -= 6.2832; if (q < -Math.PI) q += 6.2832; t.hadap += q * Math.min(1, dt * 9); }
      t.G.rotation.z = nk * Math.sin(S.w * 3.2 + t.i) * .035; t.G.rotation.x = nk * .05 * clamp((6 - d) / 4, 0, 1);
      if (ada) { const kd = S.w * .37 + t.i * .3, lv = Math.round(clamp((ATUR.bangun - d) / (ATUR.bangun - ATUR.tangkap - .3), 0, 1) * 20), kj = kd % 1 > .97 ? .1 : 1, id = lv + (kj < 1 ? 100 : 0); if (id !== t.lv) { t.lv = id; mukaKecil(t.kv.getContext('2d'), 256, lv / 20, kj); t.tx.needsUpdate = true; } } }
    t.G.rotation.y = t.hadap;
    if (!t.kosong) { const lp = (S.w * .5 + t.i * .37) % 1; t.krik.position.y = lp > .9 ? Math.sin((lp - .9) * 31.4) * .07 : 0; if (t.palsu) t.krik.visible = !t.bangun && m !== 'menang'; } }
  if (S.lompat) { const q = S.lompat; q.p += dt / .5; const p = Math.min(1, q.p), a = V3(px - Math.sin(yaw) * .5, 1, pz - Math.cos(yaw) * .5); q.t.krik.position.lerpVectors(q.a, a, p); q.t.krik.position.y += Math.sin(p * Math.PI) * .5; q.t.krik.rotation.x = p * 5; if (p >= 1) { q.t.krik.visible = false; S.lompat = null; } }
  dGeo.visible = S.angin > .02; if (dGeo.visible) { dAcak.forEach(([x, y, z, v], i) => { o3.position.set(cam.position.x - 9 + (x + S.w * 6 * v) % 18, y + Math.sin(S.w * 4 * v + i) * .25, cam.position.z + z); o3.rotation.set(S.w * 5 * v + i, S.w * 3 + i, i); const d = Math.hypot(o3.position.x - cam.position.x, z); o3.scale.setScalar(S.angin * clamp(d - .8, 0, 1)); o3.updateMatrix(); dGeo.setMatrixAt(i, o3.matrix); }); dGeo.instanceMatrix.needsUpdate = true; }
  kAcak.forEach(([x, y, z, f], i) => { kPos[i * 3] = x + Math.sin(S.w * .4 + f) * 1.2; kPos[i * 3 + 1] = Math.sin(S.w * .9 + f * 3) > -.2 ? y + Math.sin(S.w * .7 + f) * .3 : -5; kPos[i * 3 + 2] = z + Math.cos(S.w * .3 + f) * 1.2; if (Math.hypot(kPos[i * 3] - cam.position.x, kPos[i * 3 + 2] - cam.position.z) < 3.5) kPos[i * 3 + 1] = -5; }); kGeo.attributes.position.needsUpdate = true;
  rd.toneMappingExposure = 1.25 * P.terang; if (++bingkai % 3 === 0) rd.shadowMap.needsUpdate = true; if (P.mutu && komp) komp.render(); else rd.render(sc, cam);
  if (main) { const t = S.takut; if (t > .01) { const l = g.createRadialGradient(LB / 2, TI / 2, Math.min(LB, TI) * .3, LB / 2, TI / 2, Math.hypot(LB, TI) * .56); l.addColorStop(0, '#0000'); l.addColorStop(1, `rgba(4,2,4,${t * .85})`); g.fillStyle = l; g.fillRect(0, 0, LB, TI); }
    if (S.ambil > 0) { g.strokeStyle = '#0008'; g.lineWidth = 8; g.beginPath(); g.arc(LB / 2, TI / 2, 24, 0, 7); g.stroke(); g.strokeStyle = '#ffb454'; g.lineWidth = 5; g.beginPath(); g.arc(LB / 2, TI / 2, 24, -Math.PI / 2, -Math.PI / 2 + S.ambil * 6.283); g.stroke(); } }
}
let bingkai = 2, WAJAHK = null, jmlLalu = '';
function hud() { if (S.mode !== 'main') return; const id = S.dapat + '/' + S.M.target; if (id !== jmlLalu) { jmlLalu = id; $('jml').innerHTML = [...Array(S.M.target)].map((_, i) => `<svg viewBox="0 0 30 24" class="${i < S.dapat ? 'ada' : ''}"><path d="M4 15c3-5 12-6 17-3l4-1 2 3-3 3c-6 2-14 2-20-2zM12 12 8 3l-2 .6L9 13zM8 4 3 19l-2-.5L6 4zM25 11l4-7 .8.5-3.4 7zM17 16l2 6h-2l-2-6z"/></svg>`).join(''); $('jml').setAttribute('aria-label', id + ' ' + L.jml); } $('bMinyak').style.width = S.minyak * 100 + '%'; $('bMinyak').style.background = S.minyak < .18 ? '#ff6a3c' : ''; }
// ===== Masukan =====
let stik = null, toleh1 = null; const c3 = $('c3'), toleh = (dx, dy, k) => { yaw -= dx * k * P.peka; pit = clamp(pit - dy * k * P.peka, -1.1, 1.1); };
function lepasStik() { stik = null; $('stik').hidden = true; } function lepas() { keys.clear(); lepasStik(); toleh1 = null; }
const aktif = () => S.mode === 'main' && !jeda, kunci = () => { if (hp) return; try { const p = c3.requestPointerLock(); p && p.catch && p.catch(() => {}); } catch (e) {} };
c3.addEventListener('pointerdown', e => { if (!aktif()) return; if (e.pointerType === 'mouse') { if (!document.pointerLockElement) { toleh1 = { id: e.pointerId, x: e.clientX, y: e.clientY }; kunci(); } return; }
  e.preventDefault(); try { c3.setPointerCapture(e.pointerId); } catch (x) {} if (e.clientX < LB * .5 && !stik) { stik = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0 }; const k = $('stik'); k.hidden = false; k.style.left = e.clientX + 'px'; k.style.top = e.clientY + 'px'; k.firstChild.style.transform = ''; } else if (!toleh1) toleh1 = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
document.addEventListener('pointermove', e => { if (!aktif()) return; if (document.pointerLockElement === c3) { if (Math.abs(e.movementX) < 300) toleh(e.movementX, e.movementY, .0022); return; }
  if (stik && e.pointerId === stik.id) { let x = e.clientX - stik.x0, y = e.clientY - stik.y0; const l = Math.hypot(x, y); if (l > 56) { x *= 56 / l; y *= 56 / l; } stik.dx = x / 56; stik.dy = y / 56; $('stik').firstChild.style.transform = `translate(${x}px,${y}px)`; } else if (toleh1 && e.pointerId === toleh1.id) { toleh(e.clientX - toleh1.x, e.clientY - toleh1.y, .006); toleh1.x = e.clientX; toleh1.y = e.clientY; } });
const angkat = e => { if (stik && stik.id === e.pointerId) lepasStik(); if (toleh1 && toleh1.id === e.pointerId) toleh1 = null; }; document.addEventListener('pointerup', angkat); document.addEventListener('pointercancel', angkat);
const KEY = { KeyW: 'u', ArrowUp: 'u', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', KeyD: 'r', ArrowLeft: 'tl', ArrowRight: 'tr' };
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey) return; if ((e.code === 'KeyP' || e.code === 'Escape') && !e.repeat) { if (jeda) lanjut(); else jedakan(); return; } if (!aktif() || !KEY[e.code]) return; keys.add(KEY[e.code]); e.preventDefault(); });
addEventListener('keyup', e => { if (KEY[e.code]) keys.delete(KEY[e.code]); }); addEventListener('blur', lepas); addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement) jedakan(); else if (!aktif()) document.exitPointerLock(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { jedakan(); if (ac) ac.suspend(); } else if (ac && !jeda) ac.resume(); });
// ===== Menu =====
function jedakan() { if (!aktif()) return; jeda = true; lepas(); if (ac) ac.suspend(); $('jeda').hidden = false; $('menu').hidden = true; if (document.pointerLockElement) document.exitPointerLock(); $('lanjut').focus({ preventScroll: true }); }
function lanjut() { if (!jeda) return; jeda = false; $('jeda').hidden = true; $('menu').hidden = false; if (ac) ac.resume(); document.activeElement.blur(); kunci(); }
function awal() { jeda = false; if (ac) ac.resume(); hening(); baru(0); $('jeda').hidden = $('akhir').hidden = $('atas').hidden = $('menu').hidden = true; $('teks').textContent = ''; pilih = Math.min(P.buka - 1, MALAM.length - 1); $('awal').hidden = false; tulis(); }
function mulai(n) { siapkanSuara(); if (window.gmulai) gmulai('malam-' + (n + 1)); jeda = false; baru(n); mode('main'); jmlLalu = ''; $('awal').hidden = $('akhir').hidden = true; $('atas').hidden = $('menu').hidden = false; putar('korek', .5); kata(n ? isi(L.masuk, S.M.target) : L.ajar0, 3.4); document.activeElement.blur(); kunci(); }
function tulis() { document.documentElement.lang = P.bhs; document.title = L.judul; for (const e of document.querySelectorAll('[data-t]')) e.textContent = L[e.dataset.t]; for (const e of document.querySelectorAll('[data-h]')) e.innerHTML = L[e.dataset.h];
  $('bahasa').textContent = L.bahasa; $('kejut').textContent = L.kejut[P.lembut]; $('mutu').textContent = L.mutu[P.mutu]; c3.setAttribute('aria-label', L.kPc); $('semua').hidden = location.protocol === 'file:'; $('semua').href = P.bhs === 'en' ? '../horor/en/' : '../horor/'; $('malam').hidden = P.buka < 2; $('malam').innerHTML = '';
  MALAM.forEach((_, i) => { const b = document.createElement('button'); b.textContent = L.malam + ' ' + (i + 1); b.disabled = i >= P.buka; b.setAttribute('aria-pressed', i === pilih); b.onclick = () => { pilih = i; tulis(); }; $('malam').append(b); }); }
$('mulai').onclick = () => mulai(pilih); $('ulang').onclick = () => { const m = S.mode; if (m === 'menang' && S.n === MALAM.length - 1) return awal(); mulai(m === 'menang' ? S.n + 1 : S.n); }; $('pulang').onclick = $('keluar').onclick = awal; $('lanjut').onclick = lanjut; $('menu').onclick = jedakan;
$('bahasa').onclick = () => { P.bhs = P.bhs === 'id' ? 'en' : 'id'; L = T[P.bhs]; simpan(); try { localStorage.setItem('bahasa_horor', P.bhs); } catch (e) {} tulis(); }; $('kejut').onclick = () => { P.lembut = 1 - P.lembut; simpan(); tulis(); }; $('mutu').onclick = () => { P.mutu = 1 - P.mutu; skala = 1; simpan(); susunMutu(); tulis(); };
for (const [id, k] of [['aPeka', 'peka'], ['aVol', 'vol'], ['aTerang', 'terang']]) { $(id).value = P[k]; $(id).oninput = e => { P[k] = +e.target.value; simpan(); if (k === 'vol' && ac) induk.gain.value = P.vol * .8; }; }
// ===== Putaran. Kalau perangkat keteteran, ketajaman turun dulu, lalu bloom dan bayangan dimatikan =====
let lalu = 0, hidup = true, lambat = 0, hitung = 0;
function putaran(w) { const ms = w - lalu, dt = Math.min(.05, ms / 1000 || 0); lalu = w; if (hidup && !document.hidden) { if (!jeda) { update(dt); if (aktif() && ms < 2000 && S.w > 2) { lambat += ms; if (++hitung >= 90) { if (lambat / hitung > 30) { if (skala > .7) { skala -= .15; ukur(); } else if (P.mutu) { P.mutu = 0; susunMutu(); tulis(); } } lambat = hitung = 0; } } } gambar(); hud(); } requestAnimationFrame(putaran); }
c3.addEventListener('webglcontextlost', e => { e.preventDefault(); jedakan(); });
baru(0); susunMutu(); tulis(); $('mulai').disabled = false; document.documentElement.classList.remove('memuat'); requestAnimationFrame(putaran);
window.__uji = { get S() { return S; }, P, rd, get skala() { return skala; }, get komp() { return komp; }, bulanL, pos: () => ({ px, pz, yaw }), set(o) { if ('px' in o) px = o.px; if ('pz' in o) pz = o.pz; if ('yaw' in o) yaw = o.yaw; if ('pit' in o) pit = o.pit; }, keys, update, gambar, hud, terlihat, mulai, LAMPU, ATUR, MALAM, beku(v) { hidup = !v; } };
