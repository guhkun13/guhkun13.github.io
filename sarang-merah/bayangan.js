// Bayangan semak dan batu yang murah: peta bayangan hanya mencakup puluhan meter, jadi cukup tanaman di sekitar pusatnya yang ikut digambar,
// bukan seluruh lembah (dulu sekitar 770 ribu segitiga tiap bingkai). Benda aslinya tetap menerima bayangan.
import*as T from'three';
const MAKS=24,TEPI=12; // TEPI: bayangan panjang dari benda di luar lingkaran
export function buatBayangan(scene){const L=[],m=new T.Matrix4();let px=1e9,pz=1e9,pr=0,w=0;
 return{
  // pasang pada InstancedMesh yang seharusnya melempar bayangan; wil = wilayah tempat benda itu berada
  tambah(im,wil=0){im.castShadow=false;const mat=im.material.clone();mat.colorWrite=mat.depthWrite=false;const s=new T.InstancedMesh(im.geometry,mat,MAKS);s.castShadow=true;s.frustumCulled=false;s.count=0;s.visible=false;scene.add(s);const p=[];for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);p.push(m.elements[12],m.elements[14])}L.push({im,s,p,wil})},
  pakai(n){w=n;px=1e9;for(const q of L)if(q.wil!==w)q.s.visible=false},
  fokus(x,z,r){if(Math.abs(x-px)<2&&Math.abs(z-pz)<2&&Math.abs(r-pr)<2)return;px=x;pz=z;pr=r;const j=(r*1.5+TEPI)**2;for(const{im,s,p,wil}of L){if(wil!==w)continue;let n=0;for(let i=0;i<p.length&&n<MAKS;i+=2)if((p[i]-x)**2+(p[i+1]-z)**2<j){im.getMatrixAt(i/2,m);s.setMatrixAt(n++,m)}s.count=n;s.visible=n>0;if(n)s.instanceMatrix.needsUpdate=true}}}}
