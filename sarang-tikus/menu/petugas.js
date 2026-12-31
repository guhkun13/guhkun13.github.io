// Petugas: kemampuan, seragam, pangkat.
import{KEMAMPUAN,hargaKemampuan,SERAGAM}from'../data/barang.js';
import{PANGKAT_PEMAIN,PRESTASI}from'../data/prestasi.js';
import{kata,angka,tombol,bilah,pesanBeli}from'./alat.js';
import{KEMAMPUAN_MAKS,naikKemampuan,pilihSeragam,jumlahPrestasi,pangkat}from'./logika.js';
const TAB=[['kemampuan','Kemampuan','Skills'],['seragam','Seragam','Uniforms'],['pangkat','Pangkat','Rank']];
export default{
 judul:()=>kata('Petugas','Officer'),
 buka({st}){st.tab='kemampuan'},
 html({cat,st,img}){const tab=`<div class="kan tab2">${TAB.map(([k,id,en])=>tombol('o-tab-'+k,kata(id,en),{a:'tab',v:k,tekan:st.tab===k})).join('')}</div>`;
  if(st.tab==='seragam')return tab+`<p>${kata('Hanya penampilan, tidak menambah kekuatan.','Looks only, adds no strength.')}</p><div class="kol">${SERAGAM.map(s=>{const pakai=cat.seragam.pakai===s.id,punya=cat.seragam.punya[s.id];return`<div class="kt ${pakai?'ok':''}">${img('petugas-'+s.id,kata(s.nama))}<b>${kata(s.nama)}</b>${tombol('o-baju-'+s.id,pakai?kata('Dipakai','Wearing'):punya?kata('Pakai','Wear'):`${angka(s.harga)} ${kata('keju','cheese')}`,{a:'seragam',v:s.id,mati:pakai,kelas:punya?'':'ku'})}</div>`}).join('')}</div>`;
  if(st.tab==='pangkat'){const n=jumlahPrestasi(cat),kini=pangkat(cat),lanjut=PANGKAT_PEMAIN.find(p=>p.butuh>n);
   return tab+`<div class="kt lajur"><b>${kata(kini.nama)}</b><p>${kata(`${n} dari ${PRESTASI.length} prestasi terbuka.`,`${n} of ${PRESTASI.length} awards unlocked.`)} ${lanjut?kata(`${lanjut.butuh-n} lagi untuk ${kata(lanjut.nama)}.`,`${lanjut.butuh-n} more for ${kata(lanjut.nama)}.`):''}</p>${bilah(lanjut?n/lanjut.butuh*100:100,kata('Menuju pangkat berikutnya','Progress to next rank'),'kn')}</div>${PANGKAT_PEMAIN.map(p=>`<div class="kt atur ${p===kini?'ok':''}"><b>${kata(p.nama)}</b><span>${p.butuh} ${kata('prestasi','awards')}</span></div>`).join('')}`}
  return tab+`<div class="dl"><div class="kt">${img('petugas-'+cat.seragam.pakai,kata('Petugas','Officer'))}</div><div class="kt">${KEMAMPUAN.map(k=>{const l=cat.kemampuan[k.id]||0,penuh=l>=KEMAMPUAN_MAKS;return`<div class="naik"><div><b>${kata(k.nama)}, level ${l}</b><p>${kata(k.ket)}</p>${bilah(l/KEMAMPUAN_MAKS*100,kata(k.nama))}</div>${tombol('o-naik-'+k.id,penuh?kata('Penuh','Max'):`${angka(hargaKemampuan(l))} ${kata('keju','cheese')}`,{a:'naik',v:k.id,mati:penuh,kelas:'ku',label:`${kata('Naikkan','Upgrade')} ${kata(k.nama)}${penuh?'':`, ${hargaKemampuan(l)} ${kata('keju','cheese')}`}`})}</div>`}).join('')}</div></div>`},
 aksi({cat,st,suara},a,v){
  if(a==='tab'){st.tab=v;return}
  if(a==='naik')return{pesan:pesanBeli(naikKemampuan(cat,v),`${kata(KEMAMPUAN.find(k=>k.id===v).nama)} level ${(cat.kemampuan[v]||0)+1}`,suara)};
  const r=pilihSeragam(cat,v),nama=`${kata('Seragam','Uniform')} ${kata(SERAGAM.find(s=>s.id===v).nama)}`;return r.ok&&!r.baru?undefined:{pesan:pesanBeli(r,nama,suara)}}};
