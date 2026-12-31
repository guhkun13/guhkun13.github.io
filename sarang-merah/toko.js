import{kata}from'./bahasa.js?v=cfbfb428';
// Toko, tas, dan layar Gudang (2B). Bagian atas murni logika tanpa three.js dan tanpa halaman, supaya bisa diuji sendiri.
import{SENAPAN,cariSenapan,selang}from'./senapan.js?v=cfbfb428';
export const BATAS_KG=6.5,STOK_MAKS=9;
// tas = paling banyak dibawa per misi. tetap = permanen, dibeli sekali.
export const BARANG=[
 {id:'tembus',nama:kata('Peluru tembus','Piercing rounds'),ket:kata('5 butir yang menembus pelat Perisai.','5 rounds that go through Shieldback plates.'),harga:80,kg:.2,tas:2,tombol:1},
 {id:'ranjau',nama:kata('Ranjau darat','Land mine'),ket:kata('Dilempar 12-28 m ke arah bidikan. Meledak saat musuh lewat.','Thrown 12-28 m where you aim. Explodes when enemies pass.'),harga:90,kg:1.5,tas:1,tombol:2},
 {id:'umpan',nama:kata('Umpan suara','Sound lure'),ket:kata('Menarik kawanan ke titik lain selama 12 detik.','Draws the swarm elsewhere for 12 seconds.'),harga:70,kg:.8,tas:2,tombol:3},
 {id:'medis',nama:kata('Kotak medis','Medkit'),ket:kata('Memulihkan satu nyawa.','Restores one life.'),harga:100,kg:.9,tas:1,tombol:4},
 {id:'teropong',nama:kata('Teropong 4-16×','4-16× scope'),ket:kata('Perbesaran 4 sampai 16×. Bawaan 3 sampai 12×.','Zoom from 4 to 16×. Standard is 3 to 12×.'),harga:520,kg:.7,tetap:true},
 {id:'bolt',nama:kata('Bolt licin','Slick bolt'),ket:kata('Memutar bolt 15% lebih cepat.','Cycles the bolt 15% faster.'),harga:600,kg:.1,tetap:true}];
export const barang=id=>BARANG.find(b=>b.id===id);
// ===== SAMPEL RATU: semua yang bisa disetel ada di sini. Satu sampel per misi bos yang pernah dimenangkan; pemain memilih sendiri, boleh ditukar di Gudang. =====
export const BOS=[4,9,14];          // indeks misi bos (misi 5, 10, 15)
export const SAMPEL=[
 {id:'nyawa',nama:kata('Kulit tebal','Thick hide'),ket:kata('Satu nyawa tambahan di setiap misi.','One extra life in every mission.'),nilai:1},
 {id:'isi',nama:kata('Tangan cepat','Quick hands'),ket:kata('Isi peluru 25% lebih cepat.','Reload 25% faster.'),nilai:1.25},
 {id:'napas',nama:kata('Paru-paru baja','Iron lungs'),ket:kata('Tahan napas 10 detik, bukan 6.','Hold your breath for 10 seconds instead of 6.'),nilai:10},
 {id:'betah',nama:kata('Jejak samar','Faint trace'),ket:kata('3 tembakan lebih banyak sebelum mereka menghafal posmu.','3 more shots before they learn your post.'),nilai:3}];
export const jatah=cat=>BOS.filter(n=>cat.bintang?.[n]?.[0]).length;
export const terpasang=cat=>SAMPEL.filter(s=>cat.toko?.sampel?.[s.id]).slice(0,jatah(cat));
export const efek=(cat,id)=>terpasang(cat).find(s=>s.id===id)?.nilai||0;
export function pilihSampel(cat,id){const t=cat.toko,s=SAMPEL.find(s=>s.id===id);if(!s)return{ok:false,teks:''};if(t.sampel[id]){delete t.sampel[id];return{ok:true,teks:kata(`${s.nama} dilepas, sampelnya kembali.`,`${s.nama} removed, the sample is free again.`)}}
 if(terpasang(cat).length>=jatah(cat))return{ok:false,teks:jatah(cat)?kata('Sampelmu habis. Lepas satu dulu, atau tumbangkan Ratu lain.','No samples left. Remove one first, or kill another Queen.'):kata('Belum punya Sampel Ratu. Tumbangkan Ratu muda di misi 5.','You have no Queen Sample yet. Kill the Young Queen in mission 5.')};
 t.sampel[id]=true;return{ok:true,teks:kata(`${s.nama} aktif.`,`${s.nama} active.`)}}
