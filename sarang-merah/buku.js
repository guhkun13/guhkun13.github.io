import{kata}from'./bahasa.js?v=cfbfb428';
// Buku musuh. Halaman terbuka saat musuhnya muncul di misi; titik lemah baru tertulis sesudah pemain mengenainya sendiri.
// Bagian atas murni logika tanpa three.js dan tanpa halaman.
// [id, misi pertama (indeks), nama, keterangan, titik lemah]
export const MUSUH=[
 ['pelari',0,kata('Pelari','Runner'),kata('Cepat dan zig-zag, datang bergerombol.','Fast, zigzagging, comes in swarms.'),kata('Kepala. Tembakan badan juga merobohkan, tetapi kitin headshot lebih besar.','Head. A body shot also kills, but a headshot pays more chitin.')],
 ['perisai',1,kata('Perisai','Shieldback'),kata('Pelat punggungnya memantulkan peluru. Gigitannya paling merusak kargo.','Its back plate deflects bullets. Its bite hurts cargo the most.'),kata('Kepala, atau perut saat ia berdiri.','Head, or the belly when it stands up.')],
 ['peludah',3,kata('Peludah','Spitter'),kata('Berhenti jauh dan menyemburkan asam ke posmu. Pindah pos untuk menghindar.','Stops far away and spits acid at your post. Change post to dodge.'),kata('Kantong asam di punggung. Ledakannya merobohkan kecoa di dekatnya.','The acid sac on its back. The blast kills roaches nearby.')],
 ['pemanggil',4,kata('Pemanggil','Caller'),kata('Bersembunyi jauh. Saat durinya menyala, ia memanggil Pelari tambahan.','Hides far away. When its spines glow, it calls more Runners.'),kata('Kepala. Robohkan sebelum durinya menyala.','Head. Kill it before its spines glow.')],
 ['ratu',4,kata('Ratu muda','Young Queen'),kata('Bos pertama. Mendekat pelan sambil menetaskan Pelari.','The first boss. Creeps closer while hatching Runners.'),kata('Telur yang menyala, lalu perut, lalu kepala.','The glowing eggs, then the belly, then the head.')],
 ['penerbang',5,kata('Penerbang','Flyer'),kata('Bertengger di tebing, meluncur, lalu menukik. Pindah pos saat peringatan merah.','Perches on cliffs, glides, then dives. Change post on the red warning.'),kata('Pangkal sayap: ia jatuh dan tinggal merayap.','The wing base: it falls and can only crawl.')],
 ['ratutebing',9,kata('Ratu tebing','Cliff Queen'),kata('Menempel di dinding ngarai, menyembur asam, dan melompat tiap satu bagian hancur.','Clings to the canyon wall, spits acid and leaps each time a part breaks.'),kata('Bagian yang menyala: telur, perut, lalu kepala.','The glowing part: eggs, belly, then head.')],
 ['ratumerah',14,kata('Ratu Merah','Red Queen'),kata('Induk seluruh sarang. Menyembur asam, menjerit memanggil bala, dan makin cepat tiap satu bagian hancur.','Mother of the whole nest. Spits acid, shrieks for help, and speeds up each time a part breaks.'),kata('Telur yang menyala, lalu perut, lalu kepala.','The glowing eggs, then the belly, then the head.')]];
const ID=MUSUH.map(m=>m[0]),ISI={p:'pelari',s:'perisai',l:'peludah',m:'pemanggil',r:'ratu',t:'penerbang'};
export const idMusuh=(jenis,tebing,merah)=>jenis==='ratu'?merah?'ratumerah':tebing?'ratutebing':jenis:jenis;
export function rapikan(b){const h={lihat:{},bunuh:{},lemah:{}};for(const i of ID){if(b?.lihat?.[i])h.lihat[i]=true;if(b?.lemah?.[i])h.lemah[i]=true;const n=Math.floor(+b?.bunuh?.[i]);if(n>0)h.bunuh[i]=n}return h}
// Simpanan lama: misi yang sudah dimenangkan berarti musuhnya sudah ditemui, dan bintang tertentu membuktikan titik lemahnya.
export function isiLama(b,cat,level){level.forEach((L,n)=>{if(!cat.bintang?.[n]?.[0])return;for(const s of L.serbuan)for(const k in ISI)if(s[k])b.lihat[idMusuh(ISI[k],L.tebing,L.merah)]=true});
 const bt=(n,k)=>cat.bintang?.[n]?.[k];if(cat.hs>0&&b.lihat.pelari)b.lemah.pelari=true;if(bt(1,2))b.lemah.perisai=true;if(bt(3,2))b.lemah.peludah=true;if(bt(4,0))b.lemah.ratu=true;if(bt(5,2))b.lemah.penerbang=true;if(bt(9,0))b.lemah.ratutebing=true;if(bt(14,0))b.lemah.ratumerah=true}
