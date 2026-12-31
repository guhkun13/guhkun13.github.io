// Saluran air dan model laba-laba dari kode, dipakai misi 7 dan 8.
import*as T from'three';
export const mat=(color,roughness=.8,metalness=0,s={})=>new T.MeshStandardMaterial({color,roughness,metalness,...s});
export function saluran(benda){
 // saluran: terowongan beton, lantai basah, parit air di kanan
 const tekstur=(u,v)=>{const t=new T.TextureLoader().load('./aset/concrete_floor_02.jpg');t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(u,v);t.colorSpace=T.SRGBColorSpace;return t};
 const terowong=new T.Mesh(new T.CylinderGeometry(22,22,150,40,1,true).rotateX(Math.PI/2),mat(0x8a94a0,.7,0,{map:tekstur(8,8),side:T.BackSide}));terowong.position.set(0,0,-61);
 const lantai=new T.Mesh(new T.PlaneGeometry(44,150).rotateX(-Math.PI/2),mat(0x7a828c,.45,0,{map:tekstur(3,10)}));lantai.position.set(0,.12,-61);lantai.receiveShadow=true;
 const parit=new T.Mesh(new T.PlaneGeometry(6,150).rotateX(-Math.PI/2),mat(0x05101a,.08,.6));parit.position.set(12,.16,-61);benda.add(terowong,lantai,parit);
 for(let z=-24;z>-130;z-=26){const c=new T.Mesh(new T.TorusGeometry(21.6,.7,8,48,Math.PI),mat(0x4a5058));c.position.z=z;benda.add(c)}
 // ujung saluran: sedikit pantulan air, tujuan tim
 const ujung=new T.Mesh(new T.CircleGeometry(6,32),new T.MeshBasicMaterial({color:0x123446,fog:false,transparent:true,opacity:.55}));ujung.position.set(0,5,-128);benda.add(ujung);
}
export function pembuatLaba(V){
 // cahaya mata: titik inti + pendar
 const kanvas=document.createElement('canvas');kanvas.width=kanvas.height=64;{const c=kanvas.getContext('2d'),gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,190,120,1)');gr.addColorStop(.25,'rgba(255,90,40,.55)');gr.addColorStop(1,'rgba(255,40,10,0)');c.fillStyle=gr;c.fillRect(0,0,64,64)}
 const pendar=new T.CanvasTexture(kanvas);
 const bola=new T.SphereGeometry(1,20,14),ruas=new T.CylinderGeometry(.6,1,1,7).translate(0,.5,0),ATAS=V(0,1,0);
 function laba(){const akar=new T.Group(),badan=new T.Group();akar.add(badan);
  const kulit=mat(0x3a2a22,.55,0,{emissive:0x000000}),mata=new T.MeshBasicMaterial({color:0xffb060,fog:false}),halo=new T.SpriteMaterial({map:pendar,blending:T.AdditiveBlending,depthWrite:false,fog:false,transparent:true});
  const bulat=(x,y,z,sx,sy,sz,m=kulit)=>{const o=new T.Mesh(bola,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);badan.add(o);return o};
  bulat(0,1.5,-1.1,1.15,.95,1.35);bulat(0,1.3,.55,.75,.6,.8);for(const s of[-1,1])bulat(s*.28,.95,1.25,.16,.42,.18);
  // muka menghadap +z: dua mata besar, empat kecil
  const H=[];for(const[x,y,r]of[[-.24,1.5,.15],[.24,1.5,.15],[-.52,1.66,.085],[.52,1.66,.085],[-.16,1.8,.075],[.16,1.8,.075]]){bulat(x,y,1.3,r,r,r,mata).castShadow=false}
  for(const x of[-.24,.24]){const h=new T.Sprite(halo);h.position.set(x,1.5,1.5);badan.add(h);H.push(h)}
  const kaki=[];for(const s of[-1,1])for(let i=0;i<4;i++){const k=new T.Group(),a=[.95,.4,-.15,-.75][i];const tulang=(p,q,r)=>{const d=q.clone().sub(p),o=new T.Mesh(ruas,kulit);o.position.copy(p);o.scale.set(r,d.length(),r);o.quaternion.setFromUnitVectors(ATAS,d.normalize());k.add(o)};
   const p0=V(s*.55,1.3,.55-i*.3),p1=V(s*(2+Math.cos(a)*.2),2.7,p0.z+Math.sin(a)*1.5),p2=V(s*(3.1+Math.cos(a)*.3),0,p0.z+Math.sin(a)*3);tulang(p0,p1,.14);tulang(p1,p2,.09);akar.add(k);kaki.push({k,f:i*1.7+(s>0?Math.PI:0)})}
  akar.scale.setScalar(1.15);
  return{akar,badan,kaki,kulit,mata,halo,H,jalan:0,
   bola(){akar.updateMatrixWorld(true);return[[0,1.4,.8,1],[0,1.5,-1.1,1.25]].map(([x,y,z,r])=>[akar.localToWorld(V(x,y,z)),r*akar.scale.x])},
   buang(){akar.traverse(o=>{if(o.material&&o.material!==kulit&&o.material!==mata&&o.material!==halo)o.material.dispose()});kulit.dispose();mata.dispose();halo.dispose()}}}

 return laba}
