/* Laut "raja" (Raja Ampat) untuk How Deep. Bentuk berkas dan artinya: studio/how-deep/hasil/E14a-hasil.md, bagian "Berkas laut".
   Hanya data dan gambar; tidak menjalankan apa pun saat dimuat. Alat mesin (g, ci, el, isi, garis, mata, goyang, S, HEWAN, dasar, toast, T, TT, yAt) boleh dipakai di dalam fungsi.
   Data hewan: studio/how-deep/data/rajaampat.json. Medan, laju arus, dan letak adalah angka permainan, bukan data lapangan. */
LAUT.raja = {
  n: ['Raja Ampat', 'Raja Ampat'], dalam: 150, lebar: 4400, start: 1300, benih: 7001,
  // batu: poligon [x, meter], dihaluskan. Dari kiri: teluk bakau 0-5 m, rataan 2-12 m, lereng dan gundukan 12-45 m, rak selat 101 m, lalu palung sampai 151 m, dinding seberang. Di atas 95 m sama dengan E15
  batu: [
    [[-300, -4], [60, -2], [150, 2], [300, 5], [520, 5.4], [700, 4.6], [850, 6], [1050, 8], [1300, 10], [1600, 11], [1800, 12.5], [1900, 17], [1990, 23], [2090, 27], [2180, 22.5], [2270, 24], [2350, 33], [2460, 38], [2570, 34], [2660, 37], [2720, 45], [2790, 52], [2690, 56.5], [2830, 62], [2950, 68], [2850, 73], [2970, 79], [3040, 86], [3010, 90], [3110, 96], [3230, 101], [3600, 102], [3710, 102.4], [3745, 105], [3690, 109], [3570, 112.5], [3500, 117], [3540, 121.5], [3630, 124], [3610, 128.5], [3480, 132], [3390, 137], [3350, 143], [3270, 147], [3230, 150], [3340, 150.9], [3700, 151], [4200, 151], [4700, 151], [4700, 166], [-300, 166], [-300, 116]],
    [[4700, -4], [4300, 3], [4200, 12], [4240, 26], [4140, 40], [4180, 58], [4090, 74], [4150, 88], [4070, 104], [4700, 106]],
    [[4700, 99], [4180, 100], [4075, 104.5], [4120, 111], [4050, 116], [4080, 122], [4190, 126], [4150, 133], [4240, 139], [4210, 146], [4290, 154], [4700, 156]], // terpisah supaya dinding di atas 95 m tidak bergeser
  ],
  arus: { x: [3080, 4060], m: [10, 90], laju: 88 }, // selat: 60% laju berenang; 10 m teratas dan terbawah tenang. Arah berbalik tiap babak jam
  // letak hewan baru yang datanya di bagian ISI
  letak: {
    hiuberjalan: { x: 1060, m: 7, ground: 17, r: 105, s: 1, tinggi: 34 },
    wobbegong: { x: 1562, m: 10, ground: 30, r: 130, s: 1.6, tinggi: 46, tetap: 1, cara: 'duri', reach: 62, wind: 1 },
    dottyraja: { x: 1995, m: 19.5, swim: [24, 10, 0.6], r: 95, s: 0.65, tinggi: 24 },
    mantalaut: { x: 3560, m: 23, swim: [260, 60, 0.18], r: 210, s: 3, tinggi: 120 },
    siriphitam: { x: 1560, m: 3.2, swim: [170, 18, 0.35], r: 125, s: 1.3, tinggi: 52 },
    hiukarang: { x: 3420, m: 45, swim: [150, 30, 0.3], r: 165, s: 1.8, tinggi: 70, cara: 'seruduk', reach: 120, wind: 1.2 },
    denise: { x: 2722, m: 40, dinding: 1, ground: 42, r: 95, s: 0.9, tinggi: 46, tetap: 1 },
    barakudahitam: { x: 3300, m: 32, swim: [110, 24, 0.22], r: 150, s: 1.6, tinggi: 74 },
    platax: { x: 2090, m: 17, swim: [24, 14, 0.5], r: 105, s: 1, tinggi: 56 },
    matabuaya: { x: 1310, m: 9, ground: 15, r: 105, s: 1.1, tinggi: 30, tetap: 1 },
    sumpit: { x: 230, m: 1, swim: [70, 10, 0.5], r: 100, s: 0.85, tinggi: 30 },
    buayamuara: { x: 420, m: 2.5, swim: [90, 0, 0.18], napas: { dasar: [2.5, 4], turun: 7, atas: 5 }, laju: 45, r: 175, s: 2.3, tinggi: 56, cara: 'duri', reach: 70, wind: 1.2 },
    penyuhijau: { x: 2010, m: 10, swim: [90, 0, 0.25], napas: { dasar: [8, 17], turun: 6, atas: 3 }, laju: 75, r: 130, s: 1.5, tinggi: 60 },
    sotongkarang: { x: 2330, m: 13, swim: [50, 16, 0.35], r: 115, s: 1.2, tinggi: 46 },
  },
  // hewan laut lain yang ikut hadir. Letak, gerak, dan ukurannya milik laut ini sendiri dan harus lengkap; dari asalnya hanya nama, fakta, foto, status, jam, dan gambar
  lama: {
    dugong: { x: 720, m: 2.6, swim: [70, 18, 0.3], r: 130, s: 1.7, tinggi: 61 },
    badut: { x: 900, m: 5, ground: 44, tetap: 1, r: 110 },
    mandarin: { x: 790, m: 4.8, swim: [16, 8, 0.6], r: 100, s: 0.7 },
    penarispanyol: { x: 1180, m: 7, ground: 26, tetap: 1, r: 115, s: 0.8 },
    kima: { x: 1420, m: 9, ground: 49, tetap: 1, r: 115, s: 1.3 },
    ular: { x: 1720, m: 8, swim: [100, 24, 0.4], r: 165, tinggi: 34, cara: 'duri', reach: 52, wind: 0.9 },
    pari: { x: 1690, m: 10, ground: 20, tetap: 1, r: 170, cara: 'duri', reach: 62, wind: 0.8 },
    kakatuabongkok: { x: 1850, m: 6, swim: [70, 24, 0.3], r: 139, s: 1.4, tinggi: 50 },
    gurita: { x: 1785, m: 10, ground: 36, tetap: 1, r: 165, s: 0.75, tinggi: 42, cara: 'duri', reach: 56, wind: 0.8 },
    ikanbatu: { x: 345, m: 4.6, ground: 17, tetap: 1, r: 165, tinggi: 40, cara: 'duri', reach: 60, wind: 0.8 },
    pisau: { x: 2340, m: 25, swim: [22, 14, 0.5], tetap: 1, r: 110 },
    kodok: { x: 1840, m: 12, ground: 36, tetap: 1, r: 100, s: 0.8 },
    pipa: { x: 1935, m: 16.6, swim: [12, 10, 0.6], tetap: 1, r: 100, s: 0.8 },
    napoleon: { x: 2520, m: 15, swim: [90, 22, 0.3], r: 130, s: 1.6, tinggi: 78 },
    udangsentadu: { x: 2200, m: 22, ground: 22, tetap: 1, r: 115, s: 0.7 },
    penyusisik: { x: 2620, m: 22, swim: [70, 24, 0.3], r: 115, s: 1.1 },
    pita: { x: 1240, m: 9, ground: 42, tetap: 1, r: 105, s: 0.85 },
    triger: { x: 2205, m: 20.6, swim: [50, 6, 0.4], r: 215, tinggi: 46, cara: 'seruduk', reach: 145, wind: 1 },
    belut: { x: 650, m: 4, ground: 40, tetap: 1, r: 110 },
    kudalaut: { x: 2362, m: 31, ground: 26, tetap: 1, dinding: 1, r: 95, s: 0.8 },
    moray: { x: 2720, m: 44, dir: 1, r: 175, cara: 'terkam', reach: 95, wind: 0.9 },
    lepu: { x: 2850, m: 51, swim: [14, 20, 0.5], r: 150, tinggi: 56, cara: 'duri', reach: 58, wind: 0.9 },
    buntaltanduk: { x: 3000, m: 44, swim: [60, 24, 0.4], r: 115, s: 0.8 },
    bintang: { x: 2830, m: 59, swim: [22, 10, 0.6], r: 95, s: 0.62 },
    delta: { x: 2995, m: 67, swim: [22, 12, 0.5], r: 110 },
    hind: { x: 3640, m: 98, ground: 34, r: 105, s: 0.85 },
    erdmann: { x: 2920, m: 73, swim: [36, 0, 0.5], r: 105, s: 0.6 },
    manta: { x: 2950, m: 16, swim: [130, 50, 0.3], r: 140, s: 2, tinggi: 96 },
    hiupaus: { x: 3760, m: 18, swim: [200, 14, 0.2], r: 190, s: 3.6, tinggi: 110 },
    lekang: { x: 3180, m: 28, swim: [70, 24, 0.3], r: 115, s: 1.1 },
    hiubelimbing: { x: 3010, m: 60.5, swim: [60, 12, 0.3], r: 145, s: 1.6, tinggi: 58 },
    parielang: { x: 3450, m: 80, swim: [70, 18, 0.3], r: 148, s: 1.7, tinggi: 61 },
  },
  ikan: ['betok-hijau', 'sersan', 'ekor-kuning', 'pisang-pisang', 'moorish', 'triger-gigi', 'kuwe', 'naso', 'kakap-garis', 'selar'], // tanpa 'barakuda' dan 'bendera': jenis yang sama kini temuan (barakudahitam)
  air: { atas: '#28b2c9', bawah: '#0a2340', m: 100 },
  keping: { x: 3300, warna: '#6fe3ff', tanda: 'pusaran' }, // titik terdalam; benda game, bukan fakta
  latar(x0, y0, x1) { // akar bakau di teluk kiri; hanya hiasan
    if (y0 > yAt(6) || x0 > 860) return;
    for (let i = 0; i < 7; i++) { const x = 60 + i * 118 + (i % 3) * 14; if (x < x0 - 80 || x > x1 + 80) continue; const b = dasar(x, 4) + 6, t = -34 - (i % 2) * 26;
      garis('#6b4a2e', 11, `M${x} ${t}Q${x + 6} ${b * 0.45} ${x - 4} ${b}`);
      garis('#7d5836', 6, `M${x} ${b * 0.12}Q${x - 44} ${b * 0.3} ${x - 48} ${b}`, `M${x} ${b * 0.3}Q${x + 40} ${b * 0.5} ${x + 36} ${b}`);
      el(x - 16, t - 6, 30, 15, '#3f7a45'); el(x + 18, t - 14, 28, 14, '#4f9152'); }
  },
  // malam dan dini hari: hiu berjalan keluar dari celah, melangkah di dasar. Ikuti dari dekat 4 detik tanpa menyentuh
  kejadian: {
    siap(S) { const c = S.babak > 1 && HEWAN.find(q => q.id === 'hiuberjalan'); if (c) { c.x = c.hx; c.y = c.hy; c.jalan = 0; } if (!c || Math.hypot(c.x - S.d.x, c.y - S.d.y) > 430) return false; this.t = 0; this.ikut = 0; this.tahu = 0; return true; },
    langkah(dt) {
      const c = HEWAN.find(q => q.id === 'hiuberjalan'); if (!c) return false; const d = S.d, W = 0.22; this.t += dt;
      const u = this.t * W, x = c.hx + Math.sin(u) * 300, maju = Math.cos(u); c.x = x; c.y = duduk(c, x, yAt(3)); c.dir = maju < 0 ? -1 : 1; c.jalan = this.t * 5;
      if (!this.tahu) { const q = Math.hypot(c.x - d.x, c.y - d.y); if (q < 44) this.ikut = 0; else if (q < 190) this.ikut += dt; if (this.ikut >= 4) { this.tahu = 1; toast(T('Hiu berjalan!', 'A walking shark!'), TT(c.f), 7); } }
      if ((this.tahu || this.t > 40) && Math.abs(Math.sin(u)) < 0.04) { c.x = c.hx; c.y = duduk(c, c.hx, yAt(3)); c.jalan = 0; return false; }
      return true;
    },
  },
  draw: {
    hiuberjalan(c) { // ramping, krem berbintik cokelat rapat, bercak gelap besar di belakang kepala, sirip dada dan perut seperti kaki
      const a = c && c.jalan ? Math.sin(c.jalan) * 7 : 0;
      isi('#b79c72', `M-20 4Q${-30 + a} 24 ${-18 + a} 24Q-6 18 -8 5z`, `M8 4Q${2 - a} 22 ${14 - a} 21Q22 15 20 4z`);
      isi('#d9c49a', 'M-48 1Q-44-11-26-12Q-4-13 14-7Q34-3 56 4Q36 9 16 7Q-6 12-28 10Q-44 9-48 1z', 'M10-7Q14-20 22-17Q24-10 22-5z', 'M27-4Q32-15 39-11Q40-5 38-2z');
      isi('#cbb084', `M-22 5Q${-34 - a} 22 ${-22 - a} 26Q-8 22 -6 7z`, `M6 6Q${0 + a} 23 ${12 + a} 24Q22 18 18 6z`);
      for (const [x, y, r] of [[-38, -5, 2.4], [-30, 3, 2], [-14, -8, 2.6], [-8, 2, 2.2], [-2, -5, 2.8], [6, 3, 2], [10, -3, 2.4], [18, 1, 2.6], [24, -1, 1.8], [30, 3, 2.2], [37, 1, 1.8], [44, 4, 1.6], [-34, -9, 1.8], [-18, 6, 1.8], [2, 8, 1.6], [17, -12, 2], [32, -8, 1.6], [-42, 2, 1.5], [-24, -9, 1.7], [-15, 1, 1.4]]) ci(x, y, r, '#6a4a2c');
      ci(-22, -2, 6.5, '#f3e8ca'); ci(-22, -2, 4.6, '#2e1f14'); garis('#8a6c48', 1.4, 'M-47 4Q-42 6-36 5'); mata(-39, -5, 2.6);
    },
    wobbegong() { // sangat pipih dan lebar, pola jaring, rumbai bercabang di sekeliling kepala, ekor pendek
      isi('#8d7a58', 'M28 4Q40-2 54-9Q50 2 55 10Q40 10 28 11z', 'M10-4Q16-13 24-8L23-2z', 'M-14 10Q-6 22 10 13z', 'M20 9Q26 17 34 10z');
      isi('#b8a681', 'M-54 7Q-52-5-34-8Q-20-3-8-5Q16-8 30 1Q38 6 32 10Q12 15-14 14Q-40 17-54 7z');
      for (const [x, y, r] of [[-34, 0, 5.4], [-20, 6, 5], [-6, 0, 5.6], [8, 6, 5], [17, 0, 4], [28, 6, 3]]) { el(x, y, r * 1.25, r * 0.85, '#6e5a3e'); el(x, y, r * 0.75, r * 0.48, '#d9cba6'); el(x, y, r * 0.3, r * 0.2, '#57432c'); }
      for (const [x, y] of [[-44, 3], [-28, 9], [-13, -2], [1, 1], [1, 11], [14, 9], [24, 3], [40, 4], [48, 1], [-40, 12]]) ci(x, y, 1.5, '#4a3822');
      for (const [x, y, u, v] of [[-53, 5, -8, -4], [-54, 8, -9, 2], [-50, 11, -7, 7], [-44, 13, -4, 9], [-37, 14, -1, 10], [-30, 14, 1, 9], [-23, 14, 3, 8], [-50, 0, -7, -7], [-42, -6, -4, -8]]) garis('#d8c9a0', 2, `M${x} ${y}l${u} ${v}m${-u * 0.55} ${-v * 0.55}l${u * 0.1 - 4} ${v * 0.5}m${4 - u * 0.1} ${-v * 0.5}l${-1} ${5}`);
      garis('#4a3822', 1.8, 'M-53 8Q-44 11-33 9'); mata(-38, -5, 2.2);
    },
    dottyraja() { // kecil memanjang: biru keabu-abuan, garis gelap dari mata ke ekor, perut pucat, ekor kuning
      isi('#f2cc2e', 'M26-6Q40-14 50-11Q44 0 50 11Q40 13 26 7z'); isi('#47698f', 'M-30-10Q-2-17 26-9L24-6z', 'M-16 9Q6 17 28 7L18 5z');
      isi('#5c7fa6', 'M-48 1Q-40-12-18-12Q10-12 32-6V7Q10 12-18 12Q-40 11-48 1z'); isi('#d5e4ec', 'M-46 3Q-30 6-6 6Q14 6 30 4V7Q10 12-18 12Q-38 11-46 3z'); isi('#c7a93a', 'M16-8Q26-8 32-6V7Q24 8 16 9Q22 0 16-8z');
      garis('#13233c', 4.6, 'M-42-3Q-14-2 30-1'); mata(-35, -3, 3.4);
    },
    mantalaut() { // dari atas: sayap segitiga lebar hitam, dua bercak bahu putih bertepi lurus (huruf T hitam), sirip kepala, ekor cambuk pendek
      const w = goyang(1.2, 4); garis('#0d1620', 2.6, 'M22 0Q38 3 54 0');
      isi('#141f2b', `M-30-10Q-6-24 8-${48 + w}Q16-20 30-4Q34 0 30 4Q16 20 8 ${48 + w}Q-6 24-30 10z`, 'M-28-11Q-40-18-50-12Q-44-9-42-5L-30-4z', 'M-28 11Q-40 18-50 12Q-44 9-42 5L-30 4z');
      isi('#eef4f4', 'M-22-6L-6-6L6-24Q-6-18-22-11z', 'M-22 6L-6 6L6 24Q-6 18-22 11z'); isi('#6d7f8c', 'M16-4L24 0 16 4z'); ci(-30, -8, 2, '#dfe9ee'); ci(-30, 8, 2, '#dfe9ee');
    },
    siriphitam() { // ramping cokelat kekuningan, perut putih, garis terang di sisi, semua ujung sirip hitam pekat
      isi('#b39668', 'M28-4L54-26Q46-4 50 14L32 4z', 'M-12-10L2-32Q8-18 12-9z', 'M14-7L20-17 26-5z', 'M-16 8L-6 30 6 8z', 'M14 7L18 17 26 6z');
      isi('#c0a375', 'M-52 2Q-38-13-14-13Q14-12 34-4V4Q14 12-12 12Q-38 12-52 2z'); isi('#f4efe2', 'M-49 4Q-26 4-6 4Q14 4 33 3Q14 12-12 12Q-38 12-49 4z'); garis('#efe6cf', 2.4, 'M2 3Q18-1 32-2');
      isi('#111114', 'M-4-23L2-32Q5-26 7-20Q1-23-4-23z', 'M47-19L54-26Q52-18 50-12z', 'M46 7L50 14 41 10z', 'M-10 22L-6 30-2 22z', 'M17-12L20-17 23-11z', 'M17 14L18 17 22 12z');
      garis('#7d6440', 1.4, 'M-30-4V5', 'M-26-4V5', 'M-22-4V5'); garis('#7d6440', 1.6, 'M-48 6Q-42 7-37 5'); mata(-40, -3, 2.6);
    },
    hiukarang() { // abu-abu kokoh, perut putih, tepi belakang ekor hitam lebar, ujung sirip dada gelap
      isi('#72818d', 'M26-6L56-28Q46-4 52 18L30 5z', 'M-12-13L4-36Q10-20 16-11z', 'M14-9L20-17 25-7z', 'M14 8L19 17 27 6z');
      isi('#151a1f', 'M56-28Q46-4 52 18L45 13Q41-3 49-22z');
      isi('#83929e', 'M-52 3Q-36-17-10-17Q18-15 34-5V5Q18 14-10 15Q-38 15-52 3z'); isi('#eef2f2', 'M-49 5Q-28 4-6 5Q14 6 33 4Q18 14-10 15Q-38 15-49 5z');
      isi('#66757f', 'M-18 7Q-10 24 6 32Q2 18 6 8z'); isi('#1d252c', 'M-4 24Q0 29 6 32Q4 26 3 21z');
      garis('#4d5a64', 1.6, 'M-29-6V7', 'M-24-7V7', 'M-19-7V7'); garis('#4d5a64', 1.8, 'M-47 7Q-41 9-34 7'); mata(-40, -3, 3);
    },
    denise() { // kerdil, ramping, jingga polos, moncong pendek, berpegangan di kipas laut
      garis('#e8837a', 5, 'M14 50Q10 24 14 4Q16-18 4-38', 'M13 22Q30 14 34-6Q36-20 46-30', 'M13 34Q-8 30-20 12Q-30-2-44-6', 'M15 4Q28-4 26-24Q25-36 30-46', 'M-20 12Q-22-8-32-24');
      for (const [x, y] of [[4, -38], [46, -30], [-44, -6], [30, -46], [-32, -24], [34, -6], [-20, 12], [26, -24], [14, 4], [-33, -1], [42, -23], [10, 30]]) ci(x, y, 3.4, '#ffb7aa');
      const w = goyang(1.3, 1.5); g.save(); g.translate(w, 0); garis('#ffa024', 8, 'M-4-10Q8-2 4 10Q0 20 8 23'); garis('#ffa024', 4.5, 'M8 23Q17 26 16 18Q14 13 9 16');
      el(-7, -15, 8, 7, '#ffb23a', -0.4); isi('#ffb23a', 'M-13-15L-23-9-21-5-10-10z'); isi('#ffd27a', 'M6-2Q14 0 9 8z'); garis('#c96a10', 1.2, 'M-1-4l5-2M1 2l5-1M1 9l5 1'); mata(-8, -16, 2.4); g.restore();
    },
    barakudahitam() { // kawanan kecil: panjang perak seperti torpedo, garis gelap tegak, rahang bawah menonjol, ekor gelap bercabang
      for (const [x, y, k] of [[10, -22, 0.62], [14, 21, 0.66], [-4, 0, 1]]) { g.save(); g.translate(x + goyang(1.1 + k, 3), y); g.scale(k, k);
        isi('#2e3f4c', 'M36-2L54-13 46 0 54 13 36 3z', 'M-2-9L4-18 10-8z', 'M18-7L24-15 29-5z', 'M18 7L24 15 29 5z'); isi('#c5d6dd', 'M-52 0Q-30-12 0-10Q24-8 40-2V3Q22 9-4 10Q-30 10-52 3z');
        isi('#7b97a6', 'M-50 0Q-30-12 0-10Q24-8 40-2Q10-4-20-4Q-38-3-50 0z'); for (let i = 0; i < 9; i++) garis('#3d5566', 2.6, `M${-24 + i * 7} ${-8 + Math.max(0, i - 5)}l-2 9`);
        isi('#dfeaee', 'M-52 3L-57 4-42 8-34 6z'); garis('#24343f', 1.6, 'M-52 2Q-44 4-36 3'); mata(-40, -3, 3); g.restore(); }
    },
    platax() { // anaknya: hitam pipih, sirip punggung dan dubur sangat panjang, seluruh tepi jingga berombak
      const w = goyang(1.4, 3), q = `M-28 3Q-30-8-18-14Q-20-22-10-24Q-12-36-1-38Q-3-48 ${16 + w}-52Q10-42 16-34Q8-28 15-20Q12-14 24-12L22-6Q32-8 40-10Q34-2 38 3Q34 6 40 12Q30 11 24 9Q26 16 16 17Q22 26 13 30Q20 40 ${14 - w} 50Q0 46 0 36Q-10 34-9 24Q-20 22-18 14Q-27 12-28 3z`;
      isi('#100d12', q); garis('#ff8a1e', 3.6, q); ci(-17, -4, 4, '#2c1c14'); mata(-18, -4, 2.6); garis('#ff8a1e', 1.6, 'M-28 4L-22 6');
    },
    matabuaya() { // kepala lebar pipih seperti buaya, badan memanjang, bercak cokelat-abu seperti karang, mata menonjol di atas
      isi('#8c8268', 'M38-2L54-10Q51 1 54 11L38 6z', 'M-2-5L2-19 9-12 14-20 18-11 24-15 24-4z', 'M-18 7Q-20 24 2 17L-6 7z', 'M6 8Q14 20 28 12L20 6z');
      isi('#a89b7c', 'M-57 5Q-56-2-44-5Q-30-13-18-11Q-12-6-4-5Q16-5 40-1V5Q16 9-6 9Q-18 15-32 13Q-50 12-57 7z'); isi('#c9bd9b', 'M-52 6Q-30 12-10 10Q-30 15-48 10z');
      for (const [x, y, r] of [[-22, 0, 4.6], [-4, 2, 5], [8, -2, 3.6], [18, 4, 4.4], [30, 1, 3.4], [-36, 3, 3.2]]) { ci(x, y, r, '#655944'); ci(x + 1.5, y - 1, r * 0.4, '#e4dbc0'); }
      for (const [x, y] of [[-46, 1], [-14, 7], [1, 8], [25, 6], [36, 3], [-30, -5]]) ci(x, y, 1.7, '#dccfae');
      el(-30, -10, 6.5, 5, '#a89b7c'); mata(-31, -11, 3.6); garis('#655944', 2, 'M-37-14l3 4M-31-16v4M-24-14l-3 4'); garis('#4d4333', 1.8, 'M-56 6Q-42 9-28 7');
    },
    sumpit() { // perak, punggung lurus dari moncong runcing yang naik, bercak hitam di punggung, sirip dubur dan ekor kekuningan; menyemburkan air
      isi('#d9c04a', 'M28-6L50-13Q45-1 50 11L28 4z', 'M6 9Q18 24 31 4z'); isi('#8d9a8e', 'M12-9L26-19 31-6z');
      isi('#cdd8d6', 'M-52-12Q-14-12 14-10Q28-8 32-6V5Q18 13-4 15Q-30 12-42-3z'); isi('#8d9a8e', 'M-52-12Q-14-12 14-10Q28-8 32-6Q4-4-20-5Q-38-6-52-12z');
      for (const [x, y, r] of [[-22, -7, 4], [-9, -6, 5], [4, -5, 4.4], [17, -4, 4.8], [28, -2, 3]]) el(x, y, r * 0.85, r, '#161b1f');
      garis('#6f7d78', 1.6, 'M-52-12Q-44-7-38-7'); mata(-33, -4, 4.4);
      if (!RM.matches && S.t % 3 < 0.6) for (let i = 1; i < 5; i++) ci(-52 - i * 3, -12 - i * 7, 2.6 - i * 0.35, '#e6fbff');
    },
    buayamuara() { // moncong panjang bergerigi, punggung bersisik tonjolan, ekor pipih kuat, kaki pendek, abu-abu kehijauan
      const w = goyang(1.2, 4);
      isi('#4f5a43', 'M-10 6L-16 20-22 23-8 24-2 9z', 'M16 6L14 19 8 23 23 23 25 8z');
      isi('#667257', `M-30-8Q-12-12 4-11Q18-10 26-6Q42-4 58 ${-6 + w}Q46 6 26 9Q6 13-16 11Q-28 10-32 6z`);
      isi('#667257', 'M-28-9Q-36-13-42-8L-56-5Q-60-3-57-1L-30 1z'); isi('#8d9672', 'M-55 3L-30 4-26 10Q-42 10-54 7z');
      for (let x = -18; x < 24; x += 7) isi('#47523c', `M${x} -9L${x + 3} -16 ${x + 6} -9z`); for (let i = 0; i < 4; i++) isi('#47523c', `M${28 + i * 7} ${-5 + i * w * 0.25}l3-7 4 7z`);
      for (let x = -54; x < -30; x += 5) isi('#f4efdc', `M${x} 0l1.6 5 1.8-5z`, `M${x + 2.5} 5l1.4-4.5 1.6 4.5z`);
      isi('#b7b68e', 'M-28 9Q-4 12 18 8Q8 14-12 13z'); garis('#47523c', 1.6, 'M-8-3V5M2-4V6M12-3V5'); el(-33, -11, 4.6, 4, '#667257'); ci(-33, -11, 2.6, '#e0b53c'); ci(-33, -11, 1, '#111'); ci(-55, -6, 2, '#47523c');
    },
    penyuhijau() { // tempurung lebar membulat bercorak pancaran, kepala kecil bulat berparuh tumpul, sirip depan panjang bersisik
      const w = goyang(1.6, 8);
      isi('#4f5436', 'M20 8Q40 16 46 26Q30 24 16 14z'); isi('#3f442c', `M-6 6Q-10 24 4 ${34 - w}Q6 20 8 8z`);
      el(-33, -5, 11, 9, '#7d8459'); isi('#6a5a38', 'M-43-7Q-47-3-43 1L-38-2z');
      isi('#7a5030', 'M-26 2Q-20-26 6-25Q30-22 38 0Q24 10 4 11Q-16 12-26 2z'); isi('#cbb477', 'M-24 4Q4 16 36 3Q22 13 2 14Q-14 13-24 4z');
      garis('#e0a25c', 1.8, 'M-10-10L-18-18M-10-10L-20-6M-10-10L-6-22M8-13L0-23M8-13L14-24M8-13L2 0M8-13L18 2M24-8L30-18M24-8L35-2'); garis('#3b2616', 1.6, 'M-22-6Q-8-14 8-13Q24-10 35-2', 'M-12-21L-10-10-14 6', 'M6-25L8-13 8 10', 'M22-20L24-8 24 7');
      isi('#596040', `M-20 5Q-30 24 -46 ${30 + w}Q-24 30-6 9z`); for (const [x, y] of [[-24, 14], [-31, 21], [-18, 19], [-26, 24], [-36, 27], [-15, 12]]) ci(x, y + w * 0.4, 2, '#d8cf9a');
      for (const [x, y] of [[-37, -9], [-30, -10], [-27, -3], [-34, 0]]) ci(x, y, 2.2, '#4f5436'); mata(-37, -6, 3);
    },
    sotongkarang() { // badan lonjong lebar cokelat berbintik putih, sirip tipis di tepi, lengan pendek ke depan, mata besar bertepi kuning
      const w = goyang(2.2, 2.5);
      isi('#d9c7a0', `M-18-18Q-6-${24 + w} 8-${20 - w}Q24-${23 + w} 38-12Q50 0 38 12Q24 ${23 + w} 8 ${20 - w}Q-6 ${24 + w}-18 18z`);
      for (const [y, v] of [[-9, -5], [-3, -2], [3, 1], [9, 5]]) garis('#7c5c3c', 5.5, `M-24 ${y}Q-38 ${y + v} -${50 - Math.abs(v)} ${v * 2 + w}`);
      isi('#8a6a46', 'M-26-14Q-8-21 14-18Q40-13 46 0Q40 13 14 18Q-8 21-26 14Q-30 0-26-14z');
      for (const [x, y, a] of [[-4, -8, 8], [14, -4, 10], [28, 2, 7], [6, 9, 8]]) el(x, y, a * 0.5, 3, '#c9b48a', -0.5);
      for (const [x, y, r] of [[-10, 3, 1.8], [2, -13, 1.6], [8, 0, 2], [20, -10, 1.8], [22, 9, 1.6], [34, -4, 1.8], [-2, 14, 1.4], [38, 4, 1.4], [14, 13, 1.6], [-14, -13, 1.4]]) ci(x, y, r, '#f6efdc');
      ci(-18, -4, 8.5, '#e8c04a'); ci(-18, -4, 6, '#eef0e0'); garis('#10161c', 3, 'M-22-5Q-20 0-18-4Q-16 0-14-5');
    },
  },
  /*ISI-MULAI*/ isi: {"data":[{"id":"hiuberjalan","m":7,"h":"0-12 m","jam":[2,3],"n":["Hiu berjalan Raja Ampat","Raja Ampat epaulette shark"],"dr":[0,12],"f":["Hiu ini berjalan di dasar laut memakai sirip dada dan sirip perutnya. Ia tetap bisa berenang.","This shark walks along the seabed on its pectoral and pelvic fins. It can still swim."],"src":"https://mongabay.co.id/2026/07/03/hiu-berjalan-raja-ampat-apakah-jenis-ini-tidak-berenang/"},{"id":"wobbegong","m":10,"h":"2-50 m","jam":[2,3],"bad":1,"n":["Hiu wobbegong berumbai","Tasselled wobbegong"],"dr":[2,50],"f":["Ia berbaring diam dan melambaikan ekornya yang mirip ikan kecil, lalu menyergap ikan yang mendekat.","It lies still and waves its tail, which looks like a small fish, then ambushes whatever comes close."],"src":"https://en.wikipedia.org/wiki/Tasselled_wobbegong"},{"id":"dottyraja","m":19.5,"h":"10-45 m","n":["Dottyback Raja Ampat","Raja Ampat dottyback"],"dr":[10,45],"f":["Dottyback yang paling sering dijumpai di Raja Ampat. Ia hidup di sekitar gundukan karang kecil yang terpisah.","The most common dottyback in Raja Ampat. It lives around small, isolated coral and rock outcrops."],"src":"https://zenodo.org/records/6179554"},{"id":"mantalaut","m":23,"h":"0-1.000 m","n":["Pari manta oseanik","Oceanic manta ray"],"dr":[0,1000],"f":["Otaknya paling besar di antara semua ikan, beratnya sampai 200 gram.","It has the largest brain of any fish, weighing up to 200 g."],"src":"https://en.wikipedia.org/wiki/Giant_oceanic_manta_ray"},{"id":"siriphitam","m":3.2,"h":"0-75 m","n":["Hiu sirip hitam","Blacktip reef shark"],"dr":[0,75],"f":["Biasanya berenang di air yang dalamnya hanya beberapa meter, sering dengan sirip punggung muncul di permukaan.","It usually swims in water only a few metres deep, often with its dorsal fin above the surface."],"src":"https://en.wikipedia.org/wiki/Blacktip_reef_shark"},{"id":"hiukarang","m":45,"h":"0-280 m","bad":1,"n":["Hiu karang abu-abu","Grey reef shark"],"dr":[0,280],"f":["Kalau merasa terancam, ia membungkukkan badan dan berenang berlenggok sebagai peringatan.","When it feels threatened, it hunches its body and swims with exaggerated swings as a warning."],"src":"https://en.wikipedia.org/wiki/Grey_reef_shark"},{"id":"denise","m":40,"h":"7-100 m","n":["Kuda laut kerdil Denise","Denise's pygmy seahorse"],"dr":[7,100],"f":["Panjangnya paling besar 2,4 cm. Warnanya menyesuaikan dengan kipas laut tempat ia berpegangan.","It grows to 2.4 cm at most. Its colour matches the sea fan it holds on to."],"src":"https://en.wikipedia.org/wiki/Hippocampus_denise"},{"id":"barakudahitam","m":32,"h":"0-100 m","jam":[0,1],"n":["Barakuda sirip gelap","Blackfin barracuda"],"dr":[0,100],"f":["Siang hari mereka berkumpul dalam kawanan besar yang hampir diam, dan bisa menempati tempat yang sama berbulan-bulan.","By day they gather in large, almost motionless schools that keep to the same place for months."],"src":"https://www.fishbase.se/summary/Sphyraena-qenie.html"},{"id":"platax","m":17,"h":"15-30 m","n":["Platax bertepi merah","Pinnate batfish"],"dr":[15,30],"f":["Anaknya hitam bertepi jingga, meniru cacing pipih yang beracun.","Its young are black with an orange outline, mimicking a toxic flatworm."],"src":"https://en.wikipedia.org/wiki/Platax_pinnatus"},{"id":"matabuaya","m":9,"h":"1-12 m","n":["Ikan buaya","Crocodilefish"],"dr":[1,12],"f":["Matanya punya rumbai kulit yang menyamarkan hitamnya, sehingga ia hampir tak terlihat di dasar.","Skin flaps over its eyes break up the dark iris and help it vanish against the seabed."],"src":"https://en.wikipedia.org/wiki/Cymbacephalus_beauforti"},{"id":"sumpit","m":1,"h":"dekat permukaan","jam":[0,1],"n":["Ikan sumpit","Banded archerfish"],"hidup":["dekat permukaan","near the surface"],"dr":[0,150],"f":["Ia menembak serangga di atas air dengan semburan dari mulutnya, sampai jarak sekitar 1,5 meter.","It shoots down insects above the water with a jet from its mouth, from up to about 1.5 m away."],"src":"https://www.fishbase.se/summary/Toxotes-jaculatrix.html"},{"id":"buayamuara","m":2.5,"h":"0-15 m","bad":1,"n":["Buaya muara","Saltwater crocodile"],"dr":[0,15],"f":["Reptil terbesar yang masih hidup. Ia sanggup berenang jauh di laut.","The largest living reptile. It can swim long distances at sea."],"src":"https://en.wikipedia.org/wiki/Saltwater_crocodile"},{"id":"penyuhijau","m":10,"h":"0-200 m","n":["Penyu hijau","Green turtle"],"dr":[0,200],"f":["Statusnya membaik dari Terancam menjadi Risiko Rendah pada 2025, setelah puluhan tahun dilindungi.","Its status improved from Endangered to Least Concern in 2025 after decades of protection."],"src":"https://news.mongabay.com/short-article/2025/10/green-turtle-rebounds-moving-from-endangered-to-least-concern/"},{"id":"sotongkarang","m":13,"h":"8-55 m","jam":[0,1],"n":["Sotong karang","Broadclub cuttlefish"],"dr":[8,55],"f":["Saat berburu, garis-garis warna bergerak di sepanjang tubuhnya, seolah menghipnotis mangsa.","While hunting, bands of colour ripple along its body, as if to mesmerise its prey."],"src":"https://en.wikipedia.org/wiki/Broadclub_cuttlefish"}],"foto":{"hiuberjalan":{"d":"foto/hiuberjalan.jpg","a":"Jean-Paul Boerekamps","l":"CC0 1.0","lu":"https://creativecommons.org/publicdomain/zero/1.0/","s":"https://www.inaturalist.org/observations/191831302","u":1,"b":800},"wobbegong":{"d":"foto/wobbegong.jpg","a":"Jean-Paul Boerekamps","l":"CC0 1.0","lu":"https://creativecommons.org/publicdomain/zero/1.0/","s":"https://www.inaturalist.org/observations/191650607","u":1,"b":800},"dottyraja":{"d":"foto/dottyraja.jpg","a":"Jean-Paul Boerekamps","l":"CC0 1.0","lu":"https://creativecommons.org/publicdomain/zero/1.0/","s":"https://www.inaturalist.org/observations/191693033","u":1,"b":693},"mantalaut":{"d":"foto/mantalaut.jpg","a":"Ioannis Magouras","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/419292032","u":1,"b":800},"siriphitam":{"d":"foto/siriphitam.jpg","a":"Pauline Walsh Jacobson","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/173012280","u":1,"b":800},"hiukarang":{"d":"foto/hiukarang.jpg","a":"cello caruso-turiello","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/195326761","u":1,"b":800},"denise":{"d":"foto/denise.jpg","a":"Ben Costamagna","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/329898671","u":1,"b":737},"barakudahitam":{"d":"foto/barakudahitam.jpg","a":"Jean-Paul Boerekamps","l":"CC0 1.0","lu":"https://creativecommons.org/publicdomain/zero/1.0/","s":"https://www.inaturalist.org/observations/191860745","u":1,"b":800},"platax":{"d":"foto/platax.jpg","a":"Gregor Bailar","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/421045004","u":1,"b":800},"matabuaya":{"d":"foto/matabuaya.jpg","a":"Roger Rittmaster","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/379079662","u":1,"b":800},"sumpit":{"d":"foto/sumpit.jpg","a":"Kristof Zyskowski","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/249223260","u":1,"b":800},"buayamuara":{"d":"foto/buayamuara.jpg","a":"Jim Moore (Maryland)","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/191182401","u":1,"b":800},"penyuhijau":{"d":"foto/penyuhijau.jpg","a":"Piotr Lukasik","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/258432399","u":1,"b":800},"sotongkarang":{"d":"foto/sotongkarang.jpg","a":"Jim Moore (Maryland)","l":"CC BY 4.0","lu":"https://creativecommons.org/licenses/by/4.0/","s":"https://www.inaturalist.org/observations/191408054","u":1,"b":800}},"status":{"hiuberjalan":{"s":"NT","t":2020,"u":"https://www.fishbase.se/summary/Hemiscyllium-freycineti.html"},"wobbegong":{"s":"LC","t":2023,"u":"https://www.fishbase.se/summary/Eucrossorhinus-dasypogon.html"},"dottyraja":{"s":"LC","t":2024,"u":"https://www.fishbase.se/summary/Pseudochromis-ammeri.html"},"mantalaut":{"s":"EN","t":2019,"u":"https://www.fishbase.se/summary/Mobula-birostris.html","b":["Jumlahnya turun tajam dalam 20 tahun karena penangkapan berlebihan.","Numbers fell sharply over 20 years because of overfishing."]},"siriphitam":{"s":"VU","t":2020,"u":"https://www.fishbase.se/summary/Carcharhinus-melanopterus.html","b":["Terlalu banyak ditangkap, padahal berkembang biak lambat.","Overfished, and slow to reproduce."]},"hiukarang":{"s":"EN","t":2020,"u":"https://www.fishbase.se/summary/Carcharhinus-amblyrhynchos.html","b":["Tertangkap banyak jenis perikanan; siripnya diambil untuk sup.","Caught by many fisheries, and its fins are used for soup."]},"denise":{"s":"LC","t":2023,"u":"https://www.fishbase.se/summary/Hippocampus-denise.html"},"barakudahitam":{"s":"LC","t":2023,"u":"https://www.fishbase.se/summary/Sphyraena-qenie.html"},"platax":{"s":"LC","t":2023,"u":"https://www.fishbase.se/summary/Platax-pinnatus.html"},"matabuaya":{"s":"LC","t":2015,"u":"https://www.fishbase.se/summary/Cymbacephalus-beauforti.html"},"sumpit":{"s":"LC","t":2011,"u":"https://www.fishbase.se/summary/Toxotes-jaculatrix.html"},"buayamuara":{"s":"LC","t":2019,"u":"https://www.sealifebase.se/summary/Crocodylus-porosus.html"},"penyuhijau":{"s":"LC","t":2025,"u":"https://en.wikipedia.org/wiki/Green_sea_turtle"},"sotongkarang":{"s":"DD","t":2009,"u":"https://www.sealifebase.se/summary/Sepia-latimanus.html"}},"asal":{"hiuberjalan":{"a":"e","u":"https://mongabay.co.id/2026/07/03/hiu-berjalan-raja-ampat-apakah-jenis-ini-tidak-berenang/","di":["Sejauh ini hanya tercatat di Raja Ampat.","So far recorded only in Raja Ampat."]},"wobbegong":{"a":"r","u":"https://www.fishbase.se/summary/Eucrossorhinus-dasypogon.html"},"dottyraja":{"a":"e","u":"https://www.fishbase.se/summary/Pseudochromis-ammeri.html","di":["Hampir seluruhnya di Raja Ampat; sedikit tercatat di sekitarnya.","Almost entirely in Raja Ampat, with a few records nearby."]},"mantalaut":{"a":"g","u":"https://www.fishbase.se/summary/Mobula-birostris.html"},"siriphitam":{"a":"i","u":"https://www.fishbase.se/summary/Carcharhinus-melanopterus.html"},"hiukarang":{"a":"i","u":"https://www.fishbase.se/summary/Carcharhinus-amblyrhynchos.html"},"denise":{"a":"r","u":"https://www.fishbase.se/summary/Hippocampus-denise.html"},"barakudahitam":{"a":"i","u":"https://www.fishbase.se/summary/Sphyraena-qenie.html"},"platax":{"a":"r","u":"https://www.fishbase.se/summary/Platax-pinnatus.html"},"matabuaya":{"a":"r","u":"https://www.fishbase.se/summary/Cymbacephalus-beauforti.html"},"sumpit":{"a":"i","u":"https://www.fishbase.se/summary/Toxotes-jaculatrix.html"},"buayamuara":{"a":"i","u":"https://www.sealifebase.se/summary/Crocodylus-porosus.html"},"penyuhijau":{"a":"g","u":"https://www.sealifebase.se/summary/Chelonia-mydas.html"},"sotongkarang":{"a":"i","u":"https://www.sealifebase.se/summary/Sepia-latimanus.html"}}}, /*ISI-AKHIR*/
};
