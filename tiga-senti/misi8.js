// Misi 8: saluran air, malam (panel 14). Mirah menyambung pipa sedotan, Wulan terjerat jaring di depan sarang.
// Laba-laba datang dari bawah (merayap ke pipa) dan dari atas (turun ke Wulan, guncangannya melepas pipa). Pipa putus tiga kali = kalah.
import*as T from'three';import{siapOrang}from'./orang.js';import{mat,saluran,pembuatLaba}from'./laba.js';
// lama: detik kerja menyambung; rayap/turun: kecepatan laba-laba; siap: detik aba-aba; baiki: detik memasang lagi; rugi: kemajuan yang hilang
export const ATUR={lama:75,rayap:4.4,turun:2.4,siap:1,baiki:3.5,rugi:.06,batas:3,selang:4};
// giliran: [detik, 0 bawah / 1 atas, sisi -1 kiri / 1 kanan]
export const GILIR=[[2,0,-1],[7,1,1],[11,0,1],[12,1,-1],[17,0,-1],[19,1,1],[23,1,-1],[24,0,1],[26,0,-1],[31,0,1],[32,1,1],[33.5,0,-1],[38,1,-1],[39,0,1],[41,1,1],[46,0,-1],[47,1,-1],[48.5,0,1],[53,1,1],[54,0,-1],[55,1,-1],[56.5,0,1],[61,0,-1],[62,1,1],[64,1,-1],[65,0,1],[68,0,-1],[70,1,1],[71,0,1]];
const acak=(a,b)=>a+Math.random()*(b-a),jepit=(x,a,b)=>Math.min(b,Math.max(a,x));
const PZ=-26,JZ=-34,JY=7;

