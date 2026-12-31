import{kata}from'./bahasa.js?v=f21e91e2';
// Menu Prestasi. Bagian atas murni logika tanpa three.js dan tanpa halaman, supaya bisa diuji sendiri.
import{SENAPAN}from'./senapan.js?v=f21e91e2';import{LEVEL}from'./misi.js?v=f21e91e2';
const bintang=c=>LEVEL.reduce((a,_,n)=>a+[0,1,2].filter(k=>c.bintang?.[n]?.[k]).length,0),punya=c=>SENAPAN.filter(s=>s.harga&&c.toko?.senjata?.[s.id]).length,rek=k=>c=>c.prestasi.rek[k];
// [id, nama, syarat, target, hadiah kitin, nilai sekarang]. Target dan hadiah boleh disetel; id jangan diubah karena tersimpan di catatan pemain.
export const PRESTASI=[
['pertama',kata('Darah pertama','First blood'),kata('Basmi kecoa pertamamu','Kill your first roach'),1,25,c=>c.bunuh],
['bunuh100',kata('Pembasmi','Exterminator'),kata('Basmi 100 kecoa','Kill 100 roaches'),100,75,c=>c.bunuh],
['bunuh500',kata('Wabah berbalik','The plague turns'),kata('Basmi 500 kecoa','Kill 500 roaches'),500,200,c=>c.bunuh],
['hs25',kata('Tepat di kepala','Right in the head'),kata('25 headshot','25 headshots'),25,50,c=>c.hs],
['hs150',kata('Tanpa ampun','No mercy'),kata('150 headshot','150 headshots'),150,150,c=>c.hs],
['jauh',kata('Ujung lembah','Far end of the valley'),kata('Kenai kecoa dari 350 m atau lebih','Hit a roach from 350 m or more'),350,75,c=>c.jauh,'m'],
['ratu',kata('Ratu tumbang','The Queen is down'),kata(`Tamatkan misi ${LEVEL[4].nama}`,`Complete the ${LEVEL[4].nama} mission`),1,150,c=>+!!c.bintang?.[4]?.[0]],
['ngarai',kata('Penguasa ngarai','Master of the canyon'),kata(`Tamatkan misi ${LEVEL[5].nama}`,`Complete the ${LEVEL[5].nama} mission`),1,150,c=>+!!c.bintang?.[5]?.[0]],
['bintang9',kata('Pengumpul bintang','Star collector'),kata('Raih 9 bintang','Earn 9 stars'),9,100,bintang],
['bintang',kata('Langit penuh','A full sky'),kata('Raih semua bintang','Earn every star'),LEVEL.length*3,300,bintang],
['senapan',kata('Senjata baru','New rifle'),kata('Beli satu senapan','Buy a rifle'),1,50,punya],
['rak',kata('Rak penuh','Full rack'),kata('Miliki semua senapan toko','Own every rifle in the shop'),SENAPAN.filter(s=>s.harga).length,200,punya],
['nyaris',kata('Nyaris','Close call'),kata('Menang dengan satu nyawa tersisa','Win with one life left'),1,75,rek('nyaris')],
['akurasi',kata('Tanpa sia-sia','Nothing wasted'),kata('Menang dengan akurasi 90%, minimal 10 tembakan','Win with 90% accuracy, at least 10 shots'),1,100,rek('akurasi')],
['runtun',kata('Tangan dingin','Steady hands'),kata('10 tembakan kena beruntun','10 hits in a row'),10,75,rek('runtun')],
['berani',kata('Adu nyali','Test of nerve'),kata('Robohkan 3 kecoa dari 50 m atau kurang dalam satu misi','Shoot down 3 roaches within 50 m in one mission'),3,75,rek('berani')],
['hindar',kata('Lolos tipis','Narrow escape'),kata('Hindari 3 tukikan Penerbang dalam satu misi','Dodge 3 Flyer dives in one mission'),3,75,rek('hindar')],
['ledak',kata('Reaksi berantai','Chain reaction'),kata('Robohkan 10 kecoa dengan ledakan kantong asam','Kill 10 roaches with acid sac blasts'),10,75,rek('ledak')]];
export const PANGKAT=[[kata('Rekrut','Recruit'),0],[kata('Penjaga','Guard'),4],[kata('Pemburu','Hunter'),8],[kata('Penembak jitu','Sharpshooter'),13],[kata('Legenda','Legend'),18]];
const REK=['nyaris','akurasi','runtun','berani','hindar','ledak'];
export function rapikan(p){p=p&&typeof p==='object'?p:{};const h={buka:{},rek:{}};for(const k in p.buka||{})if(p.buka[k]===true)h.buka[k]=true;for(const k of REK){const v=p.rek?.[k];h.rek[k]=Number.isFinite(v)&&v>0?Math.floor(v):0}return h}
export const nilai=(c,a)=>Math.min(a[3],Math.max(0,Math.floor(+a[5](c))||0));
export const jumlah=c=>PRESTASI.filter(a=>c.prestasi.buka[a[0]]).length;
export const pangkat=n=>PANGKAT.filter(p=>n>=p[1]).pop();
// Membuka semua yang syaratnya terpenuhi. Hadiah hanya masuk saat tandanya baru dipasang, jadi tidak bisa dua kali.
export function periksa(c){const baru=[];for(const a of PRESTASI)if(!c.prestasi.buka[a[0]]&&nilai(c,a)>=a[3]){c.prestasi.buka[a[0]]=true;c.kitin+=a[4];baru.push(a)}return baru}
// Catatan satu misi (st) ke rekor. lama menyimpan ledakan yang sudah dihitung supaya tidak terhitung dua kali.
export function rekam(c,st,runtun,lama){const r=c.prestasi.rek;if(lama.st!==st){lama.st=st;lama.ledak=0}r.ledak+=st.ledak-lama.ledak;lama.ledak=st.ledak;r.runtun=Math.max(r.runtun,runtun);r.berani=Math.max(r.berani,st.berani);r.hindar=Math.max(r.hindar,st.hindar)}
export function menang(c,st,nyawa){const r=c.prestasi.rek;if(nyawa===1)r.nyaris=1;if(st.tembak>=10&&st.kena/st.tembak>=.9)r.akurasi=1}
// Prestasi yang hampir selesai (80% atau lebih), untuk baris tujuan di beranda.
export function hampir(c){const a=PRESTASI.filter(a=>a[3]>2&&!c.prestasi.buka[a[0]]&&nilai(c,a)/a[3]>=.8).sort((a,b)=>nilai(c,b)/b[3]-nilai(c,a)/a[3])[0];return a?kata(`Hampir dapat prestasi ${a[1]}: ${maju(c,a)}.`,`Almost there, ${a[1]}: ${maju(c,a)}.`):''}
const maju=(c,a)=>kata(`${nilai(c,a)} dari ${a[3]}`,`${nilai(c,a)} of ${a[3]}`)+(a[6]?' '+a[6]:'');

