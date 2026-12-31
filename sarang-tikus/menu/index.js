// JALUR C. Kontrak: buatMenu(opsi) mengembalikan {buka(nama,data), tutup()}.
// opsi: {wadah, cat, simpan(), mulaiMisi(no), gambar(idModel) -> URL gambar, suara, saatBeranda()?}
// Satu layar satu berkas: {judul(x), buka?(x), html(x), aksi?(x,a,v) -> {pesan,buka}}.
import{CSS}from'./gaya.js';
import{kata,angka,rupiah,tombol,tanggalHari}from'./alat.js';
import{VERSI}from'../data/riwayat.js';
import beranda from'./beranda.js';
import setelan from'./setelan.js';
import versi from'./versi.js';
import peta from'./peta.js';
import hasil from'./hasil.js';
import senapan from'./senapan.js';
import toko from'./toko.js';
import petugas from'./petugas.js';
import harian from'./harian.js';
import prestasi from'./prestasi.js';
import album from'./album.js';
import kartu from'./kartu.js';
import{adaKiriman,adaJatah,cairkanPrestasi}from'./logika.js';
export const LAYAR=['beranda','peta','senapan','petugas','toko','prestasi','harian','album','setelan','versi','kartu','hasil'];
const ISI={beranda,setelan,versi,peta,senapan,toko,petugas,harian,prestasi,album,kartu,hasil};
export function buatMenu({wadah,cat,simpan,mulaiMisi,gambar,suara,saatBeranda,hariIni=tanggalHari}){
 if(!document.getElementById('menu-gaya')){const s=document.createElement('style');s.id='menu-gaya';s.textContent=CSS;document.head.append(s)}
 wadah.classList.add('hp');wadah.style.padding='0';suara?.setel({suara:cat.setelan.suara,musik:cat.setelan.musik});
 let nama='beranda',data,st={},pesan='';
 const img=(id,alt='',opsi)=>{let u='';try{u=gambar(id,opsi)}catch{}return u?`<img src="${u}" alt="${alt}">`:''};
 const baru=n=>n==='harian'?adaJatah(cat,hariIni()):n==='toko'?adaKiriman(cat,hariIni()):n==='versi'&&cat.versiDibaca!==VERSI[0][0];
 const x=()=>({cat,data,st,img,baru,suara,mulaiMisi,hari:hariIni(),tutup,buka});
 function gambarUlang(fokus){const L=ISI[nama],b=nama==='beranda',isi=L.html(x());
  wadah.classList.toggle('tembus',b);wadah.classList.toggle('lapis',nama==='kartu');wadah.classList.toggle('besar',cat.setelan.teksBesar);
  wadah.innerHTML=b?`<div class="isi beranda">${isi}</div>`:`<div class="isi"><div class="atas"><div class="kan">${nama==='kartu'?'':tombol('m-balik',kata('Kembali','Back'),{buka:'beranda'})}<h2>${L.judul(x())}</h2></div><div class="kan"><span class="pil">${kata('Uang kembali','Recovered')} ${rupiah(cat.uangKembali)}</span><span class="pil">${angka(cat.keju)} ${kata('keju','cheese')}</span></div></div>${pesan?`<p class="pesan" role="status">${pesan}</p>`:''}${isi}</div>`;
  if(nama==='kartu'){wadah.tabIndex=-1;wadah.focus({preventScroll:true});return}
  const e=fokus&&wadah.querySelector('#'+fokus+':not(:disabled)')||wadah.querySelector(b?'#m-main':'#h-lanjut')||wadah.querySelector('#h-ulang')||wadah.querySelector('#m-balik')||wadah.querySelector('button:not(:disabled)');e?.focus({preventScroll:true})}
 function buka(n='beranda',d){const sebelum=nama;nama=LAYAR.includes(n)?n:'beranda';data=d;st={};pesan='';wadah.hidden=false;ISI[nama].buka?.(x());if(nama==='beranda'&&sebelum!=='beranda')saatBeranda?.();
  // prestasi dibayar di layar yang bisa memberitahukannya
  if(['hasil','prestasi','petugas'].includes(nama)){const p=cairkanPrestasi(cat);if(p.length){suara?.prestasi();pesan=p.map(a=>`${kata('Prestasi','Award')} ${kata(a.nama)}: +${angka(a.keju)} ${kata('keju','cheese')}`).join(', ')}}
  simpan();gambarUlang(nama==='beranda'&&sebelum!=='beranda'?'m-'+sebelum:'');wadah.scrollTop=0}
 function tutup(){wadah.hidden=true;wadah.innerHTML=''}
 wadah.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;suara?.mulai?.();suara?.klik();pesan='';
  if(d.buka)return buka(d.buka);
  if(d.main)return mulaiMisi(+d.main,{awal:!!d.awal});
  if(!d.a)return;const sebelum=nama,r=ISI[nama].aksi(x(),d.a,d.v);simpan();
  if(r?.buka)return buka(r.buka);
  if(wadah.hidden||nama!==sebelum)return; // aksi sudah menutup menu atau membuka layar lain
  pesan=r?.pesan||'';gambarUlang(b.id)});
 wadah.addEventListener('keydown',e=>{if(e.key==='Escape'&&!['beranda','kartu'].includes(nama))buka('beranda')});
 return{buka,tutup}}