// Kitin per musuh. Serbuan ulangan di misi bertahan (sesudah semua serbuan keluar) bernilai lebih kecil supaya mengulur waktu tidak menguntungkan.
export const NILAI=.5,NILAI_ULANG=.15;
export const faktorKitin=m=>m&&m.ke>m.total?NILAI_ULANG:NILAI;

const bulat=(v,maks)=>Number.isFinite(v)?Math.min(maks,Math.max(0,Math.floor(v))):0;
// Simpanan lama tanpa kolom toko, atau yang rusak, menjadi gudang kosong yang sah.
export function rapikan(t){t=t&&typeof t==='object'?t:{};const h={stok:{},bawa:{},milik:{},pasang:{},gratis:bulat(t.gratis,1),gagal:{},pernah:!!t.pernah,senjata:{},senapan:'tua',sampel:{}};for(const s of SAMPEL)if(t.sampel?.[s.id]===true)h.sampel[s.id]=true;for(const s of SENAPAN)if(s.harga&&t.senjata?.[s.id]===true)h.senjata[s.id]=true;if(h.senjata[t.senapan])h.senapan=t.senapan;
 for(const b of BARANG)if(b.tetap){if(t.milik?.[b.id]===true){h.milik[b.id]=true;h.pasang[b.id]=t.pasang?.[b.id]===true}}
  else{h.stok[b.id]=bulat(t.stok?.[b.id],STOK_MAKS);h.bawa[b.id]=Math.min(h.stok[b.id],bulat(t.bawa?.[b.id],b.tas))}
 for(const k in t.gagal||{})h.gagal[k]=bulat(t.gagal[k],3);
 for(const b of [...BARANG].reverse())while(beban(h)>BATAS_KG&&(b.tetap?h.pasang[b.id]:h.bawa[b.id]))b.tetap?h.pasang[b.id]=false:h.bawa[b.id]--;
 return h}
export const beban=t=>Math.round((cariSenapan(t.senapan).kg+BARANG.reduce((a,b)=>a+b.kg*(b.tetap?(t.pasang[b.id]?1:0):t.bawa[b.id]||0),0))*10)/10;
const muatKah=(t,b)=>Math.round((beban(t)+b.kg)*10)/10<=BATAS_KG;
// Semua aturan mengembalikan {ok, teks}. cat = catatan pemain (kitin dan toko).
export function masukkan(cat,id){const t=cat.toko,b=barang(id);
 if(b.tetap){if(!t.milik[id])return{ok:false,teks:kata(`${b.nama} belum dibeli.`,`${b.nama}: not bought yet.`)};if(t.pasang[id])return{ok:false,teks:kata(`${b.nama} sudah dipasang.`,`${b.nama}: already fitted.`)}}
 else{if(t.bawa[id]>=t.stok[id])return{ok:false,teks:kata(`${b.nama} di gudang habis.`,`${b.nama}: none left in the armory.`)};if(t.bawa[id]>=b.tas)return{ok:false,teks:kata(`${b.nama}: paling banyak ${b.tas} per misi.`,`${b.nama}: at most ${b.tas} per mission.`)}}
 if(!muatKah(t,b))return{ok:false,teks:kata(`Terlalu berat untuk ${b.nama}. Keluarkan barang lain dulu.`,`Too heavy for ${b.nama}. Take something else out first.`)};
 b.tetap?t.pasang[id]=true:t.bawa[id]++;return{ok:true,teks:kata(`${b.nama} ${b.tetap?'dipasang':'masuk tas'}.`,`${b.nama} ${b.tetap?'fitted':'packed'}.`)}}
