// Misi 4: barisan semut, ruang makan pagi (panel 8). Togar terkurung di gelas terbalik; tiga barisan semut menutup jalan.
// Semut terlalu banyak untuk ditembak satu-satu: putuskan barisan dengan menembak pemimpinnya.
// Prajurit keluar dari barisan mengejar tim. Enam semut menempel = terkepung = kalah.
import*as T from'three';import{mergeGeometries}from'./vendor/BufferGeometryUtils.js';import{siapOrang}from'./orang.js';
export const GELAS=[0,-56],KOLOM=[-22,-33,-44];
// selang: detik antar prajurit penyerang; kurir: pekerja yang juga melawan arus (pengecoh); prajurit: kepala besar di barisan (pengecoh)
export const ATUR={kepung:6,selang:[8,7,6],prajurit:[0,5,4],kurir:[0,0,5],jalan:.85,serbu:2,pemimpin:2.4};
const acak=(a,b)=>a+Math.random()*(b-a),jepit=(x,a,b)=>Math.min(b,Math.max(a,x));
const TEPI=32,JARAK=1.4;

// semut dari kode: kepala, dada, perut, enam kaki, dua sungut; maju ke +z. fase 0/1 = dua sikap kaki
export function bentuk(fase,kepala,cKepala,cBadan){const bag=[];
 const warnai=(g,w)=>{const c=new T.Color(w),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)c.toArray(a,i*3);g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');bag.push(g)};
 const bola=(r,sx,sy,sz,y,z,w)=>warnai(new T.SphereGeometry(r,9,7).scale(sx,sy,sz).translate(0,y,z),w);
 const ruas=(a,b,r,w)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),g=new T.CylinderGeometry(r,r,d.length(),4,1,true);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));g.translate(...A.add(B).multiplyScalar(.5).toArray());warnai(g,w)};
 bola(.27,.95,.85,1.4,.36,-.42,cBadan);bola(.15,.9,.9,1.6,.34,.08,cBadan);bola(.2*kepala,1.05,.85,1,.38,.45+.05*kepala,cKepala);bola(.06,1,1,1,.32,-.09,cBadan);
 for(const s of[-1,1]){[[.2,.5],[.06,.02],[-.04,-.5]].forEach(([z,zu],i)=>{const g=(i+(s>0?1:0)+fase)%2?.14:-.14,lutut=[s*.34,.45,(z+zu)/2+g*.5];ruas([s*.08,.3,z],lutut,.035,cBadan);ruas(lutut,[s*.52,.01,zu+g],.028,cBadan)});
  const s1=[s*.2,.62,.72+.08*kepala];ruas([s*.08,.45,.55],s1,.022,cKepala);ruas(s1,[s*.32,.42,1+.08*kepala],.018,cKepala)}
 const g=mergeGeometries(bag);for(const b of bag)b.dispose();return g}

