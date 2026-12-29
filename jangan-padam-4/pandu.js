// Panduan bersama seri Jangan Padam: kotak tugas, panah, langkah belajar, Bantuan (H), dan siluet samar.
// Berkas ini sama di ketiga folder game.
window.Pandu=o=>{
 const $=i=>document.getElementById(i),{hp}=o,isi=(id,h)=>{const e=$(id);if(e._h!==h){e._h=h;e.innerHTML=h}},pil=a=>Array.isArray(a)?a[hp?1:0]:a||'';
 const tombol=s=>pil(s).replace(/\[E\]/g,hp?'tombol kuning':'[E]').replace(/\[(.+?)\]/g,'<kbd>$1</kbd>');
 const st=document.createElement('style');st.textContent=`
kbd{display:inline-block;min-width:1.75em;padding:1px 8px 2px;border:2px solid currentColor;border-bottom-width:4px;border-radius:7px;font:700 .95em/1.35 "Alegreya Sans",Verdana,sans-serif;text-align:center;background:#0009;color:var(--api)}
#hud{align-items:flex-start}#tugas{max-width:min(420px,100%);padding:9px 16px 11px;background:rgba(7,10,19,.8);border-left:4px solid var(--api);line-height:1.35;text-shadow:none}
#tugas #obj{font-size:15px;color:var(--dim)}#tugas b{display:block;font-size:20px;color:var(--ink)}#tugas #cr{font-size:17px}#cr:empty,#pn:empty,#langkah:empty{display:none}
#pn{display:flex;align-items:center;gap:10px;margin-top:4px;color:var(--api);font-weight:700}#pn i{font-style:normal;font-size:26px;line-height:1;display:inline-block}
#langkah{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);width:max-content;max-width:calc(100% - 24px);padding:11px 20px;background:var(--api);color:#221503;font-weight:700;font-size:20px;line-height:1.45;text-align:center;border-radius:12px;pointer-events:none}
#langkah kbd{color:#221503;background:#fff9}#langkah.awas{background:#f3b39c}
#cap{bottom:calc(14px + var(--naik,0px))!important}#awas{top:max(23%,150px)!important}#titik.ada{font-size:19px;padding:6px 14px}
#view:has(#ov:not([hidden])) :is(#hud,#langkah,#awas,#titik,#cap){visibility:hidden}
.tombol{display:grid;grid-template-columns:auto 1fr;gap:8px 14px;align-items:center;text-align:left;max-width:540px;margin:0 auto 18px;font-size:17px;line-height:1.3}.tombol span{white-space:nowrap;text-align:right}
@media(min-width:620px){.tombol.dua{grid-template-columns:auto 1fr auto 1fr}}
#lindung,#payung{position:relative;overflow:hidden}#lindung::before,#payung::before{content:"";position:absolute;left:0;bottom:0;height:4px;width:var(--p,0%);background:#e2502c}
#pad button[data-k]::after{position:static;width:auto;height:auto;background:none;content:attr(data-k);margin-left:8px;padding:0 7px;border:1.5px solid currentColor;border-radius:5px;font-size:14px;opacity:.85}
@media(pointer:coarse){#pad button::after{content:none!important}}
@media(max-width:560px){#hud{gap:6px!important}#tugas{padding:7px 12px 8px}#tugas b{font-size:17px}#tugas #cr,#tugas #obj{font-size:14px}#langkah{font-size:16px;padding:8px 14px}#awas{top:max(27%,165px)!important}}`;document.head.append(st);
 const tg=document.createElement('div');tg.id='tugas';$('hud').prepend(tg);tg.append($('obj'));for(const i of['tg','cr','pn']){const e=document.createElement(i==='tg'?'b':'div');e.id=i;tg.append(e)}
 const lk=document.createElement('div');lk.id='langkah';lk.setAttribute('role','status');$('cap').before(lk);
 const bt=document.createElement('button');bt.id='bantuan';bt.textContent='Bantuan';$('suara').before(bt);for(const k in o.pintas)$(k).dataset.k=o.pintas[k];bt.dataset.k='H';
 const tabel=()=>`<div class="tombol${hp?'':' dua'}">`+(hp?o.KENDALIHP:o.KENDALI).map(([k,l])=>'<span>'+(hp?`<b>${k}</b>`:k.split(' ').map(x=>`<kbd>${x}</kbd>`).join(' '))+`</span><div>${l}</div>`).join('')+'</div>';
 const awal=$('tombolAwal');if(awal){awal.innerHTML=tabel();awal.style.marginTop='24px';$('lanjut').after(awal)}
 const bantuan=()=>{if(!o.main())return;const[t,c]=o.tujuan();o.doc(`<h2 style="margin-bottom:8px">Yang harus dilakukan</h2><p><b>${t}</b>${c?'<br>'+tombol(c):''}</p><p>${o.ATURAN}</p>${tabel()}`,[['Kembali bermain',()=>{}]])};
 bt.onclick=bantuan;addEventListener('keydown',e=>{if(o.main()&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()==='h')bantuan()});
 const TAHAP=[{t:['Gerakkan [Tetikus] untuk menoleh','Geser sisi kanan layar untuk menoleh'],ok:()=>putar>.8},{t:o.MAJU||['Tekan [W] untuk maju. [A] [S] [D] untuk ke kiri, mundur, dan ke kanan','Tahan dan geser sisi kiri layar untuk berjalan'],ok:()=>o.walk()-w0>5},...o.LANJUT];
 let tahap=0,yL=null,putar=0,w0=0,bebas=0,naik='';
 return{sembunyi(v){tg.style.visibility=v?'hidden':'';if(v)isi('langkah','')},ulang(lewati){tg.style.visibility='';tahap=lewati?TAHAP.length:0;putar=0;yL=null;w0=o.walk()},tahap:()=>tahap,step(dt){const y=o.yaw();if(yL!==null)putar+=Math.abs(y-yL);yL=y;
  while(tahap<TAHAP.length&&TAHAP[tahap].ok())tahap++;
  const[t,c,p,jarak]=o.tujuan(),[px,pz]=o.posisi();isi('tg',t);isi('cr',c?tombol(c):'');
  if(p){const dx=p[0]-px,dz=p[1]-pz,d=jarak??Math.hypot(dx,dz),r=Math.atan2(Math.cos(y)*dx-Math.sin(y)*dz,-Math.sin(y)*dx-Math.cos(y)*dz);isi('pn','<i>↑</i><span>'+(d<1.6?'Sudah dekat':Math.round(d/(o.per||.6))+' '+(o.satuan||'langkah'))+'</span>');$('pn').firstChild.style.transform=`rotate(${r.toFixed(2)}rad)`}else isi('pn','');
  bebas=!hp&&!o.terkunci()?bebas+dt:0;const g=o.darurat(),h=g||(tahap>0&&bebas>1.5?'Klik layar supaya [Tetikus] bisa menoleh':tahap<TAHAP.length?TAHAP[tahap].t:'');
  isi('langkah',tombol(h));lk.className=g?'awas':'';const n=h?lk.offsetHeight+10+'px':'0px';if(n!==naik){naik=n;$('view').style.setProperty('--naik',n)}}}};
// sosok sebagai bayangan bertepi kabur, bukan guntingan tajam
Pandu.siluet=(s,bahan)=>{const c=document.createElement('canvas');c.width=192;c.height=256;const g=c.getContext('2d');g.shadowColor='#fff';g.shadowBlur=12;g.shadowOffsetX=1000;g.beginPath();s.getPoints(8).forEach(p=>g.lineTo(96+p.x*112-1000,230-p.y*112));g.fill();const k=g.createLinearGradient(0,130,0,240);k.addColorStop(0,'rgba(0,0,0,0)');k.addColorStop(1,'rgba(0,0,0,.95)');g.shadowColor='transparent';g.globalCompositeOperation='destination-out';g.fillStyle=k;g.fillRect(0,130,192,126);bahan.map=new THREE.CanvasTexture(c);const q=new THREE.PlaneGeometry(192/112,256/112);q.translate(0,128/112-26/112,0);return new THREE.Mesh(q,bahan)};
