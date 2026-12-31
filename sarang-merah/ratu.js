import{kata}from'./bahasa.js?v=cfbfb428';
// Pemanggil dan Ratu muda (2C): bentuk, tahap Ratu, dan jadwal panggilan serta tetasan. Musuh lain tetap di musuh.js.
import*as T from'three';
import{RATU_MERAH}from'./misi.js?v=cfbfb428';
import{cariTebing,dudukQ}from'./penerbang.js?v=cfbfb428';
const R=Math.random;
// ===== Ratu tebing (misi 10): semua angka yang bisa disetel =====
export const TEBING={ludah:12,awal:8,lompat:1.6,tunda:1.2,lepas:2.2}; // detik antar semburan, semburan pertama, lama lompatan, jeda sebelum melompat; meter badan dari dinding
export const PANGGIL={tiap:20,siap:2,maks:2,n:6},BATAS_HIDUP=12; // detik hidup per panggilan, lama peringatan, panggilan per Pemanggil, Pelari per panggilan, musuh hidup sekaligus
export const TETAS={awal:12,tiap:18.5,habis:26},GIGIT_RATU=2; // detik; nyawa yang hilang bila Ratu sampai
// n = kena yang dibutuhkan; zona = bagian tubuh yang terbuka pada tahap itu
export const TAHAP=[{nama:kata('Telur','Eggs'),zona:'telur',n:5,incar:kata('Pecahkan telur yang menyala di punggungnya.','Burst the glowing eggs on her back.')},{nama:kata('Perut','Belly'),zona:'buntal',n:3,incar:kata('Tembak perut besarnya yang menyala.','Shoot her big glowing belly.')},{nama:kata('Kepala','Head'),zona:'kepala',n:2,incar:kata('Tembak kepalanya yang menyala.','Shoot her glowing head.')}];
const bola=new T.SphereGeometry(1,30,20),kerucut=new T.ConeGeometry(.055,1,9).translate(0,.5,0);
const halo=(map,color,o)=>new T.Sprite(new T.SpriteMaterial({map,color,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,fog:false}));
const tempel=(m,g,mat,bag,ke=m.tubuh)=>{const o=new T.Mesh(g,mat);o.userData={bag,mat};o.castShadow=o.receiveShadow=true;ke.add(o);m.mesh.push(o);return o};
// kulit polos: tekstur cokelat kecoa biasa dilepas
const kulit=(m,warna,kasar)=>{const S={};for(const o of m.mesh){const a=o.material;if(!a.map)continue;const b=S[a.uuid]??=Object.assign(a.clone(),{map:null,roughness:kasar});b.color.set(typeof warna==='function'?warna(o.userData.bag):warna);o.material=o.userData.mat=b}};

export function rakitPemanggil(m,pijarT){kulit(m,0xe9e2d6,.42);m.duriM=new T.MeshStandardMaterial({color:0xe8401c,emissive:0xff1c00,emissiveIntensity:.35,roughness:.4});
 for(let i=0;i<6;i++){const o=tempel(m,kerucut,m.duriM,'badan'),u=i/5;(m.duri??=[]).push(o);o.userData.p=.62-u*.3;o.position.set(0,.66+.06*Math.sin(u*Math.PI),.5-i*.27);o.scale.set(1.25,.62-u*.3,1.25);o.rotation.x=-.45}
 m.pijar=halo(pijarT,0xff5a28,0);m.pijar.position.set(0,1,-.15);m.tubuh.add(m.pijar);m.akar.scale.setScalar(m.besar=1.35);m.jari=3.6;
 m.kembung=k=>{m.k8=k;const u=k?.75+.25*Math.sin(m.jam*16):0;m.duriM.emissiveIntensity=.35+k*2.4*u;for(const o of m.duri)o.scale.y=o.userData.p*(1+k*.55);m.pijar.material.opacity=k*(.45+.5*u);m.pijar.scale.setScalar(3+k*6)}}

