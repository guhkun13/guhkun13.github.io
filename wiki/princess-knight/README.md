# Princess Knight: Weapon, Skill dan Tier List

Situs statis satu halaman. Tidak ada build, tidak ada server.

## Isi folder
| Path | Fungsi |
|---|---|
| `index.html` | Seluruh halaman (CSS dan JS di dalamnya). |
| `icons/*.png` | 31 ikon weapon. Halaman tetap jalan tanpa ikon, tapi gambarnya hilang. |
| `builds/*.json` | Contoh file build yang ditautkan dari My Build. |

## Deploy ke GitHub Pages (situs pengguna)
Folder ini adalah `wiki/princess-knight/`. Isinya ikut terbawa oleh `portal/deploy.sh` (build portal menyalin `game/wiki/` ke `/wiki/`).

```
guhkun13.github.io/
  wiki/
    index.html            beranda Wiki (daftar game)
    princess-knight/
      index.html
      icons/
      builds/
```
Alamat: `https://guhkun13.github.io/wiki/` dan `https://guhkun13.github.io/wiki/princess-knight/`. Sub-halaman: `#dasar`, `#build`, `#guide`, `#tier`.
Game baru: buat `wiki/<nama-game>/index.html`, lalu tambahkan kartunya di `wiki/index.html`.

## Catatan
- Data pengguna ada di `localStorage` (kunci `pk-*`), terpisah per browser. Ada menu Cadangan di My Build untuk ekspor dan impor.
- Origin `guhkun13.github.io` dipakai bersama situs lain di akun yang sama. Kunci `pk-*` tidak bentrok.
- Ikon weapon diambil dari game dan milik pengembangnya. Footer halaman sudah memuat pernyataan situs penggemar tidak resmi. Ganti ikon atau hapus folder `icons/` kalau pengembang keberatan.

## File build (`builds/`)

Satu build = satu file JSON (`"app": "pk-build"`), berisi nama weapon dan teks skill, bisa dibaca dan diedit. Satu file memuat urutan Center dan Bottom sekaligus.

- Di halaman: My Build → "Bagikan build (1 file)" → Salin build slot ini / Unduh .json / Tempel ke slot ini (hanya slot aktif yang diganti, perlu klik dua kali).
- Contoh: `contoh-setelan-awal.json`, `contoh-rare-elite.json`, `contoh-hybrid.json`, `saran-center-ujung.json`. Build baru tinggal ditaruh di folder ini dan ditautkan dari halaman.
