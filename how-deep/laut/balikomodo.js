/* Laut "balikomodo" (Bali-Komodo) untuk How Deep. Bentuk berkas: studio/how-deep/hasil/E14a-hasil.md, bagian "Berkas laut".
   Hanya data dan gambar; tidak menjalankan apa pun saat dimuat. Alat mesin (g, ci, el, isi, garis, mata, goyang, S, HEWAN, dasar, toast, T, yAt) boleh dipakai di dalam fungsi.
   Data hewan: studio/how-deep/data/balikomodo.json. Medan dan letak adalah angka permainan, bukan data lapangan. Selatnya Nusa Penida; Komodo hadir lewat hewannya (K36). Tidak ada arus, tidak ada lonceng. */
LAUT.balikomodo = {
  n: ['Bali-Komodo', 'Bali-Komodo'], dalam: 155, lebar: 3200, start: 800, benih: 7501,
  // batu: poligon [x, meter]. Dari kiri: pantai dan teluk 0-5 m, rataan karang 5-14 m, lereng pasir 15-31 m, rak 40 m dengan gundukan pembersihan (puncak 33 m), tubir sampai 100 m, selat 156 m, dinding seberang
  batu: [
    [[-300, -5], [-40, -3.6], [70, -2.6], [150, -0.8], [205, 1.4], [275, 3.8], [360, 4.7], [445, 4.8], [520, 5.6], [640, 8.2], [760, 9.6], [880, 11], [1000, 13], [1100, 14.6], [1210, 18.4], [1330, 23.4], [1450, 28.2], [1560, 31.6], [1640, 38.4], [1710, 40.8], [1780, 39.6], [1830, 35], [1875, 33], [1925, 34.4], [1965, 39.4], [2040, 41.6], [2120, 42.6], [2165, 50], [2150, 58], [2200, 66], [2188, 78], [2240, 89], [2262, 100], [2248, 112], [2305, 124], [2282, 136], [2340, 147], [2400, 153], [2500, 155.4], [2700, 155.6], [2850, 155.4], [2925, 150], [2975, 137], [2945, 123], [3020, 108], [3000, 91], [3085, 74], [3072, 58], [3150, 45], [3300, 41], [3500, 40], [3500, 176], [-300, 176], [-300, 114]],
  ],
  keping: { x: 2650, warna: '#ffb36b', tanda: 'mola' }, // titik terdalam; benda game, bukan fakta
  // letak hewan baru yang datanya di bagian ISI
  letak: {
    komodo: { x: 470, m: 2, swim: [85, 0, 0.18], napas: { turun: 6, atas: 6 }, laju: 45, r: 165, s: 2, tinggi: 52, cara: 'duri', reach: 62, wind: 1.2 },
    petinju: { x: 700, m: 8.2, ground: 15, r: 95, s: 0.75, tinggi: 28, tetap: 1 },
    harlequin: { x: 860, m: 10, ground: 15, r: 95, s: 0.8, tinggi: 30, tetap: 1 },
    guritakelapa: { x: 400, m: 4, ground: 19, r: 105, s: 1, tinggi: 38, tetap: 1 },
    siripputih: { x: 1750, m: 21, swim: [80, 14, 0.25], r: 150, s: 1.7, tinggi: 56 },
    orangutan: { x: 1520, m: 29, dinding: 1, ground: 26, r: 95, s: 0.8, tinggi: 40, tetap: 1 },
    dokter: { x: 1875, m: 32.4, swim: [30, 5, 0.6], r: 90, s: 0.7, tinggi: 22 },
    injelkaisar: { x: 1762, m: 35.3, swim: [16, 14, 0.4], r: 105, s: 1, tinggi: 50 },
    bendera: { x: 1990, m: 28, swim: [40, 20, 0.35], r: 120, s: 1.1, tinggi: 50 },
    rhinopias: { x: 2060, m: 40, ground: 24, r: 105, s: 1, tinggi: 46, tetap: 1 },
    molabali: { x: 2390, m: 52, swim: [90, 30, 0.22], r: 180, s: 2.6, tinggi: 140 },
    kuwegerong: { x: 2080, m: 19, swim: [170, 30, 0.3], r: 165, s: 1.9, tinggi: 68 },
    tunagigi: { x: 2420, m: 75, swim: [110, 30, 0.3], r: 180, s: 2, tinggi: 56 },
  },
  // hewan laut lain yang ikut hadir. Letak, gerak, dan ukurannya milik laut ini sendiri dan harus lengkap; dari asalnya hanya nama, fakta, foto, status, jam, dan gambar. Kedalaman: lamaDalam di JSON
  lama: {
    ular: { x: 690, m: 6, swim: [100, 24, 0.4], r: 165, tinggi: 34, cara: 'duri', reach: 52, wind: 0.9 },
    kakatuabongkok: { x: 800, m: 7, swim: [110, 10, 0.25], r: 139, s: 1.4, tinggi: 50 },
    mandarin: { x: 805, m: 9.3, swim: [16, 8, 0.6], r: 100, s: 0.7 },
    penyusisik: { x: 1230, m: 14, swim: [70, 24, 0.3], r: 115, s: 1.1 },
    kodok: { x: 1185, m: 17, ground: 36, tetap: 1, r: 100, s: 0.8 },
    pipa: { x: 1290, m: 20, swim: [12, 10, 0.6], tetap: 1, r: 100, s: 0.8 },
    napoleon: { x: 1580, m: 24, swim: [90, 22, 0.3], r: 130, s: 1.6, tinggi: 78 },
    kudalaut: { x: 1440, m: 26.5, ground: 26, tetap: 1, dinding: 1, r: 95, s: 0.8 },
    manta: { x: 2350, m: 22, swim: [200, 50, 0.18], r: 140, s: 2, tinggi: 96 },
    hiumartil: { x: 2500, m: 48, swim: [110, 16, 0.25], r: 135, s: 1.8, tinggi: 65 },
    tikus: { x: 2620, m: 62, swim: [80, 24, 0.35], r: 135, s: 2.2, tinggi: 74 },
  },
  ikan: [], // kawanan hiasan yang bersumber untuk Bali-Komodo belum ada
  air: { atas: '#27aecb', bawah: '#071d3d', m: 100 },
  latar(x0, y0, x1) { // batu dan pohon di pantai, karang di gundukan pembersihan; hanya hiasan
    if (x0 < 260 && y0 < yAt(1)) {
      for (const [x, y, a] of [[-120, -4.4, 46], [96, -2.4, 30], [130, -1.3, 22]]) { el(x, yAt(y), a, a * 0.5, '#6d5a48'); el(x - a * 0.2, yAt(y) - a * 0.18, a * 0.6, a * 0.3, '#877260'); }
      for (const [x, y, t] of [[-60, -3.7, 190], [30, -2.9, 140]]) { const b = yAt(y) + 6, w = goyang(0.8 + (x & 3) * 0.1, 4);
        garis('#7a5a38', 10, `M${x} ${b}Q${x + 22} ${b - t * 0.5} ${x + 10} ${b - t}`);
        for (const [u, v] of [[-70, 24], [-52, -30], [4, -48], [60, -24], [72, 28]]) isi('#4d7d3a', `M${x + 10} ${b - t}Q${x + 10 + u * 0.5} ${b - t + v - 22} ${x + 10 + u + w} ${b - t + v}Q${x + 10 + u * 0.5} ${b - t + v * 0.4} ${x + 10} ${b - t}z`); }
    }
    if (x1 > 1760 && x0 < 1990 && y0 < yAt(42)) for (const [x, c, t] of [[1790, '#d9728a', 30], [1822, '#e0a24e', 22], [1905, '#8f7fc4', 34], [1945, '#d9728a', 22]]) { const b = dasar(x, yAt(27)) + 4;
      garis(c, 6, `M${x} ${b}l0 ${-t}`, `M${x} ${b - t * 0.4}l-11 ${-t * 0.5}`, `M${x} ${b - t * 0.3}l11 ${-t * 0.55}`); }
  },
  // pagi dan siang: mola naik dari selat ke atas gundukan, miring, lalu diam dibersihkan. Yang sabar boleh menonton; yang terburu-buru membuatnya pergi (kembali sekali sesudah 20 detik)
  kejadian: {
    siap(S) {
      const c = HEWAN.find(q => q.id === 'molabali'); if (c) c.miring = 0;
      if (!c || S.babak > 1 || Math.hypot(S.d.x - 1875, S.d.y - yAt(30)) > 430) return false;
      this.tahap = 1; this.t = 0; this.sabar = 0; this.tahu = 0; this.kaget = 0; this.x = c.x; this.y = c.y; this.dir = c.dir; return true;
    },
    // tahap: 1 naik, 2 diam dibersihkan, 3 selesai dan turun, 4 kaget dan pergi, 5 menunggu kembali
    langkah(dt) {
      const c = HEWAN.find(q => q.id === 'molabali'); if (!c) return false; const d = S.d, X = 1875, Y = yAt(30); this.t += dt;
      if (this.tahap === 5) { this.x = c.x; this.y = c.y; this.dir = c.dir; c.miring = 0;
        if (this.t >= 20 && Math.hypot(d.x - X, d.y - Y) <= 430) { this.tahap = 1; this.t = 0; } return true; }
      // this.t = detik sejak tahap ini mulai (di tahap 2: sejak tiba di gundukan). Ambang ngebut mengikuti laju alat (K43)
      if (this.tahap < 3) { const q = Math.hypot(this.x - d.x, this.y - d.y), laju = Math.hypot(d.vx, d.vy);
        const [ix, iy] = S.bot || sumbu(), mendekat = ix * (this.x - d.x) + iy * (this.y - d.y) > 0; // meluncur tanpa menekan arah tidak mengagetkan (K45)
        if ((this.tahap === 2 && this.t > 3 && q < 70 && mendekat) || (q < 220 && laju > 0.7 * laju0())) { if (!this.kaget) toast(T('Mola kaget dan pergi', 'The sunfish is spooked'), T('Lain kali dekati pelan.', 'Approach slowly next time.'), 6); this.kaget++; this.tahap = 4; this.t = 0; }
        else if (this.tahap === 2 && q <= 220 && laju < 60) { this.sabar += dt; if (!this.tahu && this.sabar >= 4) { this.tahu = 1; toast(T('Mola sedang dibersihkan', 'A sunfish at the cleaner\'s'), T('Ikan karang memakan parasit di kulitnya. Dekati pelan dan jangan disentuh.', 'Reef fish eat parasites off its skin. Come slowly and do not touch.'), 8); } } }
      let tuju = null, v = 170;
      if (this.tahap === 1) tuju = [X, Y]; else if (this.tahap > 2) { tuju = [c.bx, c.by]; if (this.tahap === 4) v = 240; }
      if (tuju) { const dx = tuju[0] - this.x, dy = tuju[1] - this.y, l = Math.hypot(dx, dy), s = v * dt;
        if (Math.abs(dx) > 8) this.dir = dx < 0 ? -1 : 1;
        if (l <= Math.max(s, 6)) { this.x = tuju[0]; this.y = tuju[1];
          if (this.tahap === 1) { this.tahap = 2; this.t = 0; this.dir = -1; }
          else if (this.tahap === 4 && this.kaget === 1) { this.tahap = 5; c.miring = 0; return true; } // t tetap berjalan: 20 detik dihitung sejak ia pergi
          else { c.miring = 0; return false; } }
        else { this.x += dx / l * s; this.y += dy / l * s; } }
      else if (this.t >= 25) { this.tahap = 3; this.t = 0; }
      c.x = this.x; c.y = this.y; c.dir = this.dir; const miring = this.tahap < 3 ? -this.dir * 0.78 : 0; c.miring = (c.miring || 0) + (miring - (c.miring || 0)) * Math.min(1, 2 * dt);
      return true;
    },
    gambar(g) { // pengerumun: empat ikan bendera dan seekor injel kaisar, hanya selagi mola di atas gundukan
      if (this.tahap !== 2) return; const D = LAUT.balikomodo.draw, a = Math.min(1, this.t / 1.5);
      g.globalAlpha = a;
      for (let i = 0; i < 5; i++) { const u = S.t * 0.45 + i * 1.257, x = this.x + Math.cos(u) * (128 + i * 7), y = this.y + Math.sin(u * 1.3 + i) * 92, k = i === 4 ? 0.62 : 0.5;
        g.save(); g.translate(x, y); g.scale(x < this.x ? -k : k, k); if (i === 4) D.injelkaisar(); else D.bendera({ satu: 1 }); g.restore(); }
    },
  },
  draw: {
    molabali(c) { // cakram tinggi kelabu kebiruan berbercak, sirip atas dan bawah sangat panjang, ujung belakang membulat tanpa ekor, benjolan di dahi dan dagu
      const w = goyang(1.6, 5);
      isi('#46667c', `M2-22Q8-46 ${22 + w}-52Q28-38 20-20z`, `M2 22Q8 46 ${22 - w} 52Q28 38 20 20z`);
      isi('#7391a5', 'M24-21Q40-18 38-9Q45 0 38 9Q40 18 24 21z');
      isi('#86a3b6', 'M-36-4Q-42-12-33-15Q-22-28 4-28Q30-26 30 0Q30 26 4 28Q-22 28-32 17Q-42 17-38 9Q-37 4-36-4z');
      isi('#a9c3d1', 'M-28 14Q-8 8 16 14Q6 27-8 27Q-22 25-28 14z'); isi('#5f8096', 'M-34-13Q-20-28 6-28Q24-26 29-12Q10-19-10-18Q-24-18-34-13z');
      for (const [x, y, r] of [[-8, -12, 3], [6, -17, 2.4], [14, -6, 3.4], [4, 3, 2.6], [18, 8, 2.8], [8, 14, 2], [-2, -3, 1.8], [22, -14, 2], [27, 1, 2.2], [-16, 9, 2], [33, -8, 1.6], [34, 9, 1.6], [-14, -21, 1.6]]) ci(x, y, r, '#d3e4ec');
      isi('#54748a', 'M-9 1Q2-4 3 6Q-4 11-9 1z'); garis('#54748a', 1.6, 'M-16-7Q-12 1-16 8'); ci(-37, 4, 2.4, '#34505f'); mata(-24, -7, 4);
    },
    komodo(c) { // biawak besar cokelat kelabu, kepala pipih panjang, lidah kuning bercabang, kaki kekar bercakar, ekor panjang tebal
      const air = c && c.fase, w = goyang(air ? 3.5 : 1, air ? 8 : 2), lidah = goyang(2.2, 1) > -0.2;
      isi('#6b5f4e', `M14-6Q36-8 50 ${-1 + w / 2}Q62 ${4 + w} 74 ${-2 - w}Q64 ${12 + w} 48 ${11 + w / 2}Q32 12 14 10z`);
      if (air) { garis('#54493b', 7, 'M-16 8Q-6 15 6 13', 'M12 9Q22 14 32 12'); }
      else { garis('#54493b', 9, 'M-18 4Q-27 10-23 22', 'M14 6Q27 11 22 23'); garis('#d8cdb4', 1.6, 'M-23 22l-8 3M-23 22l-5 6M-23 22l2 6', 'M22 23l-8 3M22 23l-4 6M22 23l3 6'); }
      isi('#756956', 'M-30-6Q-10-14 14-9Q26-4 20 7Q2 15-20 10L-32 4z'); isi('#8f8370', 'M-22 6Q-2 12 18 6Q4 16-12 13z');
      isi('#756956', 'M-28-7Q-38-12-50-9Q-60-7-60-2Q-59 2-50 2Q-40 6-30 5z'); garis('#3a3228', 1.5, 'M-60-1Q-50 1-40 0'); ci(-57, -5, 1.1, '#2a241c');
      if (lidah) garis('#f2c531', 1.8, `M-59 1Q-64 4-68 3M-68 3l-7-3M-68 3l-6 5`);
      for (const [x, y] of [[-20, -5], [-11, -8], [-2, -6], [7, -8], [15, -5], [-6, 0], [4, -1], [-16, 1], [12, 1], [26, -1], [38, 2 + w / 2]]) ci(x, y, 1.4, '#4c4336');
      mata(-45, -5, 2.6); garis('#4c4336', 1.6, 'M-49-8Q-45-11-40-8');
    },
    bendera(c) { // putih dengan dua belang hitam lebar miring, sirip punggung panjang seperti bendera, sirip belakang dan ekor kuning; bergerombol
      const satu = () => {
        isi('#f4c81c', 'M20-4L42-14Q36 0 42 14L20 6z', 'M2-18Q22-16 28-2Q16 0 8-6z', 'M6 14Q20 16 26 6L12 4z');
        isi('#f2f4ee', 'M-36 3Q-26-10-14-22Q0-24 14-14Q24-6 26 0Q22 10 8 17Q-12 22-26 12z');
        isi('#171d24', 'M-21-15Q-15-22-6-22Q-8-2-16 19Q-23 16-27 12Q-18-2-21-15z', 'M5-19Q12-16 16-12Q16 2 6 17Q-1 19-6 20Q6 0 5-19z');
        garis('#f2f4ee', 3, 'M-10-21Q0-38 26-46'); mata(-27, 0, 3); garis('#59646c', 1.2, 'M-35 5L-30 6');
      };
      if (c && c.satu) { satu(); return; }
      for (const [x, y, k] of [[24, -20, 0.55], [30, 22, 0.5], [-30, 18, 0.55], [-24, -24, 0.45], [-2, 0, 0.85]]) { g.save(); g.translate(x + goyang(1 + k, 4), y); g.scale(k, k); satu(); g.restore(); }
    },
    injelkaisar() { // biru bergaris kuning miring, topeng hitam bertepi biru, moncong putih, ekor kuning
      isi('#f6cf1f', 'M28-7L50-16Q45 0 50 16L28 8z');
      const badan = 'M-44 4Q-42-14-22-23Q2-33 24-20Q34-12 32-4V6Q34 16 26 22Q2 32-18 25Q-38 18-44 4z';
      isi('#1d4fc0', badan);
      g.save(); g.clip(new Path2D(badan)); for (let i = -4; i <= 5; i++) garis('#f4d23a', 2.4, `M-30 ${i * 8 + 12}Q0 ${i * 8 - 2} 40 ${i * 8 - 14}`); g.restore();
      isi('#5fc0ff', 'M-24-21Q-14-6-20 16L-28 14Q-24-4-34-15z'); isi('#10131c', 'M-28-19Q-20-6-24 12Q-30 8-30 2Q-36-4-40-6Q-36-15-28-19z');
      isi('#eef2f4', 'M-44 4Q-43-4-38-8Q-32-2-30 6Q-34 12-38 12z'); garis('#2a3550', 1.4, 'M-44 5L-37 6'); mata(-31, -8, 3);
      isi('#173a94', 'M-12 8Q0 6 2 15Q-8 18-12 8z');
    },
    dokter() { // ramping kecil; depan kekuningan, belakang biru, garis hitam dari mulut ke ekor yang melebar
      isi('#2f8fe0', 'M30-3L48-11Q44 0 48 11L30 4z');
      const badan = 'M-50 2Q-36-9-12-10Q14-10 32-5V6Q14 10-12 10Q-36 9-50 2z';
      isi('#f0e08a', badan); g.save(); g.clip(new Path2D(badan)); isi('#3fa6ee', 'M-8-14Q4 0-2 14H40V-14z'); g.restore();
      isi('#12171f', 'M-50 1Q-20-4 6-4Q28-5 48-9V7Q28 7 6 3Q-20 1-50 3z'); garis('#e8f6ff', 1.6, 'M-10 7Q10 9 30 6');
      isi('#2f8fe0', 'M-16-9Q6-16 26-7L8-9z', 'M2 10Q14 15 26 7L12 8z'); mata(-37, -1, 2.6);
    },
    siripputih() { // ramping kelabu, kepala pendek lebar, ujung sirip punggung pertama dan ujung atas ekor putih
      isi('#7e8b90', 'M30-3L58-22Q50-6 54 4L32 5z', 'M-8-10L3-28Q10-16 14-9z', 'M20-7L27-16 31-5z', 'M-20 6Q-14 20 4 24Q-4 12-4 7z', 'M14 6L20 15 27 5z');
      isi('#ffffff', 'M58-22L49-16 53-11z', 'M3-28L-2-19 8-21z');
      isi('#8d9a9e', 'M-52 3Q-52-9-38-11Q-20-13 0-10Q20-8 36-3V4Q14 9-10 9Q-34 11-46 9Q-51 7-52 3z'); isi('#e8ecea', 'M-48 7Q-26 5-4 6Q16 6 32 4Q14 10-10 10Q-34 12-48 7z');
      garis('#5b6a70', 1.4, 'M-27-4V4', 'M-23-4V4', 'M-19-4V4'); garis('#4a585e', 1.5, 'M-48 7Q-42 8-36 6'); mata(-41, -3, 2.4); garis('#5b6a70', 2, 'M-50-2L-53-5');
    },
    kuwegerong() { // besar, tinggi, perak kelabu gelap, dahi curam, sirip seperti sabit, ekor bercabang dalam
      isi('#4a5a66', 'M26-4Q42-10 56-28Q48-6 48 0Q48 6 56 28Q42 10 26 5z', 'M-6-20Q4-38 24-34Q10-28 14-16z', 'M2 18Q10 32 28 30Q16 24 16 14z');
      isi('#8fa1ac', 'M-42 8Q-46-8-32-19Q-16-27 6-20Q24-12 30-3V4Q20 14 2 19Q-22 24-36 16z'); isi('#c5d2d8', 'M-38 12Q-18 8 4 11Q18 8 28 4Q14 18-6 20Q-26 23-38 12z');
      isi('#62737f', 'M-32-19Q-16-28 6-20Q22-13 30-3Q6-16-32-19z', 'M-14 2Q4 4 12 16Q-6 14-14 2z');
      garis('#3d4b55', 1.5, 'M-18-6Q-12 3-19 11', 'M-8-4Q10-1 30 0'); garis('#34424c', 2, 'M-43 7Q-36 9-27 5'); mata(-32, -6, 3.6);
      for (const [x, y] of [[-6, -12], [4, -9], [14, -6], [2, 6], [12, 8], [-24, -14]]) ci(x, y, 1.1, '#34424c');
    },
    tunagigi() { // torpedo perak kebiruan, mulut besar bergigi kerucut, garis rusuk bergelombang, ujung sirip punggung kedua putih, ekor bulan sabit
      isi('#2f4c68', 'M34-2Q46-8 54-26Q50-6 50 0Q50 6 54 26Q46 8 34 3z', 'M-16-12Q-8-28 2-28Q-2-18 4-13z', 'M10-12Q16-28 24-26Q20-18 22-9z', 'M12 11Q18 26 26 24Q22 16 24 8z');
      isi('#ffffff', 'M24-26L17-23 22-18z');
      isi('#6f95b4', 'M-54 3Q-36-14-8-14Q20-12 36-2V3Q20 12-8 14Q-36 14-54 3z'); isi('#dce7ee', 'M-48 6Q-24 4 0 5Q20 4 34 2Q18 13-8 14Q-32 14-48 6z'); isi('#3f6284', 'M-52 1Q-34-14-8-14Q20-12 36-2Q10-7-18-7Q-38-7-52 1z');
      garis('#2f4c68', 1.4, 'M-28-3Q-22-7-16-2Q-10 3-4-1Q2-5 8-1Q16 3 34 0');
      isi('#3a2228', 'M-54 3L-34 4-36 9Q-46 9-54 3z'); for (const x of [-50, -45, -40]) isi('#fff', `M${x} 3.2l2 3.6 2-3.4z`); isi('#fff', 'M-46 8.6l2-3.4 2 3.8z');
      garis('#2f4c68', 1.4, 'M-26-6Q-20 2-26 10'); mata(-39, -4, 3);
    },
    rhinopias() { // pipih tinggi penuh rumbai, moncong menghadap atas, mata di puncak kepala, diam di dasar
      isi('#c98f2c', 'M28 2Q42-10 52-6Q46 2 52 16Q40 18 28 12z', 'M-22-18L-18-40-10-24-6-38 0-22 8-34 12-18 22-28 22-12z');
      isi('#e2ac3c', 'M-34 4Q-36-8-46-22Q-34-22-24-18Q-6-26 14-14Q30-6 32 6Q24 22 2 22Q-24 22-34 4z'); isi('#f0cb6e', 'M-30 10Q-8 4 22 14Q10 22-6 21Q-22 21-30 10z');
      garis('#c98f2c', 6, 'M-16 16L-24 26', 'M8 18L12 28'); garis('#a96f1c', 2, 'M-46-22Q-38-14-34-4Q-28 0-22-2');
      for (const [x, y, a, b] of [[-46, -22, -7, -8], [-40, -20, -2, -10], [-36, -8, -11, 0], [-34, 2, -11, 3], [-30, 12, -9, 8], [-24, 26, -5, 5], [-4, 21, -2, 11], [12, 28, 5, 5], [24, 17, 8, 8], [52, 16, 6, 6], [52, -6, 7, -6], [22, -28, 4, -8], [8, -34, 1, -9], [-6, -38, 0, -9], [-18, -40, -3, -9], [32, 6, 10, 0]]) garis('#e2ac3c', 2.4, `M${x} ${y}q${a * 0.2} ${b * 0.8} ${a} ${b}m${-a * 0.5} ${-b * 0.5}l${b * 0.5} ${-a * 0.3}`);
      for (const [x, y, r] of [[-10, -6, 4], [8, 4, 5], [-4, 12, 3], [18, -6, 2.6], [-20, 6, 3]]) ci(x, y, r, '#a96f1c');
      ci(-24, -20, 6, '#c98f2c'); mata(-25, -21, 3.6);
    },
    harlequin() { // sepasang udang putih berbercak ungu-merah bertepi biru, capit lebar pipih, sungut seperti daun, di atas bintang laut
      isi('#e0663c', 'M0 14Q8 22 24 18Q44 22 54 34Q34 32 14 28Q6 36-2 42Q-8 32-14 28Q-36 32-54 34Q-42 20-22 20Q-8 22 0 14z'); for (const [x, y] of [[-30, 27], [-12, 24], [12, 24], [32, 28], [0, 32]]) ci(x, y, 1.8, '#f4b08a');
      const udang = () => {
        garis('#e9e4ee', 2.4, 'M-2 8L-8 20', 'M6 10L6 21', 'M14 8L20 19');
        isi('#f6f2f4', 'M-12 0Q-4-12 12-10Q26-8 30 4L22 10Q4 14-10 8z', 'M-10 2Q-22-2-30 4Q-36 14-24 17Q-12 16-6 8z');
        isi('#f6f2f4', 'M-10-4Q-14-14-24-22Q-28-12-16-4z', 'M-6-6Q-4-18-12-28Q-20-18-10-6z'); garis('#4a5fc0', 1.2, 'M-12-28Q-20-18-10-6', 'M-24-22Q-14-14-10-4');
        for (const [x, y, a, b] of [[4, -3, 6, 4.5], [20, 2, 5, 4], [-23, 9, 6, 4], [-14, -18, 2.6, 5], [-6, 2, 3, 2.4]]) { el(x, y, a + 1.6, b + 1.6, '#3f62d0'); el(x, y, a, b, '#a2337c'); }
        mata(-9, -5, 2.2);
      };
      g.save(); g.translate(24, -10); g.scale(-0.72, 0.72); udang(); g.restore(); g.save(); g.translate(-12 + goyang(1.4, 1), 2); g.scale(0.92, 0.92); udang(); g.restore();
    },
    petinju() { // kepiting kecil petak merah muda-putih bergaris gelap, kaki belang, dua anemon putih seperti sarung tinju
      for (const s of [-1, 1]) for (const [a, b, c, d] of [[12, 4, 34, -4], [13, 9, 40, 10], [10, 13, 30, 24]]) { garis('#e9d8d0', 4.6, `M${s * a} ${b}Q${s * (a + c) / 2} ${b - 10} ${s * c} ${d}`); g.setLineDash([3, 5]); garis('#8a3a4a', 4.6, `M${s * a} ${b}Q${s * (a + c) / 2} ${b - 10} ${s * c} ${d}`); g.setLineDash([]); }
      const badan = 'M-18 0Q-16-14 0-14Q16-14 18 0Q16 16 0 16Q-16 16-18 0z'; isi('#f6ece6', badan); g.save(); g.clip(new Path2D(badan)); isi('#e78f9a', 'M-18-14h12v10h-12zM6-14h12v10H6zM-6-4H6v10H-6zM-18 6h12v10h-12zM6 6h12v10H6z'); garis('#6a2a3a', 1.6, 'M-6-14V16', 'M6-14V16', 'M-18-4H18', 'M-18 6H18'); g.restore();
      for (const s of [-1, 1]) { const w = goyang(3 + s * 0.4, 2.4); garis('#e9d8d0', 5, `M${s * 12} -6Q${s * 26} -10 ${s * 26} ${-20 + w}`); const x = s * 27, y = -26 + w; for (let i = 0; i < 9; i++) { const a = i * 0.7 - 4.4; garis('#ffffff', 2.6, `M${x} ${y}l${Math.cos(a) * 12} ${Math.sin(a) * 12}`); ci(x + Math.cos(a) * 12, y + Math.sin(a) * 12, 1.7, '#bfe8ff'); } ci(x, y, 5, '#f4f8fa'); }
      mata(-6, -13, 2.6); mata(6, -13, 2.6);
    },
    guritakelapa() { // gurita cokelat keunguan berurat gelap, alat isap putih, meringkuk di antara dua belah cangkang di pasir
      isi('#8a6a48', 'M-38 6Q-38 30 0 30Q38 30 38 6Q22 14 0 14Q-22 14-38 6z'); garis('#5f4630', 1.6, 'M-22 14Q-18 26-10 29', 'M0 15V30', 'M22 14Q18 26 10 29');
      isi('#8a4a58', 'M-22 8Q-28-24-2-28Q24-30 26-8Q28 8 16 10Q0 14-22 8z'); garis('#5c2a3a', 1.4, 'M-8-24Q-14-12-6-4', 'M6-26Q16-18 14-6', 'M-18-10Q-10-6-10 2');
      for (const [s, q] of [[-1, 'M-18 4Q-34 2-44 14Q-48 22-40 22'], [1, 'M20 4Q36 2 44 14Q48 22 40 23'], [-1, 'M-10 8Q-18 22-30 18'], [1, 'M10 8Q20 22 30 19']]) { garis('#8a4a58', 6.5, q); g.setLineDash([1.6, 5]); garis('#fbf1e8', 3, q); g.setLineDash([]); }
      isi('#a3835c', 'M-34-4Q-44-34-16-38Q-28-24-22 2z'); garis('#6c5236', 1.4, 'M-33-30Q-30-18-28-2');
      el(-9, -12, 6, 7, '#b06a72'); el(9, -13, 6, 7, '#b06a72'); mata(-9, -13, 3.4); mata(9, -14, 3.4);
    },
    orangutan() { // kepiting mungil berkaki panjang berbulu jingga-merah di atas karang gelembung putih
      for (const [x, y, r] of [[-30, 26, 14], [-8, 30, 15], [17, 28, 14], [36, 24, 11], [-44, 20, 9]]) { el(x, y, r, r * 0.9, '#cfdde0'); el(x - 3, y - 3, r * 0.62, r * 0.55, '#eef6f6'); }
      const w = goyang(1.3, 2);
      for (const q of ['M-6 0Q-30-30-44 ' + (-8 + w), 'M-6 4Q-32-8-42 16', 'M-4 8Q-20 8-22 22', 'M6 0Q30-30 44 ' + (-8 - w), 'M6 4Q32-8 42 15', 'M4 8Q20 8 22 22', 'M-4-4Q-10-30-20-32', 'M4-4Q10-30 20-32']) { garis('#d8642a', 3.6, q); g.setLineDash([1, 4]); garis('#f09a4a', 7, q); g.setLineDash([]); }
      isi('#c8501e', 'M0-12Q12-4 10 6Q6 14 0 13Q-6 14-10 6Q-12-4 0-12z'); for (const [x, y] of [[-4, 4], [4, 6], [0, -3], [6, -1], [-6, -1]]) ci(x, y, 1.4, '#ffd7a8'); mata(-3.4, -8, 2.2); mata(3.4, -8, 2.2);
    },
  },
  /*ISI-MULAI*/ isi: {"data":[{"id":"molabali","m":52,"h":"0-480 m","n":["Mola raksasa","Giant sunfish"],"dr":[0,480],"f":["Ikan bertulang terberat: bisa mencapai 2.700 kg. Di Nusa Penida ia datang ke terumbu untuk dibersihkan ikan-ikan kecil.","The heaviest bony fish: it can reach 2,700 kg. At Nusa Penida it visits the reef to be cleaned by small fish."],"src":"https://en.wikipedia.org/wiki/Mola_alexandrini"},{"id":"komodo","m":2,"h":"0-4 m","jam":[0,1],"bad":1,"n":["Komodo","Komodo dragon"],"dr":[0,4],"f":["Kadal terbesar yang masih hidup. Ia juga bisa berenang, dan menyelam sampai sekitar 4,5 meter.","The largest living lizard. It can swim too, and dive to about 4.5 metres."],"src":"https://en.wikipedia.org/wiki/Komodo_dragon","napas":{"dasar":[1,3]}},{"id":"bendera","m":28,"h":"5-210 m","n":["Ikan bendera gerombol","Schooling bannerfish"],"dr":[5,210],"f":["Berkumpul di air terbuka dan makan plankton. Sebagian juga membersihkan parasit dari ikan besar, termasuk mola.","It gathers in open water and eats plankton. Some also clean parasites off big fish, sunfish included."],"src":"https://en.wikipedia.org/wiki/Heniochus_diphreutes"},{"id":"injelkaisar","m":35.3,"h":"1-100 m","n":["Injel kaisar","Emperor angelfish"],"dr":[1,100],"f":["Anak dan dewasanya bisa menjadi pembersih ikan besar. Di Nusa Lembongan, yang dewasa tercatat membersihkan mola.","Young and adults can clean bigger fish. At Nusa Lembongan, adults were recorded cleaning sunfish."],"src":"https://doi.org/10.1007/s00338-006-0086-9"},{"id":"dokter","m":32.4,"h":"0-100 m","n":["Ikan dokter","Bluestreak cleaner wrasse"],"dr":[0,100],"f":["Ikan kecil pemakan parasit. Ia menyambut tamunya dengan gerakan seperti menari, menaik-turunkan bagian belakang badannya.","A small parasite eater. It greets its customers with a little dance, bobbing its rear up and down."],"src":"https://en.wikipedia.org/wiki/Bluestreak_cleaner_wrasse"},{"id":"siripputih","m":21,"h":"0-330 m","n":["Hiu karang sirip putih","Whitetip reef shark"],"dr":[0,330],"f":["Malam hari ia berburu berkelompok, menyelipkan badannya yang ramping ke celah karang.","At night it hunts in groups, squeezing its slim body into cracks in the reef."],"src":"https://en.wikipedia.org/wiki/Whitetip_reef_shark"},{"id":"kuwegerong","m":19,"h":"10-188 m","n":["Kuwe gerong","Giant trevally"],"dr":[10,188],"f":["Pemburu besar yang cerdik: kadang membuntuti hiu untuk menyergap mangsa, bahkan melompat menyambar burung.","A big, clever hunter: it may shadow sharks to ambush prey, and even leaps to grab birds."],"src":"https://en.wikipedia.org/wiki/Giant_trevally"},{"id":"tunagigi","m":75,"h":"0-250 m","n":["Tuna gigi anjing","Dogtooth tuna"],"dr":[0,250],"f":["Berkeliaran di tubir curam dan gunung bawah laut, sendirian atau dalam kelompok kecil.","It patrols steep drop-offs and seamounts, alone or in small groups."],"src":"https://en.wikipedia.org/wiki/Dogtooth_tuna"},{"id":"rhinopias","m":40,"h":"10-297 m","n":["Ikan lepu rumput","Weedy scorpionfish"],"dr":[10,297],"f":["Kulitnya penuh juntaian seperti rumput laut, sehingga mangsa tidak menyadari bahwa ia ikan.","Its skin is covered in weed-like tassels, so prey does not notice it is a fish."],"src":"https://en.wikipedia.org/wiki/Rhinopias_frondosa"},{"id":"harlequin","m":10,"h":"1-20 m","n":["Udang badut harlequin","Harlequin shrimp"],"dr":[1,20],"f":["Hidup berpasangan dan hanya makan bintang laut, termasuk bintang laut mahkota duri.","It lives in pairs and eats only starfish, including the crown-of-thorns."],"src":"https://en.wikipedia.org/wiki/Hymenocera_picta"},{"id":"petinju","m":8.2,"h":"1-20 m","n":["Kepiting petinju","Boxer crab"],"dr":[1,20],"f":["Memegang anemon kecil di kedua capitnya: untuk mengancam pemangsa dan mengumpulkan makanan.","It holds a tiny anemone in each claw, to warn off predators and to collect food."],"src":"https://en.wikipedia.org/wiki/Lybia_tessellata"},{"id":"guritakelapa","m":4,"h":"0-190 m","n":["Gurita kelapa","Coconut octopus"],"dr":[0,190],"f":["Mengumpulkan batok kelapa dan cangkang, membawanya, lalu memakainya sebagai rumah. Perilaku ini teramati di Bali.","It collects coconut shells and seashells, carries them off and uses them as a home. This has been seen in Bali."],"src":"https://en.wikipedia.org/wiki/Amphioctopus_marginatus"},{"id":"orangutan","m":29,"h":"5-100 m","n":["Kepiting orangutan","Orangutan crab"],"dr":[5,100],"f":["Kaki panjangnya berbulu kemerahan dan ditempeli serpihan untuk menyamar. Sering tinggal di karang gelembung.","Its long legs are covered in reddish hair and bits of debris as camouflage. It often lives on bubble coral."],"src":"https://en.wikipedia.org/wiki/Achaeus_japonicus"}],"foto":{"molabali":{"d":"foto/molabali.jpg","a":"Kai Squires","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/38281130","u":1,"b":800},"komodo":{"d":"foto/komodo.jpg","a":"rjtizard","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/333369842","u":1,"b":800},"bendera":{"d":"foto/bendera.jpg","a":"Justin Philbois","l":"CC0 1.0","lu":"https://creativecommons.org/publicdomain/zero/1.0/","s":"https://www.inaturalist.org/observations/244249025","u":1,"b":800},"injelkaisar":{"d":"foto/injelkaisar.jpg","a":"norcalmc","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/163419787","u":1,"b":800},"dokter":{"d":"foto/dokter.jpg","a":"portioid","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/198711382","u":1,"b":800},"siripputih":{"d":"foto/siripputih.jpg","a":"Bernard DUPONT","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/244056528","u":1,"b":800},"kuwegerong":{"d":"foto/kuwegerong.jpg","a":"Justin Philbois","l":"CC0 1.0","lu":"https://creativecommons.org/publicdomain/zero/1.0/","s":"https://www.inaturalist.org/observations/244248977","u":1,"b":800},"tunagigi":{"d":"foto/tunagigi.jpg","a":"Ben Costamagna","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/329746516","u":1,"b":800},"rhinopias":{"d":"foto/rhinopias.jpg","a":"Bernard Picton","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/68700679","u":1,"b":800},"harlequin":{"d":"foto/harlequin.jpg","a":"Gregor Bailar","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/417930168","u":1,"b":800},"petinju":{"d":"foto/petinju.jpg","a":"Chris Spain","l":"CC0 1.0","lu":"https://creativecommons.org/publicdomain/zero/1.0/","s":"https://www.inaturalist.org/observations/258464606","u":1,"b":800},"guritakelapa":{"d":"foto/guritakelapa.jpg","a":"Bernard DUPONT","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/96210976","u":1,"b":800},"orangutan":{"d":"foto/orangutan.jpg","a":"desertnaturalist","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/165880060","u":1,"b":800}},"status":{"molabali":{"s":"NE","u":"https://www.fishbase.se/summary/Mola-alexandrini.html"},"komodo":{"s":"EN","t":2021,"u":"https://en.wikipedia.org/wiki/Komodo_dragon","b":["Wilayahnya menyempit oleh kegiatan manusia, dan perubahan iklim diperkirakan mempersempitnya lagi.","Its range has shrunk because of people, and climate change is likely to shrink it further."]},"bendera":{"s":"LC","t":2009,"u":"https://www.fishbase.se/summary/Heniochus-diphreutes.html"},"injelkaisar":{"s":"LC","t":2009,"u":"https://www.fishbase.se/summary/Pomacanthus-imperator.html"},"dokter":{"s":"LC","t":2008,"u":"https://www.fishbase.se/summary/Labroides-dimidiatus.html"},"siripputih":{"s":"VU","t":2020,"u":"https://www.fishbase.se/summary/Triaenodon-obesus.html","b":["Jumlahnya menurun karena penangkapan ikan yang tidak diatur.","Its numbers are falling because of unregulated fishing."]},"kuwegerong":{"s":"LC","t":2015,"u":"https://www.fishbase.se/summary/Caranx-ignobilis.html"},"tunagigi":{"s":"LC","t":2022,"u":"https://www.fishbase.se/summary/Gymnosarda-unicolor.html"},"rhinopias":{"s":"LC","t":2015,"u":"https://www.fishbase.se/summary/Rhinopias-frondosa.html"},"harlequin":{"s":"NE","u":"https://www.sealifebase.se/summary/Hymenocera-picta.html"},"petinju":{"s":"NE","u":"https://www.sealifebase.se/summary/Lybia-tessellata.html"},"guritakelapa":{"s":"LC","t":2014,"u":"https://www.sealifebase.se/summary/Amphioctopus-marginatus.html"},"orangutan":{"s":"NE","u":"https://www.sealifebase.se/summary/Achaeus-japonicus.html"}},"asal":{"molabali":{"a":"g","u":"https://en.wikipedia.org/wiki/Mola_alexandrini"},"komodo":{"a":"e","u":"https://en.wikipedia.org/wiki/Komodo_dragon","di":["Hanya hidup liar di Komodo, Rinca, Flores, dan pulau kecil di dekatnya.","Found in the wild only on Komodo, Rinca, Flores and small islands nearby."]},"bendera":{"a":"i","u":"https://en.wikipedia.org/wiki/Heniochus_diphreutes"},"injelkaisar":{"a":"i","u":"https://en.wikipedia.org/wiki/Emperor_angelfish"},"dokter":{"a":"i","u":"https://en.wikipedia.org/wiki/Bluestreak_cleaner_wrasse"},"siripputih":{"a":"i","u":"https://en.wikipedia.org/wiki/Whitetip_reef_shark"},"kuwegerong":{"a":"i","u":"https://en.wikipedia.org/wiki/Giant_trevally"},"tunagigi":{"a":"i","u":"https://www.fishbase.se/summary/Gymnosarda-unicolor.html"},"rhinopias":{"a":"i","u":"https://en.wikipedia.org/wiki/Rhinopias_frondosa"},"harlequin":{"a":"i","u":"https://en.wikipedia.org/wiki/Hymenocera_picta"},"petinju":{"a":"i","u":"https://en.wikipedia.org/wiki/Lybia_tessellata"},"guritakelapa":{"a":"i","u":"https://en.wikipedia.org/wiki/Amphioctopus_marginatus"},"orangutan":{"a":"r","u":"https://en.wikipedia.org/wiki/Achaeus_japonicus"}}}, /*ISI-AKHIR*/
};
