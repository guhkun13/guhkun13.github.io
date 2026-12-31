// Misi 9: puncak (panel 15). Saluran air, fajar. Sena turun ke lantai; induk tikus menjulang di dekatnya, laba-laba merunduk di belakang anak tikus.
// Anak tikus mondar-mandir, jadi celah tembaknya buka-tutup. Satu peluru: kena anak tikus, meleset, atau terlambat = kalah.
import*as T from'three';import{saluran,pembuatLaba}from'./laba.js';import{siapTikus}from'./tikus.js';
// siap: detik Sena selesai memompa; batas: detik sampai laba-laba menyergap; awas: aba-aba sebelum batas; lompat: lama sergapan (harus lebih singkat dari memompa)
export const ATUR={mata:2.7,siap:5,batas:24,awas:4,lompat:.7,ayun:1.9,kala:5.2};
const jepit=(x,a,b)=>Math.min(b,Math.max(a,x)),AZ=-24;

export function misi9(E){const{S,D,g,B,$,V,MATA,pesan,pan,semburan}=E,benda=new T.Group(),tinggiLama=MATA.y;
 saluran(benda);const laba=pembuatLaba(V),buat=siapTikus(D.tikus);
 // fajar masuk dari ujung saluran, supaya sasaran terpisah dari gelap
 const fajar=new T.PointLight(0xffc890,360,60,1.6);fajar.position.set(3,9,AZ-14);
 const isi=new T.PointLight(0xffd8b0,120,40,1.6);isi.position.set(5,6,AZ+9);benda.add(fajar,isi);
 let anak,induk,L,tk=0,sebab='';
 const bahaya=()=>jepit((g.t-ATUR.siap)/ATUR.batas,0,1);
 function hud(){$('bar').firstChild.style.width=g.tembak?'0%':'100%';$('nBawang').textContent=g.tembak?'Peluru sudah ditembakkan':'Satu tembakan';$('nTim').textContent='Laba-laba mendekat';$('barTim').firstChild.style.width=bahaya()*100+'%';$('kanan').textContent=''}

 function taruhLaba(dt){const{m,o}=L,a=m.akar,aktif=o.st!=='intai';a.position.set(o.x,o.y,o.z);a.rotation.y=o.st==='kabur'?Math.PI:0;
  m.jalan+=dt*(aktif?18:2);for(const k of m.kaki)k.k.rotation.x=Math.sin(m.jalan+k.f)*(aktif?.2:.04);
  const nyala=o.desis||o.st==='serang',besar=(nyala?1.7+Math.sin(g.t*18)*.25:.8)*(1-.6*g.z);for(const h of m.H){h.scale.setScalar(besar);h.visible=o.st!=='kabur'}
  m.mata.color.setHex(nyala?0xffe0b0:0xff8a40);m.badan.position.y=-.5+(o.desis?Math.sin(g.t*25)*.07:0);m.kulit.emissive.setRGB(.035,.018,.012)}
 function gambar(dt){anak.m.gerak(dt,anak.o);induk.m.gerak(dt,induk.o)}
 function serang(alasan){const{o}=L;if(o.st!=='intai')return;o.st='serang';o.t=0;o.p0=V(o.x,o.y,o.z);sebab=alasan;const d=o.p0.distanceTo(MATA);B.desis(d,pan(o.p0));pesan(alasan==='meleset'?'Meleset! Laba-laba melompat':'Laba-laba melompat!',1.6)}
 function tamat(menang,alasan){if(g.beres)return;g.beres=g.t;g.menang=menang;if(alasan)sebab=alasan;
  if(menang){pesan('Kena! Laba-laba pergi',2.4)}else if(sebab==='anak'){pesan('Anak tikusnya kena!',2.2);anak.o.st='lompat';anak.o.t=0;B.berat()}else{B.berat();pesan('Laba-laba lebih dulu',2.2)}}

 function bersih(){if(induk){S.remove(induk.m.akar);induk=null}L?.m.buang();L=anak=null}
 return{n:9,judul:'Misi 9: Satu tembakan',isi:'Induk tikus siap menerkammu, dan laba-laba siap menerkam anaknya. Kau hanya sempat menembak sekali. Pilih laba-laba. Tunggu celah di dekat anak tikus: kena anaknya, meleset, atau terlambat, semuanya kalah.',
  adegan:[['p15','Induk tikus siap menerkam Sena, dan laba-laba siap menerkam anaknya. Sena hanya sempat menembak sekali, dan ia memilih laba-laba.']],
  sesudah:[['p16','Induk itu membiarkan mereka lewat, dan air mengalir ke koloni. Di gang luar, lampu orang lain berkedip minta tolong, lalu padam satu per satu.']],
  tamat:'Air mengalir ke koloni. Sena, Mirah, Wulan, dan Togar pulang. Di gang luar, masih ada lampu yang minta tolong. Terima kasih sudah berjaga.',
  suasana:'lampu',
  pasang(){S.add(benda);S.remove(D.bawang,D.kaleng,...D.perabot);MATA.y=ATUR.mata},
  lepas(){bersih();S.remove(benda);S.add(D.kaleng,...D.perabot);MATA.y=tinggiLama},
  mulai(){bersih();Object.assign(g,{beres:0,menang:false,isi:ATUR.siap,pitch:-.07});tk=0;sebab='';
   const ma=buat(1.6,true),oa={st:'jalan',t:0,v:0,putar:0,x:-ATUR.ayun,z:AZ,arah:Math.PI/2,kena(){return true},pulang(){}};
   // bola anak tikus dipersempit sedikit supaya celah yang terlihat memang bisa ditembak
   const asli=ma.bola.bind(ma);ma.bola=()=>asli().map(([c,j])=>[c,j*.82]);anak={m:ma,o:oa};
   const ml=laba();ml.akar.scale.setScalar(.95);ml.bola=()=>{ml.akar.updateMatrixWorld(true);return[[0,.95,.8,.8],[0,1,-1.1,1]].map(([x,y,z,r])=>[ml.akar.localToWorld(V(x,y,z)),r*.95])};
   L={m:ml,o:{st:'intai',t:0,x:0,y:.12,z:AZ-9,desis:false,kena(){return true},pulang(){}}};
   const mi=buat(3.2,false);induk={m:mi,o:{st:'endus',t:0,v:0,putar:0,x:-7,z:-11.5,arah:Math.atan2(7,12.7)}};mi.akar.userData.regu=true;
   S.add(ma.akar,ml.akar,mi.akar);g.L.push(anak,L);taruhLaba(0);gambar(.02);hud();B.berat();pesan('Induk tikus di belakangmu. Ada mata di balik anaknya',3.5)},
  hud,orang:()=>induk?[induk.m]:[],perintah(){},kameraPeluru:()=>true,
  // peluru yang mengarah ke induk ditahan: ia tidak pernah jadi sasaran, dan tembakan tidak terbuang
  teman(){g.tembak--;pesan('Bukan dia. Incar laba-laba',2)},
  kena(h){const p=pan(h.p);if(g.beres)return;B.buk(h.d,p);
   if(h.r===L){B.derik(h.d,p);semburan(h.p,0x5a4030,14,.8);L.o.st='kabur';L.o.t=0;g.usir++;tamat(true)}
   else{B.cicit(h.d,p,6);semburan(h.p,0x8a7a62,10,.8);tamat(false,'anak')}},
  meleset(){},
  akhir(m){return m?['Mereka lewat','Satu peluru, tepat di laba-laba. Induk tikus melihat anaknya selamat, lalu menyingkir.']:sebab==='anak'?['Anak tikusnya kena','Induknya tidak akan membiarkan kalian lewat. Tunggu celahnya, lalu tembak laba-laba.']:sebab==='meleset'?['Meleset','Hanya sempat satu tembakan, dan laba-laba melompat lebih dulu. Coba lagi.']:['Laba-laba lebih dulu','Terlalu lama menunggu. Coba lagi.']},
  maju(dt){const a=anak.o,l=L.o;if(induk.o.st==='endus')induk.o.t+=dt;a.t+=dt;l.t+=dt;
   if(g.tembak!==tk){tk=g.tembak;if(!g.peluru&&!g.beres)serang('meleset')}
   if(!g.beres){
    if(l.st==='intai'){
     // anak tikus mondar-mandir di depan laba-laba
     const x=-Math.cos(g.t/ATUR.kala*Math.PI*2)*ATUR.ayun,dx=x-a.x;a.v=Math.abs(dx)/Math.max(dt,1e-3);a.x=x;
     const ke=Math.sin(g.t/ATUR.kala*Math.PI*2)>=0?Math.PI/2:-Math.PI/2,b=ke-a.arah;a.arah+=jepit(b,-5*dt,5*dt);
     l.z=AZ-9+5.6*jepit(g.t/(ATUR.siap+ATUR.batas*.5),0,1);l.x=Math.sin(g.t*.7)*.25;
     if(!l.desis&&g.t>ATUR.siap+ATUR.batas-ATUR.awas){l.desis=true;B.desis(26,0);pesan('Ia mau melompat!',1.6)}
     if(!g.peluru&&g.t>=ATUR.siap+ATUR.batas)serang('lambat')}
    else if(l.st==='serang'){a.v=0;const u=Math.min(1,l.t/ATUR.lompat);l.x=T.MathUtils.lerp(l.p0.x,a.x,u);l.z=T.MathUtils.lerp(l.p0.z,a.z-1,u);l.y=.12+Math.sin(u*Math.PI)*2.4;if(u>=1){a.st='lompat';a.t=0;tamat(false)}}}
   else{
    if(l.st==='kabur'){l.z-=14*dt;l.x+=9*dt;if(l.t>1.6){L.m.akar.visible=false}}
    const t=g.t-g.beres;
    if(g.menang&&t>1){const tx=induk.o.x-3.5,tz=induk.o.z-7;const dx=tx-a.x,dz=tz-a.z,d=Math.hypot(dx,dz);a.v=d>.3?5:0;if(a.v){a.arah=Math.atan2(dx,dz);a.x+=dx/d*Math.min(d,5*dt);a.z+=dz/d*Math.min(d,5*dt)}
     // induknya turun dari posisi menerkam lalu menyingkir
     const i=induk.o;i.st='jalan';if(t<3){i.v=1.6;i.arah=-Math.PI*.6;i.x+=Math.sin(i.arah)*1.6*dt;i.z+=Math.cos(i.arah)*1.6*dt}else i.v=0}
    else a.v=0}
   gambar(dt);if(L.m.akar.visible)taruhLaba(dt);hud();
   if(g.beres&&g.t>g.beres+(g.menang?4.5:2.4))return E.selesai(g.menang)}}}
