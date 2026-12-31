// Memberi tulang pada model tikus Poly Haven yang aslinya diam, lalu menggerakkannya. Satuan titik di bawah: mm model.
import*as T from'three';
const h=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const EKOR=[-38,-50,-62,-74,-86,-97];
const TULANG=[['pinggul',-1,0,17,-18],['dada',0,0,17,3],['kepala',1,0,17,21],...EKOR.map((z,i)=>['ekor'+i,i?2+i:0,0,[13,7,4.7,3.2,2,1.4][i],z]),
 ['dkr',1,7.5,13,8],['dkr2',9,7.6,4.6,9],['dkn',1,-7.5,13,8],['dkn2',11,-7.6,4.6,9],['bkr',0,9.5,14,-13],['bkr2',13,9.5,4.6,-21],['bkn',0,-9.5,14,-13],['bkn2',15,-9.5,4.6,-21]];
export function siapTikus(sumber){
 let asal;sumber.traverse(o=>{if(o.isMesh)asal=o});const g=asal.geometry.clone(),p=g.attributes.position,I=new Uint16Array(p.count*4),B=new Float32Array(p.count*4);
 for(let n=0;n<p.count;n++){const x=p.getX(n)*1000,y=p.getY(n)*1000,z=p.getZ(n)*1000,w=new Map(),tambah=(b,v)=>{if(v>.001)w.set(b,(w.get(b)||0)+v)};
  const sisi=h(2.5,6,Math.abs(x)),depan=sisi*h(14,7,y)*h(1,5,z)*h(25,22.5,z),belakang=sisi*h(15,7,y)*h(-3,-7,z)*h(-33,-27,z);
  let badan=1;for(const[k,a]of[[depan,x>0?9:11],[belakang,x>0?13:15]])if(k>.001){const b=h(6.5,2.8,y);tambah(a,k*(1-b));tambah(a+1,k*b);badan-=k}
  if(z<-32){let j=-1;while(j<5&&z<EKOR[j+1]+4)j++;const at=j<0?0:3+j,ba=j>=5?at:4+j,k=j>=5?0:h(EKOR[j+1]+10,EKOR[j+1]-4,z);tambah(at,badan*(1-k));tambah(ba,badan*k)}
  else{const k=h(15,25,z)*h(7,10,y),d=h(-14,6,z);tambah(2,badan*k);tambah(1,badan*(1-k)*d);tambah(0,badan*(1-k)*(1-d))}
  const L=[...w].sort((a,b)=>b[1]-a[1]).slice(0,4),s=L.reduce((a,b)=>a+b[1],0);L.forEach(([b,v],i)=>{I[n*4+i]=b;B[n*4+i]=v/s})}
 g.setAttribute('skinIndex',new T.BufferAttribute(I,4));g.setAttribute('skinWeight',new T.BufferAttribute(B,4));
 // bulunya dicerahkan supaya tikus selalu terpisah dari lantai yang gelap
 const m=asal.material.clone();m.color.setRGB(2.1,2.25,2.45);return(tinggi,anak)=>new Tikus(g,m,tinggi,anak)}
