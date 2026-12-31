// Kargo jatuh (misi 8): bentuk, letak, dan ketahanannya. Angka keseimbangan ada di KARGO, misi.js. Siapa yang mengincarnya diatur di musuh.js.
import*as T from'three';
import{KARGO}from'./misi.js?v=9155b723';
const BIRU=0x5fd0ff,MERAH=0xff4a2a;
export function buatKargo({scene,tinggi,batuan,pos,terlihat,ngarai}){
 const G=new T.Group(),k={x:0,z:-KARGO.jarak,y:0,ada:false,sisa:KARGO.tahan,awal:KARGO.tahan,G},mat=(color,metalness=.3,roughness=.6,lain={})=>new T.MeshStandardMaterial({color,metalness,roughness,...lain});
 const pas=(g,m,x,y,z,ke=G)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;ke.add(o);return o},B=(...a)=>new T.BoxGeometry(...a);
 // peti: badan putih, rusuk gelap, pita jingga
 const peti=new T.Group(),putih=mat(0xe9edf0,.2,.55),gelap=mat(0x2c3a44,.6,.45),jingga=mat(0xff7a1a,.1,.6);G.add(peti);peti.rotation.set(.05,.35,-.09);
 pas(B(3.8,2.5,2.7),putih,0,1.35,0,peti);for(const x of[-1.9,0,1.9])pas(B(.24,2.72,2.92),gelap,x,1.35,0,peti);for(const y of[.1,2.6])for(const z of[-1.36,1.36])pas(B(4,.24,.24),gelap,0,y,z,peti);pas(B(3.86,.62,2.76),jingga,0,1.35,0,peti);
 // parasut yang rebah di belakangnya
 const kain=new T.SphereGeometry(1,28,8,0,Math.PI*2,0,Math.PI*.5),c=[],p=kain.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),w=new T.Color(Math.floor((a+Math.PI)/(Math.PI/6))%2?0xff7a1a:0xf4f1ea);c.push(w.r,w.g,w.b);const l=1+.1*Math.sin(a*6);p.setXYZ(i,p.getX(i)*l,p.getY(i)*(1+.12*Math.sin(a*3)),p.getZ(i)*l)}kain.setAttribute('color',new T.Float32BufferAttribute(c,3));kain.computeVertexNormals();
 const payung=pas(kain,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide}),5.4,-.2,-6);payung.scale.set(4.6,2.6,3.6);payung.rotation.set(-.12,.5,-.16);
 for(const[x,z]of[[3.4,-4.6],[5,-3.6],[6.6,-4.4]]){const a=new T.Vector3(1.4,2.6,-1),b=new T.Vector3(x,1,z),l=a.distanceTo(b),t=pas(new T.CylinderGeometry(.03,.03,l,5),gelap,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);t.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())}
 // lampu suar dan berkas cahayanya
 pas(new T.CylinderGeometry(.06,.08,1.5,8),gelap,-1,3.3,.2);const lampuM=new T.MeshStandardMaterial({color:BIRU,emissive:BIRU,emissiveIntensity:2}),lampu=pas(new T.SphereGeometry(.26,16,12),lampuM,-1,4.1,.2);lampu.castShadow=false;
 const kv=document.createElement('canvas');kv.width=kv.height=64;{const q=kv.getContext('2d'),g=q.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.3,'#fff8');g.addColorStop(1,'#fff0');q.fillStyle=g;q.fillRect(0,0,64,64)}
 const pijar=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(kv),color:BIRU,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));pijar.position.copy(lampu.position);G.add(pijar);
 const sg=new T.CylinderGeometry(.5,.22,30,16,1,true).translate(0,15,0),sw=[];for(let i=0;i<sg.attributes.position.count;i++){const u=1-sg.attributes.position.getY(i)/30;sw.push(u,u,u)}sg.setAttribute('color',new T.Float32BufferAttribute(sw,3));
 const berkas=new T.Mesh(sg,new T.MeshBasicMaterial({color:BIRU,vertexColors:true,transparent:true,opacity:.3,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false}));berkas.position.copy(lampu.position);G.add(berkas);
 G.visible=false;scene.add(G);let batu=null,t=0;
 // letak: lantai ngarai di sekitar jarak yang diminta, jauh dari batu, terlihat dari semua pos
 const cari=()=>{let b=null;for(let i=0;i<90;i++){const a=i*2.4,r=i*.28,x=ngarai.tengah(KARGO.jarak)*.6+Math.sin(a)*r,z=-KARGO.jarak+Math.cos(a)*r*.7,n=pos.filter(o=>[-3,0,3].every(d=>terlihat(x+d,z,o))).length-(batuan.some(([bx,,bz,br])=>Math.hypot(bx-x,bz-z)<br+9)?1:0);if(!b||n>b.n)b={x,z,n};if(n===pos.length)break}return b};
 return Object.assign(k,{
  // peti juga menahan peluru dan dihindari kecoa, jadi ikut daftar batu selama tampil
  taruh(on){if(batu){const i=batuan.indexOf(batu);if(i>=0)batuan.splice(i,1);batu=null}k.ada=G.visible=on;if(!on)return;const q=cari();k.x=q.x;k.z=q.z;k.y=tinggi(q.x,q.z);G.position.set(k.x,k.y-.1,k.z);batuan.push(batu=[k.x,k.y+1.3,k.z,1.75])},
  siap(lanjut){k.sisa=lanjut?Math.max(k.awal,KARGO.tahan*KARGO.ulang):KARGO.tahan;k.awal=k.sisa},
  catat(){k.awal=k.sisa}, // dipanggil saat serbuan datang, dipakai bila serbuan itu diulang
  gigit(jenis){k.sisa=Math.max(0,k.sisa-(KARGO.gigit[jenis]||0));return k.sisa},
  persen:()=>k.sisa/KARGO.tahan*100,
  maju(dt){if(!k.ada)return;t+=dt;const gawat=k.sisa<KARGO.tahan*.3,u=.5+.5*Math.sin(t*(gawat?9:3.2)),w=k.sisa<=0?0:1;for(const m of[lampuM.color,lampuM.emissive,pijar.material.color,berkas.material.color])m.setHex(gawat?MERAH:BIRU);lampuM.emissiveIntensity=w*(.8+2*u);pijar.material.opacity=w*(.45+.5*u);pijar.scale.setScalar(5+3*u);berkas.material.opacity=w*(.16+.2*u)}})}
