// Halaman depan (bab 1): gedung beratap hijau, tangga, pohon, kolam. Pemain di z sekitar 33, gedung di z = -52.
// buatGedung({langit}) : pagi, siang, sore (bawaan), hujan, malam. Sesudah terangi(scene) panggil pasangLangit(scene,gedung)
// untuk warna langit, kabut, dan cahaya. gedung.userData.gerak(waktu,dt) menggerakkan hujan dan lampu sorot.
// POS = tiga pos tembak {kamera,lihat}; POS.mobil.bukti = usul tempat 'benda-bukti' (yang dipakai: MEDAN di inti/aturan.js).
// gedung.userData.mobil = mobil bukti, bisa digerakkan.
import{T,mat,V,gabung,kotak,batang}from'./dasar.js';
const Z_GEDUNG=-52;
export const tanah=z=>{const d=Z_GEDUNG+24-z;return d<0?0:Math.min(3.2,.4*(1+Math.floor(d/1.3)))}; // tinggi pijakan, termasuk anak tangga
export const POS={gerbang:{kamera:[0,3.4,33],lihat:[0,5.6,-30]},kolam:{kamera:[15,3.4,6],lihat:[-3,2,-24]},mobil:{kamera:[-13,4.8,17],lihat:[0,1,-16],bukti:[-6.5,0,6]}};
// latar, kabut [dekat,jauh], warna kota, benda langit [warna,jari,x,y], cahaya sekitar [warna,bawah,kuat], cahaya arah [warna,kuat]
export const LANGIT={
 pagi:{latar:'#bfe3ef',kabut:[70,190],kota:'#8fb9c9',bulat:['#fff8d8',8,-55,30],sekitar:['#f4fbff','#6b7f5a',.74],arah:['#fff0d0',.58]},
 siang:{latar:'#86cbef',kabut:[90,230],kota:'#6aa7c4',bulat:['#ffffff',7,24,64],sekitar:['#ffffff','#7d8a62',.66],arah:['#fffaf0',.62]},
 sore:{latar:'#f6b63f',kabut:[70,190],kota:'#dd9138',bulat:['#fff3c4',11,46,34],sekitar:['#fff3d6','#6b7f5a',.75],arah:['#ffe2b0',.75]},
 hujan:{latar:'#7f959c',kabut:[45,150],kota:'#5a6f78',bulat:null,sekitar:['#dbe8ee','#4d5f55',.75],arah:['#c8d8e0',.3]},
 malam:{latar:'#14233f',kabut:[60,180],kota:'#101d35',bulat:['#f4f1ea',5,-42,52],sekitar:['#aebff2','#2c3a55',.7],arah:['#b9c9ff',.35]}};
export function pasangLangit(scene,gedung){const L=LANGIT[gedung.userData.langit];scene.background=new T.Color(L.latar);scene.fog=new T.Fog(L.latar,...L.kabut);
 scene.traverse(o=>{if(o.isHemisphereLight){o.color.set(L.sekitar[0]);o.groundColor.set(L.sekitar[1]);o.intensity=L.sekitar[2]*Math.PI}if(o.isDirectionalLight){o.color.set(L.arah[0]);o.intensity=L.arah[1]*Math.PI}})}
