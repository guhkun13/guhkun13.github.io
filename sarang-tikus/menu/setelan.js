import{kata,bahasa,tombol}from'./alat.js';
import{gantiBahasa}from'../bahasa.js';
import{setel}from'./logika.js';
const DAFTAR=[['suara','Suara','Sound'],['musik','Musik','Music'],['kameraPeluru','Kamera peluru','Bullet camera'],['teksBesar','Teks besar','Large text'],['butaWarna','Bantuan buta warna','Colour-blind aid']];
export default{
 judul:()=>kata('Setelan','Settings'),
 html({cat}){const baris=(n,isi)=>`<div class="atur kt"><span class="jd2">${n}</span><span class="kan">${isi}</span></div>`;
  return baris(kata('Bahasa','Language'),[['id','Indonesia'],['en','English']].map(([k,n])=>tombol('s-bahasa-'+k,n,{a:'bahasa',v:k,kelas:k===bahasa?'ku':'',tekan:k===bahasa})).join(''))
   +DAFTAR.map(([k,id,en])=>baris(kata(id,en),[1,0].map(x=>tombol(`s-${k}-${x}`,x?kata('Nyala','On'):kata('Mati','Off'),{a:k,v:x,kelas:!!x===cat.setelan[k]?'ku':'',tekan:!!x===cat.setelan[k]})).join(''))).join('')},
 aksi({cat,suara},a,v){if(a==='bahasa'){if(v!==bahasa)gantiBahasa(v);return}setel(cat,a,v==='1');if(a==='suara'||a==='musik')suara?.setel({suara:cat.setelan.suara,musik:cat.setelan.musik})}};
