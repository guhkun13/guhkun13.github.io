/* Laut "galapagos" untuk How Deep. Bentuk berkas: studio/how-deep/hasil/E14a-hasil.md, bagian "Berkas laut".
   Hanya data dan gambar; tidak menjalankan apa pun saat dimuat. Alat mesin (g, ci, el, isi, garis, mata, goyang, S, HEWAN, dasar, toast, T, yAt) boleh dipakai di dalam fungsi.
   Data hewan: studio/how-deep/data/galapagos.json. Medan dan letak adalah angka permainan, bukan data lapangan. Tidak ada arus, tidak ada lonceng. */
LAUT.galapagos = {
  n: ['Galapagos', 'Galapagos'], dalam: 160, lebar: 2400, start: 700, benih: 7301,
  // batu: poligon [x, meter]. Dari kiri: pantai lava, paparan batu 0-12 m, pasir miring 14-35 m, tebing lava yang jatuh ke dasar kanal 161 m; lalu satu batu pantai, satu gerbang batu, dan sisi seberang kanal yang naik lagi. Di atas 95 m sama dengan E15
  batu: [
    [[-300, -5], [-40, -3.4], [60, -2.6], [140, -1], [190, 1.2], [250, 3.5], [320, 7], [390, 9.2], [520, 10], [640, 9.6], [760, 11], [860, 11.6], [950, 14], [1060, 19.5], [1180, 26], [1280, 31], [1370, 35], [1420, 40], [1455, 49], [1440, 58], [1470, 70], [1450, 84], [1495, 97], [1480, 114], [1400, 119], [1415, 126], [1340, 131], [1290, 138], [1310, 145], [1230, 150], [1130, 154], [1080, 159], [1160, 160.8], [1400, 161], [1900, 161.2], [2500, 161], [2500, 176], [-300, 176], [-300, 114]],
    [[215, -1.6], [255, -2], [292, -0.9], [306, 1.6], [280, 3.6], [235, 4], [205, 1.2]],
    [[1760, 116], [1774, 103], [1752, 94], [1772, 87], [1820, 84], [1890, 83.2], [1950, 84.6], [1994, 89], [1974, 97], [1996, 106], [1986, 116]],
    [[2500, 101], [2300, 104], [2120, 108], [1900, 110], [1770, 111.5], [1725, 114], [1760, 119], [1800, 125], [1740, 131], [1765, 138], [1690, 144], [1720, 151], [1640, 156], [1600, 163], [2500, 165]],
  ],
  gua: [{ r: 62, p: [[1520, 66], [1400, 64], [1280, 67]], ruang: [1285, 67, 85] }, { b: 2, r: 74, p: [[1660, 95], [1780, 94], [1875, 93], [1970, 94], [2090, 95]], ruang: [1875, 93, 88] }], // kedua: lubang tembus di gerbang batu
  keping: { x: 1150, warna: '#9be37a', tanda: 'iguana' }, // titik terdalam; benda game, bukan fakta
  // letak hewan baru yang datanya di bagian ISI; rentang napas (dasar) datang dari JSON
  letak: {
    iguanalaut: { x: 505, m: 5, swim: [70, 0, 0.3], napas: { turun: 6, atas: 5 }, laju: 55, r: 115, s: 1.25, tinggi: 40 },
    pinguin: { x: 640, m: 5, swim: [130, 0, 0.4], napas: { turun: 4, atas: 4 }, laju: 100, r: 100, s: 0.9, tinggi: 36 },
    kormoran: { x: 900, m: 8, swim: [80, 0, 0.25], napas: { turun: 6, atas: 5 }, laju: 65, r: 120, s: 1.15, tinggi: 42 },
    singalaut: { x: 1650, m: 20, swim: [190, 0, 0.3], napas: { turun: 6, atas: 3 }, laju: 120, r: 165, s: 1.9, tinggi: 72 },
    anjinglaut: { x: 2160, m: 15, swim: [110, 0, 0.3], napas: { turun: 6, atas: 4 }, laju: 90, r: 145, s: 1.55, tinggi: 62 },
    salema: { x: 590, m: 4.5, swim: [150, 20, 0.35], r: 120, s: 1.1, tinggi: 50 },
    bibirmerah: { x: 772, m: 10, ground: 20, r: 105, s: 0.95, tinggi: 34, tetap: 1 },
    hiubanteng: { x: 655, m: 8.5, ground: 22, r: 125, s: 1.35, tinggi: 38 },
    hiugalapagos: { x: 2080, m: 38, swim: [140, 30, 0.3], r: 210, s: 2, tinggi: 66, cara: 'dekati', reach: 92, wind: 1.4 },
    kudapasifik: { x: 930, m: 12, ground: 30, r: 100, s: 0.9, tinggi: 44, tetap: 1 },
    ekorkuning: { x: 510, m: 7.5, swim: [70, 14, 0.4], r: 105, s: 1, tinggi: 46 },
    parimadu: { x: 1340, m: 19, swim: [120, 24, 0.22], r: 170, s: 1.8, tinggi: 70 },
    bacalao: { x: 1590, m: 46, swim: [50, 14, 0.25], r: 150, s: 1.7, tinggi: 58 },
    rajacincin: { x: 1360, m: 24, swim: [60, 20, 0.4], r: 105, s: 1.05, tinggi: 54 },
  },
  // hewan laut lain yang ikut hadir. Letak, gerak, dan ukurannya milik laut ini sendiri dan harus lengkap; dari asalnya hanya nama, fakta, foto, status, jam, dan gambar. Kedalaman: lamaDalam di JSON
  lama: {
    kodok: { x: 880, m: 11, ground: 36, tetap: 1, r: 100, s: 0.8 },
    mola: { x: 2240, m: 32, swim: [70, 24, 0.22], r: 130, s: 1.6, tinggi: 90 },
    tikus: { x: 1640, m: 52, swim: [60, 24, 0.35], r: 135, s: 2.2, tinggi: 74 },
    penyusisik: { x: 1450, m: 22, swim: [70, 24, 0.3], r: 115, s: 1.1 },
    penyuhijau: { x: 780, m: 7, swim: [90, 0, 0.25], napas: { dasar: [4, 9], turun: 6, atas: 3 }, laju: 70, r: 130, s: 1.4, tinggi: 56 },
    hiupaus: { x: 2000, m: 20, swim: [170, 14, 0.2], r: 190, s: 3.6, tinggi: 110 },
    mantalaut: { x: 1700, m: 28, swim: [200, 50, 0.18], r: 210, s: 2.8, tinggi: 112 },
    hiumartil: { x: 2120, m: 41, swim: [110, 16, 0.25], r: 190, s: 1.5, tinggi: 90, rombongan: 1 },
    lekang: { x: 1550, m: 25, swim: [60, 24, 0.3], r: 115, s: 1.1 },
    tigershark: { x: 2150, m: 55, swim: [80, 24, 0.3], r: 300, s: 2.7, tinggi: 84, cara: 'seruduk', reach: 200, wind: 1.5, cepat: 330, hit: 8 },
    silvertip: { x: 1655, m: 70, swim: [80, 20, 0.3], r: 210, s: 2, tinggi: 62, cara: 'dekati', reach: 92, wind: 1.4 },
  },
  ikan: [], // kawanan hiasan yang ada di mesin adalah jenis Indo-Pasifik; tidak dipakai di sini
  air: { atas: '#2a9d98', bawah: '#06182c', m: 100 },
  latar(x0, y0, x1) { // batu lava gelap di pantai dan alga hijau di paparan; hanya hiasan
    if (y0 > yAt(13) || x0 > 960) return;
    for (const [x, y, a] of [[-10, -4.0, 40], [70, -2.9, 30], [250, -2.1, 26]]) { el(x, yAt(y), a, a * 0.5, '#2b2a30'); el(x + a * 0.6, yAt(y) + 6, a * 0.55, a * 0.32, '#3a383f'); }
    for (let x = 260; x < 940; x += 34) { if (x < x0 - 30 || x > x1 + 30) continue; const b = dasar(x, yAt(1)) + 4, w = goyang(1.1 + (x % 5) * 0.1, 5), t = 20 + (x * 7) % 19;
      garis(x % 3 ? '#4f8a3c' : '#7a8f35', 5, `M${x} ${b}Q${x - 8 + w} ${b - t * 0.6} ${x - 2 + w} ${b - t}`, `M${x + 6} ${b}Q${x + 16 + w} ${b - t * 0.4} ${x + 12 + w} ${b - t * 0.7}`); }
  },
  // pagi dan siang: iguana jantan besar naik ke batu, masuk air, turun ke alga, makan, lalu naik bernapas. Hewannya sama, bukan salinan. Ikuti dari dekat 4 detik tanpa menyentuh
  kejadian: {
    siap(S) {
      const c = HEWAN.find(q => q.id === 'iguanalaut'); if (c) c.makan = 0;
      if (!c || S.babak > 1 || Math.hypot(c.x - S.d.x, c.y - S.d.y) > 430) return false;
      this.tahap = 0; this.t = 0; this.ikut = 0; this.tahu = 0; this.x = c.x; this.y = c.y; this.dir = c.dir; return true;
    },
    langkah(dt) {
      const c = HEWAN.find(q => q.id === 'iguanalaut'); if (!c) return false; const d = S.d; this.t += dt;
      // tujuan tiap tahap: batu, diam di batu, alga, makan, permukaan
      const ke = [[258, yAt(-2) - 16, 90], null, [430, dasar(430, yAt(2)) - 22, 62], null, [c.bx, 10, 55]][this.tahap];
      if (ke) { const dx = ke[0] - this.x, dy = ke[1] - this.y, l = Math.hypot(dx, dy), v = ke[2] * dt;
        if (l <= v) { this.x = ke[0]; this.y = ke[1]; this.tahap++; this.t = 0; } else { this.x += dx / l * v; this.y += dy / l * v; }
        if (Math.abs(dx) > 4) this.dir = dx < 0 ? -1 : 1; c.fase = dy > 0 ? 'turun' : 'naik'; c.tukik = Math.max(-0.6, Math.min(0.6, dy / (l || 1))); }
      else { c.tukik = 0; c.fase = 'atas';
        if (this.tahap === 1) { this.dir = 1; if (this.t > 2) { this.tahap = 2; this.t = 0; } }
        else { c.fase = 'dasar'; c.makan = 1; if (this.t > 9) { this.tahap = 4; this.t = 0; c.makan = 0; } } }
      // napasNaik tetap jalan tiap bingkai; beri ia nilai yang sah supaya tidak menghasilkan NaN
      c.x = this.x; c.y = c.by = c.tuju = this.y; c.sisa = 5; c.dir = this.dir;
      if (!this.tahu && this.tahap) { const q = Math.hypot(c.x - d.x, c.y - d.y); if (q < 40) this.ikut = 0; else if (q < 200) this.ikut += dt;
        if (this.ikut >= 4) { this.tahu = 1; toast(T('Iguana laut menyelam!', 'A marine iguana dives!'), T('Hanya sekitar 5% iguana laut mencari makan dengan menyelam, terutama jantan besar. Yang lain makan di batu saat air surut.', 'Only about 5% of marine iguanas dive for food, mostly large males. The rest feed on the rocks at low tide.'), 8); } }
      if (this.tahap > 4) { c.fase = 'atas'; c.sisa = 5; c.makan = 0; return false; } // ujungnya di jalur biasa (c.bx, permukaan), jadi tidak melompat
      return true;
    },
  },
  draw: {
    iguanalaut(c) { // gelap, moncong tumpul, duri tengkuk sampai punggung, ekor pipih; di air kaki menempel di badan, saat makan dan di batu kaki mencengkeram
      const renang = c && (c.fase === 'turun' || c.fase === 'naik'), w = goyang(renang ? 5 : 1, renang ? 7 : 2), angguk = c && c.makan ? goyang(6, 3) : 0;
      isi('#3d444b', `M10-7Q34-8 50 ${-4 + w}Q66 ${w} 78 ${-6 - w}Q68 ${6 + w} 50 ${8 + w}Q30 11 10 9z`);
      for (let i = 0; i < 6; i++) isi('#232a30', `M${18 + i * 9} ${-7 + i * 0.5 + w * i / 7}l3-7 5 7z`);
      if (renang) garis('#30373d', 6, 'M-18 8Q-10 15 4 13L10 14', 'M12 8Q20 14 34 11L40 12');
      else { garis('#30373d', 7, 'M-18 6Q-24 14-22 24', 'M14 6Q24 12 22 24'); garis('#c7b9a0', 1.8, 'M-22 24l-9 3M-22 24l-6 7M-22 24l2 8', 'M22 24l-9 3M22 24l-3 8M22 24l6 6'); }
      isi('#4a525a', 'M-30-8Q-10-16 12-10Q26-4 14 9Q-6 15-26 8z'); isi('#8c5a52', 'M-18 0Q-4-4 10 0Q4 8-12 7z'); isi('#5f8f86', 'M-24 6Q-12 12 4 10Q-10 4-24 6z');
      for (let i = 0; i < 7; i++) isi('#2a3138', `M${-30 + i * 6.4} ${-9 - (i % 2) - Math.sin(i / 6 * 3.14) * 4}l2.5-9 4 9z`);
      g.save(); g.translate(0, angguk); isi('#565e66', 'M-28-9Q-36-19-46-15Q-56-12-55-2Q-54 5-44 6Q-34 8-26 7z'); isi('#b9b7a4', 'M-45-16l3-6 3 5 3-6 4 6 3-4 2 6z'); garis('#20262b', 1.8, 'M-55 0Q-46 3-38 1'); ci(-52, -8, 1.5, '#20262b'); mata(-43, -8, 2.8); g.restore();
    },
    pinguin(c) { // punggung hitam, perut putih, garis putih dari mata ke dagu, sayap dayung
      const w = goyang(4, 12);
      isi('#f0a58f', 'M36 6L52 12 40 15z', 'M32 10L46 20 34 17z');
      isi('#151a22', `M6-8Q14-${28 + w} 32-${30 + w}Q28-14 18-4z`);
      isi('#161b24', 'M-44-6Q-40-22-22-20Q-12-14 8-17Q34-14 46 6Q28 18 4 18Q-22 18-32 6z'); isi('#f4f6f7', 'M-30 3Q-16-1 0 0Q28 0 44 7Q26 17 4 17Q-20 17-30 3z');
      isi('#59616f', 'M-40-12L-63-3Q-52 2-39 1z'); garis('#f09a8c', 2.4, 'M-59-2L-42-1');
      garis('#f4f6f7', 3, 'M-39-12Q-28-17-22-9Q-22 0-32 5'); garis('#161b24', 3, 'M-26 6Q-6 9 14 6'); for (const [x, y] of [[-6, 8], [8, 11], [-14, 12]]) ci(x, y, 1.3, '#161b24');
      isi('#202733', `M-8 2Q4 ${18 + w} 24 ${30 + w}Q18 ${8 + w / 2} 8 0z`); mata(-37, -9, 2.6);
    },
    kormoran(c) { // cokelat gelap, leher panjang, paruh berkait, mata toska, sayap kecil compang-camping dirapatkan, kaki berselaput mendorong
      const w = goyang(4, 8);
      isi('#2c231e', `M30 10L${50 + w} 22 ${40 + w} 28 ${56 + w} 30 ${44 + w} 18 34 6z`, 'M36-2L60-6 56 2 62 6 36 8z');
      garis('#46362b', 9, 'M-12-2Q-24-4-30-14Q-34-20-42-19'); el(10, 3, 32, 14, '#46362b'); el(6, 8, 24, 7, '#7a6752'); el(-44, -19, 9, 7, '#46362b');
      garis('#b9a27c', 3.4, 'M-51-18L-66-16'); garis('#b9a27c', 2.4, 'M-65-16Q-69-15-67-10');
      isi('#1f1915', 'M-4-6Q16-14 34-2L28 0 32 5 22 3 24 9 12 4Q2 4-4-6z'); garis('#6a5846', 1.4, 'M4-4L22 2M10-8L28-1');
      ci(-46, -21, 3.4, '#2fd0d8'); ci(-46.5, -21, 1.5, '#04203a');
    },
    singalaut(c) { // cokelat mulus meruncing, daun telinga kecil, kumis, sirip depan panjang
      const w = goyang(2.2, 7);
      isi('#5a3f2b', `M36-1L${58} ${-10 + w} 54 ${w} 60 ${9 + w} 36 6z`);
      isi('#6b4a30', `M-10-8Q2-${20 + w / 2} 20-${26 + w}Q14-12 8-6z`);
      isi('#8a6240', 'M-50-2Q-50-14-38-16Q-24-18-14-13Q14-16 40-2V4Q16 15-8 15Q-30 14-40 6Q-50 6-50-2z'); isi('#b08a62', 'M-44 4Q-20 8 0 8Q22 9 38 4Q16 15-8 15Q-30 14-44 4z');
      isi('#5a3f2b', `M-18 6Q-8 ${24 + w} 14 ${34 + w}Q8 ${16 + w / 2} 0 8z`); isi('#4a3322', 'M-28-15Q-26-22-21-18L-26-14z'); el(-48, -3, 7, 5.5, '#c3a381'); ci(-54, -5, 2.4, '#20150e');
      garis('#f1e3c8', 1, 'M-49-1L-60 4M-48 0L-54 9M-46 0L-47 10'); garis('#4a3322', 1.6, 'M-52 1Q-46 3-40 1'); mata(-39, -8, 3.2);
    },
    anjinglaut(c) { // lebih pendek dan gempal, bulu tebal, moncong pendek runcing, mata sangat besar, daun telinga menonjol
      const w = goyang(2, 6);
      isi('#2f241d', `M30-2L48 ${-10 + w} 45 ${w} 50 ${10 + w} 30 8z`);
      isi('#3d2e24', 'M-30-18Q-16-24 0-19Q24-16 34-2V6Q18 20-6 20Q-28 20-36 8Q-48 6-52 0L-40-6Q-40-16-30-18z'); isi('#8d6f55', 'M-44 1Q-30 14-6 14Q16 15 32 7Q18 20-6 20Q-28 20-36 8z');
      for (let i = 0; i < 9; i++) { const x = -16 + i * 5.4; garis('#6a5242', 1.3, `M${x} ${-19 + i * 0.9}l5 -4`, `M${x - 3} ${-8 + (i % 3) * 3}l6 -2`); }
      isi('#241b15', `M-12 10Q-6 ${28 + w} 14 ${34 + w}Q10 ${20 + w / 2} 4 12z`); isi('#5c4434', 'M-24-18Q-20-33-14-19z'); el(-42, -1, 7, 4.6, '#b39273'); ci(-52, -1, 2.3, '#140d09');
      garis('#f1e3c8', 1, 'M-44 2L-54 9M-42 3L-46 11'); ci(-32, -9, 6.4, '#140d09'); ci(-34, -11, 2.2, '#fff');
    },
    salema() { // kawanan kecil: perak kebiruan bergaris hitam memanjang
      for (const [x, y, k] of [[20, -22, 0.55], [24, 19, 0.6], [-30, -20, 0.48], [-28, 20, 0.5], [-4, 0, 0.85]]) { g.save(); g.translate(x + goyang(1 + k, 4), y); g.scale(k, k);
        isi('#c9b45a', 'M30-3L50-15 44 0 50 15 30 3z'); isi('#8fb4c8', 'M-4-10L12-19 22-7z'); isi('#d8e6ee', 'M-48 0Q-30-13-4-13Q18-12 34-3V3Q18 12-4 13Q-30 13-48 0z'); isi('#7ea6c2', 'M-44-4Q-26-13-4-13Q18-12 32-4Q6-8-44-4z');
        for (const y2 of [-6, -1, 4, 8]) garis('#1d2a33', 2, `M-30 ${y2}Q-4 ${y2 - 1} 28 ${y2 * 0.35}`); mata(-35, -2, 3.8); g.restore(); }
    },
    bibirmerah() { // badan pipih segitiga, berbintik, bibir merah terang, tanduk moncong, sirip seperti kaki
      garis('#c98a78', 6, 'M-12 6L-22 24L-30 25', 'M10 6L20 24L12 26');
      isi('#8c6a58', 'M36 0L52-10Q50 2 54 10L36 8z', 'M2-18L6-30 14-17z');
      isi('#a58a74', 'M-40 0Q-24-26 6-20Q28-12 40 2Q22 12-4 12Q-30 14-40 8z'); isi('#d8c3ae', 'M-34 8Q-8 4 28 6Q6 16-12 13Q-28 14-34 8z');
      for (const [x, y] of [[-2, -10], [12, -6], [20, 1], [-10, -2], [4, 0], [28, 2], [6, -15]]) ci(x, y, 2, '#6b4f40');
      isi('#a58a74', 'M-30-12L-50-22-36-6z'); isi('#e8262e', 'M-46 1Q-38-5-28 0Q-36 3-46 1z', 'M-45 4Q-36 12-28 4Q-36 6-45 4z'); garis('#7d0f16', 1.4, 'M-45 3L-29 2'); el(-24, -12, 6, 5.5, '#c9a890'); mata(-24, -12, 3.6);
    },
    hiubanteng() { // pendek krem berbintik hitam besar, kepala tumpul bertonjolan di atas mata, dua sirip punggung berduri
      isi('#b79a84', 'M30-3L56-18Q50-2 54 8L40 5z', 'M-18-10L-6-30 4-11z', 'M14-8L24-23 30-6z', 'M-20 9Q-16 24 4 17L-6 8z', 'M14 7L20 17 28 6z');
      garis('#f1ead8', 2.6, 'M-18-11L-9-29', 'M14-9L21-22');
      isi('#d9bfa8', 'M-52 5Q-54-9-42-13Q-34-17-24-12Q0-13 36-3V5Q14 12-12 12Q-38 14-52 5z'); isi('#efe2d2', 'M-49 8Q-26 6 4 8Q18 7 32 4Q14 12-12 12Q-36 13-49 8z');
      for (const [x, y, r] of [[-42, -6, 2.6], [-30, 1, 3.4], [-19, -6, 4], [-6, 3, 4.2], [3, -6, 3.6], [15, 1, 3.8], [26, -2, 2.6], [-10, -10, 2], [40, -4, 3], [48, -10, 2.4], [-7, -21, 2.8], [23, -14, 2.4], [-8, 14, 3]]) ci(x, y, r, '#2a201c');
      garis('#8a6f5c', 2.6, 'M-45-13Q-38-19-30-14'); mata(-38, -7, 2.8); garis('#5a463a', 1.8, 'M-51 6Q-46 8-40 6', 'M-27-3V6', 'M-23-3V6');
    },
    hiugalapagos() { // abu-abu kecokelatan, ramping, perut putih, sirip punggung tinggi tegak, ujung sirip polos
      isi('#7b776b', 'M26-5L58-28Q47-4 53 16L30 5z', 'M-12-12L-1-40Q9-24 14-11z', 'M15-8L20-15 26-6z', 'M14 7L19 16 26 6z');
      isi('#8d897c', 'M-55 2Q-38-13-12-14Q16-13 34-4V4Q14 12-12 13Q-40 12-55 2z'); isi('#f1f0e8', 'M-51 4Q-28 3-6 4Q14 5 33 3Q14 12-12 13Q-38 12-51 4z');
      isi('#6f6b60', 'M-18 7Q-12 24 8 33Q2 18 4 8z'); garis('#565348', 1.6, 'M-30-5V6', 'M-25-6V6', 'M-20-6V6'); garis('#565348', 1.6, 'M-49 6Q-43 8-36 6'); mata(-42, -3, 2.6);
    },
    kudapasifik() { // besar dan kokoh, cokelat keemasan bergaris pucat, moncong panjang, mahkota pendek, ekor melilit
      garis('#6f8f3a', 4, 'M20 46Q12 24 20 8', 'M17 26Q30 18 30 6');
      garis('#c8912c', 15, 'M-4-12Q14 0 8 14Q4 22 6 26'); garis('#c8912c', 7, 'M6 24Q4 40 18 40Q28 38 24 30Q20 25 15 29');
      isi('#c8912c', 'M10-6Q24 0 14 12z'); el(-7, -18, 12, 10, '#d9a336', -0.4); isi('#d9a336', 'M-14-21L-35-9-33-4-10-10z'); isi('#9a6a18', 'M-7-27L-6-38 0-30 4-35 3-22z');
      garis('#f6e2a6', 1.8, 'M-7-6L6-10M-1 0L12-4M1 7L14 6M0 14L12 16M3 21L11 24M5 32L13 30', 'M-2-12Q10-2 6 12Q2 20 5 26'); mata(-9, -19, 3); ci(-34, -7, 1.6, '#5a3c0c');
    },
    ekorkuning() { // lonjong kelabu kebiruan, dua belang gelap di belakang kepala, ekor kuning terang
      isi('#ffd822', 'M28-5L52-20Q44 0 52 20L28 5z'); isi('#53657a', 'M-22-18Q4-30 30-8L20-10z', 'M-12 18Q8 27 30 8L18 9z');
      isi('#8396a8', 'M-48 3Q-42-20-14-22Q16-21 32-6V6Q16 21-14 22Q-40 20-48 3z'); isi('#aebdca', 'M-44 8Q-24 20-2 19Q16 17 30 6Q10 12-12 11Q-30 12-44 8z');
      garis('#1c2733', 5, 'M-26-19Q-20 0-27 18', 'M-13-21Q-7 0-14 21'); ci(30, 0, 2.2, '#ffd822'); garis('#34465a', 1.8, 'M-47 6Q-43 8-38 7'); mata(-36, -5, 3.2);
    },
    parimadu() { // dari atas: cakram belah ketupat cokelat keemasan, kepala menonjol, ekor tipis panjang
      const w = goyang(1.6, 5);
      garis('#5c3f10', 2, `M24 0Q48 ${w} 76 ${-w}`);
      isi('#c4821f', `M-30-9Q-12-20 4-${44 + w}Q10-22 28-7Q34 0 28 7Q10 22 4 ${44 + w}Q-12 20-30 9z`, 'M-28-10Q-46-10-46 0Q-46 10-28 10z', 'M22-5L36-9 32 0 36 9 22 5z');
      isi('#d99a34', `M-28-6Q-8-12 3-${32 + w}Q8-14 24-3V3Q8 14 3 ${32 + w}Q-8 12-28 6z`); garis('#a86c16', 1.6, 'M-26 0H24', 'M-14 0L2-24', 'M-14 0L2 24'); mata(-36, -7, 2.4); mata(-36, 7, 2.4);
    },
    bacalao() { // kerapu besar kelabu cokelat berbintik kecil rapat, mulut besar
      isi('#57503f', 'M28-6L52-17Q48 0 52 17L28 8z', 'M-18-14Q0-27 14-20Q24-22 30-6L20-8z', 'M6 14Q18 27 30 8L18 9z', 'M-20 10Q-16 24 0 18L-8 10z');
      isi('#6f6752', 'M-52 4Q-42-16-18-18Q12-18 34-6V7Q14 18-10 18Q-36 19-48 10z'); isi('#958c73', 'M-48 10Q-26 14-4 13Q14 12 32 6Q14 18-10 18Q-34 19-48 10z');
      for (let y = -11; y < 11; y += 6) for (let x = -24 + (y % 12 ? 3 : 0); x < 30; x += 7) ci(x, y + (x % 3), 1.5, '#332f22');
      garis('#2f2a1e', 2.2, 'M-52 5Q-42 10-30 6'); garis('#4a4434', 1.8, 'M-24-10Q-16 0-24 12'); isi('#514a39', 'M-18 2Q-4 0-2 9Q-10 14-18 2z'); mata(-37, -6, 3.4);
    },
    rajacincin() { // gelap biru kehitaman, satu belang putih tegak, ekor kuning, tepi jingga, sirip dada kuning
      isi('#f7b516', 'M28-8L50-17Q46 0 50 17L28 8z');
      const q = 'M-46 2Q-40-18-20-25Q4-34 22-28L46-27Q32-18 32-6V7Q32 18 46 28L20 29Q0 33-20 25Q-40 19-46 2z';
      isi('#141a33', q); garis('#d8561e', 2.6, 'M-12-28Q4-32 22-28L46-27', 'M46 28L20 29Q2 32-14 28'); garis('#3f7be0', 1.4, 'M32-22Q28-12 30 0Q28 12 32 22');
      garis('#f4f6f2', 4.6, 'M-4-27Q6-6 2 14'); isi('#f2c41d', 'M-20 6Q-6 6-4 13Q-14 14-20 6z'); isi('#2b355e', 'M-46 2Q-44-8-36-13L-32 10Q-42 10-46 2z'); mata(-33, -5, 3); garis('#8fa0c8', 1.4, 'M-45 5L-39 6');
    },
    hiumartil(c) { // gambar yang sama dengan Laut Lepas; di sini berombongan (6 ekor) kalau sedang di air
      const satu = () => { // salinan persis dari index.html
        isi('#6f7a78', 'M-10-10L2-34Q8-22 10-9z', 'M-12 8L-4 28 8 8z', 'M28-6L33-13 36-4z', 'M36-2L56-26Q48-4 52 12L36 3z'); isi('#93a09d', 'M-38-2Q-24-12-6-12Q18-11 40-2V3Q18 10-6 10Q-26 9-38 4z'); isi('#eef3f1', 'M-36 4Q-14 6 34 2Q14 10-6 10Q-26 9-36 4z'); isi('#7f8c89', 'M-50-20Q-42-24-38-18L-33-2-37 16Q-41 23-49 19Q-46 12-48 8Q-45 4-48 0Q-45-4-48-8Q-46-13-50-20z'); ci(-46, -18.500, 2.8, '#f7e7a0'); ci(-46, -18.500, 1.5, '#04203a'); ci(-45, 17, 2.8, '#f7e7a0'); ci(-45, 17, 1.5, '#04203a'); garis('#6f7a78', 1.8, 'M-24-4V5', 'M-20-5V5', 'M-16-5V5');
      };
      const ikut = c && c.rombongan && c.hx !== undefined; if (ikut) { // sisi pengikut bergeser pelan saat rombongan berbalik, tidak meloncat bersama cerminnya
        const dt = Math.min(0.1, Math.max(0, S.t - (c.sisiT ?? S.t))), ke = c.dir || 1; c.sisiT = S.t; if (c.sisi === undefined || RM.matches) c.sisi = ke; c.sisi += Math.max(-dt / 1.8, Math.min(dt / 1.8, ke - c.sisi)); const u = c.sisi * ke;
        for (const [x, y, k] of [[46, -44, 0.5], [70, 34, 0.55], [-30, -50, 0.42], [-10, 46, 0.46], [104, -6, 0.45]]) { g.save(); g.globalAlpha *= 0.8; g.translate(x * u + goyang(0.8 + k, 6) * ke, y + goyang(1 + k, 3)); g.scale(k, k); berayun('hiumartil', x, satu); g.restore(); } }
      if (ikut) berayun('hiumartil', 0, satu); else satu();
    },
  },
  /*ISI-MULAI*/ isi: {"data":[{"id":"iguanalaut","m":5,"h":"0-30 m","jam":[0,1],"n":["Iguana laut","Marine iguana"],"dr":[0,30],"f":["Satu-satunya kadal masa kini yang mencari makan di laut. Yang menyelam terutama jantan besar, untuk memakan alga.","The only living lizard that feeds in the sea. Mostly large males dive, to graze on algae."],"src":"https://en.wikipedia.org/wiki/Marine_iguana","napas":{"dasar":[4,12]}},{"id":"pinguin","m":5,"h":"0-52 m","jam":[0,1],"n":["Penguin Galapagos","Galapagos penguin"],"dr":[0,52],"f":["Satu-satunya penguin yang hidup sampai di utara khatulistiwa. Ia sanggup karena arus laut di sini dingin.","The only penguin found north of the equator. Cool ocean currents make that possible."],"src":"https://en.wikipedia.org/wiki/Galapagos_penguin","napas":{"dasar":[2,8]}},{"id":"kormoran","m":8,"h":"0-73 m","n":["Kormoran tak terbang","Flightless cormorant"],"dr":[0,73],"f":["Sayapnya terlalu kecil untuk terbang. Ia berburu di dekat dasar laut, lalu menjemur sayapnya.","Its wings are too small to fly with. It hunts near the seabed, then dries them in the sun."],"src":"https://en.wikipedia.org/wiki/Flightless_cormorant","napas":{"dasar":[8,15]}},{"id":"singalaut","m":20,"h":"0-568 m","n":["Singa laut Galapagos","Galapagos sea lion"],"dr":[0,568],"f":["Saat El Niño sarden menghilang, jadi ia menyelam lebih dalam untuk mencari ikan lentera.","During El Niño sardines disappear, so it dives deeper for lanternfish."],"src":"https://en.wikipedia.org/wiki/Gal%C3%A1pagos_sea_lion","napas":{"dasar":[10,40]}},{"id":"anjinglaut","m":15,"h":"0-169 m","jam":[2,3],"n":["Anjing laut berbulu Galapagos","Galapagos fur seal"],"dr":[0,169],"f":["Yang terkecil di antara singa laut dan anjing laut bertelinga. Mata besarnya membantu berburu pada malam hari.","The smallest of all eared seals. Its large eyes help it hunt at night."],"src":"https://en.wikipedia.org/wiki/Gal%C3%A1pagos_fur_seal","napas":{"dasar":[10,30]}},{"id":"bibirmerah","m":10,"h":"3-76 m","n":["Ikan kelelawar bibir merah","Red-lipped batfish"],"dr":[3,76],"f":["Ia perenang yang buruk, jadi ia berjalan di dasar laut memakai siripnya.","It is a poor swimmer, so it walks along the seabed on its fins."],"src":"https://en.wikipedia.org/wiki/Red-lipped_batfish"},{"id":"hiubanteng","m":8.5,"h":"3-40 m","jam":[2,3],"n":["Hiu banteng Galapagos","Galapagos bullhead shark"],"dr":[3,40],"f":["Hiu yang jinak dan bukan perenang kuat. Ia sering diam di dasar dan memakan kerang serta kepiting.","A docile shark and a poor swimmer. It often rests on the bottom and eats shellfish and crabs."],"src":"https://www.fishbase.se/summary/Heterodontus-quoyi.html"},{"id":"hiugalapagos","m":38,"h":"1-286 m","bad":1,"n":["Hiu Galapagos","Galapagos shark"],"dr":[1,286],"f":["Kalau terdesak, ia melengkungkan punggung dan berenang berguling sebagai peringatan.","When cornered, it arches its back and swims with a rolling motion as a warning."],"src":"https://en.wikipedia.org/wiki/Galapagos_shark"},{"id":"kudapasifik","m":12,"h":"0-60 m","jam":[2,3],"n":["Kuda laut Pasifik","Pacific seahorse"],"dr":[0,60],"f":["Salah satu kuda laut terbesar, sampai 30 cm. Jantannya membawa telur di kantong bawah ekor.","One of the largest seahorses, up to 30 cm. The male carries the eggs in a pouch under his tail."],"src":"https://en.wikipedia.org/wiki/Hippocampus_ingens"},{"id":"ekorkuning","m":7.5,"h":"3-30 m","n":["Ikan bedah ekor kuning","Yellowtail surgeonfish"],"dr":[3,30],"f":["Mereka makan alga di batu beramai-ramai, dalam kawanan besar.","They graze algae off the rocks together, in large schools."],"src":"https://www.fishbase.se/summary/Prionurus-laticlavius.html"},{"id":"parimadu","m":19,"h":"0-65 m","n":["Pari emas","Golden cownose ray"],"dr":[0,65],"f":["Sering berenang dalam rombongan, dan kadang melompat keluar dari air.","It often swims in groups, and sometimes jumps out of the water."],"src":"https://www.fishbase.se/summary/Rhinoptera-steindachneri.html"},{"id":"salema","m":4.5,"h":"0-20 m","jam":[0,1],"n":["Salema bergaris hitam","Black-striped salema"],"dr":[0,20],"f":["Siang hari mereka berkumpul dalam kawanan besar di sepanjang dinding batu.","By day they gather in large schools along rock walls."],"src":"https://www.fishbase.se/summary/Xenocys-jessiae.html"},{"id":"bacalao","m":46,"h":"5-73 m","n":["Kerapu bacalao","Sailfin grouper"],"dr":[5,73],"f":["Ikan bersirip yang paling banyak ditangkap nelayan Galapagos. Kadang ada yang kuning terang seluruhnya.","The fish Galapagos fishers land most. A few are bright yellow all over."],"src":"https://en.wikipedia.org/wiki/Mycteroperca_olfax"},{"id":"rajacincin","m":24,"h":"4-30 m","jam":[0,1],"n":["Injel raja","King angelfish"],"dr":[4,30],"f":["Yang muda membersihkan ikan lain dengan memakan yang menempel di tubuhnya.","The young clean other fish by eating what clings to their bodies."],"src":"https://en.wikipedia.org/wiki/Holacanthus_passer"}],"foto":{"iguanalaut":{"d":"foto/iguanalaut.jpg","a":"Shawn O'Donnell","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/19110155","u":1,"b":800},"pinguin":{"d":"foto/pinguin.jpg","a":"Rob Heilbron","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/401435306","u":1,"b":800},"kormoran":{"d":"foto/kormoran.jpg","a":"Chris Kirby-Lambert","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/331204861","u":1,"b":800},"singalaut":{"d":"foto/singalaut.jpg","a":"Kristof Zyskowski","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/344104366","u":1,"b":800},"anjinglaut":{"d":"foto/anjinglaut.jpg","a":"Adam Jackson","l":"CC0 1.0","lu":"https://creativecommons.org/publicdomain/zero/1.0/","s":"https://www.inaturalist.org/observations/255593730","u":1,"b":800},"bibirmerah":{"d":"foto/bibirmerah.jpg","a":"Georgina Jones","l":"CC BY-SA 4.0","lu":"https://creativecommons.org/licenses/by-sa/4.0/","s":"https://www.inaturalist.org/observations/239579209","u":1,"b":800},"hiubanteng":{"d":"foto/hiubanteng.jpg","a":"Georgina Jones","l":"CC BY-SA 4.0","lu":"https://creativecommons.org/licenses/by-sa/4.0/","s":"https://www.inaturalist.org/observations/240491818","u":1,"b":800},"hiugalapagos":{"d":"foto/hiugalapagos.jpg","a":"Franklin Checa","l":"CC BY-SA 4.0","lu":"https://creativecommons.org/licenses/by-sa/4.0/","s":"https://www.inaturalist.org/observations/21844564","u":1,"b":800},"kudapasifik":{"d":"foto/kudapasifik.jpg","a":"Bill Levine","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/201849550","u":1,"b":800},"ekorkuning":{"d":"foto/ekorkuning.jpg","a":"Shawn O'Donnell","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/19110182","u":1,"b":800},"parimadu":{"d":"foto/parimadu.jpg","a":"Kathy Daniel","l":"CC0 1.0","lu":"https://creativecommons.org/publicdomain/zero/1.0/","s":"https://www.inaturalist.org/observations/336057812","u":1,"b":800},"salema":{"d":"foto/salema.jpg","a":"Julien Renoult","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/6198619","u":1,"b":800},"bacalao":{"d":"foto/bacalao.jpg","a":"Melissa Meadows","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/291916209","u":1,"b":800},"rajacincin":{"d":"foto/rajacincin.jpg","a":"desertnaturalist","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/63600001","u":1,"b":800}},"status":{"iguanalaut":{"s":"VU","t":2019,"u":"https://www.sealifebase.se/summary/Amblyrhynchus-cristatus.html","b":["Terancam oleh El Niño, pemangsa yang dibawa manusia, dan tumpahan minyak.","Threatened by El Niño, predators brought by people, and oil spills."]},"pinguin":{"s":"EN","t":2020,"u":"https://www.sealifebase.se/summary/Spheniscus-mendiculus.html","b":["El Niño, pencemaran, penyakit, dan tertangkap jaring.","El Niño, pollution, disease and bycatch."]},"kormoran":{"s":"VU","t":2018,"u":"https://www.sealifebase.se/summary/Phalacrocorax-harrisi.html","b":["Terjerat jaring ikan; kucing dan tikus yang dibawa manusia bisa memangsanya.","It drowns in fishing nets; cats and rats brought by people could prey on it."]},"singalaut":{"s":"EN","t":2014,"u":"https://www.sealifebase.se/summary/Zalophus-wollebaeki.html","b":["Makanannya berkurang tajam saat El Niño.","Its food drops sharply during El Niño."]},"anjinglaut":{"s":"EN","t":2014,"u":"https://www.sealifebase.se/summary/Arctocephalus-galapagoensis.html","b":["Pencemaran, penyakit, hewan yang dibawa manusia, dan wilayahnya yang sempit.","Pollution, disease, species brought by people, and its small range."]},"bibirmerah":{"s":"LC","t":2022,"u":"https://www.fishbase.se/summary/Ogcocephalus-darwini.html"},"hiubanteng":{"s":"LC","t":2020,"u":"https://www.fishbase.se/summary/Heterodontus-quoyi.html"},"hiugalapagos":{"s":"LC","t":2018,"u":"https://www.fishbase.se/summary/Carcharhinus-galapagensis.html"},"kudapasifik":{"s":"VU","t":2016,"u":"https://www.fishbase.se/summary/Hippocampus-ingens.html","b":["Ditangkap terlalu banyak untuk diperdagangkan antarnegara.","Overharvested for international trade."]},"ekorkuning":{"s":"LC","t":2010,"u":"https://www.fishbase.se/summary/Prionurus-laticlavius.html"},"parimadu":{"s":"NT","t":2019,"u":"https://www.fishbase.se/summary/Rhinoptera-steindachneri.html"},"salema":{"s":"VU","t":2022,"u":"https://www.fishbase.se/summary/Xenocys-jessiae.html"},"bacalao":{"s":"EN","t":2022,"u":"https://www.fishbase.se/summary/Mycteroperca-olfax.html"},"rajacincin":{"s":"LC","t":2009,"u":"https://www.fishbase.se/summary/Holacanthus-passer.html"}},"asal":{"iguanalaut":{"a":"e","u":"https://www.sealifebase.se/summary/Amblyrhynchus-cristatus.html","di":["Sejauh ini hanya tercatat di Kepulauan Galapagos.","So far recorded only in the Galapagos Islands."]},"pinguin":{"a":"e","u":"https://www.sealifebase.se/summary/Spheniscus-mendiculus.html","di":["Sejauh ini hanya tercatat di Kepulauan Galapagos.","So far recorded only in the Galapagos Islands."]},"kormoran":{"a":"e","u":"https://www.sealifebase.se/summary/Phalacrocorax-harrisi.html","di":["Sejauh ini hanya tercatat di Kepulauan Galapagos.","So far recorded only in the Galapagos Islands."]},"singalaut":{"a":"e","u":"https://www.sealifebase.se/summary/Zalophus-wollebaeki.html","di":["Hampir seluruhnya di Galapagos; juga tercatat di Ekuador daratan.","Almost entirely in the Galapagos; also recorded in mainland Ecuador."]},"anjinglaut":{"a":"e","u":"https://www.sealifebase.se/summary/Arctocephalus-galapagoensis.html","di":["Sejauh ini hanya tercatat di Kepulauan Galapagos.","So far recorded only in the Galapagos Islands."]},"bibirmerah":{"a":"r","u":"https://www.fishbase.se/summary/Ogcocephalus-darwini.html"},"hiubanteng":{"a":"r","u":"https://www.fishbase.se/summary/Heterodontus-quoyi.html"},"hiugalapagos":{"a":"g","u":"https://www.fishbase.se/summary/Carcharhinus-galapagensis.html"},"kudapasifik":{"a":"r","u":"https://www.fishbase.se/summary/Hippocampus-ingens.html"},"ekorkuning":{"a":"r","u":"https://www.fishbase.se/summary/Prionurus-laticlavius.html"},"parimadu":{"a":"r","u":"https://www.fishbase.se/summary/Rhinoptera-steindachneri.html"},"salema":{"a":"e","u":"https://www.fishbase.se/summary/Xenocys-jessiae.html","di":["Sejauh ini hanya tercatat di Kepulauan Galapagos.","So far recorded only in the Galapagos Islands."]},"bacalao":{"a":"r","u":"https://www.fishbase.se/summary/Mycteroperca-olfax.html"},"rajacincin":{"a":"r","u":"https://www.fishbase.se/summary/Holacanthus-passer.html"}}}, /*ISI-AKHIR*/
};
