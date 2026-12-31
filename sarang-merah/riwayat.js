import{kata}from'./bahasa.js?v=ccf2f164';
// Menu Riwayat versi. Setiap terbit: tambah satu baris di PALING ATAS VERSI. Isinya hanya yang sudah tayang dan terasa oleh pemain.
// [nomor, tanggal terbit WITA, judul, [perubahan]]
const VERSI=[
['0.14','2027-01-01',kata('Ladang telur','Egg field'),[kata('Misi 12: hancurkan 12 telur sebelum menetas.','Mission 12: destroy 12 eggs before they hatch.')]],
['0.13','2027-01-01',kata('Mulut sarang','Mouth of the nest'),[kata('Misi 11, wilayah baru Sarang Dalam: malam hari, hanya suar dan mata mereka yang tampak dari jauh.','Mission 11, a new region called Deep Nest: at night, only flares and their eyes show from far away.')]],
['0.12','2027-01-01',kata('Peta planet dan Buku musuh','Planet map and Bestiary'),[kata('Pilih misi di peta planet Nara-4.','Pick missions on a map of planet Nara-4.'),kata('Buku musuh: titik lemah tertulis sesudah kamu menemukannya sendiri.','Bestiary: weak points are written down once you find them yourself.'),kata('Penjelajah, Penyusup, dan Badai kini punya bentuk sendiri, dengan gambarnya di Gudang.','Ranger, Infiltrator and Storm now look different, with pictures in the Armory.')]],
['0.11','2027-01-01',kata('Badai buta dan Ratu tebing','Blind storm and the Cliff Queen'),[kata('Misi 9: badai debu, cari kecoa lewat suaranya.','Mission 9: a dust storm, find the roaches by sound.'),kata('Misi 10: bos Ratu tebing yang menempel di dinding ngarai.','Mission 10: the Cliff Queen boss, clinging to the canyon wall.')]],
['0.10','2026-12-31',kata('Yang memanggil dan Kargo jatuh','The one who calls and Fallen cargo'),[kata('Misi 7: Pemanggil pindah persembunyian setiap selesai memanggil.','Mission 7: the Caller changes hiding places after every call.'),kata('Misi 8: jaga kargo bantuan yang digerogoti kecoa.','Mission 8: protect a supply crate the roaches are gnawing at.'),kata('Pemanggil di misi 5 tidak lagi tertutup batu dari semua pos.','Callers in mission 5 are no longer hidden by rocks from every post.')]],
['0.9','2026-12-31',kata('Prestasi','Achievements'),[kata('18 prestasi dengan hadiah kitin. Catatan lamamu langsung dihitung.','18 achievements with chitin rewards. Your past record counts right away.'),kata('Lima pangkat, dari Rekrut sampai Legenda.','Five ranks, from Recruit to Legend.')]],
['0.8','2026-12-31',kata('Riwayat versi','Version history'),[kata('Menu ini: lihat apa yang baru di setiap versi.','This menu: see what is new in each version.'),kata('Tujuan bintang di beranda kini ikut berbahasa Inggris.','The star goal on the home screen now appears in English too.')]],
['0.7','2026-12-31',kata('Dua bahasa','Two languages'),[kata('Main dalam bahasa Indonesia atau Inggris.','Play in Indonesian or English.')]],
['0.6','2026-12-31',kata('Rak senapan','The rifle rack'),[kata('Tiga senapan baru: Penjelajah, Penyusup, dan Badai.','Three new rifles: Ranger, Infiltrator and Storm.'),kata('Yang ada di titik merah pasti kena.','Whatever is under the red dot gets hit.'),kata('Jarak selalu tampil saat meneropong.','Distance is always shown in the scope.')]],
['0.5','2026-12-31',kata('Ngarai Angin','Wind Canyon'),[kata('Wilayah kedua dan misi 6.','A second region and mission 6.'),kata('Musuh baru: Penerbang, menukik dari tebing.','New enemy: the Flyer, diving from the cliffs.'),kata('Mode Pro dan fisika peluru dihapus.','Pro mode and bullet physics removed.')]],
['0.4','2026-12-31',kata('Ratu muda','The Young Queen'),[kata('Misi 5 dengan bos pertama.','Mission 5, with the first boss.'),kata('Musuh baru: Pemanggil, mendatangkan Pelari tambahan.','New enemy: the Caller, who summons more Runners.')]],
['0.3','2026-12-31',kata('Gudang','The Armory'),[kata('Toko dengan enam barang, dibayar dengan kitin.','A shop with six items, paid for with chitin.'),kata('Tas dengan batas beban, jadi harus memilih.','A bag with a weight limit, so choose well.')]],
['0.2','2026-12-31',kata('Hujan asam','Acid rain'),[kata('Misi 4 dengan tiga pos untuk berpindah.','Mission 4, with three posts to move between.'),kata('Musuh baru: Peludah, menyembur asam dari jauh.','New enemy: the Spitter, spraying acid from afar.')]],
['0.1','2026-12-30',kata('Versi pertama','First version'),[kata('Tiga misi, melawan Pelari dan Perisai.','Three missions against Runners and Shieldbacks.')]]];
const GAYA=`
#buka-riwayat{min-height:32px;padding:0 12px;font-size:15px;background:#f7d3b0b0;color:var(--tinta)}#buka-riwayat.baru::after{content:"";display:inline-block;width:9px;height:9px;border-radius:50%;background:#c22a0c;margin-left:8px;vertical-align:1px}
#riwayat{min-height:100%;padding:clamp(14px,3vh,44px) clamp(18px,4vw,64px);background:#270e08ee;display:grid;align-content:start;gap:22px}
.rw-atas{display:flex;flex-wrap:wrap;gap:12px 32px;align-items:center;position:sticky;top:0;padding:10px 0;background:#270e08;z-index:1}.rw-atas h2{font-size:clamp(40px,7vh,72px)}.rw-atas button{margin-left:auto;font-size:18px;min-height:48px;padding:0 28px}
#riwayat ol{list-style:none;margin:0;padding:0;display:grid;gap:22px;max-width:820px}#riwayat ol>li{display:grid;grid-template-columns:130px minmax(0,1fr);gap:4px 24px}#riwayat .besar{font-size:40px}#riwayat time{display:block;font-size:14px;opacity:.88;margin-top:6px}#riwayat h3{font-size:21px;margin:0 0 4px}#riwayat ul{list-style:disc;padding-left:20px}#riwayat .kini .besar{color:var(--asam)}
@media(max-width:560px){#riwayat ol>li{grid-template-columns:minmax(0,1fr)}}`;
// o: layar(nama), beranda(), lama = pemain sudah punya catatan
export function buatRiwayat(o){const buat=(tag,sifat={})=>Object.assign(document.createElement(tag),sifat),KUNCI='sarang-merah-versi',kini=VERSI[0][0];
 const catat=()=>{try{localStorage.setItem(KUNCI,kini)}catch{}};let lihat=null;try{lihat=localStorage.getItem(KUNCI)}catch{}
 document.head.append(buat('style',{textContent:GAYA}));
 const tbl=buat('button',{id:'buka-riwayat',type:'button',textContent:kata(`Riwayat versi ${kini}`,`Version history ${kini}`)});document.getElementById('kananAtas').prepend(tbl);
 // titik merah hanya untuk pemain lama yang belum membuka versi ini; pemain baru tidak perlu diganggu
 if(!lihat&&!o.lama)catat();else if(lihat!==kini){tbl.classList.add('baru');tbl.setAttribute('aria-label',tbl.textContent+kata(', ada yang baru',', new update'))}
 const tgl=t=>new Date(t+'T12:00:00').toLocaleDateString(kata('id-ID','en-US'),{day:'numeric',month:'short',year:'numeric'});
 const R=buat('section',{id:'riwayat',hidden:true,innerHTML:`<div class="rw-atas"><h2>${kata('Riwayat versi','Version history')}</h2><button type="button" class="utama" id="rw-tutup">${kata('Kembali','Back')}</button></div><ol>${VERSI.map(([n,t,j,isi],i)=>`<li class="${i?'':'kini'}"><div><span class="besar">${n}</span><time datetime="${t}">${tgl(t)}</time></div><div><h3>${j}</h3><ul>${isi.map(x=>`<li>${x}</li>`).join('')}</ul></div></li>`).join('')}</ol>`});document.getElementById('menu').append(R);
 const tutup=()=>{R.hidden=true;o.beranda();o.layar('rumah');tbl.focus()};
 tbl.onclick=()=>{catat();tbl.classList.remove('baru');tbl.removeAttribute('aria-label');o.layar('riwayat');R.hidden=false;document.getElementById('menu').scrollTop=0;document.getElementById('rw-tutup').focus()};
 document.getElementById('rw-tutup').onclick=tutup;
 addEventListener('keydown',e=>{if(e.code==='Escape'&&!R.hidden){e.preventDefault();tutup()}})}
