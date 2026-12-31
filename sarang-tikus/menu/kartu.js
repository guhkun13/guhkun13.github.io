// Pilih kartu di antara serbuan: buka('kartu',{pilihan:[id],amplop,pilih(id)}). Menu menutup diri lalu memanggil pilih.
import{KARTU}from'../data/barang.js';
import{kata,tombol}from'./alat.js';
const GAMBAR={magasin:'benda-peluru',elang:'benda-teropong',kunci:'benda-perkakas'};
export default{
 judul:()=>kata('Pilih satu','Pick one'),
 html({data,img}){if(!data)return'';const L=(data.pilihan||[]).map(id=>KARTU.find(k=>k.id===id)).filter(Boolean),amplop=data.amplop||data.pilihan?.includes('amplop');
  return`<p>${kata('Serbuan selesai. Pilih satu bantuan sebelum serbuan berikutnya.','Wave cleared. Pick one aid before the next wave.')}</p><div class="kol">${L.map(k=>`<div class="kt">${img(GAMBAR[k.id])}<b>${kata(k.nama)}</b><p>${kata(k.ket)}</p>${tombol('k-'+k.id,kata('Pilih','Pick'),{a:'pilih',v:k.id,kelas:'ku',label:`${kata('Pilih','Pick')} ${kata(k.nama)}`})}</div>`).join('')}${amplop?`<div class="kt ungu">${img('benda-amplop')}<b>${kata('Amplop damai','Peace envelope')}</b><p>${kata('300 keju, tetapi dua Tikus Koper tambahan ikut dan lencana Bersih hilang.','300 cheese, but two extra Briefcase Rats join and you lose the Clean badge.')}</p>${tombol('k-amplop',kata('Terima','Accept'),{a:'pilih',v:'amplop'})}</div>`:''}</div>`},
 aksi({data,tutup},a,v){tutup();data?.pilih(v)}};
