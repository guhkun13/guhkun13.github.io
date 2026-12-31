// Memotret model menjadi URL gambar untuk menu. potret('tikus-raja') -> data URL, disimpan supaya tidak digambar dua kali.
import{T,V,buatPenggambar,terangi}from'./model/dasar.js';import{buatModel}from'./model/index.js';
let R,S,K;const simpanan=new Map();
export function potret(id,{w=320,h=320,arah=[.4,.3,1],keadaan='diam'}={}){const kunci=[id,w,h,arah,keadaan].join();if(simpanan.has(kunci))return simpanan.get(kunci);
 if(!R){R=buatPenggambar(undefined,{alpha:true});R.setPixelRatio(1);S=new T.Scene();terangi(S,1.1);K=new T.PerspectiveCamera(26,1,.1,200)}
 const m=buatModel(id);m.gerak(0,0,keadaan);S.add(m.akar);m.akar.updateMatrixWorld(true);const b=new T.Box3().setFromObject(m.akar),t=b.getCenter(V()),r=b.getSize(V()).length()/2,d=V(...arah).normalize();
 R.setSize(w,h,false);K.aspect=w/h;K.updateProjectionMatrix();K.position.copy(t).addScaledVector(d,r/Math.sin(13*Math.PI/180)/Math.min(1,w/h)*.92);K.lookAt(t);R.render(S,K);const u=R.domElement.toDataURL('image/png');S.remove(m.akar);simpanan.set(kunci,u);return u}
