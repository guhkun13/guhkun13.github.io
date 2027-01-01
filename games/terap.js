/* Menerapkan pengaturan dari atur.js (ditulis halaman /games/admin/) ke daftar game.
   Kartu asli di index.html tidak diubah: kalau atur.js gagal dimuat, daftar tampil apa adanya. */
(() => {
  const a = window.GAMES_ATUR, list = document.getElementById('list');
  if (!a || typeof a !== 'object' || !list) return;
  const larik = x => Array.isArray(x) ? x : [], obj = x => x && typeof x === 'object' ? x : {};
  const urutan = larik(a.urutan), sembunyi = new Set(larik(a.sembunyi)), unggulan = larik(a.unggulan), label = obj(a.label), teks = obj(a.teks);
  const LABEL = { baru: 'Baru', segera: 'Segera' };
  const ubin = [...list.querySelectorAll(':scope > .tile')];
  if (ubin.length && ubin.every(u => sembunyi.has(u.id))) return;

  const css = document.createElement('style');
  css.textContent = `.tile[hidden]{display:none}.tile{position:relative}.tile>.cap{position:absolute;top:8px;right:8px}.tile>.cap.segera{background:#fff}
.tiles.utama{grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr));margin-bottom:24px}.utama .tt{padding:12px 16px 16px}.utama .tt b{font-size:24px}
.tt .ket{font-size:16px;line-height:1.45;margin-top:8px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}`;
  document.head.append(css);

  // game yang belum pernah diatur (baru diterbitkan) tampil paling depan
  const letak = u => urutan.indexOf(u.id);
  ubin.map((u, i) => [u, letak(u), i]).sort((p, q) => p[1] - q[1] || p[2] - q[2]).forEach(([u]) => list.append(u));

  for (const u of ubin) {
    const t = obj(teks[u.id]), b = u.querySelector('b');
    if (typeof t.judul === 'string' && t.judul && b) b.textContent = t.judul;
    if (typeof t.deskripsi === 'string' && t.deskripsi) u.title = t.deskripsi;
    if (Object.hasOwn(label, u.id) && Object.hasOwn(LABEL, label[u.id])) {
      const c = document.createElement('span'); c.className = 'lbl cap ' + label[u.id]; c.textContent = LABEL[label[u.id]]; u.append(c);
    }
    u.hidden = sembunyi.has(u.id);
  }
  const utama = [...list.children].filter(u => unggulan.includes(u.id) && !u.hidden);
  if (utama.length) {
    const w = document.createElement('div'); w.className = 'tiles utama';
    for (const u of utama) { const k = document.createElement('span'); k.className = 'ket'; k.textContent = u.title; u.querySelector('.tt').append(k); w.append(u); }
    list.before(w);
  }
})();

/* Kelompok di daftar game. Game baru yang belum ada di sini ditebak dari labelnya, kalau tidak bisa masuk "Baru".
   h2 jadi baris penuh di dalam grid, jadi kartu tetap anak langsung #list (skrip terbit tiap game tidak terganggu). */
(() => {
  const list = document.getElementById('list');
  if (!list) return;
  const KELOMPOK = [
    ['baru', 'Baru', ''],
    ['anak', 'Anak-anak', 'oyen-dimana susun-gambar ups-pecah labirin-si-kecil katak-melompat cari-beda hop-across warung-ingat main-pintar'],
    ['aksi', 'Aksi & strategi', 'shoo-hero wave-breaker-marshal wave-breaker-archmage ronda-malam sarang-merah tiga-senti five-bells lembah-rusa labirin-samurai elang-baja satu-sandal layangan-putus'],
    ['santai', 'Santai & jelajah', 'ngarit how-deep explore-lombok muat-terus bangun-piramida dalang-terakhir'],
    ['horor', 'Horor', 'jangan-padam jangan-padam-2 jangan-padam-3 jangan-padam-4 mati-lampu mati-lampu-2 mati-lampu-3 mati-lampu-4 mati-lampu-5 berangkat-berdua bukan-pisang'],
  ];
  const untuk = u => {
    const k = KELOMPOK.find(g => g[2].split(' ').includes(u.id));
    if (k) return k[0];
    const l = u.querySelector('small')?.textContent || '';
    return /horor/i.test(l) ? 'horor' : /anak|balita/i.test(l) ? 'anak' : 'baru';
  };
  const ubin = [...list.querySelectorAll(':scope > .tile')];
  const diatur = window.GAMES_ATUR?.urutan?.length;
  const css = document.createElement('style');
  css.textContent = `.tiles>h2{grid-column:1/-1;margin:20px 0 0;font-size:24px;scroll-margin-top:12px}
.lompat{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}.lompat a{padding:8px 14px;border:2px solid currentColor;min-height:40px;font-weight:700;text-decoration:none}`;
  document.head.append(css);
  const nav = document.createElement('nav');
  nav.className = 'lompat'; nav.setAttribute('aria-label', 'Kelompok game');
  for (const [id, nama] of KELOMPOK) {
    const isi = ubin.filter(u => untuk(u) === id);
    if (!isi.some(u => !u.hidden)) continue;
    // tanpa urutan dari admin: seri horor dijajarkan 1, 2, 3, ...
    if (id === 'horor' && !diatur) isi.sort((a, b) => a.id.localeCompare(b.id));
    const h = document.createElement('h2'); h.id = 'kel-' + id; h.textContent = nama;
    list.append(h, ...isi);
    const a = document.createElement('a'); a.href = '#kel-' + id; a.textContent = `${nama} (${isi.filter(u => !u.hidden).length})`; nav.append(a);
  }
  (document.querySelector('.tiles.utama') || list).before(nav);
})();

/* Beranda: jumlah game dan "Game terbaru" diambil dari halaman Games (kartu terbaru ada paling depan). */
(() => {
  const kolom = document.querySelector('.quick .qcol ul');
  if (!kolom || document.getElementById('list')) return;
  fetch('games/index.html').then(r => r.ok ? r.text() : Promise.reject()).then(h => {
    const semua = [...new DOMParser().parseFromString(h, 'text/html').querySelectorAll('#list > .tile')]
      .filter(u => u.id !== 'main-pintar' && !window.GAMES_ATUR?.sembunyi?.includes(u.id));
    if (!semua.length) return;
    for (const el of document.querySelectorAll('.stamp b, .stats dt, .toc small')) {
      if (el.matches('.stamp b') || el.nextElementSibling?.textContent === 'game') el.textContent = semua.length;
      else if (el.closest('a')?.getAttribute('href') === 'games/index.html') el.textContent = semua.length + ' game';
    }
    kolom.replaceChildren(...semua.slice(0, 4).map(u => {
      const li = document.createElement('li'), a = document.createElement('a'), img = document.createElement('img'),
        t = document.createElement('span'), b = document.createElement('b'), s = document.createElement('small');
      a.href = 'games/index.html#' + u.id;
      img.src = 'img/games/' + u.id + '.png'; img.alt = ''; img.width = 96; img.height = 50;
      b.textContent = u.querySelector('b').textContent; s.textContent = u.querySelector('small').textContent;
      t.append(b, s); a.append(img, t); li.append(a); return li;
    }));
  }).catch(() => {});   // gagal memuat: angka bawaan halaman tetap dipakai
})();
