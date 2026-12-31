// Aturan permainan tanpa gambar dan tanpa suara, supaya bisa dites di Node.
// Seluruh keadaan G berupa data biasa dan acaknya berbenih, jadi bisa disalin lalu diramal (dipakai kamera batu).
// Satuan meter dan detik. Pemain di dekat titik nol dan menghadap -Z.
export const LANGKAH = 1 / 120;
export const JUMLAH_PADI = 6;
const RUMAH_PADI = [[-5.2, -10.5], [-3.1, -12.2], [-1, -10.2], [1.2, -12], [3.2, -10.3], [5.3, -11.8]];

// [detik muncul, jenis, x, z]. Titik muncul di tepi padi yang belum dipanen.
export const GELOMBANG = [
  [[0.3, 'pelari', -13, -21], [8, 'pelari', 12, -30], [15.5, 'pelari', -4, -39], [19, 'pelari', 8, -38]],
  [[0.3, 'penggali', 3, -36], [8, 'pelari', -14, -28], [11.5, 'pelari', 14, -24], [19, 'penggali', -7, -37], [23, 'pelari', 5, -39]],
  [[0.3, 'pelari', 14, -26], [3, 'pelari', -14, -32], [11, 'penggali', 0, -38], [14, 'pelari', -9, -39], [21.5, 'penggali', 9, -35], [25, 'pelari', -14, -23]],
];
const LAJU = { pelari: 5.2, penggali: 4.4 };
const KENA = ['terpental', 'pusing', 'takut', 'hilang'];
export const bisaDikenai = r => !KENA.includes(r.st) && r.st !== 'gali';
export const masihMengancam = r => !KENA.includes(r.st);

