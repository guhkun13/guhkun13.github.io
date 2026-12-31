// Layar hasil berbentuk koran. Data datang dari jalur A lewat buka('hasil', hasil); hadiah sudah ditambahkan di sana.
import{MISI}from'../data/misi.js';
import{kata,angka,rupiah,tombol}from'./alat.js';
import{menuTampil,terbuka}from'./logika.js';
import{bintang}from'./peta.js';
const persen=a=>Math.round(a<=1?a*100:a); // menerima 0..1 atau 0..100
export function judulKoran(h){const tempat=kata(MISI[h.misi-1].nama);
 if(!h.menang)return(h.gembok||0)<=0?kata(`Bukti hilang di "${tempat}" karena penjaga kewalahan`,`Evidence lost at "${tempat}" as the guard was overrun`):kata(`Tikus lolos dari "${tempat}"`,`Rats slip away from "${tempat}"`);
 return MISI[h.misi-1].bos?kata(`Bos tikus disegel di "${tempat}"`,`Rat boss sealed at "${tempat}"`):kata(`${angka(h.kena||0)} segel tepat sasaran di "${tempat}"`,`${angka(h.kena||0)} seals hit home at "${tempat}"`)}
const saran=h=>h.sebab==='lintah'?kata('Saran: ikuti tanda Lintah dan segel sebelum bukti habis disedot.','Tip: follow the Leech marker and seal it before the evidence runs dry.'):h.sebab==='koper'?kata('Saran: tunggu Tikus Koper mengintip atau membuka kopernya, lalu tembak.','Tip: wait until the Briefcase Rat peeks or opens its case, then fire.'):persen(h.akurasi||0)<50?kata('Saran: tunggu tikus berhenti sebelum menekan pelatuk.','Tip: wait for the rat to stop before you fire.'):kata('Saran: segel dulu tikus yang paling dekat dengan gembok.','Tip: seal the rats closest to the lock first.');
export default{
 judul:()=>kata('Hasil misi','Mission report'),
 // nyaris dan akurasi bisa dibaca dari hasil, jadi dicatat di sini untuk prestasi
 buka({cat,data:h}){if(!h?.menang)return;if(h.gembok===1)cat.rekor.nyaris=1;cat.rekor.akurasi=Math.max(cat.rekor.akurasi||0,persen(h.akurasi||0))},
 html({cat,data:h}){if(!h||!MISI[h.misi-1])return`<p>${kata('Belum ada hasil misi.','No mission result yet.')}</p>`;
  return`<div class="koran lajur"><b>${kata('Warta Kampung','The Village Post')}</b><h3>${judulKoran(h)}</h3><p>${kata('Uang kembali','Recovered')} ${rupiah(h.uangKembali||0)}. ${kata('Akurasi','Accuracy')} ${persen(h.akurasi||0)}% (${angka(h.kena||0)}/${angka(h.tembakan||0)}). ${kata('Titik lemah','Weak spots')} ${angka(h.titikLemah||0)}. ${kata('Gembok tersisa','Locks left')} ${angka(h.gembok||0)}.</p>${h.menang?`<p class="bintang" role="img" aria-label="${h.bintang||0} ${kata('dari 3 bintang','of 3 stars')}">${bintang(h.bintang||0)}</p>`:`<p>${saran(h)}</p>`}<p><b>+${angka(h.keju||0)} ${kata('keju','cheese')}</b></p><div class="kan">${!h.menang&&h.serbuan>1?tombol('h-ulang',(h.bertahan?kata('Coba lagi dari menit ke-','Retry from minute '):kata('Coba lagi dari serbuan ','Retry from wave '))+h.serbuan,{main:h.misi,kelas:'ku'})+tombol('h-awal',kata('Dari awal','From the start'),{main:h.misi,awal:1}):tombol('h-ulang',kata('Ulangi','Retry'),{main:h.misi,awal:1,kelas:h.menang?'':'ku'})}${menuTampil(cat,'senapan')?tombol('h-senapan',kata('Senapan','Rifles'),{buka:'senapan'}):''}${tombol('h-beranda',kata('Beranda','Home'),{buka:'beranda'})}${h.menang&&terbuka(cat,h.misi+1)?tombol('h-lanjut',kata('Misi berikutnya','Next mission'),{main:h.misi+1,kelas:'ku'}):''}</div></div>`}};
