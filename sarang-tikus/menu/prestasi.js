// 18 prestasi. Syaratnya ada di logika.js (SYARAT); keju dibayar saat layar dibuka.
import{PRESTASI}from'../data/prestasi.js';
import{kata,angka,tombol,bilah}from'./alat.js';
import{kemajuan,jumlahPrestasi}from'./logika.js';
const SARING=[['semua','Semua','All'],['buka','Terbuka','Unlocked'],['belum','Belum','Locked']];
export default{
 judul:()=>kata('Prestasi','Awards'),
 buka({st}){st.saring='semua'},
 html({cat,st}){return`<div class="kan tab2">${SARING.map(([k,id,en])=>tombol('r-'+k,kata(id,en),{a:'saring',v:k,tekan:st.saring===k})).join('')}<span>${jumlahPrestasi(cat)}/${PRESTASI.length}</span></div><div class="kol">${PRESTASI.filter(p=>st.saring==='semua'||!!cat.prestasi[p.no]===(st.saring==='buka')).map(p=>{const ada=cat.prestasi[p.no];return`<div class="kt ${ada?'ok':''}"><b>${ada?'✓ ':''}${kata(p.nama)}</b><p>${kata(p.syarat)}. +${angka(p.keju)} ${kata('keju','cheese')}</p>${ada?'':bilah(kemajuan(cat,p.no)*100,kata(p.nama))}</div>`}).join('')}</div>`},
 aksi({st},a,v){st.saring=v}};