// Titik lemah yang terbukti dari satu tembakan: id musuh, zona kena, hasil kena() dari musuh.js
export function terbukti(id,zona,e){if(id.startsWith('ratu'))return!!e.telur;if(id==='penerbang')return!!e.jatuh;if(id==='peludah')return!!e.ledak;if(!e.mati)return false;if(id==='perisai')return['kepala','perut','jantung'].includes(zona);return zona==='kepala'}

/* ---------- Layar ---------- */
const GAYA=`
#rumah .aksi{grid-template-columns:auto auto}#rumah .aksi>#buka-prestasi,#rumah .aksi>details{grid-column:auto}#rumah .aksi>#buka-buku{grid-column:auto;background:#f7d3b0b0;color:var(--tinta)}#buka-buku.baru::after{content:"";display:inline-block;width:9px;height:9px;border-radius:50%;background:#c22a0c;margin-left:8px;vertical-align:1px}
#buku{min-height:100%;padding:clamp(14px,3vh,44px) clamp(18px,4vw,64px);background:#270e08f2;display:grid;align-content:start;gap:18px}
.bk-atas{display:flex;flex-wrap:wrap;gap:12px 32px;align-items:center}.bk-atas h2{font-size:clamp(40px,7vh,72px)}.bk-atas button{margin-left:auto;font-size:18px;min-height:48px;padding:0 28px}
#buku ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}#buku li{background:#ffffff12;padding:10px 14px 14px;display:grid;gap:6px;align-content:start}
#buku img,#buku .kosong{width:100%;aspect-ratio:3/2;object-fit:cover;background:#4a2014}#buku .kosong{display:grid;place-items:center;font:800 64px/1 "Saira Condensed",sans-serif;opacity:.5}#buku img.gelap{filter:brightness(0)}
#buku h3{margin:0;font-size:21px}#buku p{font-size:14px;line-height:1.35}#buku .lemah{border-left:3px solid var(--asam);padding-left:8px}#buku .lemah.belum{border-color:#ffffff40;opacity:.75}#buku small{font-weight:700;opacity:.85}`;
// o: cat, level, simpan(), layar(nama), beranda(), potret(id) -> alamat gambar
export function buatBuku(o){const{cat}=o,$=i=>document.getElementById(i),buat=(tag,sifat={})=>Object.assign(document.createElement(tag),sifat);
 const b=cat.buku=rapikan(cat.buku);isiLama(b,cat,o.level);
 document.head.append(buat('style',{textContent:GAYA}));
 const tbl=buat('button',{id:'buka-buku',type:'button',textContent:kata('Buku musuh','Bestiary')}),S=buat('section',{id:'buku',hidden:true});$('buka-prestasi').after(tbl);$('menu').append(S);
 function gambar(){const n=MUSUH.filter(m=>b.lemah[m[0]]).length;
  S.innerHTML=`<div class="bk-atas"><h2>${kata('Buku musuh','Bestiary')}</h2><p><b>${kata(`${n} dari ${MUSUH.length} titik lemah ditemukan`,`${n} of ${MUSUH.length} weak points found`)}</b></p><button type="button" class="utama" id="bk-tutup">${kata('Kembali','Back')}</button></div><ul>`
   +MUSUH.map(([id,misi,nama,ket,lemah])=>{const ada=b.lihat[id];return`<li id="bk-${id}">${ada?`<img alt="${nama}" src="${o.potret(id)}">`:'<div class="kosong">?</div>'}<h3>${ada?nama:'???'}</h3>${ada?`<p>${ket}</p><p class="lemah${b.lemah[id]?'':' belum'}">${b.lemah[id]?`<b>${kata('Titik lemah','Weak point')}:</b> ${lemah}`:kata('Titik lemah: belum kamu temukan.','Weak point: you have not found it yet.')}</p><small>${kata('Dibasmi','Killed')}: ${b.bunuh[id]||0}</small>`:`<p>${kata(`Belum ditemui. Muncul mulai misi ${misi+1}.`,`Not met yet. Appears from mission ${misi+1}.`)}</p>`}</li>`}).join('')+'</ul>'}
 const tutup=()=>{S.hidden=true;S.innerHTML='';o.beranda();o.layar('rumah');tbl.focus()};
 tbl.onclick=()=>{tbl.classList.remove('baru');o.layar('buku');S.hidden=false;gambar();$('menu').scrollTop=0;$('bk-tutup').focus()};
 S.onclick=e=>{if(e.target.closest('#bk-tutup'))tutup()};
 addEventListener('keydown',e=>{if(e.code==='Escape'&&!S.hidden){e.preventDefault();tutup()}});
 return{
  lihat(id){if(!b.lihat[id]){b.lihat[id]=true;o.simpan()}},
  bunuh(id){b.lihat[id]=true;b.bunuh[id]=(b.bunuh[id]||0)+1},
  // true bila titik lemah ini baru saja ditemukan
  lemah(id){if(b.lemah[id])return false;b.lemah[id]=true;tbl.classList.add('baru');o.simpan();return true},
  nama:id=>MUSUH.find(m=>m[0]===id)?.[2]||''}}
