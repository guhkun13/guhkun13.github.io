/* Panel bersama semua game horor: layar penuh, jeda, pengaturan, game berikutnya, rekaman suara.
   JANGAN diubah di situs. Sumber: handoff/games/horor/panel.js, dibangun oleh bangun.py */
(()=>{const $=i=>document.getElementById(i),R=document.documentElement,EN=R.lang==='en',t=(i,e)=>EN?e:i,DAFTAR=[{"id": "mati-lampu", "seri": "mati-lampu", "nama": {"id": "Mati Lampu", "en": "Blackout"}, "ringkas": true, "latar": [["hujan", 0.28], ["angin", 0.05]]}, {"id": "mati-lampu-2", "seri": "mati-lampu", "nama": {"id": "Mati Lampu 2: Lantai Sembilan", "en": "Blackout 2: The Ninth Floor"}, "ringkas": true, "latar": [["hujan", 0.28], ["angin", 0.05]]}, {"id": "mati-lampu-3", "seri": "mati-lampu", "nama": {"id": "Mati Lampu 3: Hitungan Terakhir", "en": "Blackout 3: The Final Count"}, "ringkas": true, "latar": [["hujan", 0.28], ["angin", 0.05]]}, {"id": "jangan-padam", "seri": "jangan-padam", "nama": {"id": "Jangan Padam", "en": "Don't Let It Go Out"}, "ringkas": false, "latar": []}, {"id": "jangan-padam-2", "seri": "jangan-padam", "nama": {"id": "Jangan Padam 2: Tujuh Obor", "en": "Don't Let It Go Out 2: Seven Torches"}, "ringkas": false, "latar": []}, {"id": "jangan-padam-3", "seri": "jangan-padam", "nama": {"id": "Jangan Padam 3: Yang Terakhir Pulang", "en": "Don't Let It Go Out 3: The Last One Home"}, "ringkas": false, "latar": []}, {"id": "jangan-padam-4", "seri": "jangan-padam", "nama": {"id": "Jangan Padam 4: Giliran Mbok Nah", "en": "Don't Let It Go Out 4: Mbok Nah's Turn"}, "ringkas": false, "latar": [], "tanpaEn": true}],AKAR=new URL('..',document.currentScript.src).href;
const ruas=location.pathname.split('/'),ini=DAFTAR.findIndex(g=>ruas.includes(g.id)),game=DAFTAR[ini]||{id:'',nama:{}},hp=matchMedia('(pointer:coarse)').matches,alamat=id=>AKAR+id+(EN&&!(DAFTAR.find(g=>g.id===id)||{}).tanpaEn?'/en/':'/');
const A={peka:1,vol:1,terang:1,ringkas:game.ringkas?1:0};try{const s=JSON.parse(localStorage.getItem('horor_atur')||'{}');for(const k of['peka','vol','terang'])if(s[k]>=0&&s[k]<=3)A[k]=s[k];if('ringkas_'+game.seri in s)A.ringkas=s['ringkas_'+game.seri]?1:0}catch{}
const simpan=()=>{try{const s=JSON.parse(localStorage.getItem('horor_atur')||'{}');Object.assign(s,{peka:A.peka,vol:A.vol,terang:A.terang,['ringkas_'+game.seri]:A.ringkas});localStorage.setItem('horor_atur',JSON.stringify(s))}catch{}};
const gaya=document.createElement('style');gaya.textContent=`
html.bermain{overflow:hidden;overscroll-behavior:none}html.bermain #game{position:fixed;inset:0;height:100%;z-index:9}html.bermain body>*:not(main):not(script),html.bermain main>:not(#game){visibility:hidden}
#pad #suara,#pad #penuh{display:none}
#tugas{transition:opacity .5s}html.sepi #tugas{opacity:0}
@media not (pointer:coarse){html.bermain.ringkas #pad{display:none}}
html.bermain #view:has(#ov:not([hidden]))+#pad{visibility:hidden}
.atur{display:grid;grid-template-columns:auto minmax(120px,1fr);gap:6px 18px;align-items:center;text-align:left;max-width:420px;margin:18px auto}.atur input[type=range]{width:100%;height:44px;margin:0;accent-color:var(--api,var(--sen))}.atur label{white-space:nowrap}
.atur label.cek{grid-column:1/-1;display:flex;gap:12px;align-items:center;min-height:44px;white-space:normal;cursor:pointer}.atur input[type=checkbox]{width:22px;height:22px;accent-color:var(--api,var(--sen))}
.pindah{display:flex;flex-wrap:wrap;gap:4px 22px;justify-content:center;margin-top:12px}.pindah a{color:inherit;padding:11px 4px}
#ov a.berikut{display:block;max-width:440px;margin:0 auto 14px;padding:13px 22px;border-radius:26px;background:var(--api,var(--sen));color:#1b1408;font-weight:700;font-size:19px;line-height:1.3;text-decoration:none}#ov a.berikut small{display:block;font-size:15px;font-weight:400}`;document.head.append(gaya);

/* ---------- rekaman suara, CC0 dari BigSoundBank ---------- */
let ac=null,keluar=null,mulaiMain=false;const BUNYI={kayu:5,tanah:5,derit:3,buka:0,tutup:0,korek:0,meong:0,senter:0},stok={},akhir={};
const muat=n=>fetch(AKAR+'horor/suara/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ac.decodeAudioData(b)).then(b=>stok[n]=b).catch(()=>{});
const Horor=window.Horor={get peka(){return A.peka},get vol(){return A.vol},
 // dipanggil sekali oleh game waktu audionya hidup. sintetis = penguat bunyi latar buatan, dikecilkan kalau rekaman sudah siap
 suara(konteks,master,sintetis){ac=konteks;keluar=master;keluar.gain.value=A.vol;for(const n in BUNYI)if(BUNYI[n])for(let i=1;i<=BUNYI[n];i++)muat(n+i);else muat(n);
  for(const[n,v]of game.latar||[])muat(n).then(()=>{if(!stok[n])return;const s=ac.createBufferSource(),g=ac.createGain(),w=ac.currentTime;s.buffer=stok[n];s.loop=true;s.loopStart=.05;s.loopEnd=s.buffer.duration-.15;g.gain.setValueAtTime(0,w);g.gain.linearRampToValueAtTime(v,w+3);s.connect(g).connect(keluar);s.start();if(sintetis)sintetis.gain.linearRampToValueAtTime(sintetis.gain.value*.3,w+3)})},
 // at = [dx,dz,yaw] dari pemain. Mengembalikan false kalau rekaman belum siap, supaya game memakai bunyi buatannya
 bunyi(n,v,at,laju=1){if(!ac)return false;let k=n;if(BUNYI[n]){let i;do i=1+Math.random()*BUNYI[n]|0;while(i===akhir[n]);akhir[n]=i;k=n+i}const b=stok[k];if(!b)return false;
  const s=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();if(at){const[x,z,y]=at,d=Math.hypot(x,z)||1;p.pan.value=Math.max(-1,Math.min(1,(x*Math.cos(y)-z*Math.sin(y))/d*.9));v*=Math.max(.2,1-d/16)}
  s.buffer=b;s.playbackRate.value=laju*(.94+Math.random()*.12);g.gain.value=v;s.connect(g).connect(p).connect(keluar);s.start();return true},
 siap(o){H=o;o.rd.dasar=o.rd.toneMappingExposure;terangkan();pasangMenu()},
 tamat(){R.classList.remove('sepi');tandai();const b0=$('b0');if(!b0)return;const g=DAFTAR[ini+1],d=document.createElement('div');
  d.innerHTML=g?`<a class="berikut" href="${alamat(g.id)}"><small>${t('Game berikutnya','Next game')}</small>${g.nama[EN?'en':'id']}</a>`:`<a class="berikut" href="${alamat('horor')}">${t('Lihat semua game horor','See all horror games')}</a>`;
  b0.before(d);b0.classList.remove('go');if(g)$('ov').firstChild.insertAdjacentHTML('beforeend',`<div class="pindah"><a href="${alamat('horor')}">${t('Semua game horor','All horror games')}</a></div>`);d.firstChild.focus({preventScroll:true})}};
const tandai=()=>{try{const s=JSON.parse(localStorage.getItem('horor_tamat')||'[]');if(!s.includes(game.id))localStorage.setItem('horor_tamat',JSON.stringify([...s,game.id]))}catch{}window.gcount&&gcount(game.id+'/tamat',true)};

/* ---------- jeda dan pengaturan ---------- */
let H=null;const terangkan=()=>{if(H)H.rd.toneMappingExposure=H.rd.dasar*A.terang},kelas=()=>R.classList.toggle('ringkas',!!A.ringkas);kelas();
const geser=(k,l,a,b)=>`<label for="atur-${k}">${l}</label><input type="range" id="atur-${k}" min="${a}" max="${b}" step=".05" value="${A[k]}">`;
const jeda=()=>{if(!H||!H.main())return;R.classList.remove('sepi');const penuh=!!document.fullscreenElement,bisa=!!$('game').requestFullscreen;
 H.doc(`<h2 style="margin-bottom:4px">${t('Jeda','Paused')}</h2><div class="atur">${geser('peka',hp?t('Kepekaan geser','Look sensitivity'):t('Kepekaan tetikus','Mouse sensitivity'),.3,2.5)}${geser('vol',t('Volume','Volume'),0,1.5)}${geser('terang',t('Kecerahan','Brightness'),.6,2)}<label class="cek"><input type="checkbox" id="atur-ringkas" ${A.ringkas?'checked':''}>${t('Sembunyikan petunjuk selagi lancar','Hide hints while things go well')}</label>${bisa?`<label class="cek"><input type="checkbox" id="atur-penuh" ${penuh?'checked':''}>${t('Layar penuh','Full screen')}</label>`:''}</div>`,[[t('Lanjut main','Resume'),()=>{sentuh()}]]);
 for(const k of['peka','vol','terang'])$('atur-'+k).oninput=e=>{A[k]=+e.target.value;simpan();if(k==='vol'&&keluar)keluar.gain.value=A.vol;if(k==='terang')terangkan()};
 $('atur-ringkas').onchange=e=>{A.ringkas=e.target.checked?1:0;simpan();kelas()};if(bisa)$('atur-penuh').onchange=e=>layar(e.target.checked);
 $('ov').firstChild.insertAdjacentHTML('beforeend',`<div class="pindah"><a href="./">${t('Ke layar awal','Back to title')}</a><a href="${alamat('horor')}">${t('Semua game horor','All horror games')}</a></div>`)};
const layar=v=>{if(v)$('game').requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
document.addEventListener('fullscreenchange',()=>{const c=$('atur-penuh');if(c)c.checked=!!document.fullscreenElement});
const pasangMenu=()=>{const m=document.createElement('button');m.id='menu';m.textContent='Menu';m.dataset.k='P';m.onclick=jeda;$('pad').append(m);
 const p=document.querySelector('.tombol');if(p){p.insertAdjacentHTML('beforeend',hp?'':`<span><kbd>P</kbd></span><div>${t('jeda dan pengaturan','pause and settings')}</div>`)}
 addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();if(k==='p'||k==='escape')jeda()});
 // Esc saat tetikus terkunci tidak sampai sebagai tombol, jadi lepasnya kunci itulah tanda jeda
 document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement)jeda()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){jeda();ac&&ac.suspend()}else ac&&ac.resume()});
 // begitu layar awal ditutup (walau langsung diganti surat pembuka), game memenuhi layar dan halaman tidak bisa digulir
 const buka=()=>{if(mulaiMain)return;mulaiMain=true;scrollTo(0,0);R.classList.add('bermain');if(hp)layar(true);window.gmulai&&gmulai();sentuh()};
 new MutationObserver(buka).observe($('ov'),{attributes:true,attributeFilter:['hidden']});
 // petunjuk ringkas: tugas tampil saat berganti, saat ada pelajaran atau bahaya, saat pemain diam, dan saat lama tidak maju
 let isiL='',ganti=0;setInterval(()=>{if(!mulaiMain)return;const w=performance.now(),isi=['tg','obj'].map(i=>$(i)?$(i).textContent:'').join('|');if(isi!==isiL){isiL=isi;ganti=w}
  const tampil=!A.ringkas||!H.main()||w-ganti<9000||w-ganti>75000||$('langkah')&&$('langkah').textContent||!tekan.size&&w-gerak>3000;R.classList.toggle('sepi',!tampil)},250)};
