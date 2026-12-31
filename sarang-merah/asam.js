// Asam Peludah: gumpalan yang melengkung ke pos, genangan yang tertinggal, dan ledakan kantong. Bukan darah, jadi tetap tampil saat darah dimatikan.
import*as T from'three';
const R=Math.random,V=()=>new T.Vector3(),PUNCAK=46,LAMA=10,JARI=6.5;
export const RADIUS=8; // meter dari titik jatuh yang masih kena
export function buatAsam({scene,tinggi,debu,pos,kam,jatuh}){
 const titik=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d'),g=k.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.35,'#fffa');g.addColorStop(1,'#fff0');k.fillStyle=g;k.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
 const cair=new T.MeshStandardMaterial({color:0xc6f03a,emissive:0x8fc414,emissiveIntensity:1.3,roughness:.1}),bola=new T.IcosahedronGeometry(1,3);
 const pijar=(s,o)=>{const m=new T.Sprite(new T.SpriteMaterial({map:titik,color:0xc8ff3a,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,fog:false}));m.scale.setScalar(s);return m};
 // empat gumpalan cukup: jeda antarsemburan dijaga di musuh.js
 const peluru=Array.from({length:4},()=>{const m=new T.Group(),a=new T.Mesh(bola,cair);m.add(a,pijar(9,.75));m.visible=false;scene.add(m);const ekor=Array.from({length:14},(_,i)=>{const s=pijar(5.5-i*.32,.5-i*.032);s.visible=false;scene.add(s);return s});return{m,a,ekor,ada:false,p0:V(),p1:V(),t:0,T:1,i:0}});
 const di=(b,u,o)=>{o.lerpVectors(b.p0,b.p1,u);o.y+=4*PUNCAK*u*(1-u);return o};
 // satu genangan per pos, mengikuti bentuk tanah
 const kain=(()=>{const c=document.createElement('canvas');c.width=c.height=1024;const k=c.getContext('2d'),b=(x,y,r,w)=>{k.fillStyle=w;k.beginPath();k.arc(x,y,r,0,7);k.fill()},acak=m=>{const a=R()*6.3,r=Math.sqrt(R())*m;return[512+Math.cos(a)*r,512+Math.sin(a)*r]};
  for(let i=0;i<150;i++){const[x,y]=acak(420);b(x,y,30+R()*62,'#7da313')}for(let i=0;i<60;i++){const a=R()*6.3,r=440+R()*50;b(512+Math.cos(a)*r,512+Math.sin(a)*r,4+R()*12,'#7da313')}k.globalCompositeOperation='source-atop';for(let i=0;i<260;i++){const[x,y]=acak(460),r=20+R()*60,q=k.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,R()<.5?'#b9e02a90':'#4f6e0890');q.addColorStop(1,'#7da31300');b(x,y,r,q)}
  for(let i=0;i<520;i++){const[x,y]=acak(470),r=1.5+R()*R()*9;b(x,y,r,'#45600a80');b(x,y,r*.75,'#c4e63c90');b(x-r*.25,y-r*.25,r*.25,'#fbffd8')}k.globalCompositeOperation='destination-out';for(let i=0;i<34;i++){const[x,y]=acak(430);b(x,y,5+R()*24,'#000')}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})();
 const genang=pos.map(({x,z})=>{const P=[],U=[],I=[],n=28,q=5;for(let j=0;j<=q;j++)for(let i=0;i<n;i++){const a=i/n*2*Math.PI,r=j/q*JARI;P.push(x+Math.cos(a)*r,tinggi(x+Math.cos(a)*r,z+Math.sin(a)*r)+.07,z+Math.sin(a)*r);U.push(.5+Math.cos(a)*j/q*.5,.5+Math.sin(a)*j/q*.5);if(j<q){const k=j*n+i,l=j*n+(i+1)%n;I.push(k,l,k+n,l,l+n,k+n)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);
  const m=new T.Mesh(g,new T.MeshBasicMaterial({map:kain,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));const u=pijar(9,.3);u.position.set(x,tinggi(x,z)+1.2,z);m.add(u);m.visible=false;scene.add(m);return{m,u,x,z,sisa:0}});
 const kilat=pijar(1,0),v=V();kilat.visible=false;scene.add(kilat);let tK=9;
 const cipratan=(p,n,uk,naik)=>debu(p.x,p.y+.3,p.z,n,uk,0xb6e02a,naik);
 return{
  luncur(p,i,T){const b=peluru.find(b=>!b.ada);if(!b)return;const{x,z}=pos[i];b.p0.copy(p);b.p1.set(x,tinggi(x,z)+.2,z);Object.assign(b,{ada:true,t:0,T,i});b.m.visible=true;cipratan(p,8,.5,1)},
  // asam yang paling cepat jatuh di pos i (atau di mana saja): sisa detik, pos tujuan, asal, letak sekarang
  ancaman(i){let q=null;for(const b of peluru)if(b.ada&&(i==null||b.i===i)&&(!q||b.T-b.t<q.sisa))q={sisa:b.T-b.t,i:b.i,asal:b.p0,p:b.m.position};return q},
  genangan:i=>genang[i].sisa,
  // misi 14: pos bergeser, genangannya ikut ditempel ulang ke tanah
  pindah(){genang.forEach((q,i)=>{const{x,z}=pos[i];if(q.x===x&&q.z===z)return;const g=q.m.geometry,a=g.attributes.position;for(let k=0;k<a.count;k++){const X=a.getX(k)-q.x+x,Z=a.getZ(k)-q.z+z;a.setXYZ(k,X,tinggi(X,Z)+.07,Z)}a.needsUpdate=true;g.computeBoundingSphere();q.u.position.set(x,tinggi(x,z)+1.2,z);q.x=x;q.z=z})},
  ledak(p){kilat.position.copy(p);kilat.visible=true;tK=0;cipratan(p,26,.55,2.4)},
  hapus(){for(const b of peluru){b.ada=b.m.visible=false;b.ekor.forEach(s=>s.visible=false)}for(const q of genang){q.sisa=0;q.m.visible=false}kilat.visible=false;tK=9},
  maju(dt){for(const b of peluru){if(!b.ada)continue;b.t+=dt;const u=Math.min(1,b.t/b.T);di(b,u,b.m.position);b.a.scale.set(1.1+Math.sin(b.t*19)*.16,1.1+Math.sin(b.t*23+1)*.16,1.1+Math.sin(b.t*17+2)*.16);
    b.ekor.forEach((s,i)=>{const w=u-(i+1)*.011;s.visible=w>0;if(w>0)di(b,w,s.position)});
    if(u>=1){b.ada=b.m.visible=false;b.ekor.forEach(s=>s.visible=false);const q=genang[b.i];q.sisa=LAMA;q.m.visible=true;cipratan(b.p1,22,.4,2.2);jatuh(b.i,b.p1)}}
   for(const q of genang)if(q.sisa>0){q.sisa-=dt;q.m.material.opacity=.92*Math.min(1,(LAMA-q.sisa)*4,Math.max(0,q.sisa/1.5));q.u.material.opacity=q.m.material.opacity*(Math.hypot(kam.x-q.x,kam.z-q.z)<9?0:.55);if(R()<dt*5){const a=R()*6.3,r=1.2+R()*4.5,x=q.x+Math.cos(a)*r,z=q.z+Math.sin(a)*r;debu(x,tinggi(x,z)+.1,z,1,.12,0xc9f05a,1.4)}if(q.sisa<=0){q.sisa=0;q.m.visible=false}}
   if(tK<.5){tK+=dt;kilat.scale.setScalar(8+tK*60);kilat.material.opacity=Math.max(0,1-tK*2.2);if(tK>=.5)kilat.visible=false}}}}
