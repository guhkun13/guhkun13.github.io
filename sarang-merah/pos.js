import{kata}from'./bahasa.js?v=bd164424';
// Tiga pos tetap di lembah yang sama dan perpindahan di antaranya. Posisi pemain selalu `mata`; berkas ini satu-satunya yang menggesernya.
import*as T from'three';
import{PULANG}from'./misi.js?v=bd164424';
export const POS=[{x:-32,z:3,nama:kata('Kiri','Left')},{x:0,z:0,nama:kata('Tengah','Center')},{x:32,z:2,nama:kata('Kanan','Right')}],MATA=.42;
const JEDA=2.5,halus=u=>u*u*(3-2*u); // JEDA: atur napas dulu sebelum bisa pindah lagi
export function buatPos({scene,tinggi,mata,bahan}){
 const p={i:1,jalan:null,siap:0,diam:0,rendam:0,hias:new T.Group()}; // diam = tembakan dari pos ini, rendam = detik berdiri di genangan
 for(const q of POS){q.z0??=q.z;q.y=tinggi(q.x,q.z)+MATA}
 // misi 14: seluruh baris pos digeser dz meter (minus = ke depan); 0 = letak biasa
 p.garis=dz=>{for(const q of POS){q.z=q.z0+dz;q.y=tinggi(q.x,q.z)+MATA}};
 // karung pasir di belakang kiri-kanan (tidak menutup arah tembak) dan tiang penanda
 const karung=dz=>{const G=new T.Group();
 const g=new T.CapsuleGeometry(.13,.34,6,14).rotateZ(Math.PI/2),S=[],o=new T.Object3D();for(const{x,z0}of POS){const z=z0+dz;for(const s of[-1,1])for(let r=0;r<2;r++)for(let k=0;k<4-r;k++)S.push([x+s*(1.55+k*.04),r*.2+.08,z+.35+(k+r*.5)*.5,Math.PI/2+(k%2?.12:-.1)]);if(x||dz)for(const[a,b,h]of[[-.08,-1.02,0],[.26,-1.04,.02],[.09,-1.02,.13]])S.push([x+a,h,z+b,a*.4])}
 const im=new T.InstancedMesh(g,bahan,S.length);S.forEach(([x,y,z,a],i)=>{o.position.set(x,tinggi(x,z)+y,z);o.rotation.set(0,a,0);o.scale.setScalar(a>1?1:.72);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.castShadow=im.receiveShadow=true;im.computeBoundingSphere();G.add(im);
 const besi=new T.MeshStandardMaterial({color:0x4b443a,roughness:.75,metalness:.6}),kain=new T.MeshStandardMaterial({color:0xd6f24a,roughness:.9,side:T.DoubleSide});for(const{x,z0}of POS){const z=z0+dz,y=tinggi(x,z+2.6),t=new T.Mesh(new T.CylinderGeometry(.03,.04,3.4),besi),b=new T.Mesh(new T.PlaneGeometry(.9,.5),kain);t.position.set(x-2.6,y+1.7,z+2.6);b.position.set(x-2.27,y+3.1,z+2.93);b.rotation.y=-Math.PI/4;t.castShadow=b.castShadow=true;G.add(t,b)}
  return G};
 p.hias.add(karung(0));p.jalur=new T.Group();p.jalur.add(...PULANG.garis.filter(d=>d).map(karung));p.jalur.visible=false;p.hias.add(p.jalur);
 p.hias.visible=false;scene.add(p.hias);
 const tiba=i=>{const q=POS[i];p.i=i;p.jalan=null;p.diam=p.rendam=0;mata.set(q.x,q.y,q.z)};
 p.taruh=i=>{tiba(i);p.siap=0};
 // pos tujuan ke arah s (-1 kiri, 1 kanan); pos antara yang berbahaya dilompati bila yang di seberangnya aman
 p.tujuan=(s,bahaya)=>{const a=p.i+s,b=a+s;return!POS[a]?-1:bahaya(a)&&POS[b]&&!bahaya(b)?b:a};
 p.mulai=ke=>{const a=POS[p.i],b=POS[ke];p.jalan={dari:p.i,ke,t:0,d:Math.abs(ke-p.i)>1?3:2.4};p.diam=0;return Math.sign(b.x-a.x)};
 // mundur ke baris pos berikutnya: nomor posnya tetap, letaknya yang bergeser
 p.mundur=dz=>{const a={x:mata.x,z:mata.z};p.garis(dz);p.jalan={dari:p.i,ke:p.i,a,t:0,d:PULANG.lari};p.diam=p.rendam=0};
 // true pada saat tiba
 p.maju=dt=>{p.siap-=dt;const j=p.jalan;if(!j)return false;j.t+=dt;const u=Math.min(1,j.t/j.d);if(u>=1){tiba(j.ke);p.siap=JEDA;return true}const a=j.a||POS[j.dari],b=POS[j.ke],e=halus(u),l=Math.sin(u*Math.PI);
  mata.x=a.x+(b.x-a.x)*e;mata.z=a.z+(b.z-a.z)*e+l*4;mata.y=tinggi(mata.x,mata.z)+MATA+halus(Math.min(1,l*1.6))*.85+Math.abs(Math.sin(j.t*8.5))*.07*l;return false};
 return p}
