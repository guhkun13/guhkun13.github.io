// Misi 7: saluran air, malam (panel 12). Lampu padam. Laba-laba diam dalam gelap, hanya matanya terlihat, lalu menyergap.
// Sergapan yang sampai di tim membuat mereka mundur; tiga kali = tim terpaksa mundur (kalah). Semua model dari kode.
import*as T from'three';import{siapOrang}from'./orang.js';import{saluran,pembuatLaba}from'./laba.js';
// mulai/tuju: z tim; siap: detik aba-aba sebelum melompat; laju: kecepatan lompatan; mundur: jarak mundur
export const ATUR={mulai:-12,tuju:-44,jalan:.48,siap:1,laju:12,mundur:7,batas:3,selang:5};
// giliran: [detik muncul, tempat: -1 dinding kiri, 1 dinding kanan, 0 lantai di depan, lama diam]
export const GILIR=[[2,0,7],[9,-1,6.5],[15,1,6],[22,0,5.5],[27,-1,5.5],[33,1,5],[38,0,5],[39.5,-1,6.5],[47,1,4.5],[52,0,4.5],[54,1,6],[60,-1,4],[64,0,4],[65.5,1,5.5],[71,-1,4],[73,0,5]];
const acak=(a,b)=>a+Math.random()*(b-a),jepit=(x,a,b)=>Math.min(b,Math.max(a,x));