export function keluarkan(cat,id){const t=cat.toko,b=barang(id);if(b.tetap?!t.pasang[id]:!t.bawa[id])return{ok:false,teks:''};b.tetap?t.pasang[id]=false:t.bawa[id]--;return{ok:true,teks:kata(`${b.nama} ditinggal di gudang.`,`${b.nama} left in the armory.`)}}
export function beli(cat,id){const t=cat.toko,b=barang(id);if(!b)return{ok:false,teks:''};
 if(b.tetap&&t.milik[id])return{ok:false,teks:kata(`${b.nama} sudah kamu miliki.`,`You already own ${b.nama}.`)};if(!b.tetap&&t.stok[id]>=STOK_MAKS)return{ok:false,teks:kata(`Gudang penuh: ${STOK_MAKS} ${b.nama}.`,`Armory full: ${STOK_MAKS} ${b.nama}.`)};
 if(!(cat.kitin>=b.harga))return{ok:false,teks:kata(`Kurang ${b.harga-cat.kitin} kitin untuk ${b.nama}.`,`${b.harga-cat.kitin} more chitin for ${b.nama}.`)};
 cat.kitin-=b.harga;t.pernah=true;b.tetap?t.milik[id]=true:t.stok[id]++;const m=masukkan(cat,id);
 return{ok:true,teks:m.ok?kata(`${b.nama} dibeli dan ${b.tetap?'dipasang':'masuk tas'}.`,`${b.nama} bought and ${b.tetap?'fitted':'packed'}.`):kata(`${b.nama} dibeli, disimpan di gudang. ${m.teks}`,`${b.nama} bought and stored in the armory. ${m.teks}`)}}
// Senapan: dibeli sekali, satu yang dibawa. Yang berat bisa ditolak bila tas sudah penuh.
export function pakaiSenapan(cat,id){const t=cat.toko,s=cariSenapan(id);if(s.harga&&!t.senjata[s.id])return{ok:false,teks:kata(`${s.nama} belum dibeli.`,`${s.nama}: not bought yet.`)};
 if(Math.round((beban(t)-cariSenapan(t.senapan).kg+s.kg)*10)/10>BATAS_KG)return{ok:false,teks:kata(`Tas terlalu berat untuk ${s.nama}. Keluarkan barang lain dulu.`,`Your bag is too heavy for ${s.nama}. Take something out first.`)};t.senapan=s.id;return{ok:true,teks:kata(`${s.nama} siap dipakai.`,`${s.nama} ready.`)}}
export function beliSenapan(cat,id){const t=cat.toko,s=cariSenapan(id);if(!s.harga||t.senjata[s.id])return{ok:false,teks:kata(`${s.nama} sudah kamu miliki.`,`You already own ${s.nama}.`)};if(!(cat.kitin>=s.harga))return{ok:false,teks:kata(`Kurang ${s.harga-cat.kitin} kitin untuk ${s.nama}.`,`${s.harga-cat.kitin} more chitin for ${s.nama}.`)};
 cat.kitin-=s.harga;t.pernah=true;t.senjata[s.id]=true;const m=pakaiSenapan(cat,id);return{ok:true,teks:m.ok?kata(`${s.nama} dibeli dan siap dipakai.`,`${s.nama} bought and ready.`):kata(`${s.nama} dibeli. ${m.teks}`,`${s.nama} bought. ${m.teks}`)}}