class Tikus{
 constructor(g,m,tinggi,anak){const b=this.b={},L=TULANG.map(([n,i,x,y,z])=>{const o=new T.Bone(),q=i<0?[0,0,0]:TULANG[i].slice(2);o.position.set((x-q[0])/1000,(y-q[1])/1000,(z-q[2])/1000);o.userData.y0=o.position.y;b[n]=o;return o});TULANG.forEach(([,i],k)=>{if(i>=0)L[i].add(L[k])});
  this.akar=new T.Group();this.tubuh=new T.Group();this.akar.add(this.tubuh);this.mesh=new T.SkinnedMesh(g,m);this.mesh.add(L[0]);this.mesh.updateMatrixWorld(true);this.mesh.bind(new T.Skeleton(L));this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;this.tubuh.add(this.mesh);
  this.skala=tinggi/.0339;this.akar.scale.setScalar(this.skala);if(anak)b.kepala.scale.setScalar(1.2);this.fase=Math.random();this.jam=Math.random()*9;this.lari=0;this.duduk=0;this.nunduk=0}
 // bola kena: [pusat dunia, jari-jari]. Sedikit lebih besar dari badan, supaya tembakan tipis tetap terasa kena.
 bola(){this.akar.updateMatrixWorld(true);const k=this.skala/1000,f=(b,x,y,z,r)=>[this.b[b].localToWorld(new T.Vector3(x/1000,y/1000,z/1000)),r*k];return[f('pinggul',0,1,-3,17.5),f('dada',0,-1,-6,16),f('dada',0,-1,8,13.5),f('kepala',0,0,5,11),f('kepala',0,-3,14,7)]}
 // o: Otak (st, t, v, putar)
 gerak(dt,o){const b=this.b,v=o.v,S=Math.sin,j=this.jam+=dt,hal=(n,t,k)=>{this[n]+=(t-this[n])*Math.min(1,dt*k)};
  hal('lari',v>7?1:0,8);hal('duduk',o.st==='endus'&&o.t>.3?1:0,5);hal('nunduk',o.st==='makan'?1:0,5);const L=this.lari,dk=this.duduk,nd=this.nunduk,gerak=Math.min(1,v/1.2);
  const langkah=(.030+.034*L)*this.skala;this.fase=(this.fase+v*dt/langkah)%1;
  // kaki: 62% waktu menapak (lebih singkat saat lari), sisanya terangkat ke depan
  const kaki=(a,c,geser,depan)=>{let q=(this.fase+geser)%1;const tapak=.62-.22*L,A=(depan?.52:.5)*(1+.35*L)*gerak;let s,n=0;if(q<tapak)s=-A+2*A*q/tapak;else{const u=(q-tapak)/(1-tapak);s=A-2*A*(u*u*(3-2*u));n=S(u*Math.PI)*gerak}
   b[a].rotation.set(s-(depan?.15:.25)*n,0,0);b[c].rotation.x=-s*(1-n)+(depan?1.1:.75)*n;b[a].position.y=b[a].userData.y0+.0022*n};
  // jalan: silang; lari: sepasang depan lalu sepasang belakang
  kaki('dkr','dkr2',0,true);kaki('dkn','dkn2',.5-.4*L,true);kaki('bkr','bkr2',.5-.02*L,false);kaki('bkn','bkn2',0+.6*L,false);
  const w=this.fase*2*Math.PI,lentur=S(w)*.2*L;
  b.pinggul.position.y=.017+(S(w*2)*.0004*(1-L)+S(w+1)*.0022*L)*gerak;
  // berdiri mengendus: pinggul mendongak, kaki depan terangkat; kaki belakang melawan supaya tetap menapak
  const tegak=dk*.62;b.pinggul.rotation.set(-tegak-lentur*.5,0,S(w)*.045*(1-L)*gerak);b.dada.rotation.set(lentur-dk*.12+nd*.12,Math.max(-.35,Math.min(.35,(o.putar||0)*.12)),-S(w)*.05*(1-L)*gerak);
  if(dk>.01){for(const n of['bkr','bkn']){b[n].rotation.x+=tegak*.55;b[n+'2'].rotation.x+=tegak*.45}for(const n of['dkr','dkn']){b[n].rotation.x+=dk*.35;b[n+'2'].rotation.x+=dk*.9}b.pinggul.position.y+=dk*.0015}
  const endus=S(j*31)*.035*(dk+.35*(1-L))+S(j*2.1)*.1*dk,kunyah=S(j*24)*.06*nd;
  b.kepala.rotation.set(tegak*.55+endus+nd*.28+kunyah-lentur*.7-(o.st==='kaget'?.25:0),(S(j*1.7)*.32*dk+S(j*.9)*.08*(1-L))+b.dada.rotation.y*.8,S(j*1.3)*.07*dk);
  for(let i=0;i<6;i++)b['ekor'+i].rotation.set((i?0:tegak*.9)+S(j*1.1-i*.6)*.015+(i<2?L*.05:-L*.03),S(j*(1.5+L*5)-i*.75)*(.1+.05*L)-(o.putar||0)*.05,0);
  // napas dan lompatan kaget saat kena
  const np=1+S(j*7)*.008*(1-L);b.dada.scale.set(np,np,1);let y=0,rx=0,rz=0;if(o.st==='lompat'){const u=Math.min(1,o.t/.38);y=S(u*Math.PI)*.019;rx=-S(u*Math.PI)*.35;rz=S(u*Math.PI*2)*.3}
  this.tubuh.position.y=y;this.tubuh.rotation.set(rx,0,rz);this.akar.position.set(o.x,0,o.z);this.akar.rotation.y=o.arah}}