const acak = r => { // mulberry32, benihnya disimpan di tikus
  r.s = (r.s + 0x6D2B79F5) | 0;
  let t = Math.imul(r.s ^ (r.s >>> 15), 1 | r.s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const jepit = (v, a, b) => Math.max(a, Math.min(b, v));

export function baru(benih = 1) {
  return {
    t: 0, benih, fase: 'siap', ke: 0, tunda: 0.5, tg: 0, muncul: 0, no: 0,
    tikus: [], batu: [], tembakan: 0, kena: 0, kejadian: [],
    padi: RUMAH_PADI.map(([x, z]) => ({ x, y: 0, z, rx: x, rz: z, st: 'rumah', t: 0 })),
  };
}
// Tikus gelombang ini yang belum diusir dan belum lolos, termasuk yang belum muncul. Gelombang selesai saat angkanya 0.
export const sisaTikus = G => G.fase === 'siap' ? GELOMBANG[G.ke].length : GELOMBANG[G.ke].length - G.muncul + G.tikus.filter(masihMengancam).length;
export const sisaPadi = G => G.padi.filter(p => p.st !== 'hilang').length;

export function tembak(G, R, pos, arah) {
  const v = R.vMaks;
  const b = { id: ++G.no, x: pos.x, y: pos.y, z: pos.z, px: pos.x, py: pos.y, pz: pos.z, vx: arah.x * v, vy: arah.y * v, vz: arah.z * v, t: 0, dekat: 99, selip: '' };
  G.batu.push(b); G.tembakan++;
  return b;
}

function lahir(G, [, jenis, x, z]) {
  const r = { id: ++G.no, jenis, x, y: 0, z, px: x, py: 0, pz: z, h: Math.atan2(-x, -12 - z), st: 'lari', t: 0, s: G.benih * 7919 + G.no * 104729, bawa: -1, sasaran: -1, ax: x, az: z, lagi: 0, sejak: 0, gali: 0, vx: 0, vy: 0, vz: 0 };
  r.lagi = jenis === 'penggali' ? 0.9 : 0.9 + acak(r) * 0.6;
  r.sejak = acak(r) * 6;
  G.tikus.push(r); G.kejadian.push({ apa: 'muncul', r: r.id });
}
function pilihPadi(G, r) {
  const ada = G.padi.map((p, i) => i).filter(i => G.padi[i].st === 'rumah');
  const bebas = ada.filter(i => !G.tikus.some(q => q !== r && masihMengancam(q) && q.sasaran === i));
  const L = bebas.length ? bebas : ada;
  return L.length ? L[acak(r) * L.length | 0] : -1;
}
const ganti = (r, st) => { r.st = st; r.t = 0; };
function maju(r, x, z, v, zig, dt) { // berjalan ke titik dengan badan yang berbelok halus; kembali = sisa jarak
  const dx = x - r.x, dz = z - r.z, d = Math.hypot(dx, dz);
  r.sejak += dt;
  const mau = Math.atan2(dx, dz) + Math.sin(r.sejak * 4.6) * zig * jepit((d - 1.5) / 4, 0, 1);
  const beda = Math.atan2(Math.sin(mau - r.h), Math.cos(mau - r.h));
  r.h += beda * Math.min(1, dt * 11);
  const m = Math.min(v * dt, d);
  if (d < 1) { r.x += dx / (d || 1) * m; r.z += dz / (d || 1) * m; } else { r.x += Math.sin(r.h) * m; r.z += Math.cos(r.h) * m; }
  return d;
}

function gerakTikus(G, R, r, dt) {
  r.px = r.x; r.py = r.y; r.pz = r.z; r.t += dt;
  const v = LAJU[r.jenis] * R.lajuTikus, k = G.kejadian;
  switch (r.st) {
    case 'lari': {
      if (r.sasaran < 0 || G.padi[r.sasaran].st !== 'rumah') r.sasaran = pilihPadi(G, r);
      if (r.sasaran < 0) { ganti(r, 'kabur'); break; }
      const p = G.padi[r.sasaran], d = maju(r, p.x, p.z, v, r.jenis === 'pelari' ? 0.95 : 0.35, dt);
      if (d < 0.45) { ganti(r, 'ambil'); break; }
      r.lagi -= dt;
      if (r.lagi <= 0 && d > 5) {
        if (r.jenis === 'penggali' && r.gali < 1 && d > 12) { r.gali++; ganti(r, 'gali'); k.push({ apa: 'gali', r: r.id }); } else { ganti(r, 'endus'); k.push({ apa: 'endus', r: r.id }); }
      }
      break;
    }
    case 'endus':
      if (r.t > 0.85) { r.lagi = 1.1 + acak(r) * 0.8; ganti(r, 'lari'); }
      break;
    case 'gali': { // hanya gundukannya yang terlihat, lalu berhenti sebentar sebelum muncul
      r.y = -0.9;
      if (r.sasaran < 0 || G.padi[r.sasaran].st !== 'rumah') r.sasaran = pilihPadi(G, r);
      const p = G.padi[r.sasaran] || { x: 0, z: -12 };
      if (!r.lagiMuncul) { if (maju(r, p.x, p.z, v * 0.95, 0.2, dt) < 7.5) { r.lagiMuncul = true; r.t = 0; } } else if (r.t > 0.7) { r.y = 0; r.lagiMuncul = false; ganti(r, 'muncul'); k.push({ apa: 'keluar', r: r.id }); }
      break;
    }
    case 'muncul':
      if (r.t > 1) { r.lagi = 9; ganti(r, 'lari'); }
      break;
    case 'ambil':
      if (G.padi[r.sasaran].st !== 'rumah') { ganti(r, 'lari'); break; }
      if (r.t > 1.1) { G.padi[r.sasaran].st = 'dibawa'; r.bawa = r.sasaran; ganti(r, 'kabur'); k.push({ apa: 'ambil', r: r.id }); }
      break;
    case 'kabur': {
      const d = maju(r, r.ax, r.az, r.bawa < 0 ? v : v * 0.8, 0.3, dt);
      if (r.bawa >= 0) { const p = G.padi[r.bawa]; p.x = r.x; p.z = r.z; }
      if (d < 0.6) { if (r.bawa >= 0) { G.padi[r.bawa].st = 'hilang'; k.push({ apa: 'hilang', r: r.id }); } ganti(r, 'hilang'); }
      break;
    }
    case 'terpental':
      r.vy -= 14 * dt; r.x += r.vx * dt; r.y += r.vy * dt; r.z += r.vz * dt;
      if (r.y <= 0 && r.vy < 0) { r.y = 0; ganti(r, 'pusing'); k.push({ apa: 'jatuh', r: r.id, x: r.x, z: r.z }); }
      break;
    case 'pusing':
      if (r.t > 1.3) ganti(r, 'takut');
      break;
    case 'takut':
      if (maju(r, r.ax, r.az, 8, 0.25, dt) < 0.6 || r.t > 8) ganti(r, 'hilang');
  }
}

// Jarak titik terdekat antara ruas AB dan titik P
function jarakRuas(b, x, y, z) {
  const ax = b.px, ay = b.py, az = b.pz, dx = b.x - ax, dy = b.y - ay, dz = b.z - az;
  const u = jepit(((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / (dx * dx + dy * dy + dz * dz || 1), 0, 1);
  return Math.hypot(ax + dx * u - x, ay + dy * u - y, az + dz * u - z);
}
const JARI = 0.26, BATU = 0.06;
function kenaTikus(G, R, b) {
  for (const r of G.tikus) {
    if (!bisaDikenai(r)) continue;
    const tegak = r.st === 'endus' || r.st === 'muncul' || r.st === 'ambil', sx = Math.sin(r.h), cz = Math.cos(r.h);
    const titik = tegak ? [[0, 0.3], [0.08, 0.68]] : [[-0.26, 0.3], [0.26, 0.34]];
    for (const [m, y] of titik) {
      const d = jarakRuas(b, r.x + sx * m, r.y + y, r.z + cz * m) - JARI - BATU;
      if (d <= R.toleransi) return r;
      if (d < b.dekat) {
        b.dekat = d;
        const jr = Math.hypot(r.x, r.z), jb = Math.hypot(b.x, b.z), silang = Math.abs(r.x * b.z - r.z * b.x) / (jr || 1);
        b.selip = silang > 0.7 ? 'samping' : jb < jr ? 'rendah' : 'tinggi';
      }
    }
  }
  return null;
}
function gerakBatu(G, R, b, dt) {
  b.px = b.x; b.py = b.y; b.pz = b.z; b.t += dt;
  b.x += b.vx * dt; b.y += b.vy * dt - 0.5 * R.gravitasi * dt * dt; b.z += b.vz * dt; b.vy -= R.gravitasi * dt;
  const r = kenaTikus(G, R, b);
  if (r) {
    const vh = Math.hypot(b.vx, b.vz) || 1, dorong = 1.6 + vh * 0.045, bawa = r.bawa;
    r.vx = b.vx / vh * dorong; r.vz = b.vz / vh * dorong; r.vy = 3.6; r.h = Math.atan2(-b.vx, -b.vz);
    if (bawa >= 0) { const p = G.padi[bawa]; p.st = 'pulang'; p.t = 0; p.jx = r.x; p.jz = r.z; r.bawa = -1; }
    ganti(r, 'terpental'); G.kena++; b.habis = true;
    G.kejadian.push({ apa: 'kena', r: r.id, b: b.id, bawa: bawa >= 0, x: b.x, y: b.y, z: b.z, jarak: Math.hypot(r.x, r.z) });
  } else if (b.y <= 0.02) {
    b.habis = true;
    G.kejadian.push({ apa: 'tanah', b: b.id, x: b.x, z: b.z, dekat: b.dekat, selip: b.selip });
  } else if (b.t > 6) b.habis = true;
}

export function langkah(G, R, dt = LANGKAH) {
  G.t += dt;
  if (G.fase === 'siap' && (G.tunda -= dt) <= 0) { G.fase = 'main'; G.tg = 0; G.muncul = 0; G.kejadian.push({ apa: 'gelombang', ke: G.ke }); }
  if (G.fase === 'main') {
    G.tg += dt;
    const L = GELOMBANG[G.ke];
    while (G.muncul < L.length && L[G.muncul][0] <= G.tg) lahir(G, L[G.muncul++]);
    // Lapangan sudah kosong tetapi jadwal masih jauh: tikus berikutnya dipercepat supaya tidak menunggu lama
    if (G.muncul < L.length && G.muncul > 0 && !G.tikus.some(masihMengancam) && L[G.muncul][0] - G.tg > 2.5) G.tg = L[G.muncul][0] - 2.5;
  }
  for (const r of G.tikus) gerakTikus(G, R, r, dt);
  for (const b of G.batu) gerakBatu(G, R, b, dt);
  G.batu = G.batu.filter(b => !b.habis);
  G.tikus = G.tikus.filter(r => r.st !== 'hilang');
  for (const p of G.padi) if (p.st === 'pulang') {
    p.t += dt; const u = Math.min(1, Math.max(0, p.t - 0.7) / 0.8);
    p.x = p.jx + (p.rx - p.jx) * u; p.z = p.jz + (p.rz - p.jz) * u; p.y = Math.sin(u * Math.PI) * 1.6;
    if (u >= 1) { p.st = 'rumah'; p.x = p.rx; p.z = p.rz; p.y = 0; }
  }
  if (G.fase !== 'main') return;
  if (!sisaPadi(G)) { G.fase = 'kalah'; G.kejadian.push({ apa: 'kalah' }); return; }
  if (G.muncul === GELOMBANG[G.ke].length && !G.tikus.some(masihMengancam)) {
    if (G.ke === GELOMBANG.length - 1) { G.fase = 'menang'; G.kejadian.push({ apa: 'menang' }); } else { G.ke++; G.fase = 'siap'; G.tunda = 4; G.kejadian.push({ apa: 'bersih' }); }
  }
}

// Apakah batu ini akan mengusir tikus terakhir gelombang ini? Kembali = lama terbang, atau 0.
export function ramalTerakhir(G, R, id) {
  if (G.fase !== 'main' || G.muncul < GELOMBANG[G.ke].length || G.tikus.filter(masihMengancam).length !== 1) return 0;
  const S = structuredClone(G); S.kejadian = [];
  for (let t = 0; t < 4; t += LANGKAH) {
    langkah(S, R);
    if (S.kejadian.some(k => k.apa === 'kena' && k.b === id)) return t + LANGKAH;
    if (!S.batu.some(b => b.id === id)) return 0;
  }
  return 0;
}