// Dipakai saat bermain: langsung hilang dari tas dan gudang, jadi memuat ulang halaman tidak mengembalikannya.
export const punya=(cat,id)=>(cat.toko.bawa[id]||0)+(id==='ranjau'?cat.toko.gratis:0);
export function pakai(cat,id){const t=cat.toko;if(id==='ranjau'&&t.gratis){t.gratis=0;return true}if(!t.bawa[id])return false;t.bawa[id]--;t.stok[id]--;return true}
// Kalah tiga kali di level yang sama: true berarti tawarkan ranjau gratis. Paling banyak satu, jadi tidak bisa ditimbun.
export function catatHasil(cat,n,menang){const t=cat.toko;if(menang){delete t.gagal[n];return false}t.gagal[n]=Math.min(3,(t.gagal[n]||0)+1);return t.gagal[n]>=3&&!t.gratis}
export function jawabTawaran(cat,n,mau){const t=cat.toko;if((t.gagal[n]||0)<3)return;delete t.gagal[n];if(mau)t.gratis=1}
// Satu tujuan terdekat. bintang() memberi teks bintang yang belum diraih.
export function tujuan(cat,bintang=()=>'',hampir=()=>''){const t=cat.toko,L=(t.pernah?[...BARANG.filter(b=>b.tetap&&!t.milik[b.id]),...SENAPAN.filter(s=>s.harga&&!t.senjata[s.id])]:BARANG.filter(b=>!b.tetap)).sort((a,b)=>a.harga-b.harga);
 if(!L.length)return hampir()||bintang();const mampu=L.filter(b=>cat.kitin>=b.harga).pop(),h=mampu?'':hampir();if(h)return h;
 return mampu?kata(`Kitinmu cukup untuk ${mampu.nama}. Ada di Gudang.`,`You can afford: ${mampu.nama}. See the Armory.`):kata(`Kurang ${L[0].harga-cat.kitin} kitin untuk ${L[0].nama}.`,`${L[0].harga-cat.kitin} more chitin for ${L[0].nama}.`)}

