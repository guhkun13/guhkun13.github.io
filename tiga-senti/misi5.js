// Misi 5: gelas terbalik, ruang makan sore (panel 9). Tiga orang menahan tuas yang mengangkat gelas, Wulan menarik Togar.
// Tim tidak bisa pindah. Semut datang dari segala arah; tiap semut yang menempel melemahkan pegangan. Pegangan habis = gelas jatuh = kalah.
import*as T from'three';import{siapOrang}from'./orang.js';import{bentuk}from'./misi4.js';
export const GELAS=[-8,-23];
// kuras: pegangan hilang per detik per semut menempel; pulih: per detik saat tim bersih; tarik: kemajuan Wulan per detik;
// selang: detik antar semut (awal, akhir); kepung: saat kemajuan (%) semut menyerbu dari semua arah sekaligus
export const ATUR={kuras:3.2,pulih:1.5,teman:12,tarik:1.35,laju:2.1,cepat:3.3,selang:[2.7,1.7],kepung:[30,62,86]};
const acak=(a,b)=>a+Math.random()*(b-a),jepit=(x,a,b)=>Math.min(b,Math.max(a,x));
const R_BAWAH=2.6,TINGGI=6.4;
// lima arah datang, titik awalnya relatif terhadap gelas
const ARAH=[['kiri',-21,0],['kanan',31,-2],['belakang gelas',1,-27],['kiri dekat',-10,11],['kanan dekat',23,9]];

