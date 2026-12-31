// Alat bersama untuk semua model low-poly. Satu model = daftar [geometri, warna] yang digabung jadi satu mesh.
import*as T from'three';
T.ColorManagement.enabled=false; // warna di kode = warna di layar, sama dengan halaman konsep
export{T};
export const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const M4=T.Matrix4;
export const gabung=L=>{const P=[],N=[],C=[];for(const[g0,w]of L){const g=g0.index?g0.toNonIndexed():g0,c=new T.Color(w);g.computeVertexNormals();P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++)C.push(c.r,c.g,c.b)}const g=new T.BufferGeometry();for(const[n,a]of[['position',P],['normal',N],['color',C]])g.setAttribute(n,new T.Float32BufferAttribute(a,3));return g};
export const kotak=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z),bola=(a,b,c,x,y,z,n=8)=>new T.SphereGeometry(1,n,Math.max(5,n-2)).scale(a,b,c).translate(x,y,z);
export const batang=(a,b,r0,r1,n=6)=>{const d=b.clone().sub(a),l=d.length();return new T.CylinderGeometry(r1,r0,l,n).applyMatrix4(new M4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()))).translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)};
export const silinder=(a,b,h,y,z=0,n=10)=>new T.CylinderGeometry(a,b,h,n).translate(0,y,z);
// bentuk ringkas: X = batang dari titik a ke b, KR = kotak berwarna, kr = putar lalu geser
export const X=(a,b,ra,rb=ra,n=8)=>batang(V(...a),V(...b),ra,rb,n),KR=(w,h,d,x,y,z,c)=>[kotak(w,h,d,x,y,z),c],kr=(q,x,y,z,g)=>g.rotateZ(q).translate(x,y,z);
export const jala=L=>new T.Mesh(gabung(L),mat);
export function buatPenggambar(kanvas,opsi={}){const R=new T.WebGLRenderer({canvas:kanvas,antialias:true,...opsi});R.outputColorSpace=T.LinearSRGBColorSpace;R.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,1.5));return R}
export function terangi(scene,kuat=1){scene.add(new T.HemisphereLight('#fff3d6','#6b7f5a',.75*Math.PI*kuat));const s=new T.DirectionalLight('#ffe2b0',.75*Math.PI*kuat);s.position.set(40,50,45);scene.add(s);return s}