export function misi4(E){const{S,D,g,B,$,V,MATA,pesan,pan,semburan}=E,Orang=siapOrang(D.orang,D.popor).Orang,[GX,GZ]=GELAS;
 const benda=new T.Group(),kawanan=new T.Group(),orang=new T.Group();kawanan.userData.regu=orang.userData.regu=true;
 const bahan=new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.15});
 const HITAM=0x140d0a,COKELAT=0x22130c,MERAH=0x6e2812;
 // pekerja dan prajurit digambar sekaligus (instanced), satu jala per sikap kaki
 const jala=[[1,HITAM,COKELAT],[1.75,HITAM,COKELAT]].map(([k,a,b])=>[0,1].map(f=>{const m=new T.InstancedMesh(bentuk(f,k,a,b),bahan,220);m.frustumCulled=false;m.castShadow=true;kawanan.add(m);return m}));
 const gula=new T.InstancedMesh(new T.BoxGeometry(.34,.34,.34),new T.MeshStandardMaterial({color:0xf4f0e6,roughness:.5}),220);gula.frustumCulled=false;kawanan.add(gula);
 const geoBos=[0,1].map(f=>bentuk(f,1.5,MERAH,0x341408));
 // ruang makan: kaki meja dan kursi, gelas terbalik berisi Togar
 const kayu=new T.MeshStandardMaterial({map:D.popor.map,color:0x8a5a3a,roughness:.55});
 const balok=(w,h,d,x,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),kayu);o.position.set(x,h/2,z);o.castShadow=o.receiveShadow=true;benda.add(o)};
 balok(5,44,5,-36,-60);balok(5,44,5,37,-62);balok(3.4,26,3.4,-24,-78);balok(3.4,26,3.4,-12,-80);balok(3.4,52,3.4,-24,-92);balok(3.4,52,3.4,-12,-94);balok(16,2,16,-18,-86);benda.children.at(-1).position.y=27;
 const kaca=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.05,metalness:.3,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false}),bibir=new T.MeshStandardMaterial({color:0xdff4ff,roughness:.05,metalness:.6,transparent:true,opacity:.75});
 const gelas=new T.Group();gelas.position.set(GX,0,GZ);gelas.add(new T.Mesh(new T.CylinderGeometry(2.2,2.6,6.4,28,1,true),kaca).translateY(3.2),new T.Mesh(new T.CircleGeometry(2.2,28).rotateX(-Math.PI/2),kaca).translateY(6.4));for(const[r,y]of[[2.6,.08],[2.2,6.4]])gelas.add(new T.Mesh(new T.TorusGeometry(r,.09,8,40).rotateX(Math.PI/2),bibir).translateY(y));benda.add(gelas);
 const terang=m=>{if(m.isMesh){m.material.emissive.copy(m.material.color).multiplyScalar(.12);m.material.emissiveMap=m.material.map}};
 const togar=new Orang(2);togar.akar.scale.multiplyScalar(1.08);togar.akar.traverse(terang);orang.add(togar.akar);const dTogar={x:GX,z:GZ,arah:0,v:0,k:4,st:'sembunyi'};
 const TEMPAT=[[-.9,0],[.9,.3],[-.7,1.8],[.8,2]];
 const O=TEMPAT.map((_,k)=>{const o=new Orang(k);orang.add(o.akar);o.akar.traverse(terang);o.data={x:0,z:0,arah:Math.PI,v:0,k,st:'jalan'};return o});

 const kosong=new T.Object3D(),d=new T.Object3D();
 let semut=[],kolom=[],tz=-12,serbu=0,kepung=0,ketukan=0,awas=0;
 const zKolom=(k,x)=>KOLOM[k]+1.3*Math.sin(x*.16+k*2.1);
 const putus=()=>kolom.filter(c=>c.putus).length,aktif=()=>kolom.findIndex(c=>!c.putus);
 // satu semut: sasaran tembak (masuk g.L) sekaligus gambar
 function tambah(jenis,k,x,s){const a={jenis,k,x,z:0,arah:0,s,st:'baris',t:0,f:Math.random()*9,v:0};
  a.o={get st(){return a.st==='kabur'||a.st==='mati'?'pergi':a.st},kena(){},pulang(){bubar(a)}};
  a.m={akar:kosong,bola:()=>{const c=Math.sin(a.arah)*a.s,n=Math.cos(a.arah)*a.s,r=a.jenis==='pekerja'?.4:.44;return[[.5,.3],[0,.3],[-.45,.38]].map(([z,y])=>[V(a.x+c*z,y*a.s,a.z+n*z),r*a.s])}};
  a.z=zKolom(k,x);semut.push(a);g.L.push(a);return a}
 function bubar(a){if(a.st==='kabur'||a.st==='mati')return;a.st='kabur';a.t=0;a.arah=acak(0,7)}
 function susun(){semut=[];kolom=KOLOM.map((z,k)=>({k,arus:k%2?-1:1,putus:false}));
  for(const c of kolom){const{k,arus}=c,n=Math.floor(TEPI*2/JARAK);
   for(let i=0;i<n;i++){const a=tambah('pekerja',k,-TEPI+i*JARAK+acak(-.25,.25),acak(.9,1.08));a.v=arus*1.5;a.geser=acak(-.18,.18);a.gula=i%4===1}
   for(let i=0;i<ATUR.prajurit[k];i++){const a=tambah('prajurit',k,-24+i*48/ATUR.prajurit[k]+acak(0,5),1.3);a.v=arus*1.5;a.geser=acak(-.3,.3)}
   for(let i=0;i<ATUR.kurir[k];i++){const a=tambah('pekerja',k,-24+i*48/ATUR.kurir[k]+acak(0,6),1);a.v=-arus*1.8;a.geser=.65}
   const p=tambah('pemimpin',k,acak(8,16)*(Math.random()<.5?-1:1),1.55);p.v=-arus*ATUR.pemimpin;p.geser=.95;p.jeda=acak(1,2.4);p.henti=0;
   p.jala=new T.Mesh(geoBos[0],bahan);p.jala.castShadow=true;p.jala.frustumCulled=false;kawanan.add(p.jala);c.bos=p}}
 // prajurit penyerang keluar dari barisan yang sedang dihadapi
 function serang(){const k=aktif();if(k<0)return;const sisi=Math.random()<.5?-1:1,x=sisi*acak(11,17),a=tambah('prajurit',k,x,1.3);a.st='serbu';pesan(sisi<0?'Prajurit dari kiri':'Prajurit dari kanan',1.4)}
 function gambar(){const n=[[0,0],[0,0]];let ng=0;
  for(const a of semut){if(a.st==='mati'&&a.t>1.2){if(a.jala)a.jala.visible=false;continue}
   const fase=Math.floor(a.f)%2,kecil=a.st==='kabur'?Math.max(.01,1-a.t/2.5):1,mati=a.st==='mati';
   d.position.set(a.x,mati?.45*a.s:0,a.z);d.rotation.set(0,a.arah,mati?Math.min(Math.PI,a.t*12):0);d.scale.setScalar(a.s*kecil);d.updateMatrix();
   if(a.jala){a.jala.geometry=geoBos[fase];a.jala.position.copy(d.position);a.jala.rotation.copy(d.rotation);a.jala.scale.copy(d.scale);
    // berhenti menyapa: badan terangkat
    if(a.henti>0&&a.st==='baris')a.jala.rotation.x=-.28;else a.jala.rotation.x=0}
   else{const j=a.jenis==='pekerja'?0:1;jala[j][fase].setMatrixAt(n[j][fase]++,d.matrix);
    if(a.gula&&a.st==='baris'){d.position.y=.82*a.s;d.position.x+=Math.sin(a.arah)*.5;d.position.z+=Math.cos(a.arah)*.5;d.scale.setScalar(1);d.updateMatrix();gula.setMatrixAt(ng++,d.matrix)}}}
  jala.forEach((p,j)=>p.forEach((m,f)=>{m.count=n[j][f];m.instanceMatrix.needsUpdate=true}));gula.count=ng;gula.instanceMatrix.needsUpdate=true}
 function gerakOrang(dt,v){O.forEach((o,k)=>{const[dx,dz]=TEMPAT[k];Object.assign(o.data,{x:dx,z:tz+dz,v,arah:Math.PI});o.gerak(dt,o.data)});togar.gerak(dt,dTogar)}
 function hud(){$('bar').firstChild.style.width=(1-kepung/ATUR.kepung)*100+'%';$('nBawang').textContent=kepung?`Semut menempel ${kepung} dari ${ATUR.kepung}`:'Tim aman';$('nTim').textContent=`Barisan putus ${putus()} dari 3`;$('barTim').firstChild.style.width=jepit((-12-tz)/(-12-GZ-7),0,1)*100+'%';$('kanan').textContent=`Prajurit diusir ${g.usir}`}

 return{n:4,O,judul:'Misi 4: Barisan semut',isi:'Pagi, ruang makan. Yang mengetuk adalah Togar, terkurung di gelas terbalik. Tiga barisan semut menutup jalan. Putuskan tiap barisan dengan menembak pemimpinnya: lebih besar, kepalanya merah, mondar-mandir dan berhenti menyapa. Enam semut menempel berarti tim terkepung.',
  adegan:[['p08','Yang mengetuk adalah Togar, terkurung di gelas terbalik dan hampir kehabisan tenaga. Barisan semut menutup jalan ke sana.']],suasana:'pagi',
  pemimpin:k=>kolom[k].bos,
  pasang(){S.add(benda,kawanan,orang);S.remove(D.bawang,...D.perabot);D.lantai.material=D.lantaiMakan},
  lepas(){S.remove(benda,kawanan,orang);S.add(...D.perabot);D.lantai.material=D.lantaiDapur},
  mulai(){for(const c of kolom)kawanan.remove(c.bos.jala);tz=-12;serbu=4;kepung=0;ketukan=3;awas=0;Object.assign(g,{sampai:0,beres:0});susun();gerakOrang(.5,0);gambar();hud()},
  hud,orang:()=>[...O,togar],perintah(){},kameraPeluru:()=>false,
  kena(h){const a=h.r,p=pan(h.p);if(a.st==='kabur'||a.st==='mati')return;const d0=h.d;B.buk(d0,p);B.derik(d0,p);semburan(h.p,a.jenis==='pemimpin'?0x9a2e12:0x2a1a12,9,.6);
   const dulu=a.st;a.st='mati';a.t=0;
   if(a.jenis==='pemimpin'){kolom[a.k].putus=true;for(const b of semut)if(b.k===a.k&&b.st!=='tempel')bubar(b);serbu=5;pesan(putus()<3?`Pemimpinnya kena. Barisan bubar, ${3-putus()} lagi`:'Barisan terakhir bubar. Jalan terbuka!',2.4)}
   else if(dulu==='serbu'){g.usir++;pesan(`Kena, ${Math.round(d0)} m`,1.3)}
   else if(dulu==='tempel'){kepung--;g.usir++;pesan('Lepas dari tim',1.3)}
   // salah tembak di barisan mengundang satu prajurit
   else{serang();pesan('Bukan pemimpinnya. Barisan marah, prajurit keluar',2)}
   hud()},
  meleset(){},
  akhir(m){const a=g.tembak?Math.round(g.kena/g.tembak*100):0;return[m?'Sampai di gelas':'Tim terkepung',(m?'Jalan terbuka dan tim sampai ke Togar. Gelasnya masih harus diangkat. ':`Semut terlalu banyak. ${putus()} dari 3 barisan sempat putus. Semua selamat, coba lagi. `)+`Tembakan kena ${g.kena} dari ${g.tembak} (${a}%).`]},
  maju(dt){const k=aktif(),tuju=k<0?GZ+7:KOLOM[k]+5.5;let v=0;
   if(!g.beres&&tz>tuju){v=ATUR.jalan*E.SET.bawa/.6*(1-.08*kepung);tz=Math.max(tuju,tz-v*dt)}
   gerakOrang(dt,v);
   // Togar mengetuk dinding gelas, makin jarang
   if(!g.beres&&(ketukan-=dt)<=0){ketukan=13;B.kaca(V(GX,2,GZ).distanceTo(MATA))}
   if(!g.beres&&k>=0&&(serbu-=dt)<=0){serbu=ATUR.selang[k];serang()}
   awas-=dt;let i=0;
   for(const a of semut){a.t+=dt;
    if(a.st==='baris'){const c=kolom[a.k];let laju=a.v;
     if(a.jenis==='pemimpin'){if(a.henti>0){a.henti-=dt;laju=0}else if((a.jeda-=dt)<=0){a.henti=1.1;a.jeda=acak(1.8,3)}if(Math.abs(a.x)>19&&a.x*a.v>0)a.v=-a.v}
     a.x+=laju*dt;if(a.x>TEPI)a.x-=TEPI*2;if(a.x<-TEPI)a.x+=TEPI*2;
     const z=zKolom(c.k,a.x)+a.geser;a.arah=a.henti>0?Math.PI:Math.atan2(Math.sign(a.v),zKolom(c.k,a.x+Math.sign(a.v))-zKolom(c.k,a.x));a.z=z;a.f+=Math.abs(laju)*dt*5}
    else if(a.st==='serbu'){const dx=-a.x,dz=tz+1-a.z,h=Math.hypot(dx,dz);a.arah=Math.atan2(dx,dz);a.x+=dx/h*ATUR.serbu*dt;a.z+=dz/h*ATUR.serbu*dt;a.f+=dt*12;
     if(h<9&&awas<=0){awas=5;pesan(a.x<0?'Kiri, sudah dekat!':'Kanan, sudah dekat!',1.3)}
     if(h<2.4&&!g.beres){a.st='tempel';a.sudut=Math.atan2(-dx,-dz);kepung++;B.gigit(V(a.x,0,a.z).distanceTo(MATA),pan(V(a.x,0,a.z)));pesan('Semut menempel!',1.3)}}
    else if(a.st==='tempel'){a.sudut+=dt*.25;a.x=Math.sin(a.sudut)*2.3;a.z=tz+1+Math.cos(a.sudut)*2.3;a.arah=a.sudut+Math.PI;a.f+=dt*4}
    else if(a.st==='kabur'){a.x+=Math.sin(a.arah)*7*dt;a.z+=Math.cos(a.arah)*7*dt;a.f+=dt*20;if(a.t>2.5){a.st='mati';a.t=9}}}
   gambar();
   if(kepung>=ATUR.kepung){hud();return E.selesai(false)}
   if(k<0&&!g.sampai&&tz<=tuju){g.sampai=g.t;pesan('Sampai di gelas. Togar masih bernapas',2.4);B.kaca(V(GX,2,GZ).distanceTo(MATA))}
   if(g.sampai){g.beres=g.sampai;if(g.t>g.sampai+2.6){hud();return E.selesai(true)}}
   hud()}}}