let gerak=0;const tekan=new Set(),sentuh=()=>{gerak=performance.now();tekan.clear()};
addEventListener('keydown',e=>{tekan.add(e.code);gerak=performance.now()});addEventListener('keyup',e=>{tekan.delete(e.code);gerak=performance.now()});addEventListener('blur',()=>tekan.clear());
addEventListener('pointerdown',e=>{if(e.pointerType==='touch')tekan.add('p'+e.pointerId);gerak=performance.now()});for(const n of['pointerup','pointercancel'])addEventListener(n,e=>tekan.delete('p'+e.pointerId));addEventListener('pointermove',()=>{gerak=performance.now()});
(()=>{const H='https://guhkun.goatcounter.com/count';
try{if(location.hash==='#jangan-hitung')localStorage.setItem('gc-skip','1');if(location.hash==='#hitung')localStorage.removeItem('gc-skip')}catch(e){}
let skip=!/\.github\.io$/.test(location.hostname)||navigator.webdriver;try{skip=skip||localStorage.getItem('gc-skip')==='1'}catch(e){}
window.gcount=(p,ev)=>{if(skip)return;const q=new URLSearchParams({p,t:document.title,e:ev?'true':'false',s:screen.width+','+screen.height+','+(devicePixelRatio||1),rnd:Math.random().toString(36).slice(2)});
if(asal){if(ev)q.set('r',asal);else q.set('q','?ref='+asal)}else if(!ev&&document.referrer)q.set('r',document.referrer);const i=new Image();i.src=H+'?'+q};
const asal={fb:'facebook',ig:'instagram',th:'threads',x:'x',wa:'whatsapp'}[new URLSearchParams(location.search).get('ref')],sudah={};
window.gmulai=m=>{for(const k of['main',m])if(k&&!sudah[k]){sudah[k]=1;gcount(location.pathname.split('/')[1]+'/mulai-'+k,true)}};
addEventListener('load',()=>gcount(location.pathname))})()
})();
