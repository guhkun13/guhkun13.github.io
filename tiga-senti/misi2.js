// Misi 2: tetes keran, dapur malam (panel 5). Empat orang menahan tutup botol di bawah tetesan; kecoa datang dari dua sisi.
// Air penuh = menang. Tampungan disenggol lima kali = tumpah = kalah. Kecoa yang kena jatuh telentang lalu kabur.
import*as T from'three';import{siapOrang}from'./orang.js';import{siapKecoa}from'./kecoa.js';import{OtakKecoa,KECOA}from'./otak-kecoa.js';
// tutup botol dipegang setinggi ANGKAT di atas lantai
const ANGKAT=.85;
export const TUTUP=[0,-38],ATUR={lama:80,tambahMaks:18,senggol:20,besar:1.35};
// giliran: [detik muncul, sisi: -1 kiri, 1 kanan]
export const GILIR=[[2,-1],[11,1],[20,-1],[27,1],[35,-1],[37,1],[46,1],[52,-1],[54,1],[62,-1],[63,1],[70,-1],[72,-1],[76,1]];
export function misi2(E){const{S,D,g,B,$,V,MATA,pesan,pan,semburan}=E,[CX,CZ]=TUTUP,Orang=siapOrang(D.orang,D.popor).Orang,K=siapKecoa();
 const orang=new T.Group(),benda=new T.Group();orang.userData.regu=true;
 const mat=(color,roughness=.5,metalness=0,s={})=>new T.MeshStandardMaterial({color,roughness,metalness,...s});
 const tabung=(r,t,m,x,y,z,ke=benda,buka=false,R=r)=>{const o=new T.Mesh(new T.CylinderGeometry(R,r,t,28,1,buka),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;ke.add(o);return o};
 // tutup botol: dinding terbuka, alas, bibir; air di dalamnya naik
 const tutup=new T.Group(),merah=mat(0xd2402c,.4,0,{side:T.DoubleSide});tutup.position.set(CX,ANGKAT,CZ);tabung(1.15,.9,merah,0,.45,0,tutup,true);tabung(1.15,.08,merah,0,.04,0,tutup);const bibir=new T.Mesh(new T.TorusGeometry(1.15,.07,10,36).rotateX(Math.PI/2),merah);bibir.position.y=.9;tutup.add(bibir);
 const air=tabung(1.08,.02,mat(0x6fc3e8,.08,.1,{emissive:0x1c5a78,transparent:true,opacity:.9}),0,.1,0,tutup);orang.add(tutup);
 // keran dari atas, tetesannya jatuh ke tutup
 const logam=mat(0xaab4bd,.25,.9);tabung(.75,50,logam,CX,36,CZ-2.4);const siku=tabung(.62,3,logam,CX,11,CZ-1.1);siku.rotation.x=Math.PI/2;tabung(.55,1.4,logam,CX,10.3,CZ);tabung(1,.5,logam,CX,13.2,CZ-2.4);
 const tetes=new T.Mesh(new T.SphereGeometry(.2,12,10),mat(0xbfe8ff,.05,0,{emissive:0x3b8fb8}));tetes.scale.y=1.6;benda.add(tetes);
 const lampu=new T.PointLight(0xffc27a,150,34,1.7);lampu.position.set(CX,6.5,CZ+3);benda.add(lampu);
 const O=[0,1,2,3].map(k=>{const a=[.45,2.25,4.03,5.83][k],o=new Orang(k);orang.add(o.akar);o.akar.traverse(m=>{if(m.isMesh){m.material.emissive.copy(m.material.color).multiplyScalar(.22);m.material.emissiveMap=m.material.map}});o.data={x:CX+Math.sin(a)*1.65,z:CZ+Math.cos(a)*1.65,arah:a+Math.PI,v:0,k,st:'pikul'};return o});
 const gerakOrang=dt=>{for(const o of O)o.gerak(dt,o.data,{u:.72})};
 let jatuh=0,air01=0,awas=0;
 function lahir([,s]){const acak=(a,b)=>a+Math.random()*(b-a),x0=s*acak(40,47),z0=acak(-50,-27),akhir=[CX+s*2.8,CZ+acak(-.25,.25)],J=[[x0,z0]];for(const f of[.3,.55,.8])J.push([x0+(akhir[0]-x0)*f,z0+(akhir[1]-z0)*f+acak(-6,6)]);J.push(akhir);
  const r={akar:new T.Group()};K.buat(r);r.akar.scale.setScalar(ATUR.besar*acak(.92,1.08));for(const m of r.mesh)m.material.emissive.setRGB(.11,.045,.015);r.akar.position.set(x0,0,z0);S.add(r.akar);
  const k=ATUR.besar;r.bola=()=>{r.akar.updateMatrixWorld(true);return[[.55,.8,.5],[.5,0,.62],[.5,-.75,.55]].map(([y,z,j])=>[r.akar.localToWorld(V(0,y,z)),j*k])};
  g.L.push({m:r,o:new OtakKecoa(J),lk:0,sisi:s});pesan(s<0?'Kecoa dari kiri':'Kecoa dari kanan',1.4)}
 function gambar(r,dt){const{m,o}=r,a=m.akar;a.position.set(o.x,0,o.z);let b=o.arah-a.rotation.y;b=Math.atan2(Math.sin(b),Math.cos(b));a.rotation.y+=b*Math.min(1,dt*14);m.laju=o.v;m.sisiMati=o.st==='telentang'?r.sisi:0;m.tMati=o.t;if(!m.sisiMati)m.tubuh.rotation.z=0;m.mx.update(dt)}
 function hud(){$('bar').firstChild.style.width=g.tampung+'%';$('nBawang').textContent=g.tampung>99?'Tampungan kokoh':g.tampung>0?`Tampungan goyah, ${Math.ceil(g.tampung)}%`:'Tampungan tumpah';$('nTim').textContent=`Air ${Math.floor(air01*100)}%`;$('barTim').firstChild.style.width=air01*100+'%';$('kanan').textContent=`Kecoa diusir ${g.usir}`}
 return{n:2,O,judul:'Misi 2: Tetes keran',isi:'Malam. Keran cuma menetes, dan tim menahan tutup botol di bawahnya. Jaga sampai penuh. Kecoa datang dari kiri dan kanan; lima senggolan menumpahkan airnya.',
  adegan:[['p04','Induk tikus muncul dan berhenti di depan tim, telinganya robek bekas tembakan Sena dulu. Semua menahan napas sampai ia pergi.']],suasana:'malam',
  pasang(){S.add(orang,benda);S.remove(D.bawang)},lepas(){S.remove(orang,benda)},
  mulai(){const sisa=+(localStorage.getItem('ts-sisa1')||100);
   // makanan dari misi 1 yang pas-pasan membuat tim lebih lambat menampung, dengan batas atas
   Object.assign(g,{n:0,tampung:100,lama:ATUR.lama+Math.min(ATUR.tambahMaks,Math.max(0,100-sisa)*.3),isiAir:0,beres:0});air01=0;jatuh=0;awas=0;tutup.rotation.set(0,0,0);tutup.position.y=ANGKAT;air.visible=true;for(const o of O)o.data.st='pikul';gerakOrang(.5);hud()},
  hud,orang:()=>O,perintah(){},kameraPeluru:()=>false,
  kena(h){const p=pan(h.p);if(!h.r.o.kena())return;B.buk(h.d,p);B.derik(h.d,p);semburan(h.p,0x7a4a24,9,.7);g.usir++;hud();pesan(`Kena, ${Math.round(h.d)} m`,1.3)},
  meleset(h){for(const r of g.L)if(r.o.nyaris(h.p.x,h.p.z))B.derik(h.d,pan(h.p))},
  akhir(m){const a=g.tembak?Math.round(g.kena/g.tembak*100):0;return[m?'Airnya cukup':'Airnya tumpah',(m?'Tutup botol penuh, koloni dapat tambahan air. ':`Baru ${Math.floor(air01*100)}% terisi. Semua selamat, tampung lagi. `)+`Tembakan kena ${g.kena} dari ${g.tembak} (${a}%).`]},
  maju(dt){const dKeran=V(CX,1,CZ).distanceTo(MATA);
   if(!g.beres){g.isiAir+=dt;air01=Math.min(1,g.isiAir/g.lama)}
   const jam=g.t%1.3/1.3,y=10-8.2*(Math.max(0,jam-.45)/.55)**2;tetes.visible=!g.beres;tetes.position.set(CX,y,CZ);tetes.scale.setScalar(Math.min(1,jam/.4));tetes.scale.y*=1.6;if((g.t-dt)%1.3>g.t%1.3&&!g.beres)B.tetes(dKeran);
   air.position.y=.12+air01*.7;gerakOrang(dt);
   while(!g.beres&&g.n<GILIR.length&&g.t>=GILIR[g.n][0]){lahir(GILIR[g.n]);g.n++}
   // setelah gelombang habis, kecoa tetap datang bergantian sampai air penuh
   if(!g.beres&&g.n>=GILIR.length&&g.t>g.n*6){lahir([0,g.n%2?1:-1]);g.n++}
   awas-=dt;
   for(const r of g.L){const o=r.o;if(o.st==='pergi')continue;const po=V(o.x,.6,o.z),d=po.distanceTo(MATA),p=pan(po);
    for(const k of o.langkah(dt)){if(k==='pergi')r.m.akar.visible=false;if(k==='senggol'&&!g.beres){g.tampung=Math.max(0,g.tampung-ATUR.senggol);B.senggol(d,p);semburan(V(CX+r.sisi*1.1,1.8,CZ),0x8fd4f0,10,.6);tutup.rotation.z=r.sisi*.16;pesan('Tampungan disenggol!',1.4)}}
    if(awas<=0&&o.aktif()&&Math.hypot(o.x-CX,o.z-CZ)<14&&o.st!=='senggol'){awas=7;pesan(r.sisi<0?'Kiri, sudah dekat!':'Kanan, sudah dekat!',1.3)}
    gambar(r,dt);if((r.lk+=o.v*dt)>.7){r.lk=0;B.gesek(d,p)}}
   if(!g.beres){tutup.rotation.z*=Math.max(0,1-dt*4);
    if(g.tampung<=0){g.beres=g.t;g.menang=false;air.visible=false;semburan(V(CX,1.6,CZ),0x8fd4f0,60,1.3);B.byur(dKeran);pesan('Tumpah!',2)}
    else if(air01>=1){g.beres=g.t;g.menang=true;pesan('Airnya penuh!',2)}
    if(g.beres)for(const r of g.L)r.o.pulang()}
   else{if(!g.menang){tutup.rotation.z+=(1.5-tutup.rotation.z)*Math.min(1,dt*6);tutup.position.y+=(1-tutup.position.y)*Math.min(1,dt*9)}if(g.t>g.beres+2.4){hud();return E.selesai(g.menang)}}
   hud()}}}