export function misi5(E){const{S,D,g,B,$,V,MATA,pesan,pan,semburan}=E,Orang=siapOrang(D.orang,D.popor).Orang,[GX,GZ]=GELAS;
 const benda=new T.Group(),kawanan=new T.Group(),orang=new T.Group(),kacaG=new T.Group();
 // regu = tidak menahan peluru (gelas tembus supaya semut di belakangnya tetap bisa dibidik)
 kawanan.userData.regu=orang.userData.regu=kacaG.userData.regu=true;
 const bahan=new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.15});
 const jala=[1,1.75].map(k=>[0,1].map(f=>{const m=new T.InstancedMesh(bentuk(f,k,0x140d0a,0x22130c),bahan,200);m.frustumCulled=false;m.castShadow=true;kawanan.add(m);return m}));
 const kayu=new T.MeshStandardMaterial({map:D.popor.map,color:0x9a7450,roughness:.55}),kayuTua=new T.MeshStandardMaterial({map:D.popor.map,color:0x6a2c1a,roughness:.5});
 const balok=(w,h,d,x,y,z,m=kayu)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;benda.add(o);return o};
 // kaki meja dan kursi di kejauhan
 balok(5,44,5,-38,22,-62);balok(5,44,5,39,22,-64);for(const[x,z,h]of[[14,-76,26],[26,-78,26],[14,-90,52],[26,-92,52]])balok(3.4,h,3.4,x,h/2,z);balok(16,2,16,20,27,-84);
 // gelas miring: sumbu putar di bibir kiri
 const kaca=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.05,metalness:.3,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false}),bibir=new T.MeshStandardMaterial({color:0xdff4ff,roughness:.05,metalness:.6,transparent:true,opacity:.75});
 const poros=new T.Group(),gelas=new T.Group();poros.position.set(GX-R_BAWAH,0,GZ);gelas.position.x=R_BAWAH;poros.add(gelas);kacaG.add(poros);
 gelas.add(new T.Mesh(new T.CylinderGeometry(2.2,R_BAWAH,TINGGI,28,1,true),kaca).translateY(TINGGI/2),new T.Mesh(new T.CircleGeometry(2.2,28).rotateX(-Math.PI/2),kaca).translateY(TINGGI));for(const[r,y]of[[R_BAWAH,.08],[2.2,TINGGI]])gelas.add(new T.Mesh(new T.TorusGeometry(r,.1,8,40).rotateX(Math.PI/2),bibir).translateY(y));
 // tuas sumpit dan ganjalnya
 const TUMPU=[GX+5.6,1.55];balok(.9,TUMPU[1],1.1,TUMPU[0],TUMPU[1]/2,GZ);
 const tuas=balok(1,.24,.24,0,0,GZ,kayuTua);
 const terang=m=>{if(m.isMesh){m.material.emissive.copy(m.material.color).multiplyScalar(.14);m.material.emissiveMap=m.material.map}};
 const buat=(k,d)=>{const o=new Orang(k);orang.add(o.akar);o.akar.traverse(terang);o.data={v:0,k,s:1,...d};return o};
 const togar=buat(2,{st:'sembunyi'}),wulan=buat(1,{st:'sembunyi'});
 // tiga penahan di bawah ujung tuas, berselang di depan dan belakang batang
 const PENAHAN=[[7.4,.56,0],[8.7,-.56,3],[10,.56,0]].map(([x,z,k])=>buat(k,{x:GX+x,z:GZ+z,arah:z>0?Math.PI:0,st:'pikul'}));
 const TIM=[wulan,...PENAHAN];

 const kosong=new T.Object3D(),d=new T.Object3D();
 let semut=[],pegang=100,keluar=0,serbu=0,kepungKe=0,krek=0,jatuh=0,menang=0,sudut=0,urut=[],sebut=0;
 function tambah(arah,cepat){const[nama,dx,dz]=ARAH[arah],x=GX+dx,z=GZ+dz,sasaran=TIM[Math.floor(Math.random()*TIM.length)];
  const a={x:x+acak(-2.5,2.5),z:z+acak(-2,2),arah:0,s:cepat?.95:1.3,j:cepat?0:1,laju:cepat?ATUR.cepat:ATUR.laju,st:'serbu',t:0,f:Math.random()*9,sasaran,nama,sudut:acak(0,7),putar:Math.random()<.5?-1:1};
  a.o={get st(){return a.st==='kabur'||a.st==='mati'?'pergi':a.st},kena(){},pulang(){}};
  a.m={akar:kosong,bola:()=>{const c=Math.sin(a.arah)*a.s,n=Math.cos(a.arah)*a.s;return[[.5,.3],[0,.3],[-.45,.38]].map(([w,y])=>[V(a.x+c*w,y*a.s,a.z+n*w),.46*a.s])}};
  semut.push(a);g.L.push(a);return a}
 // arah diundi per lima supaya tiap sisi kebagian
 function datang(){if(!urut.length)urut=[0,1,2,3,4].sort(()=>Math.random()-.5);const i=urut.pop();tambah(i,Math.random()<.22);if((sebut-=1)<=0){sebut=3;pesan(`Semut dari ${ARAH[i][0]}`,1.3)}}
 function gambar(){const n=[[0,0],[0,0]];
  for(const a of semut){if(a.st==='mati'&&a.t>1.2)continue;const fase=Math.floor(a.f)%2,kecil=a.st==='kabur'?Math.max(.01,1-a.t/2.5):1,mati=a.st==='mati';
   d.position.set(a.x,mati?.45*a.s:0,a.z);d.rotation.set(0,a.arah,mati?Math.min(Math.PI,a.t*12):0);d.scale.setScalar(a.s*kecil);d.updateMatrix();jala[a.j][fase].setMatrixAt(n[a.j][fase]++,d.matrix)}
  jala.forEach((p,j)=>p.forEach((m,f)=>{m.count=n[j][f];m.instanceMatrix.needsUpdate=true}))}
 // sudut angkat mengikuti pegangan; tuas menyentuh bibir gelas dan bertumpu di ganjal
 function susunGelas(dt){const tuju=jatuh?0:.1+.3*pegang/100;sudut+=(tuju-sudut)*Math.min(1,dt*(jatuh?14:4));poros.rotation.z=sudut;
  const bx=GX-R_BAWAH+2*R_BAWAH*Math.cos(sudut),by=2*R_BAWAH*Math.sin(sudut),m=(TUMPU[1]+.12-by)/(TUMPU[0]-bx),ax=bx-.3,ux=GX+10.8,ay=by-.3*m,uy=by+(ux-bx)*m,p=Math.hypot(ux-ax,uy-ay);
  tuas.position.set((ax+ux)/2,(ay+uy)/2,GZ);tuas.rotation.z=Math.atan2(uy-ay,ux-ax);tuas.scale.x=p;
  return x=>by+(x-bx)*m}
 function gerakOrang(dt){const tinggi=susunGelas(dt),goyang=pegang<50&&!menang?Math.sin(g.t*22)*.05*(1-pegang/50):0;
  for(const o of PENAHAN)o.gerak(dt,o.data,{u:jepit((tinggi(o.data.x)-.16)/1.34,0,1.25),goyang});
  const k=keluar/100,w=wulan.data,t=togar.data;
  if(jatuh){Object.assign(w,{x:GX+1,z:GZ+.3,arah:-Math.PI/2});Object.assign(t,{x:GX-.7,z:GZ,arah:Math.PI/2})}
  else{Object.assign(w,{x:GX+3.2+.9*k,z:GZ+.7,arah:-Math.PI/2});Object.assign(t,{x:GX-.8+3.4*k,z:GZ+.5*k,arah:Math.PI/2})}
  if(menang){w.st=t.st='jalan';w.arah=t.arah=0}
  wulan.gerak(dt,w);togar.gerak(dt,t)}
 const menempel=()=>semut.filter(a=>a.st==='tempel').length;
 function hud(){const n=menempel();$('bar').firstChild.style.width=pegang+'%';$('nBawang').textContent=`Pegangan gelas ${Math.ceil(pegang)}%`+(n?`, ${n} semut menempel`:'');$('nTim').textContent=`Togar keluar ${Math.floor(keluar)}%`;$('barTim').firstChild.style.width=keluar+'%';$('kanan').textContent=`Semut diusir ${g.usir}`}

 return{n:5,O:TIM,judul:'Misi 5: Gelas terbalik',isi:'Ruang makan, sore. Tiga orang menahan tuas, Wulan menarik Togar keluar. Tim tidak bisa pindah. Semut datang dari segala arah: tiap semut yang menempel melemahkan pegangan mereka. Kalau pegangan habis, gelasnya jatuh lagi. Jangan sampai pelurumu mengenai teman.',
  adegan:[['p09','Gelas terangkat, Wulan menarik Togar, dan semut sudah sampai di kaki mereka. Kalau Sena meleset, gelas itu jatuh menimpa keduanya.']],
  sesudah:[['p10','Togar selamat, tetapi keran berhenti menetes. Ia menunjuk lubang pembuangan: “Aku dengar air di bawah sana.”']],suasana:'sore',
  togar,penahan:PENAHAN,
  pasang(){S.add(benda,kawanan,orang,kacaG);S.remove(D.bawang,...D.perabot);D.lantai.material=D.lantaiMakan},
  lepas(){S.remove(benda,kawanan,orang,kacaG);S.add(...D.perabot);D.lantai.material=D.lantaiDapur},
  mulai(){semut=[];urut=[];pegang=100;keluar=0;serbu=1.5;kepungKe=0;krek=5;jatuh=0;menang=0;sebut=0;sudut=.4;togar.data.st=wulan.data.st='sembunyi';Object.assign(g,{pegang,keluar,beres:0});gerakOrang(.5);gambar();hud()},
  hud,orang:()=>[...TIM,togar],perintah(){},kameraPeluru:()=>false,
  kena(h){const a=h.r;if(a.st==='kabur'||a.st==='mati')return;const p=pan(h.p);B.buk(h.d,p);B.derik(h.d,p);semburan(h.p,0x2a1a12,9,.6);
   pesan(a.st==='tempel'?'Lepas dari tim':`Kena, ${Math.round(h.d)} m`,1);a.st='mati';a.t=0;g.usir++;hud()},
  meleset(){},
  // peluru yang kena orang: pegangan goyah
  teman(){if(jatuh||menang)return;pegang=Math.max(0,pegang-ATUR.teman);B.senggol(30,0);pesan('Kena teman sendiri! Pegangan goyah',2);hud()},
  akhir(m){const a=g.tembak?Math.round(g.kena/g.tembak*100):0;return[m?'Togar bebas':'Gelas jatuh lagi',(m?`Togar ditarik keluar dari bawah gelas. Sisa pegangan ${Math.ceil(pegang)}%. `:`Pegangan habis saat Togar baru ${Math.floor(keluar)}% keluar. Tidak ada yang terluka, coba lagi. `)+`Tembakan kena ${g.kena} dari ${g.tembak} (${a}%).`]},
  maju(dt){const n=menempel();
   if(!jatuh&&!menang){
    keluar=Math.min(100,keluar+ATUR.tarik*Math.max(.3,1-.22*n)*dt);
    pegang=jepit(pegang+(n?-ATUR.kuras*n:ATUR.pulih)*dt,0,100);
    if((serbu-=dt)<=0){serbu=ATUR.selang[0]+(ATUR.selang[1]-ATUR.selang[0])*keluar/100;datang()}
    if(kepungKe<ATUR.kepung.length&&keluar>=ATUR.kepung[kepungKe]){kepungKe++;for(let i=0;i<ARAH.length;i++)if(i!==2||kepungKe>1)tambah(i,false);serbu=4;sebut=3;pesan('Dari segala arah!',2);B.derik(12,0)}
    // bunyi tuas mengeluh saat pegangan lemah
    if((krek-=dt)<=0&&(n||pegang<60)){krek=1.2+pegang/30;B.krek(V(GX,2,GZ).distanceTo(MATA));if(pegang<35)pesan('KREK... gelasnya turun',1.2)}
    if(pegang<=0){jatuh=g.t;B.byur(30);B.kaca(10);pesan('BRAK. Gelas jatuh lagi',2.2)}
    else if(keluar>=100){menang=g.t;for(const a of semut)if(a.st!=='mati'){a.st='kabur';a.t=0;a.arah=Math.atan2(a.x-GX,a.z-GZ)}pesan('Togar keluar! Gelas boleh dilepas',2.4)}}
   for(const a of semut){a.t+=dt;
    if(a.st==='serbu'){const q=a.sasaran.data,dx=q.x-a.x,dz=q.z-a.z,h=Math.hypot(dx,dz)||1;a.arah=Math.atan2(dx,dz);a.x+=dx/h*a.laju*dt;a.z+=dz/h*a.laju*dt;a.f+=dt*12;
     // memutari gelas
     if(a.sasaran!==wulan){const gx=a.x-GX,gz=a.z-GZ,r=Math.hypot(gx,gz);if(r<3.6&&r>0){a.x=GX+gx/r*3.6;a.z=GZ+gz/r*3.6}}
     if(h<1.6&&!jatuh){a.st='tempel';a.sudut=Math.atan2(-dx,-dz);const p=V(a.x,0,a.z);B.gigit(p.distanceTo(MATA),pan(p));pesan('Semut menempel!',1.2)}}
    else if(a.st==='tempel'){a.sudut+=dt*.5*a.putar;const q=a.sasaran.data;a.x=q.x+Math.sin(a.sudut)*1.45;a.z=q.z+Math.cos(a.sudut)*1.45;a.arah=a.sudut+Math.PI;a.f+=dt*4}
    else if(a.st==='kabur'){a.x+=Math.sin(a.arah)*7*dt;a.z+=Math.cos(a.arah)*7*dt;a.f+=dt*20;if(a.t>2.5){a.st='mati';a.t=9}}}
   g.pegang=pegang;g.keluar=keluar;g.beres=jatuh||menang;
   gerakOrang(dt);gambar();hud();
   if(jatuh&&g.t>jatuh+2)return E.selesai(false);
   if(menang&&g.t>menang+2.6)return E.selesai(true)}}}
