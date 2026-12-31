// HUD dan jeda. Semua teks dua bahasa lewat kata().
import{kata}from'../bahasa.js';import{gantiBahasa,bahasa}from'../bahasa.js';
const angka=n=>Math.round(n).toLocaleString(bahasa==='en'?'en-US':'id-ID');
export const rupiah=juta=>juta>=1000?'Rp'+(juta/1000).toLocaleString(bahasa==='en'?'en-US':'id-ID',{maximumFractionDigits:2})+kata(' miliar',' billion'):'Rp'+angka(juta)+kata(' juta',' million');
const GEMBOK='<svg viewBox="0 0 24 26"><path d="M7 12V8a5 5 0 0 1 10 0v4" fill="none" stroke="#13211d" stroke-width="3"/><rect x="3" y="11" width="18" height="13" fill="#ffd23c" stroke="#13211d" stroke-width="2"/><rect x="11" y="15" width="2" height="5" fill="#13211d"/></svg>';
const TOMBOL=()=>[[kata('Geser tetikus','Move mouse'),kata('bidik','aim')],[kata('Klik kiri','Left click'),kata('tembak','fire')],[kata('Klik kanan','Right click'),kata('teropong','scope')],[kata('Roda','Wheel'),'zoom'],['Shift',kata('tahan napas','hold breath')],['R',kata('isi ulang','reload')],['1 2 3',kata('pindah pos (mulai misi 2)','change post (from mission 2)'),'px'],['Esc',kata('jeda','pause')]];
const daftarTombol=()=>TOMBOL().map(([a,b,k])=>`<span class="${k||''}"><kbd>${a}</kbd> ${b}</span>`).join('');