export function rakitRatu(m,pijarT){kulit(m,b=>b==='dada'?0xb8391c:b==='kaki'||b==='tanduk'?0x4a1512:b==='kepala'?0x6a1c18:0x7a1d18,.3);
 // perut besar beruas, lebih tinggi dari dada supaya telurnya terlihat dari depan
 m.buntalM=new T.MeshStandardMaterial({color:0x8a1f1a,emissive:0xff8a1a,emissiveIntensity:0,roughness:.28});for(const[x,y,z,cy,cz]of[[.76,.62,.72,.74,-1],[.7,.57,.66,.72,-1.45],[.58,.47,.6,.66,-1.88],[.4,.33,.5,.58,-2.25]]){const o=tempel(m,bola,m.buntalM,'buntal');o.scale.set(x,y,z);o.position.set(0,cy,cz);m.buntal??=o}
 m.telurM=new T.MeshStandardMaterial({color:0xe0a52c,emissive:0xff9a12,emissiveIntensity:.6,roughness:.18});
 m.telur=[0,-38,38,-74,74].map(d=>{const a=d*Math.PI/180,o=tempel(m,bola,m.telurM,'telur');o.scale.set(.2,.23,.2);o.position.set(Math.sin(a)*.76,.74+Math.cos(a)*.66,-.82);return o});
 m.kpl.scale.setScalar(1.35);m.kpl.position.z=.95;m.kplM=m.kpl.material=m.kpl.userData.mat=m.kpl.material.clone();m.kplM.emissive.set(0xff6a10);m.kplM.emissiveIntensity=0;
 m.pijar=halo(pijarT,0xffc040,.5);m.tubuh.add(m.pijar);m.akar.scale.setScalar(m.besar=2.6);m.jari=8;m.tp=1.9;m.atap=2.9;m.balik=.13;m.semua=m.mesh.slice()}

// hinggap di muka tebing: punggung menghadap miring ke pos tengah supaya telur, perut, dan kepala terlihat
function tempatDinding(a,lama){let q=null;for(let i=0;i<14;i++){const c=cariTebing(a);if(!c)continue;const beda=!lama||(c.x-a.ngarai.tengah(-c.z))*(lama.x-a.ngarai.tengah(-lama.z))<0;if(!q||beda&&(!q.beda||c.n>q.n))q=Object.assign(c,{beda});if(q.beda&&q.n===a.pos.length)break}if(!q)return null;
 const o=a.pos[1],ke=new T.Vector3(o.x-q.x,o.y-q.y,o.z-q.z).normalize(),N=q.N.clone().multiplyScalar(.55).addScaledVector(ke,.8).normalize();
 return{x:q.x+q.N.x*TEBING.lepas,y:q.y,z:q.z+q.N.z*TEBING.lepas,N,Q:dudukQ(N,(R()-.5)*.5),wall:q.N}}
export function hinggapRatu(m,a){const q=tempatDinding(a);if(!q)return false;Object.assign(m,{tebing:true,dinding:q,loncat:null,tahapT:0,tunda:0,tLudah:TEBING.awal});m.pos.set(q.x,q.y,q.z);m.akar.quaternion.copy(q.Q);m.hadap=Math.atan2(q.wall.x,q.wall.z);return true}
// diam di dinding; tiap tahap hancur ia melompat ke dinding seberang. Sambil diam: menetaskan Pelari dan menyembur asam
export function majuTebing(m,dt,a){m.tHidup+=dt;
 if(m.tahap!==m.tahapT){m.tahapT=m.tahap;m.tunda=TEBING.tunda;m.isi=0}
 if(m.tunda>0){m.tunda-=dt;if(m.tunda<=0){const q=tempatDinding(a.dunia,m.dinding);if(q){m.loncat={t:0,dari:m.dinding,ke:q};a.lompat(m)}}return}
 const L=m.loncat;if(L){L.t+=dt/TEBING.lompat;const u=Math.min(1,L.t);m.pos.set(L.dari.x+(L.ke.x-L.dari.x)*u,L.dari.y+(L.ke.y-L.dari.y)*u+14*Math.sin(Math.PI*u),L.dari.z+(L.ke.z-L.dari.z)*u);m.akar.quaternion.copy(L.dari.Q).slerp(L.ke.Q,u);if(u>=1){m.dinding=L.ke;m.hadap=Math.atan2(L.ke.wall.x,L.ke.wall.z);m.loncat=null;a.sampaiDinding(m)}return}
 if(m.isi>0){m.isi+=dt;m.kilas=Math.max(m.kilas,.5*(m.isi/1.8));if(m.isi>=1.8){m.isi=0;m.tLudah=TEBING.ludah;a.ludah(m)}}else if((m.tLudah-=dt)<=0&&a.siaga(m))m.isi=.001;
 m.tHidup-=dt;majuRatu(m,dt,a)}