export function misi8(E){const{S,D,g,B,$,V,pesan,pan,semburan}=E,benda=new T.Group();
 saluran(benda);const laba=pembuatLaba(V);
 // lampu Mirah
 const lampu=new T.PointLight(0xffc080,260,60,1.6);lampu.position.set(-3,4,PZ+4);
 const lentera=new T.Mesh(new T.SphereGeometry(.35,12,8),new T.MeshBasicMaterial({color:0xffd9a0}));lentera.position.set(-4.6,.5,PZ+1.2);
 const belakang=new T.PointLight(0x5080c0,420,55,1.5);belakang.position.set(2,13,JZ-12);benda.add(lampu,lentera,belakang);
 // pipa sedotan: empat ruas belang merah-putih di atas ganjal
 const belang=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#e8e2d4';x.fillRect(0,0,64,64);x.strokeStyle='#c0392b';x.lineWidth=16;for(let i=-64;i<128;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i+64,64);x.stroke()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1,4);return t})();
 const bahanPipa=mat(0xffffff,.45,0,{map:belang}),RUAS=[-10.5,-3.6,3.3,10.2],LEPAS=[[-.2,.5],[.35,-1.4],[-.35,1.3],[.2,-.6]];
 const pipa=RUAS.map(x=>{const o=new T.Mesh(new T.CylinderGeometry(.42,.42,6.6,20,1,true).rotateZ(Math.PI/2),bahanPipa);o.material.side=T.DoubleSide;o.position.set(x,1.1,PZ);o.castShadow=o.receiveShadow=true;benda.add(o);
  const ganjal=new T.Mesh(new T.BoxGeometry(.8,.8,1),mat(0x6a4a30));ganjal.position.set(x,.45,PZ);benda.add(ganjal);return o});
 // jaring: jari-jari dan cincin. Masuk kelompok 'regu' supaya garisnya tidak menahan peluru.
 const jaring=new T.Group(),benang=new T.Group();jaring.userData.regu=benang.userData.regu=true;
 const garis=new T.LineBasicMaterial({color:0xaebfd0,transparent:true,opacity:.6});
 {const p=[],titik=(i,r)=>{const a=i/12*Math.PI*2;return V(Math.cos(a)*r,JY+Math.sin(a)*r,JZ)};for(let i=0;i<12;i++){p.push(V(0,JY,JZ),titik(i,7.5));for(let r=1;r<7;r+=1)p.push(titik(i,r),titik(i+1,r))}
  jaring.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(p),garis))}

 const Orang=siapOrang(D.orang,D.popor).Orang,regu=new T.Group();regu.userData.regu=true;
 const terang=o=>o.akar.traverse(m=>{if(m.isMesh){m.material.emissive.copy(m.material.color).multiplyScalar(.16);if(m.material.map)m.material.emissiveMap=m.material.map}});
 const mirah=new Orang(1),togar=new Orang(2),wulan=new Orang(3);for(const o of[mirah,togar,wulan]){terang(o);regu.add(o.akar)}
 // Wulan tidak dianimasikan: pose dasar model (tangan terentang) pas untuk orang terjerat
 for(const o of[mirah,togar]){o.akar.scale.multiplyScalar(1.5);const b=o.bola.bind(o);o.bola=()=>b().map(([c,j])=>[c.setY(c.y*1.5),j*1.5])}
 wulan.akar.scale.multiplyScalar(2);wulan.akar.rotation.y=Math.PI;
 wulan.bola=()=>{const p=wulan.akar.position;return[[V(p.x,p.y+.9,p.z),.45],[V(p.x,p.y+2,p.z),.65],[V(p.x,p.y+3,p.z),.45]]};
 const pm={x:-2,z:PZ+2,arah:Math.PI,v:0,st:'sembunyi'},pt={x:13.6,z:PZ+1.5,arah:-Math.PI/2,v:0,st:'sembunyi'};
 let baiki=0,ruasRusak=-1,netes=0,ketuk=0;
 function gerakOrang(dt){const tx=ruasRusak>=0?jepit(RUAS[ruasRusak],-10,10):-2,d=tx-pm.x;pm.v=Math.abs(d)>.2?6:0;pm.st=pm.v?'jalan':'sembunyi';pm.arah=pm.v?(d>0?Math.PI/2:-Math.PI/2):Math.PI;pm.x+=Math.sign(d)*Math.min(Math.abs(d),6*dt);mirah.gerak(dt,pm,{u:0});togar.gerak(dt,pt,{u:0});
  const goyang=g.menang?0:Math.sin(g.t*2.3)*.07;wulan.akar.position.set(goyang,g.bebas8?Math.max(.12,wulan.akar.position.y-6*dt):4.4,g.bebas8?JZ+1:JZ+.15);wulan.akar.rotation.z=g.bebas8?0:goyang}
 function hud(){const sisa=ATUR.batas-g.putus;$('bar').firstChild.style.width=sisa/ATUR.batas*100+'%';$('nBawang').textContent=g.putus?`Pipa putus ${g.putus} dari ${ATUR.batas} kali`:'Pipa utuh';$('nTim').textContent=baiki>0?'Mirah memasang lagi…':'Menyambung pipa';$('barTim').firstChild.style.width=g.sambung*100+'%';$('kanan').textContent=`Laba-laba diusir ${g.usir}`}

 // keadaan: jalan -> siap -> serang -> kabur -> pergi
 function lahir([,atas,s]){const m=laba(),o={st:'jalan',t:0,atas,x:0,y:0,z:0,
   kena(){if(this.st==='kabur'||this.st==='pergi')return false;this.pulang();return true},
   pulang(){if(this.st==='kabur'||this.st==='pergi')return;this.st='kabur';this.t=0}};
  const r={m,o,kedip:acak(1,3)};
  if(atas){Object.assign(o,{x:s*acak(3,9),y:19,z:JZ+1});o.p0=V(o.x,o.y,o.z);o.tuju=V(s*.9,JY+.4,JZ+1);
   r.tali=new T.Line(new T.BufferGeometry().setFromPoints([V(o.x,23,o.z),o.p0]),garis);r.tali.frustumCulled=false;benang.add(r.tali)}
  else{const i=s<0?(Math.random()<.5?0:1):(Math.random()<.5?2:3);r.ruas=i;Object.assign(o,{x:s*acak(10,16),y:.12,z:acak(-54,-44)});o.tuju=V(RUAS[i],.12,PZ-2.6)}
  taruh(r,0);S.add(m.akar);g.L.push(r);B.gesek(Math.hypot(o.x,o.z),pan(V(o.x,o.y,o.z)));
  if(g.n<2)pesan(atas?'Di atas! Turun ke Wulan':'Di bawah! Merayap ke pipa',1.8)}
 function taruh(r,dt){const{m,o}=r,a=m.akar,aktif=o.st!=='siap';a.position.set(o.x,o.y,o.z);
  // yang turun bergantung dengan kepala ke bawah
  if(o.atas)a.rotation.set(o.st==='kabur'?-.9:.75,0,0);else a.rotation.set(0,o.st==='kabur'?Math.atan2(o.x<0?-1:1,-.6):Math.atan2(o.tuju.x-o.x,o.tuju.z-o.z),0);
  m.jalan+=dt*(aktif?(o.atas?5:11):22);for(const k of m.kaki)k.k.rotation.x=Math.sin(m.jalan+k.f)*.16;
  r.kedip-=dt;if(r.kedip<-.14)r.kedip=acak(1.5,4);
  const nyala=o.st==='siap',buka=nyala||r.kedip>0,d=Math.hypot(o.x,o.z);m.mata.color.setHex(buka?(nyala?0xffe0b0:0xff8a40):0x200800);
  const besar=(nyala?2.3+Math.sin(o.t*18)*.3:1.1)*(1+d/90)*(1-.7*g.z);for(const h of m.H){h.scale.setScalar(besar);h.visible=buka&&o.st!=='kabur'}
  m.badan.position.y=nyala?.25+Math.sin(o.t*25)*.08:0;m.kulit.emissive.setRGB(.028,.016,.012);
  if(r.tali){const p=r.tali.geometry.attributes.position;p.setXYZ(1,o.x,o.y+1.6,o.z);p.needsUpdate=true}}
 const buangTali=r=>{if(r.tali){benang.remove(r.tali);r.tali.geometry.dispose();r.tali=null}};
 function langkahLaba(r,dt){const{o}=r,po=V(o.x,o.y,o.z),p=pan(po),d=po.distanceTo(E.MATA);o.t+=dt;
  if(o.st==='jalan'){const ke=o.tuju.clone().sub(po),j=ke.length(),laju=o.atas?ATUR.turun:ATUR.rayap*(Math.sin(o.t*3)>-.6?1.25:0);
   po.addScaledVector(ke.normalize(),Math.min(j,laju*dt));
   if((r.lk=(r.lk||0)+dt)>.4){r.lk=0;if(!o.atas)B.gesek(d,p)}
   if(j<.15){o.st='siap';o.t=0;B.desis(d,p);pesan(o.atas?'Wulan! Tembak yang di atas':'Pipa! Tembak yang di bawah',1.3)}}
  else if(o.st==='siap'){if(o.t>=ATUR.siap){putus(r,d,p)}}
  else if(o.st==='kabur'){po.x+=(o.atas?0:(o.x<0?-1:1)*11)*dt;po.y+=(o.atas?14:0)*dt;po.z-=(o.atas?0:7)*dt;if(o.t>1.2){o.st='pergi';r.m.akar.visible=false;buangTali(r)}}
  o.x=po.x;o.y=po.y;o.z=po.z;if(o.st!=='pergi')taruh(r,dt)}
 function lepasRuas(i){const o=pipa[i];o.position.set(RUAS[i],.55,PZ+LEPAS[i][1]);o.rotation.set(0,LEPAS[i][0],-.06)}
 function pasangRuas(){for(let i=0;i<4;i++){pipa[i].position.set(RUAS[i],1.1,PZ);pipa[i].rotation.set(0,0,0)}}
 function putus(r,d,p){r.o.pulang();if(g.beres)return;g.putus++;g.sambung=Math.max(0,g.sambung-ATUR.rugi);ruasRusak=r.o.atas?1+(g.putus%2):r.ruas;lepasRuas(ruasRusak);baiki=ATUR.baiki;
  B.senggol(d,p);B.derik(d,p);semburan(V(RUAS[ruasRusak],1,PZ),0xd8d0c0,14,.8);pesan(g.putus<ATUR.batas?(r.o.atas?'Jaring terguncang, pipa putus!':'Pipa putus!'):'Pipa hancur',2);hud()}

 const bersih=()=>{for(const r of g.L){r.m.buang();buangTali(r)}};
 return{n:8,regu,judul:'Misi 8: Pipa sedotan',isi:'Air di koloni habis. Mirah menyambung pipa sedotan, Wulan terjerat jaring. Laba-laba turun dari atas ke Wulan dan merayap di bawah ke pipa. Usir sebelum sampai. Pipa putus tiga kali, kalian kalah.',
  adegan:[['p14','Air di koloni habis, dan pipa kurang satu sambungan. Wulan terjerat jaring tepat di depan sarang.']],suasana:'lampu',
  pasang(){S.add(benda,jaring,benang,regu);S.remove(D.bawang,...D.perabot)},lepas(){bersih();S.remove(benda,jaring,benang,regu);S.add(...D.perabot)},
  mulai(){bersih();benang.clear();Object.assign(g,{n:0,putus:0,sambung:0,lama:0,beres:0,menang:false,bebas8:false});baiki=netes=ketuk=0;ruasRusak=-1;jaring.visible=true;wulan.akar.position.y=4.4;pm.x=-2;pasangRuas();gerakOrang(.01);hud()},
  hud,orang:()=>[mirah,togar,wulan],perintah(){},kameraPeluru:()=>false,
  teman(){if(!g.beres){g.sambung=Math.max(0,g.sambung-ATUR.rugi);hud()}},
  kena(h){const r=h.r,p=pan(h.p);if(!r.o.kena())return;B.buk(h.d,p);B.derik(h.d,p);semburan(h.p,0x5a4030,10,.7);g.usir++;hud();pesan(`Kena, ${Math.round(h.d)} m`,1.3)},
  meleset(){},
  akhir(m){const a=g.tembak?Math.round(g.kena/g.tembak*100):0;return[m?'Pipa tersambung':'Pipa putus',(m?'Wulan lepas dari jaring. Tinggal satu sambungan lagi, di dalam sarang. ':`Tiga kali putus saat baru ${Math.floor(g.sambung*100)}% tersambung. Semua selamat, coba lagi. `)+`Tembakan kena ${g.kena} dari ${g.tembak} (${a}%).`]},
  maju(dt){
   if((netes-=dt)<0){netes=acak(.7,2.2);B.tetes(acak(8,30))}
   if(!g.beres){if(baiki>0){baiki-=dt;if(baiki<=0){ruasRusak=-1;pasangRuas();pesan('Pipa terpasang lagi',1.2)}}
     else{g.sambung=Math.min(1,g.sambung+dt/ATUR.lama);if((ketuk-=dt)<0){ketuk=2.4;B.gesek(20,pan(V(pm.x,1,PZ)))}}
    while(g.n<GILIR.length&&g.t>=GILIR[g.n][0]){lahir(GILIR[g.n]);g.n++;g.lama=g.t}
    if(g.n>=GILIR.length&&g.t>g.lama+ATUR.selang){lahir([0,g.n%2,g.n%4<2?-1:1]);g.n++;g.lama=g.t}}
   gerakOrang(dt);
   for(const r of g.L)if(r.o.st!=='pergi')langkahLaba(r,dt);
   if(!g.beres&&(g.putus>=ATUR.batas||g.sambung>=1)){g.beres=g.t;g.menang=g.putus<ATUR.batas;for(const r of g.L)r.o.pulang();if(g.menang){g.bebas8=true;jaring.visible=false;pasangRuas();pesan('Tersambung! Wulan lepas',2.2)}}
   hud();
   if(g.beres&&g.t>g.beres+2.4)return E.selesai(g.menang)}}}