/* ---------- Layar dan pemberitahuan ---------- */
const GAYA=`
#rumah .aksi{grid-template-columns:auto auto auto}#rumah .aksi>#buka-prestasi{grid-column:auto;background:#f7d3b0b0;color:var(--tinta)}#buka-prestasi.baru::after{content:"";display:inline-block;width:9px;height:9px;border-radius:50%;background:#c22a0c;margin-left:8px;vertical-align:1px}@media(max-width:1100px){#rumah .aksi button:not(.utama),#rumah .aksi summary{padding-inline:12px;font-size:16px}}@media(max-width:520px){#rumah .aksi{grid-template-columns:auto auto}}
#prestasi{min-height:100%;padding:clamp(14px,3vh,44px) clamp(18px,4vw,64px);background:#270e08ee;display:grid;align-content:start;gap:16px}
.pr-atas{display:flex;flex-wrap:wrap;gap:8px 32px;align-items:center;position:sticky;top:0;padding:10px 0;background:#270e08;z-index:1}.pr-atas h2{font-size:clamp(40px,7vh,72px)}.pr-atas p b{display:block;font-size:20px;color:var(--asam)}.pr-atas .utama{margin-left:auto;font-size:18px;min-height:48px;padding:0 28px}
.pr-tab{display:flex;gap:8px}.pr-tab button{background:#ffffff24}.pr-tab button[aria-pressed=true]{background:var(--tulang);color:var(--tinta)}
.pr-daftar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pr-daftar li{background:#ffffff14;padding:10px 14px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-content:start}.pr-daftar b{font-size:18px;line-height:1.25}.pr-daftar p{grid-column:1/-1;font-size:15px;line-height:1.35}.pr-daftar .kt{font-variant-numeric:tabular-nums}.pr-daftar .ok{background:var(--asam);color:var(--tinta)}.pr-daftar small{grid-column:1/-1;font-size:14px;font-variant-numeric:tabular-nums}.pr-daftar small i{display:block;height:6px;background:#ffffff24;margin:5px 0 3px}.pr-daftar small i::before{content:"";display:block;height:100%;width:var(--m);background:var(--asam)}
#kabarPr{position:fixed;right:24px;top:62px;max-width:min(300px,34vw);background:var(--asam);color:var(--tinta);padding:8px 16px;font-size:15px;line-height:1.3;pointer-events:none;z-index:3;opacity:0;transform:translateX(24px);transition:opacity .2s,transform .2s}#kabarPr.on{opacity:1;transform:none}#kabarPr b{display:block;font-size:18px}.sinema #kabarPr{opacity:0}
#h-prestasi{color:var(--asam);font-weight:700}#h-prestasi:empty{display:none}
@media(max-width:1000px){.pr-daftar{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:620px){.pr-daftar{grid-template-columns:minmax(0,1fr)}}`;
// o: cat, simpan(), layar(nama), beranda(), bunyi()
export function buatPrestasi(o){const{cat}=o,$=i=>document.getElementById(i),buat=(tag,sifat={})=>Object.assign(document.createElement(tag),sifat);cat.prestasi=rapikan(cat.prestasi);
 document.head.append(buat('style',{textContent:GAYA}));
 const tbl=buat('button',{id:'buka-prestasi',type:'button'}),P=buat('section',{id:'prestasi',hidden:true}),kb=buat('div',{id:'kabarPr'}),hp=buat('p',{id:'h-prestasi'});kb.setAttribute('role','status');
 $('buka-gudang').after(tbl);$('menu').append(P);document.body.append(kb);$('hDapat').after(hp);
 const lama={};let antre=[],sesi=[],t=0,saring='semua';
 const umum=(b,awal)=>{if(!b.length)return;o.simpan();sesi.push(...b);tbl.classList.add('baru');
  // banyak sekaligus (catatan pemain lama): satu ringkasan, bukan rentetan
  if(b.length>2)antre.push([kata(`${b.length} prestasi terbuka`,`${b.length} achievements unlocked`),(awal?kata('Dari catatan lamamu. ','From your past record. '):'')+`+${b.reduce((a,x)=>a+x[4],0)} ${kata('kitin','chitin')}`]);else for(const a of b)antre.push([a[1],`${kata('Prestasi terbuka','Achievement unlocked')}. +${a[4]} ${kata('kitin','chitin')}`])};
 const cekSemua=awal=>umum(periksa(cat),awal);
 function gambar(){const n=jumlah(cat),lanjut=PANGKAT.find(p=>p[1]>n);
  P.innerHTML=`<div class="pr-atas"><h2>${kata('Prestasi','Achievements')}</h2><p><b>${kata('Pangkat','Rank')}: ${pangkat(n)[0]}</b>${kata(`${n} dari ${PRESTASI.length} terbuka`,`${n} of ${PRESTASI.length} unlocked`)}${lanjut?kata(`, ${lanjut[1]-n} lagi menjadi ${lanjut[0]}`,`, ${lanjut[1]-n} more to reach ${lanjut[0]}`):''}</p><button type="button" class="utama" id="pr-tutup">${kata('Kembali','Back')}</button></div>
  <div class="pr-tab" role="group" aria-label="${kata('Saring prestasi','Filter achievements')}">${[['semua',kata('Semua','All')],['sudah',kata('Terbuka','Unlocked')],['belum',kata('Belum','Locked')]].map(([k,x])=>`<button type="button" id="pr-${k}" data-s="${k}" aria-pressed="${k===saring}">${x}</button>`).join('')}</div>
  <ul class="pr-daftar">${PRESTASI.filter(a=>saring==='semua'||!!cat.prestasi.buka[a[0]]===(saring==='sudah')).map(a=>{const ok=cat.prestasi.buka[a[0]];return`<li class="${ok?'ok':''}"><b>${a[1]}</b><span class="kt">${ok?kata('Terbuka','Unlocked'):`+${a[4]} ${kata('kitin','chitin')}`}</span><p>${a[2]}</p>${!ok&&a[3]>1?`<small><i style="--m:${nilai(cat,a)/a[3]*100}%"></i>${maju(cat,a)}</small>`:''}</li>`}).join('')||`<li><p>${saring==='sudah'?kata('Belum ada. Basmi satu kecoa untuk memulai.','None yet. Kill one roach to begin.'):kata('Semua sudah terbuka.','Everything is unlocked.')}</p></li>`}</ul>`}
 const tutup=()=>{P.hidden=true;o.beranda();o.layar('rumah');tbl.focus()};
 tbl.onclick=()=>{tbl.classList.remove('baru');saring='semua';o.layar('prestasi');P.hidden=false;gambar();$('menu').scrollTop=0;$('pr-tutup').focus()};
 P.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='pr-tutup')tutup();else{saring=b.dataset.s;gambar();$('pr-'+saring).focus()}};
 addEventListener('keydown',e=>{if(e.code==='Escape'&&!P.hidden){e.preventDefault();tutup()}});
 return{hampir:()=>hampir(cat),pangkat:()=>pangkat(jumlah(cat))[0],
  // sebelum beranda digambar: hadiah dari catatan lama atau belanja ikut tampil di jumlah kitin
  beranda(){cekSemua(true);tbl.textContent=`${kata('Prestasi','Achievements')} ${jumlah(cat)}/${PRESTASI.length}`},
  mulai(){sesi=[];antre=[];t=0;kb.classList.remove('on')},
  // tiap langkah permainan
  main(st,runtun){rekam(cat,st,runtun,lama);cekSemua()},
  // sesudah bintang misi dicatat, sebelum layar hasil: yang terbuka di misi ini diulang di sana
  selesai(m,st,runtun,nyawa){rekam(cat,st,runtun,lama);if(m)menang(cat,st,nyawa);cekSemua();antre=[];t=0;kb.classList.remove('on');hp.textContent=sesi.length?`${kata('Prestasi terbuka','Achievements unlocked')}: ${sesi.map(a=>`${a[1]} (+${a[4]})`).join(', ')}`:'';sesi=[]},
  // tiap gambar: pemberitahuan bergiliran, menunggu kamera peluru selesai
  kabar(dt,tahan){if(tahan)return;if(t>0){t-=dt;if(t<=.3)kb.classList.remove('on');return}const k=antre.shift();if(!k)return;kb.replaceChildren(buat('b',{textContent:k[0]}),k[1]);kb.classList.add('on');t=3.5;o.bunyi()}}}
