// Jatah harian 7 hari.
import{JATAH_HARIAN,BARANG}from'../data/barang.js';
import{kata,tombol}from'./alat.js';
import{adaJatah,ambilJatah}from'./logika.js';
export default{
 judul:()=>kata('Jatah harian','Daily ration'),
 html({cat,img,hari}){const n=JATAH_HARIAN.length,ada=adaJatah(cat,hari),kini=cat.harian.urut%n,sudah=ada?kini:(cat.harian.urut-1)%n+1;
  return`<p class="tengah">${kata('Jatah yang ini halal. Terlewat sehari? Lanjut dari hadiah yang sama.','This ration is honest. Missed a day? You continue from the same gift.')}</p><div class="hari">${JATAH_HARIAN.map((h,i)=>{const s=i<sudah,k=ada&&i===kini;return`<div class="kt ${s?'sdh':k?'ok':i===n-1?'ungu':''}">${kata('Hari','Day')} ${i+1}${img(h.barang?BARANG.find(b=>b.id===h.barang).gambar:'benda-keju')}<b>${kata(h.nama)}</b>${s?`<span>✓ ${kata('Diambil','Claimed')}</span>`:''}</div>`}).join('')}</div>${tombol('j-ambil',ada?kata('Ambil','Claim'):kata('Sampai besok','See you tomorrow'),{a:'ambil',kelas:'ku tengah',mati:!ada})}`},
 aksi({cat,hari,suara}){const r=ambilJatah(cat,hari);if(!r.ok)return;suara?.beli();return{pesan:`${kata('Kamu mendapat','You got')} ${kata(r.hadiah.nama)}.`}}};