export function buatHud(wadah){
 wadah.innerHTML=`<div id="teropong"><i class="gx"></i><i class="gy"></i><b id="zoom"></b></div><i id="titik"></i><div id="tanda"></div>
 <div class="kiri-atas"><b id="h-serbuan"></b><span id="h-sisa"></span></div><div class="kanan-atas"><span id="h-gembok"></span><span id="h-keju"></span><div id="h-bukti" hidden><span></span><i><b></b></i></div></div>
 <div id="awas" hidden><span></span><i><b></b></i></div><div id="waktu" hidden><b></b><span></span></div><div id="h-pos" hidden></div><div id="penanda"></div><div id="umum"></div><div id="pesan"></div><div id="ajar"></div><div id="petunjuk">${daftarTombol()}</div>
 <div class="kiri-bawah" id="h-napas"><span>${kata('Napas','Breath')}</span><i><b></b></i></div><div class="kanan-bawah"><span id="h-runtun"></span><div id="h-peluru"></div><i id="h-isi"><b></b></i></div>
 <div id="film" hidden><p></p></div>`;
 const $=i=>wadah.querySelector('#'+i),lama={},tulis=(i,s,html)=>{if(lama[i]===s)return;lama[i]=s;const e=$(i);html?e.innerHTML=s:e.textContent=s};let tPesan=0,tUmum=0,tTanda=0,tAjar=0,ajarNanti=null;const kolam=[];
 return{tampil(on){wadah.hidden=!on},
  pesan(s,d=2.2){$('pesan').textContent=s;$('pesan').classList.add('ada');tPesan=d},
  umumkan(a,b='',d=3){$('umum').innerHTML=`<b>${a}</b><span>${b}</span>`;$('umum').classList.add('ada');tUmum=d},
  // petunjuk panjang di bawah titik bidik; teks kosong menutupnya
  ajar(s,d=9,antre=false){if(antre&&s&&tAjar>0){ajarNanti=[s,d];return}if(!s)ajarNanti=null;$('ajar').classList.toggle('ada',!!s);if(s)$('ajar').textContent=s;tAjar=s?d:0},
  tanda(lemah){const e=$('tanda');e.className='';void e.offsetWidth;e.className=lemah==='pantul'?'pantul':lemah?'lemah':'kena';tTanda=.35},
  petunjuk(on,pindah){$('petunjuk').classList.toggle('ada',on);if(on)$('petunjuk').classList.toggle('pindah',!!pindah)},
  film(s){$('film').hidden=!s;wadah.classList.toggle('sinema',!!s);if(s&&lama.film!==s)$('film').firstChild.textContent=lama.film=s},
  // k: keadaan yang ditampilkan, dihitung ulang setiap bingkai
  gambar(k,dt){if(tPesan>0&&(tPesan-=dt)<=0)$('pesan').classList.remove('ada');if(tUmum>0&&(tUmum-=dt)<=0)$('umum').classList.remove('ada');if(tAjar>0&&(tAjar-=dt)<=0){$('ajar').classList.remove('ada');if(ajarNanti){const[s,d]=ajarNanti;ajarNanti=null;this.ajar(s,d)}}if(tTanda>0&&(tTanda-=dt)<=0)$('tanda').className='';
   wadah.classList.toggle('bidik',k.teropong);wadah.classList.toggle('bahaya',!!k.awas?.gigit);tulis('zoom',k.zoom.toFixed(1).replace('.',kata(',','.'))+'x');
   const B=k.bertahan;tulis('h-serbuan',(B?kata('Menit','Minute'):kata('Serbuan','Wave'))+` ${k.serbuan}/${k.total}`);tulis('h-sisa',B?kata('Lintah disegel','Leeches sealed')+`: ${B.lintah}/${B.total}`:kata('Sisa tikus','Rats left')+': '+k.sisa);
   $('waktu').hidden=!B;$('h-bukti').hidden=!B;if(B){tulis('waktu',`<b>${B.jam}</b><span>${B.pergi?kata('Mobil bukti berangkat','The van is leaving'):B.habis?kata('Segel Lintah yang tersisa!','Seal the last Leech!'):kata('sampai mobil bukti berangkat','until the van leaves')}</span>`,1);$('waktu').classList.toggle('mepet',B.mepet);const e=$('h-bukti'),p=Math.round(B.bukti*100),s=kata('Bukti ','Evidence ')+p+'%';if(e.firstChild.textContent!==s)e.firstChild.textContent=s;e.classList.toggle('susut',p<100);e.querySelector('b').style.width=p+'%'}
   $('h-pos').hidden=!k.pos;if(k.pos)tulis('h-pos',`<span>${kata('Pindah pos','Change post')}</span>`+k.pos.daftar.map(([n,t],i)=>`<div class="${n===k.pos.kini?'kini':''}"><kbd>${i+1}</kbd> ${t}</div>`).join('')+`<small class="${k.pos.betah>=k.pos.penuh?'hafal':''}">${k.pos.betah>=k.pos.penuh?kata('Posmu dihafal: pindah, atau tikus datang dari samping!','They know this post: move, or rats come from the side!'):kata(`${k.pos.penuh-k.pos.betah} tembakan lagi posmu dihafal`,`Shots until they know this post: ${k.pos.penuh-k.pos.betah}`)}</small>`,1);
   k.tanda.forEach((t,i)=>{let e=kolam[i];if(!e){e=document.createElement('div');$('penanda').append(e);kolam.push(e)}e.hidden=false;if(e.textContent!==t.teks)e.textContent=t.teks;if(e.className!==t.kelas)e.className=t.kelas;const lebar=t.tepi?0:e.offsetWidth/2+8,px=Math.min(innerWidth-lebar,Math.max(lebar,(t.x+1)/2*innerWidth));e.style.transform=`translate(${px}px,${(1-t.y)/2*innerHeight}px) translate(${t.tepi<0?0:t.tepi>0?-100:-50}%,-100%)`});for(let i=k.tanda.length;i<kolam.length;i++)kolam[i].hidden=true;
   tulis('h-gembok',Array.from({length:k.gembokMaks},(_,i)=>`<em class="${i<k.gembok?'':'lepas'}">${GEMBOK}</em>`).join(''),1);tulis('h-keju',kata('Keju','Cheese')+' '+angka(k.keju));
   tulis('h-peluru',Array.from({length:k.magasin},(_,i)=>`<em class="${i<k.peluru?'':'habis'}"></em>`).join(''),1);tulis('h-runtun',k.runtun>=3?kata('Beruntun ','Streak ')+k.runtun+kata(': isi ulang lebih cepat',': faster reload'):'');
   $('h-isi').style.visibility=k.aksi===null?'hidden':'visible';$('h-isi').firstChild.style.width=(k.aksi||0)*100+'%';$('h-napas').querySelector('b').style.width=k.napas*100+'%';$('h-napas').style.visibility=k.teropong||k.napas<.98?'visible':'hidden';
   const a=$('awas');a.hidden=!k.awas;if(k.awas){const s=(k.awas.arah<0?'◀ ':'')+(k.awas.gigit?kata('Gembok digigit! Segel tikusnya!','A lock is being chewed! Seal that rat!'):kata('Tikus mendekati koper bukti','Rat closing in on the evidence case'))+(k.awas.arah>0?' ▶':'');if(a.firstChild.textContent!==s)a.firstChild.textContent=s;a.lastChild.style.visibility=k.awas.gigit?'visible':'hidden';a.querySelector('b').style.width=k.awas.maju*100+'%'}}}}

export function buatJeda(wadah,{cat,simpan,lanjut,ulangi,berhenti,suara}){
 const gerakKurang=matchMedia('(prefers-reduced-motion:reduce)').matches;
 wadah.innerHTML=`<div class="kartu"><h2>${kata('Jeda','Paused')}</h2><button id="j-lanjut" class="utama">${kata('Lanjut','Resume')}</button><button id="j-ulangi">${kata('Ulangi dari awal','Restart mission')}</button><button id="j-berhenti">${kata('Berhenti','Quit')}</button>
 <label><input type="checkbox" id="j-kamera"> ${kata('Kamera peluru','Bullet camera')}</label>${gerakKurang?`<small>${kata('Dimatikan oleh setelan kurangi gerak di komputermu.','Turned off by your computer\'s reduced motion setting.')}</small>`:''}<small>${kata('Berhenti atau mengulang tetap memberi separuh keju.','Quitting or restarting still pays half the cheese.')}</small><div class="tombol">${daftarTombol()}</div></div>`;
 const $=i=>wadah.querySelector('#'+i),k=$('j-kamera');k.disabled=gerakKurang;k.onchange=()=>{cat.setelan.kameraPeluru=k.checked;simpan()};
 for(const[i,f]of[['j-lanjut',lanjut],['j-ulangi',ulangi],['j-berhenti',berhenti]])$(i).onclick=()=>{suara.klik();f()};
 return{buka(){k.checked=!!cat.setelan.kameraPeluru&&!gerakKurang;wadah.hidden=false;$('j-lanjut').focus()},tutup(){wadah.hidden=true}}}

