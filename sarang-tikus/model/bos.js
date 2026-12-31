// Bos Panitia Proyek (misi 5): tikus gemuk berhelm proyek, 1,6 kali besar, dengan tiga titik lemah.
// titik(n) = sisa titik lemah 0-3 (lepas berurutan: kiri, kanan, helm). lemah = titik aktif, titikLemah = ketiganya.
import{T,mat,V,gabung,bola}from'./dasar.js';
import{buatTikus}from'./tikus.js';
const SKALA=1.6;
const sasaran=gabung([[new T.CylinderGeometry(.24,.24,.07,14).rotateX(Math.PI/2),'#cf1f2e'],[new T.CylinderGeometry(.16,.16,.09,14).rotateX(Math.PI/2),'#ffffff'],[new T.CylinderGeometry(.085,.085,.11,10).rotateX(Math.PI/2),'#cf1f2e']]);
export function buatPanitia(){const M=buatTikus('panitia'),dalam=M.akar.children[0],akar=new T.Group();akar.add(M.akar);M.akar.scale.setScalar(SKALA);
 const tempat=[V(-.55,.8,.54),V(.55,.8,.54),V(0,2.02,.46)],titik=tempat.map(p=>{const q=new T.Mesh(sasaran,mat);q.position.copy(p);dalam.add(q);return q});
 const titikLemah=tempat.map(p=>p.clone().multiplyScalar(SKALA)),gerakDasar=M.gerak;
 const B={akar,dada:M.dada.clone().multiplyScalar(SKALA),kepala:M.kepala.clone().multiplyScalar(SKALA),titikLemah,lemah:titikLemah[0].clone(),sisa:3,
  titik(n){B.sisa=n=Math.max(0,Math.min(3,n|0));titik.forEach((q,i)=>q.visible=i>=3-n);B.lemah.copy(n?titikLemah[3-n]:B.dada)},
  gerak(waktu,dt,keadaan){gerakDasar(waktu,dt,keadaan);const d=1+Math.sin(waktu*5)*.1;titik.forEach(q=>q.scale.setScalar(d))}};
 return B}
