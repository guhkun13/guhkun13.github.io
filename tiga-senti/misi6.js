// Misi 6: vas, ruang makan ke dapur (panel 11). Tim memikul air terakhir dari vas ke lubang pembuangan dan tidak berhenti.
// Anak tikus yang lambat dan kecoa yang cepat datang bersamaan; yang sampai di tim menumpahkan air. Air bekal habis = kalah.
// Induk tikus tidak muncul di permainan: ia hanya mengejar di adegan sesudah menang.
import*as T from'three';import{siapOrang}from'./orang.js';import{siapKecoa}from'./kecoa.js';import{OtakKecoa,KECOA}from'./otak-kecoa.js';import{siapTikus}from'./tikus.js';import{Otak,RASA}from'./otak.js';import{Tim,TIM}from'./tim.js';
export const LUBANG=[0,-9],RUTE=[[-4,-48],[5,-31],[0,-14]];
// jauh: jarak hewan berhenti dari air; gigit/senggol: air yang hilang sekali sentuh
export const ATUR={gigit:10,senggol:8,besar:1.35,jauh:{tikus:3.2,kecoa:3.5},selang:5};
export const KECOA6={...KECOA,laju:7,senggolAwal:1.4,senggolTiap:2.8};
export const RASA6={...RASA,gigitTiap:2.6,jarakMin:12,jarakMax:22,endusMin:.6,endusMax:1.2};
// giliran berpasangan: tikus lambat berangkat dulu, kecoa cepat menyusul, sampai hampir bersamaan.
// [detik muncul, jenis, sisi: -1 kiri, 1 kanan, 0 dari belakang tim]
export const GILIR=[[1,'tikus',-1],[5,'kecoa',1],[10,'tikus',1],[14,'kecoa',-1],[16,'kecoa',1],[19,'tikus',0],[23,'kecoa',-1],[27,'tikus',-1],[28,'tikus',1],[32,'kecoa',1],[33,'kecoa',-1],[37,'tikus',1],[39,'kecoa',0],[42,'tikus',-1],[45,'kecoa',1],[46,'kecoa',-1],[48,'tikus',0],[50,'tikus',1],[53,'kecoa',-1],[54,'kecoa',1],[55,'kecoa',0]];
const KATA={bawa:'Air dibawa ke lubang pembuangan',sampai:'Air sampai di lubang pembuangan'};
const acak=(a,b)=>a+Math.random()*(b-a),jepit=(x,a,b)=>Math.min(b,Math.max(a,x));