// Ratu Merah memakai badan yang sama: hanya warna, ukuran, dan jumlah kena yang berganti. Ratu cuma satu, jadi bahannya boleh diubah di tempat.
export function rupaRatu(m,merah){const S=m.asliM??=[...new Set(m.semua.map(o=>o.userData.mat))].filter(a=>a!==m.telurM&&a!==m.kplM).map(a=>({a,w:a.color.getHex(),e:a.emissive.getHex(),i:a.emissiveIntensity}));
 for(const{a,w,e,i}of S){a.color.setHex(merah?0xe01406:w);if(a===m.buntalM)continue;a.emissive.setHex(merah?0x6a0600:e);a.emissiveIntensity=merah?.55:i}
 m.buntalM.emissive.setHex(merah?0xff2a10:0xff8a1a);m.pijar.material.color.setHex(merah?0xff3a18:0xffc040);
 // kabut malam menelan badannya di 300 m, jadi Ratu Merah digambar tanpa kabut supaya telurnya bisa dibidik
 for(const a of[...S.map(x=>x.a),m.telurM,m.kplM])if(a.fog===merah){a.fog=!merah;a.needsUpdate=true}
 const b=merah?RATU_MERAH.besar:2.6;m.akar.scale.setScalar(m.besar=b);m.jari=8*b/2.6;m.tp=1.9*b/2.6;m.atap=2.9*b/2.6}
export function lahirRatu(m){rupaRatu(m,false);Object.assign(m,{merah:false,jerit:0,tLudah:0});m.tebing=false;m.tahap=0;m.maks=TAHAP.map(t=>t.n);m.sisa=m.maks.slice();m.mesh=m.semua.slice();for(const o of m.telur)o.visible=true;m.tTetas=TETAS.awal;m.kilas=0}
export const sisaTelur=m=>m.sisa[0];
export function jadiMerah(m){rupaRatu(m,true);m.merah=true;m.maks=RATU_MERAH.sisa.slice();m.sisa=m.maks.slice();m.tLudah=RATU_MERAH.awal}
// Ratu Merah berjalan seperti Ratu muda, tetapi juga menyembur asam
export function ludahRatu(m,dt,a){if(m.mundur>0){m.isi=0;return}if(m.isi>0){m.isi+=dt;m.kilas=Math.max(m.kilas,.5*(m.isi/1.8));if(m.isi>=1.8){m.isi=0;m.tLudah=RATU_MERAH.ludah;a.ludah(m)}}else if((m.tLudah-=dt)<=0&&a.siaga(m))m.isi=.001}
// satu kena pada tahap yang terbuka. zona null = ledakan (selalu mengenai tahap yang terbuka, tetap dihitung satu)
export function kenaRatu(m,zona=null,benda=null){const t=TAHAP[m.tahap];if(zona&&zona!==t.zona||benda&&t.zona==='telur'&&!benda.visible)return{salah:true,incar:t.incar};
 const h={tahap:m.tahap,titik:null};m.kilas=1;m.terhuyung=Math.max(m.terhuyung,.45);
 if(t.zona==='telur'){const o=benda||m.telur.find(o=>o.visible);o.visible=false;m.mesh=m.mesh.filter(x=>x!==o);h.telur=o;h.titik=o.getWorldPosition(new T.Vector3())}else h.titik=(t.zona==='buntal'?m.buntal:m.kpl).getWorldPosition(new T.Vector3());
 if(--m.sisa[m.tahap]<=0){if(m.tahap===TAHAP.length-1)h.mati=true;else{m.tahap++;h.ganti=TAHAP[m.tahap];m.terhuyung=1.3}}return h}
// titik bidik bagian yang terbuka (juga dipakai pemain tiruan)
export function sasaranRatu(m){m.akar.updateMatrixWorld(true);const v=new T.Vector3();return m.tahap===0?m.telur.find(o=>o.visible).getWorldPosition(v):m.tahap===1?m.buntal.localToWorld(v.set(0,.78,.3)):m.kpl.getWorldPosition(v)}
// bagian yang terbuka berdenyut terang, sisanya redup
export function denyutRatu(m,dt){const u=.5+.5*Math.sin(m.jam*6),h=m.hidup;m.kilas=Math.max(0,m.kilas-dt*3);const n=(i,a,b)=>h&&m.tahap===i?a+b*u+m.kilas*2:m.kilas*.4*(m.tahap===i);
 m.telurM.emissiveIntensity=n(0,.3,.9);m.buntalM.emissiveIntensity=n(1,.35,.9);m.kplM.emissiveIntensity=n(2,.8,1.8);m.pijar.visible=h;m.pijar.material.opacity=.3+.4*u;
 if(m.tahap===0){m.pijar.position.set(0,1.25,-.95);m.pijar.scale.setScalar(2.6)}else if(m.tahap===1){m.pijar.position.set(0,.8,-1.1);m.pijar.scale.setScalar(3.6)}else{m.pijar.position.set(0,.52,.95);m.pijar.scale.setScalar(1.8)}}