export function buatGedung({langit='sore'}={}){const grup=new T.Group(),L=LANGIT[langit]||LANGIT.sore;grup.userData.langit=LANGIT[langit]?langit:'sore';
const D=[],Z=-52,L0=3.2;D.push([kotak(400,.2,400,0,-.1,-60),'#3c9362'],[kotak(26,.1,90,0,.04,4),'#c6bfb1'],[kotak(400,.1,12,0,.05,34),'#8f8a80']);
for(let i=0;i<8;i++)D.push([kotak(58-i*2,.4,14-i*1.3,0,.2+i*.4,Z+17-i*.65),i%2?'#e4ded2':'#f7f4ee']);
D.push([kotak(66,L0,28,0,L0/2,Z-4),'#d9d2c4'],[kotak(54,9,18,0,L0+4.5,Z-4),'#35596a'],[kotak(60,1,25,0,L0+9.4,Z-3),'#ffffff']);
for(let i=0;i<19;i++)D.push([kotak(.9,9,.9,-27+i*3,L0+4.5,Z+7.6),'#f4f1ea']);
const atap=s=>{const P=[],nu=14,nv=8,t=(i,j)=>{const u=i/nu,v=j/nv*2-1,w=.6+18*Math.sqrt(Math.max(0,1-u*u));return[s*u*40,L0+15+4.6*Math.sin(u*2.8)-9.5*u*u-v*v*5.2*(1-u*.7),Z-3+v*w]};for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=t(i,j),b=t(i+1,j),c=t(i+1,j+1),d=t(i,j+1);s>0?P.push(...a,...c,...b,...a,...d,...c):P.push(...a,...b,...c,...a,...c,...d)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));return g};
D.push([atap(1),'#1f7a61'],[atap(-1),'#1f7a61']);for(let j=0;j<8;j++){const y=v=>L0+15.4-v*v*5.2,a=j/4-1,b=(j+1)/4-1;D.push([batang(V(0,y(a),Z-3+a*18.8),V(0,y(b),Z-3+b*18.8),.9,.9,5),'#0f2f28'])}
for(const[x,h,w]of[[-90,16,14],[-72,10,18],[78,14,16],[96,22,12],[-112,26,14],[118,12,20]])D.push([kotak(w,h,10,x,h/2,-110),L.kota]);
for(const s of[-1,1]){for(let i=0;i<9;i++){const x=s*(20+(i%3)*9+i%2*3),z=22-i*8,h=3+i%4*.6;D.push([batang(V(x,0,z),V(x,h*.6,z),.25,.2,5),'#6b4a2c'],[new T.ConeGeometry(1.9,h*1.3,6).translate(x,h*1.1,z),i%2?'#23714a':'#2b8156'])}D.push([kotak(9,.1,26,s*20.5,.06,-14),'#7fc0c9'])}
grup.add(new T.Mesh(gabung(D),mat));
const surat=document.createElement('canvas');surat.width=1024;surat.height=96;{const k=surat.getContext('2d');k.fillStyle='#0f2f28';k.fillRect(0,0,1024,96);k.fillStyle='#fff';k.font='800 66px "Barlow Condensed",Arial';k.textAlign='center';k.textBaseline='middle';k.fillText('DPR: Dewan Pengerat Rakus',512,52)}
const papan=new T.Mesh(new T.PlaneGeometry(26,2.44),new T.MeshBasicMaterial({map:new T.CanvasTexture(surat)}));papan.position.set(0,L0+7.4,Z+8.2);grup.add(papan);
if(L.bulat){const[c,r,x,y]=L.bulat,matahari=new T.Mesh(new T.CircleGeometry(r,28),new T.MeshBasicMaterial({color:c,fog:false}));matahari.position.set(x,y,-150);grup.add(matahari)}
grup.add(new T.Mesh(gabung(pos()),mat));const van=grup.userData.mobil=new T.Mesh(mobil(),mat);van.position.set(...MOBIL);grup.add(van);
const gerak=[];
if(langit==='malam'){const terang=new T.MeshBasicMaterial({color:'#ffd76a'}),jendela=new T.PlaneGeometry(1.5,2.2);for(let i=0;i<18;i++)if(i%4!==2)for(const y of[2.3,6.2]){const q=new T.Mesh(jendela,terang);q.position.set(-25.5+i*3,L0+y,Z+5.2);grup.add(q)}
 const sinar=new T.MeshBasicMaterial({color:'#fff6b0',transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide}),kerucut=new T.ConeGeometry(4.5,30,14,1,true).translate(0,-15,0);
 for(const s of[-1,1]){const q=new T.Mesh(kerucut,sinar);q.position.set(s*24,24,-14);grup.add(q);gerak.push(w=>{q.rotation.set(Math.sin(w*.5+s)*.45,0,-s*(.55+Math.sin(w*.7)*.3))});}}
