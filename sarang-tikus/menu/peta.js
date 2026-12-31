// Peta 10 bab (miniatur 3D) dan lima misi per bab. Misi terkunci tidak bisa dipilih.
import{BAB,MISI}from'../data/misi.js';
import{kata,tombol}from'./alat.js';
import{terbuka,misiTerakhir,menang}from'./logika.js';
const bintangBab=(cat,b)=>MISI.filter(m=>m.bab===b).reduce((n,m)=>n+(cat.bintang[m.no]||0),0);
export const bintang=n=>'★'.repeat(n)+'☆'.repeat(3-n);
export default{
 judul:()=>kata('Peta','Map'),
 buka({cat,st}){st.bab=MISI[misiTerakhir(cat)-1].bab},
 html({cat,st,img}){const bab=BAB[st.bab-1],misi=MISI.filter(m=>m.bab===st.bab);
  return`<div class="peta">${BAB.map(b=>{const buka=terbuka(cat,(b.no-1)*5+1);return`<div class="${buka?'':'tutup'}">${tombol('p-bab'+b.no,`${img('miniatur-'+b.no)}<span>${b.no}. ${kata(b.nama)}</span><small>${buka?`★ ${bintangBab(cat,b.no)}/15`:kata('Terkunci','Locked')}</small>`,{a:'bab',v:b.no,tekan:b.no===st.bab})}</div>`}).join('')}</div><div class="kt"><b>${kata('Bab','Chapter')} ${bab.no}: ${kata(bab.nama)}</b><p>${kata(bab.tempat)}</p><div class="lima">${misi.map(m=>{const buka=terbuka(cat,m.no),n=cat.bintang[m.no]||0;return tombol('p-misi'+m.no,`${m.no}. ${kata(m.nama)}<small>${n?bintang(n):buka?kata('Main sekarang','Play now'):menang(cat,m.no-1)?kata('Segera','Coming soon'):kata('Terkunci','Locked')}</small>`,{main:m.no,mati:!buka,kelas:m.bos?'bs':''})}).join('')}</div></div>`},
 aksi({st},a,v){st.bab=+v}};