// Pemanggil: tiap 20 detik hidup memberi peringatan 2 detik, lalu memanggil. Mati di tengah peringatan = panggilan batal.
export function majuPemanggil(m,dt,a){m.tHidup+=dt;if(m.isi>0){m.isi+=dt;m.kembung(Math.min(1,m.isi/.35));if(m.isi>=PANGGIL.siap){m.isi=0;m.kembung(0);m.panggilan++;m.tPanggil=PANGGIL.tiap-PANGGIL.siap;a.panggil(m);if(a.pindah())a.lari(m)}return}
 if(m.k8)m.kembung(0);if(m.lari){if(m.tiba){m.lari=false;m.v=m.vJalan;a.sampai(m)}return}if(m.panggilan>=(a.pindah()?.maks??PANGGIL.maks))return;m.tPanggil-=dt;if(m.tPanggil<=0&&a.ruang()>=3&&a.siap(m))m.isi=.001}
export function majuRatu(m,dt,a){m.tHidup+=dt;if(m.mundur>0)return;m.tTetas-=dt;if(m.tTetas>0)return;const n=Math.min(a.ruang(),sisaTelur(m)>2?3:sisaTelur(m)?2:1);if(!n){m.tTetas=3;return}m.tTetas=(sisaTelur(m)?TETAS.tiap:TETAS.habis)*(.92+R()*.16);a.tetas(m,n)}
// tempat sembunyi 330-380 m: diutamakan di balik atau samping batu, terlihat dari sedikitnya satu pos, makin sedikit pos yang melihat makin baik
// bebas(): batu yang digambar lonjong dan lebih panjang dari bola tabraknya, jadi sedikitnya satu pos harus lolos dari bentuk lonjong itu. dalam: jaga tetap di lantai ngarai. dari: tempat lama, jalur ke tempat baru tidak menembus batu
export function carisembunyi({batuan,pos,terlihat,tinggi,hindar=[],d:[d0,d1]=[330,380],dalam=null,dari=null}){const bebas=(x,z,o)=>{const y=tinggi(x,z)+.9;return batuan.every(([bx,by,bz,br,put=0])=>{const c=Math.cos(put),n=Math.sin(put),A=br*1.04+1,B=br*1.9+1,lk=(x,z)=>[(x*c-z*n)/A,(x*n+z*c)/B+.1],[ax,az]=lk(o.x-bx,o.z-bz),[ex,ez]=lk(x-bx,z-bz),dx=ex-ax,dz=ez-az,u=Math.min(1,Math.max(0,-(ax*dx+az*dz)/(dx*dx+dz*dz)));return Math.hypot(ax+dx*u,az+dz*u)>1||o.y+(y-o.y)*u>by+br*1.4+.6})},lewat=(x,z)=>{if(!dari)return 0;const X=x-dari.x,Z=z-dari.z,l=X*X+Z*Z,j=Math.sqrt(l);return(batuan.some(([bx,,bz,br])=>{const u=((bx-dari.x)*X+(bz-dari.z)*Z)/l;return u>.05&&u<.95&&Math.hypot(dari.x+X*u-bx,dari.z+Z*u-bz)<br+1.5})?3:0)+(j>95?(j-95)*.05:0)};const lihat=(x,z)=>pos.filter(o=>[[0,0],[2,0],[-2,0],[0,1.6],[0,-1.6]].every(([a,b])=>terlihat(x+a,z+b,o))).length,kosong=(x,z)=>batuan.every(([bx,,bz,br])=>Math.hypot(bx-x,bz-z)>br+1.9)&&hindar.every(h=>Math.hypot(h.x-x,h.z-z)>30);let b=null;
 const coba=(x,z,batu)=>{const D=Math.hypot(x,z);if(D<d0||D>d1||dalam&&Math.abs(dalam(x,z,5)-x)>.01||!kosong(x,z))return;const n=lihat(x,z);if(!n||!pos.some(o=>terlihat(x,z,o)&&bebas(x,z,o)))return;const s=(batu?0:4)+n*.6+lewat(x,z)+R()*1.6;if(!b||s<b.s)b={x,z,s,n,batu}};
 for(const[bx,,bz,br]of batuan){const D=Math.hypot(bx,bz);if(br<.7||D<d0-8||D>d1+2||Math.abs(bx/bz)>.62||bz>0)continue;for(let i=0;i<16;i++){const a=i/16*6.283,l=br+2.4;coba(bx+Math.sin(a)*l,bz+Math.cos(a)*l,true)}}
 for(let i=0;i<60&&!(b&&(b.batu||i>25));i++){const a=(R()-.5)*.7,D=d0+2+R()*(d1-d0-4);coba(Math.sin(a)*D,-Math.cos(a)*D,false)}
 // jaring pengaman: sapu seluruh busur sampai ada yang terlihat
 for(let a=0;a<.9&&!b;a+=.03)for(const s of[1,-1])for(let D=d0+2;D<d1;D+=8)coba(Math.sin(a*s)*D,-Math.cos(a*s)*D,false);
 return b}