if(langit==='hujan'){const n=1400,P=new Float32Array(n*6),acak=i=>(Math.sin(i*127.1)*43758.5453)%1;for(let i=0;i<n;i++){const x=acak(i+1)*45,y=Math.abs(acak(i+2000))*30,z=acak(i+4000)*45-8;P.set([x,y,z,x-.25,y-1.3,z],i*6)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));const air=new T.LineSegments(g,new T.LineBasicMaterial({color:'#e4f2f6',transparent:true,opacity:.55}));air.frustumCulled=false;const air2=air.clone();grup.add(air,air2);gerak.push(w=>{air.position.y=-((w*24)%30);air2.position.y=air.position.y+30})}
grup.userData.gerak=(waktu=0,dt=0)=>gerak.forEach(f=>f(waktu,dt));grup.userData.gerak(0,0);
return grup}
// Benda-benda di tiga pos.
function pos(){const D=[],K=(w,h,d,x,y,z,c)=>D.push([kotak(w,h,d,x,y,z),c]);
 // gerbang: dua pilar, daun pintu terbuka, pagar (di tepi layar, tidak menutupi jalur tikus)
 for(const s of[-1,1]){K(1,3.8,1,s*11,1.9,18,'#f7f4ee');K(1.35,.3,1.35,s*11,3.95,18,'#1f7a61');K(.5,.5,.5,s*11,4.35,18,'#ffd23c');
  for(let i=0;i<12;i++)K(.14,1.5,.14,s*(12+i*1.3),.75,18,'#13211d');K(15,.14,.1,s*19,1.3,18,'#13211d');
  for(let i=0;i<4;i++)K(.14,2.2,.14,s*(11-i*.1),1.1,19+i,'#13211d');K(.12,.14,3.4,s*10.82,1.9,20.5,'#13211d')}
 // kolam: bibir batu, daun teratai, air mancur, geladak pos
 for(const s of[-1,1]){const x=s*20.5;for(const d of[-1,1]){K(.6,.45,26.6,x+d*4.8,.22,-14,'#e4ded2');K(10.2,.45,.6,x,.22,-14+d*13.3,'#e4ded2')}
  for(let i=0;i<7;i++)K(.9,.06,.9,x+(i%3-1)*2.6,.16,-25+i*3.6,'#2b8156');D.push([new T.CylinderGeometry(1.2,1.5,.7,10).translate(x,.35,-14),'#e4ded2'],[new T.ConeGeometry(.5,2.6,8).translate(x,2,-14),'#cdeef2'])}
 K(3.4,.5,3.4,15,.25,6,'#a06a3a');for(const d of[-1.6,1.6]){K(.16,1.5,.16,15+d,1.1,4.4,'#6b4a2c')}K(3.4,.14,.16,15,1.85,4.4,'#6b4a2c');
 return D}
// Mobil bukti terpisah supaya bisa berangkat di akhir misi 3. Asalnya di titik tengah mobil, moncong menghadap -Z.
export const MOBIL=[-13,0,15.5];
function mobil(){const D=[],K=(w,h,d,x,y,z,c)=>D.push([kotak(w,h,d,x,y,z),c]);
 // mobil bukti: pemain berdiri di atapnya
 K(3,2.1,4.6,-13,1.6,15.5,'#1f7a61');K(3.04,.3,4.62,-13,1.7,15.5,'#ffffff');K(2.8,1.5,1.5,-13,1.3,12.5,'#f6b63f');K(2.5,.6,.04,-13,1.6,11.73,'#7fd0ff');K(3.1,.14,4.7,-13,2.72,15.5,'#2b8156');for(const x of[-14.4,-13,-11.6])K(.1,.3,.1,x,2.92,13.3,'#13211d');for(let i=0;i<6;i++)K(.5,.12,.12,-14.25+i*.5,3.08,13.3,i%2?'#ffffff':'#cf1f2e');K(.4,.25,.9,-13,2.2,12.5,'#cf1f2e');
 for(const z of[12.6,16.8])for(const x of[-14.5,-11.5])D.push([new T.CylinderGeometry(.55,.55,.4,10).rotateZ(Math.PI/2).translate(x,.55,z),'#13211d']);
 return gabung(D).translate(-MOBIL[0],0,-MOBIL[2])}