/* ---------- Layar Gudang ---------- */
const GAYA=`
#rumah .aksi{gap:10px;grid-template-columns:auto auto;justify-content:end}#rumah .aksi>:not(#buka-gudang,details){grid-column:1/-1}#tujuan{font-weight:700;padding:6px 12px;background:#f7d3b0d0}#tujuan:empty{display:none}#buka-gudang{background:#f7d3b0b0;color:var(--tinta)}
#gudang{min-height:100%;padding:clamp(12px,2.6vh,44px) clamp(18px,4vw,64px);background:#270e08ee;display:grid;align-content:start;gap:clamp(8px,1.6vh,18px)}
#gudang h2{font-size:clamp(44px,8vh,84px)}#gudang h3{font-size:19px;margin:0 0 2px}.gd-atas{display:flex;flex-wrap:wrap;gap:10px 36px;align-items:end}.gd-kitin{font-size:22px;font-weight:700;font-variant-numeric:tabular-nums}
.gd-beban{flex:1 1 280px;max-width:460px;margin-left:auto}.gd-beban div{height:12px;background:#ffffff24;margin-top:6px}.gd-beban i{display:block;height:100%;background:var(--asam)}.gd-beban .senapan{float:left;background:#c4734a}
.gd-tab{display:flex;gap:8px}#gudang .gd-tab button[aria-pressed=true]{background:var(--tulang);color:var(--tinta)}.gd-sen{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}@media(min-width:1700px){.gd-sen{grid-template-columns:repeat(6,minmax(0,1fr))}}.gd-sen article{display:grid;gap:3px;align-content:space-between;background:#ffffff14;padding:8px 12px}.gd-sen article.pakai{outline:2px solid var(--asam)}.gd-sen b{font-size:18px}.gd-sen img{display:block;width:100%;aspect-ratio:3/2;margin-bottom:6px}@media(max-height:760px){.gd-sen img{aspect-ratio:5/2;object-fit:cover}}.gd-sen p{font-size:14px;line-height:1.3}.gd-sen small{font-size:14px;line-height:1.3;opacity:.9}#gudang .gd-sen button{min-height:40px;padding:0 10px}
.gd-kolom{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 28px;align-items:start}.gd-kolom section{display:grid;gap:8px}
.gd-brg{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:4px 12px;align-items:center;background:#ffffff14;padding:7px 14px}.gd-brg b{font-size:18px}.gd-brg p{font-size:15px;line-height:1.35}.gd-brg small{font-size:14px;opacity:.9}
.gd-jml{display:flex;align-items:center;gap:6px;font-variant-numeric:tabular-nums}.gd-jml span{min-width:64px;text-align:center;font-size:14px;line-height:1.25}.gd-jml span b{display:block;font-size:20px}
#gudang button{background:#ffffff24}#gudang .gd-jml button{padding:0;width:44px;min-height:44px}#gudang .gd-beli{min-width:112px;padding:0 12px;background:var(--asam);color:var(--tinta)}#gudang .gd-beli:disabled{background:#ffffff24;color:var(--tulang)}#gudang button.utama{background:var(--asam);min-height:52px}
#gd-kabar{min-height:1.5em;font-weight:600}.gd-kaki{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center}
#h-tujuan{color:var(--asam);font-weight:700}#h-tawar{display:grid;gap:12px;background:#ffffff14;padding:14px 18px}
@media(max-height:680px){#rumah{padding-block:10px;gap:6px 32px}#rumah h1{font-size:48px}#hTas{bottom:136px!important}}
@media(max-width:900px){.gd-sen{grid-template-columns:repeat(2,minmax(0,1fr))}.gd-kolom{grid-template-columns:minmax(0,1fr)}}`;
const angka=n=>Math.round(n).toLocaleString(kata('id-ID','en-US')),kg=n=>n.toFixed(1).replace('.',kata(',','.'))+' kg';
// o: cat, simpan(), layar(nama), beranda(), bintang()
export function buatToko(o){const{cat}=o,$=i=>document.getElementById(i),buat=(tag,sifat={})=>Object.assign(document.createElement(tag),sifat);
 cat.toko=rapikan(cat.toko);cat.kitin=Number.isFinite(cat.kitin)?cat.kitin:0;
 document.head.append(buat('style',{textContent:GAYA}));
 const tuj=buat('p',{id:'tujuan'}),tbl=buat('button',{id:'buka-gudang',type:'button',textContent:kata('Gudang','Armory')});$('mulai').before(tuj);document.querySelector('#rumah .aksi').prepend(tbl);
 document.querySelector('.panel dl')?.append(buat('dt',{textContent:kata('1 sampai 4','1 to 4')}),buat('dd',{textContent:kata('pakai barang dari tas','use items from your bag')}));
 const G=buat('section',{id:'gudang',hidden:true});$('menu').append(G);
 const ht=buat('p',{id:'h-tujuan'}),tw=buat('div',{id:'h-tawar',hidden:true});$('hDapat').after(ht);$('hKet').after(tw);const hg=buat('button',{id:'h-gudang',type:'button',textContent:kata('Gudang','Armory')});$('hUtama').after(hg);hg.onclick=()=>{$('pulang2').click();buka()};
 let kabar='',lvTawar=0,rak='senapan';
 const isiBarang=b=>{const t=cat.toko,k=b.tetap?t.milik[b.id]:t.stok[b.id]>0,habis=b.tetap&&t.milik[b.id];
  return`<div class="gd-brg"><div><b>${b.nama}</b><p>${b.ket}</p><small>${kg(b.kg)}${b.tombol?kata(` · tombol ${b.tombol}`,` · key ${b.tombol}`):''}${!(b.tetap&&t.milik[b.id])&&cat.kitin<b.harga?kata(` · kurang ${b.harga-cat.kitin} kitin`,` · ${b.harga-cat.kitin} more chitin`):''}</small></div>`
  +(b.tetap?(k?`<div class="gd-jml"><button type="button" id="gd-t-${b.id}" data-a="${t.pasang[b.id]?'kurang':'tambah'}" data-id="${b.id}" style="width:auto;padding:0 14px">${t.pasang[b.id]?kata('Lepas','Remove'):kata('Pasang','Fit')}</button></div>`:'<div></div>')
   :`<div class="gd-jml"${k?'':' style="visibility:hidden"'}><button type="button" id="gd-k-${b.id}" data-a="kurang" data-id="${b.id}" aria-label="${kata('Keluarkan','Unpack')} ${b.nama}" ${t.bawa[b.id]?'':'disabled'}>−</button><span><b>${t.bawa[b.id]}${kata('</b>di tas<br>','</b>packed<br>')}${t.stok[b.id]-t.bawa[b.id]}${kata(' di gudang</span>',' stored</span>')}<button type="button" id="gd-t-${b.id}" data-a="tambah" data-id="${b.id}" aria-label="${kata('Masukkan','Pack')} ${b.nama}" ${t.bawa[b.id]<Math.min(b.tas,t.stok[b.id])?'':'disabled'}>+</button></div>`)
  +`<button type="button" class="gd-beli" id="gd-b-${b.id}" data-a="beli" data-id="${b.id}" aria-label="${kata('Beli ','Buy ')}${b.nama}, ${b.harga} ${kata('kitin','chitin')}" ${habis||cat.kitin<b.harga?'disabled':''}>${habis?kata('Dimiliki','Owned'):kata(`${b.harga} kitin`,`${b.harga} chitin`)}</button></div>`};
 const isiSenapan=s=>{const t=cat.toko,ada=!s.harga||t.senjata[s.id],kini=t.senapan===s.id;const foto=o.potret?.(s.id);return`<article class="${kini?'pakai':''}"><div>${foto?`<img src="${foto}" alt="">`:''}<b>${s.nama}</b><p>${s.ket}</p></div><small>${s.magasin}${kata(' peluru · jeda ',' rounds · delay ')}${selang(s).toFixed(1).replace('.',kata(',','.'))}${kata(' dtk · ',' s · ')}${kg(s.kg)}</small><button type="button" class="${ada?'':'gd-beli'}" id="gd-s-${s.id}" data-a="${ada?'senapan':'beliSenapan'}" data-id="${s.id}" ${kini||!ada&&cat.kitin<s.harga?'disabled':''}>${kini?kata('Dipakai','In use'):ada?kata('Pakai','Use'):kata(`${angka(s.harga)} kitin`,`${angka(s.harga)} chitin`)}</button></article>`};
 const isiSampel=s=>{const on=terpasang(cat).includes(s),penuh=terpasang(cat).length>=jatah(cat);return`<div class="gd-brg"><div><b>${s.nama}</b><p>${s.ket}</p></div><div></div><button type="button" class="${on?'':'gd-beli'}" id="gd-r-${s.id}" data-a="sampel" data-id="${s.id}" aria-pressed="${on}" ${!on&&penuh?'disabled':''}>${on?kata('Lepas','Remove'):kata('Pilih','Choose')}</button></div>`};
 function gambar(){const f=document.activeElement?.id,w=beban(cat.toko),SENAPAN_KG=cariSenapan(cat.toko.senapan).kg;
  G.innerHTML=`<div class="gd-atas">${kata('<h2>Gudang</h2>','<h2>Armory</h2>')}<p class="gd-kitin">${angka(cat.kitin)}${kata(' kitin</p>',' chitin</p>')}<div class="gd-beban"${kata('>Beban ','>Weight ')}${kg(w)} ${kata('dari','of')} ${kg(BATAS_KG)}${kata(', termasuk senapan ',', including the rifle at ')}${kg(SENAPAN_KG)}<div><i class="senapan" style="width:${SENAPAN_KG/BATAS_KG*100}%"></i><i style="width:${w/BATAS_KG*100}%"></i></div></div></div>
  <div class="gd-tab" role="group" aria-label="Rak">${[['senapan',kata('Senapan','Rifles')],['barang',kata('Barang sekali pakai','Single-use items')],['sampel',kata('Sampel Ratu','Queen Samples')]].map(([i,n])=>`<button type="button" id="gd-rak-${i}" data-rak="${i}" aria-pressed="${rak===i}">${n}</button>`).join("")}</div>
  ${rak==="senapan"?`<section><div class="gd-sen">${SENAPAN.map(isiSenapan).join('')}</div></section><section>${kata('<h3>Peningkatan permanen</h3>','<h3>Permanent upgrades</h3>')}<div class="gd-kolom">${BARANG.filter(b=>b.tetap).map(isiBarang).join('')}</div></section>`
  :rak==='sampel'?`<section><p style="margin-bottom:12px"><b>${kata(`Sampel terpakai ${terpasang(cat).length} dari ${jatah(cat)}.`,`Samples used: ${terpasang(cat).length} of ${jatah(cat)}.`)}</b> ${kata('Tiap Ratu yang tumbang (misi 5, 10, 15) memberi satu. Tanpa biaya dan boleh ditukar.','Each Queen you kill (missions 5, 10, 15) gives one. Free, and you can swap anytime.')}</p><div class="gd-kolom">${SAMPEL.map(isiSampel).join('')}</div></section>`
  :`<section><div class="gd-kolom">${BARANG.filter(b=>!b.tetap).map(isiBarang).join('')}</div><p style="margin-top:12px">${kata('Barang di tas ikut ke misi. Tekan tombol angkanya untuk memakai. Yang tidak terpakai tetap milikmu.','Items in your bag come with you. Press their number key to use them. Anything unused stays yours.')}</p>${cat.toko.gratis?kata('<p><b>Satu ranjau gratis menunggu di pos.</b> Tidak menambah beban.</p>','<p><b>A free mine is waiting at your post.</b> It adds no weight.</p>'):''}</section>`}
  <div class="gd-kaki"><button type="button" class="utama" id="gd-tutup"${kata('>Selesai<','>Done<')}/button><p id="gd-kabar" aria-live="polite">${kabar}</p></div>`;
  if(f){const e=$(f);(e&&!e.disabled?e:f.startsWith('gd-')?$('gd-tutup'):null)?.focus()}}
 const buka=()=>{kabar='';o.layar('gudang');G.hidden=false;gambar();$('gd-tutup').focus()},tutup=()=>{G.hidden=true;o.beranda();o.layar('rumah');tbl.focus()};
 tbl.onclick=buka;
 G.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||b.dataset.a?.startsWith('beli')&&e.detail>1)return;if(b.id==='gd-tutup'){tutup();return}if(b.dataset.rak){rak=b.dataset.rak;kabar='';gambar();return}const r={beli,beliSenapan,senapan:pakaiSenapan,sampel:pilihSampel,tambah:masukkan,kurang:keluarkan}[b.dataset.a]?.(cat,b.dataset.id);if(!r)return;if(r.ok)o.simpan();kabar=r.teks;gambar()};
 addEventListener('keydown',e=>{if(e.code==='Escape'&&!G.hidden){e.preventDefault();tutup()}});
 tw.onclick=e=>{const b=e.target.closest('button');if(!b)return;const mau=b.id==='h-tawar-ya';jawabTawaran(cat,lvTawar,mau);o.simpan();tw.innerHTML=mau?kata('<p>Ranjau siap. Tekan 2 di misi berikutnya untuk melemparnya.</p>','<p>Mine ready. Press 2 in the next mission to throw it.</p>'):'';tw.hidden=!mau;$('hUtama').focus()};
 return{
  beranda(){tuj.textContent=tujuan(cat,o.bintang,o.hampir)},
  // dipanggil sekali sesudah kitin hasil misi masuk ke catatan
  selesai(n,menang){const tawar=catatHasil(cat,n,menang);o.simpan();lvTawar=n;ht.textContent=tujuan(cat,o.bintang,o.hampir);tw.hidden=!tawar;tw.innerHTML=tawar?kata('<p>Misi ini berat. Mau satu ranjau gratis untuk percobaan berikutnya?</p><div class="baris"><button type="button" id="h-tawar-ya">Ambil ranjau</button><button type="button" id="h-tawar-tidak">Tidak, terima kasih</button></div>','<p>This mission is tough. Want a free mine for your next try?</p><div class="baris"><button type="button" id="h-tawar-ya">Take the mine</button><button type="button" id="h-tawar-tidak">No, thanks</button></div>'):''}}}