export function misi7(E){const{S,D,g,B,$,V,pesan,pan,semburan}=E,benda=new T.Group();
 saluran(benda);
 // kilat senapan menerangi saluran sekejap
 const kilat=new T.PointLight(0xffd0a0,0,90,1);kilat.position.set(0,9,-8);benda.add(kilat);

 const laba=pembuatLaba(V);
 // tim: empat orang berjalan tanpa lampu
 const Orang=siapOrang(D.orang,D.popor).Orang,regu=new T.Group();regu.userData.regu=true;
 const tim=[0,1,2,3].map(k=>{const o=new Orang(k);regu.add(o.akar);o.akar.traverse(m=>{if(m.isMesh){m.material.emissive.copy(m.material.color).multiplyScalar(.2);if(m.material.map)m.material.emissiveMap=m.material.map}});return o});
 const TEMPAT=[[-1.5,-.8],[1.4,-.2],[-.5,1.4],[2.1,1.8]];let P=[];
 function gerakTim(dt,v,arah){tim.forEach((o,k)=>{const p=P[k];p.x=TEMPAT[k][0];p.z=g.z7+TEMPAT[k][1];p.arah=arah;p.v=v;o.gerak(dt,p,{u:0})})}
 const maju=()=>jepit((ATUR.mulai-g.z7)/(ATUR.mulai-ATUR.tuju),0,1);
 let kembali=0,tk=0,netes=0;
 function hud(){const sisa=ATUR.batas-g.mundur;$('bar').firstChild.style.width=sisa/ATUR.batas*100+'%';$('nBawang').textContent=g.mundur?`Tim mundur ${g.mundur} dari ${ATUR.batas} kali`:'Tim belum mundur';$('nTim').textContent=kembali>0?'Tim mundur!':'Menuju sumber air';$('barTim').firstChild.style.width=maju()*100+'%';$('kanan').textContent=`Laba-laba diusir ${g.usir}`}

 // keadaan: diam -> siap -> serang -> kabur -> pergi
 function lahir([,s,diam]){const z=jepit(g.z7-acak(13,30),-110,-22),y=s?acak(4,10):.12,x=s?s*(Math.sqrt(22*22-y*y)-1.8):acak(-8,7);
  const m=laba(),o={st:'diam',t:0,diam,x,y,z,p0:V(x,y,z),arah:0,miring:s*1.1,
   kena(){if(this.st==='kabur'||this.st==='pergi')return false;this.pulang();return true},
   pulang(){if(this.st==='kabur'||this.st==='pergi')return;this.st='kabur';this.t=0;this.q=V(this.x,this.y,this.z);this.r=V(this.x*1.15+(this.x<0?-3:3),this.y+2,this.z-18)}};
  const r={m,o,s,kedip:acak(1,3)};taruh(r,0);S.add(m.akar);g.L.push(r);B.gesek(Math.hypot(x,z),pan(V(x,y,z)));if(g.n<2)pesan(s?`Ada mata di dinding ${s<0?'kiri':'kanan'}`:'Ada mata di depan',1.6)}
 function taruh(r,dt){const{m,o}=r,a=m.akar;a.position.set(o.x,o.y,o.z);a.rotation.set(0,Math.atan2(-o.x,g.z7*.3-o.z),o.miring);
  if(o.st==='kabur')a.rotation.y+=Math.PI;
  m.jalan+=dt*(o.st==='serang'||o.st==='kabur'?16:0);for(const k of m.kaki)k.k.rotation.x=Math.sin(m.jalan+k.f)*(o.st==='serang'||o.st==='kabur'?.22:0);
  r.kedip-=dt;if(r.kedip<-.14)r.kedip=acak(1.5,4);
  const nyala=o.st==='siap'||o.st==='serang',buka=nyala||r.kedip>0,d=Math.hypot(o.x,o.z);m.mata.color.setHex(buka?(nyala?0xffe0b0:0xff8a40):0x200800);
  const besar=(nyala?2.2+Math.sin(o.t*18)*.3:1.15)*(1+d/90)*(1-.7*g.z);for(const h of m.H){h.scale.setScalar(besar);h.visible=buka&&o.st!=='kabur'}
  m.badan.position.y=o.st==='siap'?-.45*Math.min(1,o.t*3):0;
  const t=o.st==='serang'?.022:o.st==='kabur'?.03*Math.max(0,1-o.t):.004;m.kulit.emissive.setRGB(t,t*.55,t*.5)}
 function langkahLaba(r,dt){const{o}=r,po=V(o.x,o.y,o.z),d=po.distanceTo(E.MATA),p=pan(po);o.t+=dt;
  if(o.st==='diam'){if(o.t>=o.diam){o.st='siap';o.t=0;B.desis(d,p);pesan(o.x<-5?'Kiri, mau melompat!':o.x>5?'Kanan, mau melompat!':'Depan, mau melompat!',1.2)}}
  else if(o.st==='siap'){if(o.t>=ATUR.siap&&kembali<=0){o.st='serang';o.t=0;o.p0=po;o.lama=Math.max(.9,po.distanceTo(V(0,.6,g.z7))/ATUR.laju)}}
  else if(o.st==='serang'){const u=Math.min(1,o.t/o.lama),q=V(0,.3,g.z7-2);po.lerpVectors(o.p0,q,u*u*(1.6-.6*u));po.y+=Math.sin(u*Math.PI)*3;o.x=po.x;o.y=po.y;o.z=po.z;o.miring*=1-u*.2;
   if((r.lk=(r.lk||0)+dt)>.09){r.lk=0;B.gesek(d,p)}
   if(u>=1)sergap(r,d,p)}
  else if(o.st==='kabur'){const u=Math.min(1,o.t/1.1);po.lerpVectors(o.q,o.r,u);o.x=po.x;o.y=po.y;o.z=po.z;if(u>=1){o.st='pergi';r.m.akar.visible=false}}
  if(o.st!=='pergi')taruh(r,dt)}
 function sergap(r,d,p){r.o.pulang();if(g.beres)return;g.mundur++;B.senggol(d,p);B.derik(d,p);semburan(V(0,1.5,g.z7),0x9a9a90,14,.9);
  // yang lain ikut ditahan supaya tidak menyergap saat tim lari mundur
  for(const x of g.L)if(x!==r&&(x.o.st==='siap'||x.o.st==='diam')){x.o.st='diam';x.o.t=Math.min(x.o.t,x.o.diam-2.5)}
  kembali=Math.min(ATUR.mundur,ATUR.mulai-g.z7)/4+.01;pesan(g.mundur<ATUR.batas?'Disergap! Tim mundur':'Tim tidak bisa bertahan',2);hud()}

 const bersih=()=>{for(const r of g.L)r.m.buang()};
 return{n:7,regu,judul:'Misi 7: Turun',isi:'Lampu tim padam di saluran air. Yang terlihat hanya mata. Laba-laba diam dalam gelap, mendesis, lalu menyergap. Tembak sebelum ia sampai. Tiga kali disergap, tim terpaksa mundur.',
  adegan:[['p12','Lampu mereka padam. Yang terlihat hanya mata, dan mata itu mendekat.']],sesudah:[['p13','Mirah, seorang teknisi, datang membawa lampu. “Aku bisa memompa air ke atas, tapi pipanya harus lewat sarang tikus.”']],suasana:'saluran',
  pasang(){S.add(benda,regu);S.remove(D.bawang,...D.perabot)},lepas(){bersih();S.remove(benda,regu);S.add(...D.perabot)},
  mulai(){Object.assign(g,{n:0,z7:ATUR.mulai,mundur:0,lama:0,beres:0,menang:false});kembali=tk=netes=0;kilat.intensity=0;P=tim.map((o,k)=>({x:0,z:0,arah:Math.PI,v:0,st:'jalan',k}));gerakTim(.01,0,Math.PI);hud()},
  hud,orang:()=>tim,perintah(){},kameraPeluru:()=>false,
  kena(h){const r=h.r,p=pan(h.p);if(!r.o.kena())return;B.buk(h.d,p);B.derik(h.d,p);semburan(h.p,0x5a4030,10,.7);g.usir++;hud();pesan(`Kena, ${Math.round(h.d)} m`,1.3)},
  meleset(){},
  akhir(m){const a=g.tembak?Math.round(g.kena/g.tembak*100):0;return[m?'Tim sampai di bawah':'Tim terpaksa mundur',(m?'Laba-laba kembali ke gelap. Di depan ada suara air. ':`Tiga kali disergap saat baru ${Math.floor(maju()*100)}% jalan. Semua selamat, coba lagi. `)+`Tembakan kena ${g.kena} dari ${g.tembak} (${a}%).`]},
  maju(dt){
   if(g.tembak!==tk){tk=g.tembak;kilat.intensity=22}kilat.intensity*=Math.max(0,1-dt*9);if((netes-=dt)<0){netes=acak(.7,2.2);B.tetes(acak(8,30))}
   let v=0,arah=Math.PI;
   if(kembali>0){kembali-=dt;g.z7=Math.min(ATUR.mulai,g.z7+4*dt);v=4;arah=0}
   else if(!g.beres&&!g.L.some(r=>r.o.st==='serang')){v=ATUR.jalan;g.z7=Math.max(ATUR.tuju,g.z7-v*dt)}
   gerakTim(dt,v,arah);
   if(!g.beres){while(g.n<GILIR.length&&g.t>=GILIR[g.n][0]){lahir(GILIR[g.n]);g.n++;g.lama=g.t}
    if(g.n>=GILIR.length&&g.t>g.lama+ATUR.selang){lahir([0,g.n%3-1,4.5]);g.n++;g.lama=g.t}}
   for(const r of g.L)if(r.o.st!=='pergi')langkahLaba(r,dt);
   if(!g.beres&&(g.mundur>=ATUR.batas||g.z7<=ATUR.tuju)){g.beres=g.t;g.menang=g.mundur<ATUR.batas;for(const r of g.L)r.o.pulang();if(g.menang)pesan('Terdengar air mengalir',2.2)}
   hud();
   if(g.beres&&g.t>g.beres+2.4)return E.selesai(g.menang)}}}
