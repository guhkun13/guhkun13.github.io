// Senapan: beli, pakai, naik level, dan tiga cabang keahlian.
import{SENAPAN,LEVEL_MAKS,hargaLevel,KEAHLIAN}from'../data/barang.js';
import{SIAP}from'../data/siap.js';
import{kata,angka,tombol,bilah,pesanBeli}from'./alat.js';
import{beliSenapan,pakaiSenapan,naikSenapan,bukaKeahlian,musimSampai}from'./logika.js';
const STAT=[['kecepatan','Kecepatan','Speed'],['magasin','Magasin','Magazine'],['ringan','Ringan','Light'],['senyap','Senyap','Quiet']];
export default{
 judul:()=>kata('Senapan','Rifles'),
 buka({cat,st}){st.lihat=cat.senapan.pakai},
 html({cat,st,img}){const s=SENAPAN.find(x=>x.id===st.lihat)||SENAPAN[0],level=cat.senapan.punya[s.id]||0,dipakai=cat.senapan.pakai===s.id,kunci=!level&&s.musim>musimSampai(cat);
  const utama=dipakai?tombol('g-utama',kata('Sedang dipakai','Equipped'),{mati:true}):level?tombol('g-utama',kata('Pakai','Equip'),{a:'pakai',v:s.id}):kunci?tombol('g-utama',kata(`Terbuka di musim ${s.musim}`,`Opens in season ${s.musim}`),{mati:true}):tombol('g-utama',`${kata('Beli','Buy')}, ${angka(s.harga)} ${kata('keju','cheese')}`,{a:'beli',v:s.id,kelas:'ku'});
  return`<div class="rak">${SENAPAN.map(x=>tombol('g-'+x.id,img('senapan-'+x.id)||kata(x.nama),{a:'lihat',v:x.id,tekan:x.id===s.id,label:kata(x.nama)})).join('')}</div><div class="dl"><div class="kt ${dipakai?'ok':''}">${img('senapan-'+s.id,kata(s.nama))}<b>${kata(s.nama)}${level?`, level ${level}`:''}</b><p>${kata(s.ket)}</p><div class="st">${STAT.map(([k,id,en])=>`<span>${kata(id,en)}</span>${bilah(s[k]+Math.max(0,level-1)*2,kata(id,en))}`).join('')}</div>${utama}${level?tombol('g-level',level>=LEVEL_MAKS?kata('Level penuh','Max level'):`${kata('Naikkan level','Level up')}, ${angka(hargaLevel(level))} ${kata('keju','cheese')}`,{a:'level',v:s.id,mati:level>=LEVEL_MAKS}):''}</div>${SIAP.keahlian?`<div class="kt"><b>${kata('Keahlian senapan','Rifle skills')}</b><p>${kata('Tiga cabang. Buka dari atas ke bawah.','Three branches. Unlock from top to bottom.')}</p><div class="skil">${KEAHLIAN.map(c=>`<b>${kata(c.nama)}</b>`).join('')}${[0,1,2].map(y=>KEAHLIAN.map(c=>{const t=cat.senapan.keahlian[s.id+'-'+c.id]||0,ada=y<t;return tombol(`g-ahli-${c.id}-${y}`,`${kata(c.tingkat[y].nama)}<small>${ada?'✓ '+kata('Aktif','Active'):angka(c.tingkat[y].harga)+' '+kata('keju','cheese')}</small>`,{a:'ahli',v:s.id+'-'+c.id,mati:!level||y!==t,kelas:ada?'aktif':''})}).join('')).join('')}</div></div>`:''}</div>`},
 aksi({cat,st,suara},a,v){const nama=id=>kata(SENAPAN.find(x=>x.id===id).nama);
  if(a==='lihat'){st.lihat=v;return}
  if(a==='pakai'){pakaiSenapan(cat,v);return}
  if(a==='beli')return{pesan:pesanBeli(beliSenapan(cat,v),nama(v),suara)};
  if(a==='level')return{pesan:pesanBeli(naikSenapan(cat,v),`${nama(v)} level ${(cat.senapan.punya[v]||0)+1}`,suara)};
  const[id,cabang]=v.split('-'),k=KEAHLIAN.find(x=>x.id===cabang),t=cat.senapan.keahlian[v]||0;
  return{pesan:pesanBeli(bukaKeahlian(cat,id,cabang),kata(k.tingkat[Math.min(t,2)].nama),suara)}}};