export function misi6(E){const{S,D,g,SET,B,$,V,MATA,pesan,pan,semburan}=E,buat=siapTikus(D.tikus),K=siapKecoa(),[LX,LZ]=LUBANG;
 const benda=new T.Group();
 const mat=(color,roughness=.5,metalness=0,s={})=>new T.MeshStandardMaterial({color,roughness,metalness,...s});
 const pasangBenda=(geo,m,x,y,z,ke=benda)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;ke.add(o);return o};
 // ruang makan di belakang: lantai kayu sampai ambang pintu, di depannya ubin dapur
 const lantai=new T.Mesh(new T.PlaneGeometry(420,160).rotateX(-Math.PI/2),D.lantaiMakan);lantai.position.set(0,.03,-129);lantai.receiveShadow=true;benda.add(lantai);
 const kayu=new T.MeshStandardMaterial({map:D.popor.map,color:0x6a4a34,roughness:.6});
 pasangBenda(new T.BoxGeometry(90,.35,2),kayu,0,.15,-48);for(const s of[-1,1])pasangBenda(new T.BoxGeometry(5,80,4),kayu,s*47,40,-48);
 for(const[x,z]of[[-34,-92],[36,-96]])pasangBenda(new T.BoxGeometry(5,44,5),kayu,x,22,z);
 // vas tempat air terakhir, dengan tangkai kering
 const profil=[[0,0],[5,0],[7,5],[7.4,11],[5,18],[3,22],[3.8,25]].map(([x,y])=>new T.Vector2(x,y));
 pasangBenda(new T.LatheGeometry(profil,36),mat(0x2f7f86,.18,.1,{side:T.DoubleSide}),-6,0,-72);
 for(const[x,z,a]of[[-7,-72,.25],[-5,-71,-.3],[-6,-73,.05]]){const t=pasangBenda(new T.CylinderGeometry(.12,.16,16,6),mat(0x6d6034,.9),x-Math.sin(a)*7,30,z);t.rotation.z=a}
 // lubang pembuangan: gelap, berbibir logam, jeruji sudah patah
 const lubang=new T.Mesh(new T.CircleGeometry(3.2,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x020203}));lubang.position.set(LX,.05,LZ);benda.add(lubang);
 const logam=mat(0xb8c0c8,.25,.9);pasangBenda(new T.TorusGeometry(3.4,.28,10,48).rotateX(Math.PI/2),logam,LX,.2,LZ);for(const x of[-2.3,2.3])pasangBenda(new T.BoxGeometry(.25,.12,4),logam,LX+x,.1,LZ);
 // tampungan: tutup botol biru berisi air, dipikul empat orang
 const tutup=new T.Group(),biru=mat(0x6fb6e0,.35,0,{side:T.DoubleSide,emissive:0x123848});
 pasangBenda(new T.CylinderGeometry(1.6,1.6,1.1,36,1,true),biru,0,.55,0,tutup);pasangBenda(new T.CylinderGeometry(1.6,1.6,.1,36),biru,0,.05,0,tutup);pasangBenda(new T.TorusGeometry(1.6,.09,10,44).rotateX(Math.PI/2),biru,0,1.1,0,tutup);
 const air=pasangBenda(new T.CylinderGeometry(1.52,1.52,.06,36),mat(0x2a9bd6,.06,.1,{emissive:0x1d6a90}),0,1,0,tutup);
 tutup.position.set(RUTE[0][0],.2,RUTE[0][1]);
 const regu=new(siapOrang(D.orang,D.popor))(S,tutup);
 regu.g.traverse(m=>{if(m.isMesh&&m.material.map){m.material.emissive.copy(m.material.color).multiplyScalar(.14);m.material.emissiveMap=m.material.map}});

 let awas=0,goyang=0;
 function ukuran(){air.position.y=.14+g.air/100*.86;air.visible=g.air>0}
 function hud(){$('bar').firstChild.style.width=g.air+'%';$('nBawang').textContent=g.air>99?'Air bekal penuh':g.air>0?`Air bekal ${Math.ceil(g.air)}%`:'Air bekal habis';$('nTim').textContent=KATA[g.tim.st]||'';$('barTim').firstChild.style.width=g.tim.maju()*100+'%';$('kanan').textContent=`Hewan diusir ${g.usir}`}
 function lahir([,jenis,s]){const[tx,tz]=g.tim.p,batas=z=>jepit(z,-100,-7),s2=s||(Math.random()<.5?-1:1);
  const J=s?[[tx+s*acak(26,31),batas(tz+acak(-14,4))],[tx+s*acak(14,17),batas(tz+acak(-10,4))],[tx+s*3,tz]]:[[tx+s2*acak(14,22),tz-acak(30,36)],[tx+s2*acak(5,9),tz-acak(14,18)],[tx,tz-3]];
  let r;
  if(jenis==='tikus'){const m=buat(SET.tinggi*acak(.92,1.08),true);r={m,o:new Otak(J,Math.random,{...RASA6,jalan:SET.jalan*.85,lari:SET.lari}),en:0}}
  else{const m={akar:new T.Group()};K.buat(m);const k=ATUR.besar;m.akar.scale.setScalar(k*acak(.92,1.08));m.akar.position.set(J[0][0],0,J[0][1]);for(const x of m.mesh)x.material.emissive.setRGB(.11,.045,.015);
   m.bola=()=>{m.akar.updateMatrixWorld(true);return[[.55,.8,.5],[.5,0,.62],[.5,-.75,.55]].map(([y,z,j])=>[m.akar.localToWorld(V(0,y,z)),j*k])};r={m,o:new OtakKecoa(J,Math.random,KECOA6),kecoa:true}}
  Object.assign(r,{lk:0,sisi:s2});S.add(r.m.akar);g.L.push(r);pesan(!s?'Ada yang menyusul dari belakang':`${jenis==='tikus'?'Anak tikus':'Kecoa'} dari ${s<0?'kiri':'kanan'}`,1.4)}
 function gambarKecoa(r,dt){const{m,o}=r,a=m.akar;a.position.set(o.x,0,o.z);let b=o.arah-a.rotation.y;b=Math.atan2(Math.sin(b),Math.cos(b));a.rotation.y+=b*Math.min(1,dt*14);m.laju=o.v;m.sisiMati=o.st==='telentang'?r.sisi:0;m.tMati=o.t;if(!m.sisiMati)m.tubuh.rotation.z=0;m.mx.update(dt)}
 function tumpah(r,besar,d,p){const[tx,tz]=g.tim.p;g.air=Math.max(0,g.air-besar);ukuran();goyang=(r.o.x<tx?-1:1)*.2;B.senggol(d,p);semburan(V(tx+(r.o.x-tx)*.45,2.4,tz+(r.o.z-tz)*.45),0x8fd4f0,12,.8);pesan(r.kecoa?'Kecoa menyenggol air!':'Tikus meminum air!',1.3)}

 return{n:6,regu,tutup,judul:'Misi 6: Air terakhir',isi:'Tim memikul air terakhir dari vas ke lubang pembuangan, dan kali ini tidak berhenti. Anak tikus yang lambat dan kecoa yang cepat datang bersamaan. Yang sampai di tim menumpahkan airnya. Jangan sampai air bekalnya habis.',
  adegan:[],sesudah:[['p11','Tim membawa air terakhir dari vas ke lubang pembuangan. Induk tikus mengejar, dan mereka terpaksa turun tanpa jalan pulang.']],suasana:'siang',
  pasang(){S.add(benda,regu.g,tutup);S.remove(D.bawang,...D.perabot)},lepas(){S.remove(benda,regu.g,tutup);S.add(...D.perabot)},
  mulai(){awas=goyang=0;Object.assign(g,{n:0,air:100,lama:0,beres:0,tim:new Tim({...TIM,perintah:false,bahaya:0},RUTE)});const t=g.tim;t.st='bawa';t.u=1;t.tempel(0);ukuran();regu.gerak(.01,t);hud()},
  hud,orang:()=>regu.O,perintah(){},kameraPeluru:()=>false,
  kena(h){const r=h.r,p=pan(h.p);if(!r.o.kena())return;B.buk(h.d,p);if(r.kecoa){B.derik(h.d,p);semburan(h.p,0x7a4a24,9,.7)}else{B.cicit(h.d,p,5);semburan(h.p,0x6a5442,16)}g.usir++;hud();pesan(`Kena, ${Math.round(h.d)} m`,1.3)},
  meleset(h){for(const r of g.L)if(r.o.nyaris(h.p.x,h.p.z))(r.kecoa?B.derik:B.cicit)(h.d,pan(h.p),1)},
  akhir(m){const a=g.tembak?Math.round(g.kena/g.tembak*100):0;return[m?'Airnya sampai':'Air bekal habis',(m?`Tersisa ${Math.ceil(g.air)}% untuk turun mencari sumber air. `:`Air habis saat tim baru ${Math.floor(g.tim.maju()*100)}% jalan. Semua selamat, coba lagi. `)+`Tembakan kena ${g.kena} dari ${g.tembak} (${a}%).`]},
  maju(dt){const tim=g.tim;tim.r.bawa=SET.bawa;
   if(!g.beres){
    for(const k of tim.langkah(dt,[],false))if(k==='sampai'){const d=Math.hypot(tim.p[0]-MATA.x,tim.p[1]-MATA.z);B.buk(d,pan(V(tim.p[0],1,tim.p[1])));pesan('Air sampai di lubang pembuangan',2.2);for(const r of g.L)r.o.pulang();g.beres=g.t;g.menang=true}}
   else tim.langkah(dt,[],false);
   regu.gerak(dt,tim);goyang*=Math.max(0,1-dt*4);tutup.rotation.z+=goyang;
   if(!g.beres){while(g.n<GILIR.length&&g.t>=GILIR[g.n][0]){lahir(GILIR[g.n]);g.n++;g.lama=g.t}
    if(g.n>=GILIR.length&&g.t>g.lama+ATUR.selang){lahir([0,g.n%2?'kecoa':'tikus',g.n%3-1]);g.n++;g.lama=g.t}}
   awas-=dt;const[tx,tz]=tim.p;
   for(const r of g.L){const o=r.o;if(o.st==='pergi')continue;
    // sasaran ikut tim yang berjalan; yang tertinggal mengejar lagi
    const x=o.x-tx,z=o.z-tz,h=Math.hypot(x,z)||1,jauh=ATUR.jauh[r.kecoa?'kecoa':'tikus'],ujung=o.J.length-1;
    if(r.kecoa?['lari','diam','senggol'].includes(o.st):['jalan','endus','makan'].includes(o.st)){o.J[ujung]=[tx+x/h*jauh,tz+z/h*jauh];
     if((o.st==='senggol'||o.st==='makan')&&h>jauh+1.2){o.i=ujung;o.ganti(r.kecoa?'lari':'jalan')}}
    const po=V(o.x,.8,o.z),d=po.distanceTo(MATA),p=pan(po);
    for(const k of o.langkah(dt)){if(k==='pergi')r.m.akar.visible=false;if(!g.beres&&k==='gigit')tumpah(r,ATUR.gigit,d,p);if(!g.beres&&k==='senggol')tumpah(r,ATUR.senggol,d,p)}
    if(awas<=0&&h<14&&h>6&&(r.kecoa?o.aktif():o.st==='jalan')){awas=6;pesan(x<0?'Kiri, sudah dekat!':'Kanan, sudah dekat!',1.3)}
    if(r.kecoa){gambarKecoa(r,dt);if((r.lk+=o.v*dt)>.7){r.lk=0;B.gesek(d,p)}}
    else{r.m.gerak(dt,o);if((r.lk+=o.v*dt)>r.m.skala*.02){r.lk=0;B.langkah(d,p)}if(o.st==='endus'&&(r.en-=dt)<0){r.en=.16;B.endus(d,p)}}}
   if(g.air<=0&&!g.beres){g.beres=g.t;g.menang=false;B.byur(20);pesan('Airnya habis',2);for(const r of g.L)r.o.pulang()}
   hud();
   if(g.beres&&g.t>g.beres+2.4)return E.selesai(g.menang)}}}
