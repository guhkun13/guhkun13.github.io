// Kawanan: tikus dari tangga gedung (atau dari samping) menuju koper bukti lalu menggigit gembok, dan Lintah yang merayap di pinggir lalu menyedot bukti.
// Letak koper bukti dan titik menggigitnya datang dari MEDAN di aturan.js lewat atur().
import{V}from'../model/dasar.js';import{buatModel}from'../model/index.js';import{tanah}from'../model/gedung.js';import{JENIS,MARAH,KOPER_SIKLUS,LINTAH}from'./aturan.js';import{capkan}from'./peluru.js';
export const AWAL_Z=-45.5;
const halus=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},SAMPING={x:36,z:9.5},TEPI=14,LARI=6.5;

export function buatKawanan(scene,mata){const L=[],pusat=V(),Y=V(0,1,0);let nomor=0,marah=0,M=null;
 const cari=o=>L.find(r=>r.m.akar===o),lintah=r=>r.jenis==='lintah',kerja=r=>r.keadaan==='lari'||r.keadaan==='gigit'||r.keadaan==='sedot';
 const atur=medan=>{M=medan;pusat.set(...medan.bukti)};
 // sisi: 0 dari tangga, -1 dari kiri, 1 dari kanan
 function tambah(jenis,laju=1,{sisi=0,id}={}){const m=buatModel(JENIS[jenis].model),n=nomor++;m.akar.traverse(o=>{if(o.geometry?.type==='CircleGeometry')o.raycast=()=>{}});
  const r={m,jenis,no:n,jalur:(n%2?1:-1)*(1.5+(n*37%50)/50*6.5),fs:n*1.9,laju:laju*M.laju,z:AWAL_Z,x:0,umur:0,keadaan:'lari',gigit:0,sejak:0,terkunci:false,sisi};
  if(jenis==='koper'){r.tahap=0;r.tTahap=n%2}
  if(jenis==='lintah'){r.laju=1;r.id=id;r.hisap=0;r.sisi=sisi||(n%2?1:-1);r.x=r.sisi*TEPI;r.z=-27;m.lama=LINTAH.penuh;m.akar.rotation.y=0;const atas=!L.some(q=>lintah(q)&&kerja(q)&&q.atas);r.atas=atas;
   const t=atas?V(0,1.7*M.skala,0):V(2.7,0,1.1);t.applyAxisAngle(Y,M.putar).add(pusat);const pinggir=V(t.x-pusat.x,0,t.z-pusat.z);r.jalan=[V(r.x,0,pusat.z-1),atas?V(pusat.x+r.sisi*2.6,0,pusat.z-1):t.clone().add(pinggir.setLength(1)),t];r.hadap=atas?M.putar+Math.PI/2:Math.atan2(pusat.x-t.x,pusat.z-t.z)}
  else if(sisi){r.x=sisi*SAMPING.x;r.z=r.z0=SAMPING.z+(n*37%50)/50*2-1}
  scene.add(m.akar);lintah(r)?m.akar.position.set(r.x,0,r.z):tempatkan(r,0);L.push(r);return r}
 // jarak yang masih harus ditempuh sebelum sampai di koper bukti
 const sisaJalan=r=>r.sisi?Math.abs(r.x-pusat.x):pusat.z-r.z;
 const titik=r=>M.tempat[r.tempat??0];
 function tempatkan(r,dt){const J=JENIS[r.jenis],t=titik(r),lx=r.x,lz=r.z;
  if(r.sisi){const masuk=halus(1-(Math.abs(r.x-pusat.x)-3.5)/12),z=r.z0+Math.sin(r.umur*.95+r.fs)*J.liuk*.4;r.z=z+(pusat.z+t[1]-z)*masuk}
  else{const masuk=halus((r.z-(pusat.z-18.5))/14),bebas=r.jalur+Math.sin(r.umur*.95+r.fs)*J.liuk;r.x=bebas+(pusat.x+t[0]-bebas)*masuk}
  r.m.akar.position.set(r.x,tanah(r.z),r.z);
  if(dt>0){let a;if(r.keadaan==='gigit')a=Math.atan2(pusat.x-r.x,pusat.z-r.z);else if(r.jenis==='koper')a=Math.atan2(mata.x-r.x,mata.z-r.z); // koper selalu dihadapkan ke pemain
    else if(r.sisi)a=Math.atan2(-r.sisi*J.laju*1.6,(r.z-lz)/dt);else a=Math.atan2((r.x-lx)/dt,J.laju*1.6);
   const p=r.m.akar.rotation,d=a-p.y;p.y+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,dt*8)}}
 const pilihTempat=r=>{const T=M.tempat,bebas=i=>!L.some(q=>kerja(q)&&q.tempat===i);for(const cocok of[i=>!r.sisi||T[i][0]*r.sisi>0,()=>true])for(let i=0;i<T.length;i++)if(cocok(i)&&bebas(i))return i;return T.length-1};
 const bentuk=r=>r.keadaan==='kabur'?(r.jenis==='koper'?'buka':'lari'):r.jenis==='koper'&&r.keadaan==='lari'?KOPER_SIKLUS[r.tahap].n:r.keadaan;
 function langkahTikus(r,dt,tahan,mulaiGigit){const J=JENIS[r.jenis];r.umur+=dt;let maju=J.laju*r.laju*(marah>0?MARAH.kali:1);
  if(r.jenis==='koper'&&!r.terkunci){r.tTahap+=dt;if(r.tTahap>=KOPER_SIKLUS[r.tahap].d){r.tTahap=0;r.tahap=(r.tahap+1)%KOPER_SIKLUS.length}maju*=KOPER_SIKLUS[r.tahap].maju}
  if(r.tempat===undefined&&sisaJalan(r)<19.5)r.tempat=pilihTempat(r);let sampai=false;
  if(r.sisi){const tx=pusat.x+titik(r)[0];if(Math.abs(r.x-tx)<=dt*maju){r.x=tx;sampai=r.tempat!==undefined}else r.x+=Math.sign(tx-r.x)*dt*maju}
  else{const tuju=r.tempat===undefined?99:pusat.z+titik(r)[1];r.z=Math.min(tuju,r.z+dt*maju);sampai=r.z>=tuju}
  r.m.akar.scale.setScalar(Math.min(1,.05+r.umur/.4));tempatkan(r,dt);if(sampai&&!r.terkunci){r.keadaan='gigit';r.gigit=0;mulaiGigit(r)}}
 function langkahLintah(r,dt,mulaiSedot){const p=r.m.akar.position,T=r.jalan;r.umur+=dt;r.m.akar.scale.setScalar(Math.min(1,.05+r.umur/.4));let sisa=dt*JENIS.lintah.laju;
  while(sisa>0&&T.length){const d=T[0].clone().sub(p),l=d.length();if(l<=sisa){p.copy(T[0]);T.shift();sisa-=l}else{p.addScaledVector(d,sisa/l);sisa=0;const a=Math.atan2(d.x,d.z)-r.m.akar.rotation.y;if(Math.hypot(d.x,d.z)>.1)r.m.akar.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*3)}}
  r.x=p.x;r.z=p.z;if(!T.length&&!r.terkunci){r.keadaan='sedot';mulaiSedot(r)}}
 // dt sudah dikali kecepatan dunia. tahan = kamera peluru sedang berjalan: tidak ada yang maju. aman = gigitan tidak dihitung (kamera peluru, misi selesai).
 function langkah(dt,waktu,{aman=false,tahan=false}={},{gigitan,mulaiGigit,mulaiSedot,menyedot,cap}={}){if(!tahan)marah=Math.max(0,marah-dt);
  for(let i=L.length;i--;){const r=L[i],J=JENIS[r.jenis];let pose=bentuk(r);
   if(r.keadaan==='disegel'){const s=r.sejak;r.sejak+=dt;capkan(r,r.sejak);if(s<=.42&&r.sejak>.42)cap?.(r);if(r.sejak>3)r.m.akar.scale.setScalar(Math.max(.01,1-(r.sejak-3)/.35));if(r.sejak>3.35){scene.remove(r.m.akar);L.splice(i,1);continue}}
   else if(tahan){if(!r.terkunci&&pose==='lari'&&r.jenis==='amplop')pose='diam'}
   else if(r.keadaan==='kabur'){r.sejak+=dt;r.z-=dt*LARI;r.m.akar.position.set(r.x,tanah(r.z),r.z);r.m.akar.rotation.y=Math.PI;if(r.sejak>4)r.m.akar.scale.setScalar(Math.max(.01,1-(r.sejak-4)/.4));if(r.sejak>4.4&&!r.terkunci){scene.remove(r.m.akar);L.splice(i,1);continue}}
   else if(r.keadaan==='lari'){lintah(r)?langkahLintah(r,dt,mulaiSedot||(()=>{})):langkahTikus(r,dt,tahan,mulaiGigit||(()=>{}))}
   else if(r.keadaan==='sedot'){const p=r.m.akar.rotation,a=r.hadap-p.y;p.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*3);if(!aman&&!r.terkunci)menyedot?.(r,dt)}
   else{tempatkan(r,dt);if(!aman&&!r.terkunci){r.gigit+=dt;if(r.gigit>=J.waktuGigit){r.gigit=0;gigitan?.(r)}}}
   r.m.gerak(waktu,tahan&&r.keadaan==='sedot'?0:dt,pose)}}
 return{L,atur,tambah,langkah,cari,sisaJalan,lintah,marahi(){marah=MARAH.lama},hidup:()=>L.filter(kerja),tikus:()=>L.filter(r=>kerja(r)&&!lintah(r)),
  sasaran:()=>L.filter(r=>(kerja(r)||r.keadaan==='kabur')&&!r.terkunci),
  usir(){for(const r of L)if(kerja(r)&&!lintah(r)&&!r.terkunci){r.keadaan='kabur';r.sejak=0}}, // waktu habis: tikus biasa lari pulang
  // setelah pemain pindah pos, koper langsung menghadap pos baru supaya tidak ada celah palsu
  hadapkan(){for(const r of L)if(r.jenis==='koper'&&r.keadaan==='lari')r.m.akar.rotation.y=Math.atan2(mata.x-r.x,mata.z-r.z)},
  segel(r){r.keadaan='disegel';r.sejak=0},bersih(){for(const r of L)scene.remove(r.m.akar);L.length=0;nomor=0;marah=0}}}
