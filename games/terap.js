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
