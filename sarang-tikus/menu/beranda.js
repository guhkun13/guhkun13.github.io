// Beranda: adegan 3D di belakang (digambar main.js), tombol Main ke misi terakhir, dan menu yang muncul bertahap.
import{MISI}from'../data/misi.js';
import{kata,angka,rupiah,tombol}from'./alat.js';
import{misiTerakhir,menuTampil}from'./logika.js';
export const MENU=[['peta','benda-peta','Peta','Map'],['senapan','senapan-dinas','Senapan','Rifles'],['petugas','petugas-dinas','Petugas','Officer'],['toko','benda-tas','Toko','Shop'],['prestasi','benda-piala','Prestasi','Awards'],['harian','benda-kado','Jatah harian','Daily'],['album','benda-album','Album','Album'],['setelan','benda-roda','Setelan','Settings'],['versi','benda-riwayat','Versi','Versions']];
export default{
 html({cat,img,baru}){const no=misiTerakhir(cat),m=MISI[no-1];
  return`<div class="atas"><div><h1 class="logo">SARANG<span>TIKUS</span></h1>${tombol('m-main',`${kata('Main','Play')}<small>${kata('Misi','Mission')} ${no}: ${kata(m.nama)}</small>`,{main:no,kelas:'main ku'})}</div><div class="kan"><span class="pil">${kata('Uang kembali','Recovered')} ${rupiah(cat.uangKembali)}</span><span class="pil">${angka(cat.keju)} ${kata('keju','cheese')}</span></div></div><div></div><nav class="menu">${MENU.filter(x=>menuTampil(cat,x[0])).map(([n,g,id,en])=>`<div>${baru(n)?`<span class="merah" role="img" aria-label="${kata('Ada yang baru','Something new')}"></span>`:''}${tombol('m-'+n,img(g)+kata(id,en),{buka:n})}</div>`).join('')}</nav>`}};
