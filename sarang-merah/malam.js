// Malam Sarang Dalam (misi 11): suar di lantai ngarai dan mata musuh yang menyala. Semua angkanya di MALAM (misi.js).
import*as T from'three';
import{MALAM}from'./misi.js?v=cfbfb428';
const bulat=stop=>{const c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d'),g=k.createRadialGradient(32,32,0,32,32,32);stop.forEach(([a,w])=>g.addColorStop(a,w));k.fillStyle=g;k.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
export function buatMalam({scene,tinggi,ngarai,H8}){
 const titikT=bulat([[0,'#fff'],[.35,'#fff'],[.6,'#fff6'],[1,'#fff0']]),pijarT=bulat([[0,'#fff'],[.25,'#fff9'],[1,'#fff0']]);
 const sprite=(map,color,opacity=1)=>new T.Sprite(new T.SpriteMaterial({map,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));
 const batang=new T.CylinderGeometry(.09,.09,.7,8),merah=new T.MeshBasicMaterial({color:0xff6a40}),r=MALAM.radius;
 // cahaya di tanah digambar tanpa kabut: dari jauh tampak sebagai kolam merah, dan kecoa di depannya jadi siluet
 const suar=MALAM.suar.map(([D,f])=>{const x=ngarai.tengah(D)+f*ngarai.lebar(D,f<0?-1:1),z=-D,y=tinggi(x,z),G=new T.Group();G.visible=false;scene.add(G);
  const b=new T.Mesh(batang,merah);b.position.set(x,y+.35,z);G.add(b);
  const inti=sprite(titikT,0xffd0b0),pijar=sprite(pijarT,0xff3a1c,.7);for(const s of[inti,pijar]){s.position.set(x,y+1,z);G.add(s)}
  const g=new T.PlaneGeometry(r*2,r*2,28,28);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const X=x+p.getX(i),Z=z+p.getZ(i);p.setXYZ(i,X,tinggi(X,Z)+.2,Z)}
  G.add(new T.Mesh(g,new T.MeshBasicMaterial({map:pijarT,color:0xff3a1c,opacity:MALAM.kolam,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,polygonOffset:true,polygonOffsetFactor:-2})));
  const l=new T.PointLight(0xff5a30,MALAM.kuat,r*2.6,1.6);l.position.set(x,y+2.2,z);G.add(l);
  const alas=g.attributes.position.array.slice();
  return{x,z,y,asal:[x,z],G,b,g,alas,l,inti,pijar}});
 // misi 13 memindah empat suar mengelilingi pos; misi lain kembali ke letak di MALAM.suar
 const letak=(s,x,z)=>{if(s.x===x&&s.z===z)return;const y=tinggi(x,z),p=s.g.attributes.position;for(let i=0;i<p.count;i++){const X=x+s.alas[i*3],Z=z+s.alas[i*3+2];p.setXYZ(i,X,tinggi(X,Z)+.2,Z)}p.needsUpdate=true;s.g.computeBoundingSphere();s.b.position.set(x,y+.35,z);s.inti.position.set(x,y+1,z);s.pijar.position.set(x,y+1,z);s.l.position.set(x,y+2.2,z);Object.assign(s,{x,y,z})};
 // dua mata per kecoa, menempel di kepala; kepala yang membelakangi menutupinya
 const mata=H8.daftar.map(q=>({q,L:[-1,1].map(s=>{const o=sprite(titikT,MALAM.warnaMata);o.position.set(s*.17,.07,.15);o.scale.setScalar(.14);o.visible=false;q.kpl.add(o);return o})}));
 let on=false;const v=new T.Vector3();
 return{suar,mata,
  nyala(n,titik){on=n;suar.forEach((s,i)=>{s.G.visible=n;if(n)letak(s,...(titik?.[i]||s.asal))});if(!n)for(const m of mata)for(const o of m.L){o.visible=false;o.scale.setScalar(.14)}},
  terang:(x,z)=>on&&suar.some(s=>Math.hypot(s.x-x,s.z-z)<r),
  // dipanggil tiap bingkai: ukuran di layar tidak boleh lebih kecil dari MALAM.pxMata, supaya tampak juga tanpa teropong
  maju(t,cam,H){if(!on)return;const px=2*Math.tan(cam.fov*Math.PI/360)/H;
   suar.forEach((s,i)=>{const k=.85+.1*Math.sin(t*23+i*2)+.07*Math.sin(t*57+i*5),D=cam.position.distanceTo(s.inti.position);s.inti.scale.setScalar(Math.max(.7,D*px*9)*k);s.pijar.scale.setScalar(Math.max(5,D*px*34)*k);s.l.intensity=MALAM.kuat*k});
   for(const{q,L}of mata){const tampak=q.ada&&q.hidup;for(const o of L){o.visible=tampak;if(tampak)o.scale.setScalar(Math.max(MALAM.mata,v.setFromMatrixPosition(q.kpl.matrixWorld).distanceTo(cam.position)*px*MALAM.pxMata)/q.akar.scale.x)}}}}}
