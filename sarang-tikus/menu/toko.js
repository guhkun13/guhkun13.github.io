// Toko: Kiriman Warga (gratis sekali sehari), penawaran hari ini, paket misi, dan barang satuan.
import{BARANG}from'../data/barang.js';
import{MISI}from'../data/misi.js';
import{kata,angka,tombol,pesanBeli}from'./alat.js';
import{KIRIMAN,PAKET,tawaran,beliBarang,beliTawaran,beliPaket,adaKiriman,ambilKiriman,misiTerakhir}from'./logika.js';
const barang=id=>BARANG.find(b=>b.id===id),keju=()=>kata('keju','cheese');
export default{
 judul:()=>kata('Toko','Shop'),
 html({cat,img,hari}){const t=tawaran(hari),gambar=b=>img(b.gambar,kata(b.nama)),sudah=b=>b.tetap&&cat.stok[b.id],ada=adaKiriman(cat,hari),beli=`${kata('Beli','Buy')}, `;
  return`<div class="kol"><div class="kt ungu">${img('benda-kado')}<b>${kata('Kiriman Warga','Villagers\' parcel')}</b><p>${kata(`Gratis sekali sehari. Isinya 1 ${kata(barang(KIRIMAN.barang).nama)} dan ${KIRIMAN.keju} keju.`,`Free once a day: 1 ${kata(barang(KIRIMAN.barang).nama)} and ${KIRIMAN.keju} cheese.`)}</p>${tombol('t-kiriman',ada?kata('Ambil gratis','Claim free'):kata('Datang lagi besok','Come back tomorrow'),{a:'kiriman',kelas:'ku',mati:!ada})}</div><div class="kt ungu">${gambar(t.barang)}<b>${kata('Penawaran hari ini','Today\'s deal')}</b><p>${kata(t.barang.nama)}, ${angka(t.barang.harga)} → ${angka(t.harga)} ${keju()}.</p>${tombol('t-tawaran',beli+angka(t.harga)+' '+keju(),{a:'tawaran',kelas:'ku'})}</div><div class="kt ungu">${img('benda-tas')}<b>${kata('Paket misi','Mission pack')} ${misiTerakhir(cat)}</b><p>${PAKET.barang.map(id=>kata(barang(id).nama)).join(' + ')}, ${angka(PAKET.barang.reduce((n,id)=>n+barang(id).harga,0))} → ${angka(PAKET.harga)} ${keju()}.</p>${tombol('t-paket',beli+angka(PAKET.harga)+' '+keju(),{a:'paket',kelas:'ku'})}</div>${BARANG.map(b=>`<div class="kt">${gambar(b)}<b>${kata(b.nama)}</b><p>${kata(b.ket)}. ${kata('Punya','Owned')} ${cat.stok[b.id]||0}.</p>${tombol('t-'+b.id,sudah(b)?kata('Sudah punya','Owned'):beli+angka(b.harga)+' '+keju(),{a:'beli',v:b.id,kelas:'ku',mati:sudah(b)})}</div>`).join('')}</div>`},
 aksi({cat,hari,suara},a,v){
  if(a==='kiriman'){if(!ambilKiriman(cat,hari).ok)return;suara?.beli();return{pesan:kata(`Kamu mendapat 1 ${kata(barang(KIRIMAN.barang).nama)} dan ${KIRIMAN.keju} keju.`,`You got 1 ${kata(barang(KIRIMAN.barang).nama)} and ${KIRIMAN.keju} cheese.`)}}
  if(a==='tawaran')return{pesan:pesanBeli(beliTawaran(cat,hari),kata(tawaran(hari).barang.nama),suara)};
  if(a==='paket')return{pesan:pesanBeli(beliPaket(cat),kata('Paket misi','Mission pack'),suara)};
  return{pesan:pesanBeli(beliBarang(cat,v),kata(barang(v).nama),suara)}}};
