// Misi 3: ketukan, dapur malam (panel 7). Tim memikul ubi pulang menyusuri cahaya dari pintu ruang makan yang terbuka sedikit.
// Kecoa dan anak tikus datang dari gelap dan baru terlihat di cahaya itu. Ubi habis dimakan = kalah.
// Sesudah ubi sampai, ketukan terdengar lagi: tembak ke pintu, dan ketukan itu membalas.
import*as T from'three';import{siapOrang}from'./orang.js';import{siapKecoa}from'./kecoa.js';import{OtakKecoa,KECOA}from'./otak-kecoa.js';import{siapTikus}from'./tikus.js';import{Otak,RASA}from'./otak.js';import{Tim,TIM}from'./tim.js';
export const PINTU=[0,-133],RUTE=[[0,-52],[1.5,-32],[0,-11]];
// bahaya lebih dekat dari misi 1: hewan baru terlihat di cahaya, pemain perlu sempat menembak
export const ATUR={bahaya:7,gigit:8,gesek:6,besar:1.35,selang:5,tungguBalas:15};
export const KECOA3={...KECOA,laju:6.2,senggolAwal:1.6,senggolTiap:3};
// giliran: [detik muncul, jenis, sisi: -1 kiri, 1 kanan]
export const GILIR=[[3,'kecoa',-1],[12,'tikus',1],[20,'kecoa',1],[27,'tikus',-1],[33,'kecoa',-1],[35,'kecoa',1],[43,'tikus',1],[49,'kecoa',-1],[51,'tikus',1],[57,'kecoa',-1],[58,'kecoa',1],[64,'tikus',-1],[66,'tikus',1]];
const KETUK=[9,37,66];
const KATA={datang:'Tim kembali ke ubi',angkat:'Tim mengangkat ubi',bawa:'Ubi dibawa pulang',taruh:'Tim meletakkan ubi',bubar:'Tim bersembunyi',sampai:'Ubi sampai di koloni'};
const acak=(a,b)=>a+Math.random()*(b-a),jepit=(x,a,b)=>Math.min(b,Math.max(a,x));

export function misi3(E){const{S,D,g,SET,B,$,V,MATA,pesan,pan,semburan}=E,buat=siapTikus(D.tikus),K=siapKecoa(),[PX,PZ]=PINTU;
 const benda=new T.Group();
 // ubi: bola yang dibuat lonjong dan benjol, ungu kusam berbintik
 const geo=new T.SphereGeometry(1,40,26),pos=geo.attributes.position;
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),n=1+.035*Math.sin(x*5+y*3)*Math.sin(z*4-x*2)+.015*Math.sin(y*9+z*7);pos.setXYZ(i,x*3.5*n*(1-.1*x),y*1.9*n,z*2*n)}
 geo.computeVertexNormals();
 // kulit ungu berbintik krem; dipakai juga sebagai pancaran supaya sisi yang membelakangi pintu tetap terbaca
 const c=document.createElement('canvas');c.width=512;c.height=256;const k=c.getContext('2d');k.fillStyle='#8a3a5c';k.fillRect(0,0,512,256);for(let i=0;i<260;i++){k.fillStyle=i%3?'#d9b48c':'#4e1c33';k.beginPath();k.ellipse(Math.random()*512,Math.random()*256,2+Math.random()*5,1+Math.random()*2.5,0,0,7);k.fill()}
 const kulit=new T.CanvasTexture(c);kulit.colorSpace=T.SRGBColorSpace;
 const daging=new T.Mesh(geo,new T.MeshStandardMaterial({map:kulit,roughness:.8,emissive:0x555555,emissiveMap:kulit}));daging.castShadow=daging.receiveShadow=true;daging.rotation.y=Math.PI/2-.8;
 const ubi=new T.Group();ubi.add(daging);ubi.position.set(RUTE[0][0],2.1,RUTE[0][1]);
 const regu=new(siapOrang(D.orang,D.popor))(S,ubi);
 regu.g.traverse(m=>{if(m.isMesh&&m.material.map){m.material.emissive.copy(m.material.color).multiplyScalar(.2);m.material.emissiveMap=m.material.map}});
 // pintu ruang makan: kusen, dua daun gelap, celah terang di tengah
 const kayu=new T.MeshStandardMaterial({map:D.popor.map,color:0x6a4a34,roughness:.7});
 const papan=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);benda.add(o);return o};
 const celah=new T.Mesh(new T.PlaneGeometry(6,82),new T.MeshBasicMaterial({color:0xffc37a,fog:false}));celah.position.set(PX,41,PZ);benda.add(celah);
 for(const s of[-1,1]){papan(7,84,1.6,PX+s*6.5,42,PZ+.4,kayu);papan(1.6,86,2.4,PX+s*10.6,43,PZ+.4,kayu)}
 papan(23,3,2.4,PX,85,PZ+.4,kayu);
 // cahaya dari celah: lampu sorot yang jatuhnya melebar ke arah pemain
 const sorot=new T.SpotLight(0xffc988,7.5,0,.205,.35,0);sorot.position.set(PX,60,PZ);sorot.target.position.set(PX,0,-44);benda.add(sorot,sorot.target);

 let balas=0,tanya=0,ketukan=0,awas=0;
 const ketuk=n=>{B.ketuk(n);pesan(n>1?'TOK TOK TOK… dibalas!':'TOK TOK TOK… dari ruang makan',2)};
 function ukuran(){const n=.6+.4*g.ubi/100;daging.scale.setScalar(n);daging.position.y=-1.9*(1-n)}
 function hud(){$('bar').firstChild.style.width=g.ubi+'%';$('nBawang').textContent=g.ubi>99?'Ubi utuh':`Ubi tinggal ${Math.ceil(g.ubi)}%`;$('nTim').textContent=KATA[g.tim.st];$('barTim').firstChild.style.width=g.tim.maju()*100+'%';$('kanan').textContent=`Hewan diusir ${g.usir}`}
 function lahir([,jenis,s]){const[tx,tz]=g.tim.p,z0=jepit(tz+acak(-12,6),-72,-9),J=[[tx+s*acak(30,36),z0],[tx+s*acak(17,21),jepit(z0+acak(-4,4),-72,-9)],[tx+s*3,tz]];
  let r;
  if(jenis==='tikus'){const m=buat(SET.tinggi*acak(.92,1.08),true);r={m,o:new Otak(J,Math.random,{...RASA,jalan:SET.jalan*1.15,lari:SET.lari,jarakMin:14,jarakMax:24,endusMin:.7,endusMax:1.4}),en:0}}
  else{const m={akar:new T.Group()};K.buat(m);const k=ATUR.besar;m.akar.scale.setScalar(k*acak(.92,1.08));m.akar.position.set(J[0][0],0,J[0][1]);m.bola=()=>{m.akar.updateMatrixWorld(true);return[[.55,.8,.5],[.5,0,.62],[.5,-.75,.55]].map(([y,z,j])=>[m.akar.localToWorld(V(0,y,z)),j*k])};r={m,o:new OtakKecoa(J,Math.random,KECOA3),kecoa:true}}
  Object.assign(r,{lk:0,sisi:s});S.add(r.m.akar);g.L.push(r);pesan(s<0?'Ada bunyi di gelap sebelah kiri':'Ada bunyi di gelap sebelah kanan',1.5)}
 function gambarKecoa(r,dt){const{m,o}=r,a=m.akar;a.position.set(o.x,0,o.z);let b=o.arah-a.rotation.y;b=Math.atan2(Math.sin(b),Math.cos(b));a.rotation.y+=b*Math.min(1,dt*14);m.laju=o.v;m.sisiMati=o.st==='telentang'?r.sisi:0;m.tMati=o.t;if(!m.sisiMati)m.tubuh.rotation.z=0;m.mx.update(dt)}
 function makan(r,besar,d,p){const[tx,tz]=g.tim.p;g.ubi=Math.max(0,g.ubi-besar);ukuran();B.gigit(d,p);semburan(V(tx+(r.o.x-tx)*.75,1.6,tz+(r.o.z-tz)*.75),0xd9a0b0,7,.8);pesan(r.kecoa?'Kecoa menggerogoti ubi':'Tikus menggigit ubi',1.3)}

 return{n:3,regu,ubi,judul:'Misi 3: Ketukan',isi:'Malam. Tim memikul ubi pulang lewat cahaya dari pintu ruang makan. Kecoa dan anak tikus datang dari gelap, dan baru terlihat di cahaya itu. Jangan sampai ubinya habis.',
  adegan:[['p05','Tepat saat semua mengira aman, seekor kecoa menumpahkan tampungannya.'],['p06','Bu Ratmi: “Tadinya cukup sepuluh hari, sekarang tinggal lima. Kita harus menemukan sumber baru.”']],suasana:'gelap',
  pasang(){S.add(benda,regu.g,ubi);S.remove(D.bawang)},lepas(){S.remove(benda,regu.g,ubi)},
  mulai(){balas=tanya=ketukan=awas=0;Object.assign(g,{n:0,ubi:100,lama:0,beres:0,tim:new Tim({...TIM,perintah:false,bahaya:ATUR.bahaya},RUTE)});const t=g.tim;t.st='bawa';t.u=1;t.tempel(0);ukuran();regu.gerak(.01,t);hud()},
  hud,orang:()=>regu.O,perintah(){},kameraPeluru:()=>false,
  kena(h){const r=g.L.find(x=>x===h.r),p=pan(h.p);if(!r.o.kena())return;B.buk(h.d,p);if(r.kecoa){B.derik(h.d,p);semburan(h.p,0x7a4a24,9,.7)}else{B.cicit(h.d,p,5);semburan(h.p,0x6a5442,16)}g.usir++;hud();pesan(`Kena, ${Math.round(h.d)} m`,1.3)},
  meleset(h){if(h.p.z<PZ+4&&Math.abs(h.p.x-PX)<12&&!balas){balas=g.t+1.3;return}
   for(const r of g.L)if(r.o.nyaris(h.p.x,h.p.z))(r.kecoa?B.derik:B.cicit)(h.d,pan(h.p),1)},
  akhir(m){const a=g.tembak?Math.round(g.kena/g.tembak*100):0;return[m?'Ubinya sampai':'Ubinya habis',(m?`Tersisa ${Math.ceil(g.ubi)}% untuk persediaan. Ada orang di balik pintu itu. `:'Tidak ada persediaan. Semua selamat, coba lagi. ')+`Tembakan kena ${g.kena} dari ${g.tembak} (${a}%).`]},
  maju(dt){const tim=g.tim,dPintu=V(PX,3,PZ).distanceTo(MATA);tim.r.bawa=SET.bawa;
   // ketukan: terdengar sesekali; menembak ke pintu membuatnya membalas
   if(!g.beres&&ketukan<KETUK.length&&g.t>=KETUK[ketukan]){ketukan++;ketuk(1)}
   if(balas>0&&g.t>=balas){balas=-1;ketuk(2);if(tanya)g.beres=g.t}
   else if(balas<0&&!tanya&&g.t>KETUK[0]+20)balas=0;
   const lawan=g.L.map(r=>r.kecoa?{st:r.o.aktif()?'jalan':'pergi',x:r.o.x,z:r.o.z}:r.o);
   for(const k of tim.langkah(dt,lawan,false)){const p=pan(V(tim.p[0],1,tim.p[1])),d=Math.hypot(tim.p[0]-MATA.x,tim.p[1]-MATA.z);if(k==='taruh')B.buk(d,p);if(k==='bubar')pesan('Terlalu dekat! Tim lari bersembunyi',2);if(k==='balik')pesan('Aman. Tim kembali ke ubi',1.8);
    if(k==='sampai'){B.buk(d,p);pesan('Ubi sampai di koloni',2);for(const r of g.L)r.o.pulang();g.lama=g.t}}
   regu.gerak(dt,tim);
   if(tim.st!=='sampai'){while(g.n<GILIR.length&&g.t>=GILIR[g.n][0]){lahir(GILIR[g.n]);g.n++;g.lama=g.t}
    if(g.n>=GILIR.length&&g.t>g.lama+ATUR.selang){lahir([0,g.n%3?'kecoa':'tikus',g.n%2?1:-1]);g.n++;g.lama=g.t}}
   awas-=dt;const[tx,tz]=tim.p;
   for(const r of g.L){const o=r.o;if(o.st==='pergi')continue;
    // tujuan akhir mengikuti letak ubi
    const x=o.x-tx,z=o.z-tz,h=Math.hypot(x,z)||1,jauh=r.kecoa?3.6:3.1;if(r.kecoa?['lari','diam'].includes(o.st):o.st==='jalan')o.J[o.J.length-1]=[tx+x/h*jauh,tz+z/h*jauh];
    const po=V(o.x,.8,o.z),d=po.distanceTo(MATA),p=pan(po);
    for(const k of o.langkah(dt)){if(k==='pergi')r.m.akar.visible=false;if(k==='gigit')makan(r,ATUR.gigit,d,p);if(k==='senggol')makan(r,ATUR.gesek,d,p)}
    if(awas<=0&&h<13&&h>6&&(r.kecoa?o.aktif():o.st==='jalan')){awas=6;pesan(x<0?'Kiri, sudah dekat!':'Kanan, sudah dekat!',1.3)}
    if(r.kecoa){gambarKecoa(r,dt);if((r.lk+=o.v*dt)>.7){r.lk=0;B.gesek(d,p)}}
    else{r.m.gerak(dt,o);if((r.lk+=o.v*dt)>r.m.skala*.02){r.lk=0;B.langkah(d,p)}if(o.st==='endus'&&(r.en-=dt)<0){r.en=.16;B.endus(d,p)}}}
   if(g.ubi<=0){hud();return E.selesai(false)}
   if(tim.st==='sampai'&&!g.beres&&g.L.every(r=>r.o.st==='pergi')){
    if(!tanya){tanya=g.t;balas=0;B.ketuk(1);pesan('Ketukan itu lagi. Tembak ke arah pintu.',6)}
    // tidak ditembak juga: Sena tetap mendapat jawaban supaya misi tidak macet
    else if(!balas&&g.t>tanya+ATUR.tungguBalas)balas=g.t}
   if(g.beres&&g.t>g.beres+2.4){hud();return E.selesai(true)}
   hud()}}}
