// Peluru segel, uang berhamburan, cap DISITA, dan kamera peluru. Dipindahkan dari konsep/index.html bagian Tampilan 3D.
// Hasil tembakan sudah diputuskan di main.js; semua di sini hanya tontonan, lalu memanggil b.tiba() saat peluru sampai.
import{T,V,mat,gabung}from'../model/dasar.js';import{buatModel}from'../model/index.js';
const gPel=gabung([[new T.CylinderGeometry(.075,.075,.2,8).rotateX(Math.PI/2).translate(0,0,.1),'#d9a13a'],[new T.CylinderGeometry(.09,.09,.04,8).rotateX(Math.PI/2).translate(0,0,.02),'#fff4d6'],[new T.CylinderGeometry(.13,.075,.09,8).rotateX(Math.PI/2).translate(0,0,-.05),'#a3172a'],[new T.BoxGeometry(.3,.2,.05).translate(0,0,-.12),'#cf1f2e'],[new T.BoxGeometry(.24,.035,.02).rotateZ(.6).translate(0,0,-.15),'#ffffff'],[new T.BoxGeometry(.24,.035,.02).rotateZ(-.6).translate(0,0,-.15),'#ffffff']]);
const putih=o=>new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:o,depthWrite:false}),mJejak=putih(.5),mRing=putih(.45),gJejak=new T.CylinderGeometry(.055,.004,1,6).rotateX(-Math.PI/2).translate(0,0,.5),gRing=new T.TorusGeometry(.2,.012,4,16);
const kertas=['#ffffff','#7fd08c','#f6b63f'].map(c=>new T.MeshBasicMaterial({color:c,side:T.DoubleSide})),gKer=new T.PlaneGeometry(.26,.15),gDebu=new T.IcosahedronGeometry(.09,0),mDebu=new T.MeshLambertMaterial({color:'#d9c9a4'}),mPercik=new T.MeshBasicMaterial({color:'#fff3b0'});
const mCap=(()=>{const lc=document.createElement('canvas');lc.width=512;lc.height=192;const x=lc.getContext('2d');x.fillStyle='#fff';x.fillRect(12,12,488,168);x.strokeStyle='#cf1f2e';x.lineWidth=18;x.strokeRect(18,18,476,156);x.fillStyle='#cf1f2e';x.font='800 128px "Barlow Condensed","Arial Narrow",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('DISITA',256,102);return new T.SpriteMaterial({map:new T.CanvasTexture(lc),depthTest:false,rotation:.16})})();
const TB=.6,TK=3.1,TS=6,halus=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},arahkan=(b,d,p)=>{b.position.copy(p);b.lookAt(p.clone().sub(d))};

export function buatPeluru(scene){const tembakan=[],serpih=[];let sinema=null;
 const peluru=()=>{const g=new T.Group(),i=new T.Mesh(gPel,mat),j=new T.Mesh(gJejak,mJejak);j.position.z=.2;g.add(i,j);g.userData={i,j};scene.add(g);return g};
 const bedil=new T.Group();bedil.visible=false;scene.add(bedil);let bedilId='';
 const rings=[0,1,2,3].map(()=>{const o=new T.Mesh(gRing,mRing);o.visible=false;scene.add(o);return o}),kilat=new T.Mesh(new T.IcosahedronGeometry(.26,0),new T.MeshBasicMaterial({color:'#fff3b0'}));kilat.visible=false;scene.add(kilat);
 // jenis: true uang, false debu tanah, 'percik' bunga api dari koper tertutup
 const hambur=(p,jenis)=>{const uang=jenis===true,api=jenis==='percik';for(let i=0;i<(uang?20:api?12:7);i++){const o=new T.Mesh(uang?gKer:gDebu,uang?kertas[i%3]:api?mPercik:mDebu),a=Math.random()*6.283,l=uang?.8+Math.random()*2.2:api?2.5+Math.random()*2.5:.6+Math.random();o.position.copy(p);scene.add(o);serpih.push({o,dasar:uang?p.y-1:p.y-.2,v:V(Math.cos(a)*l,1.6+Math.random()*(uang?3:1.2),Math.sin(a)*l),h:uang?2.6:.7,q:Math.random()*8})}};
 // b: {asal, titik() -> Vector3, tiba(), latar: [Object3D lain yang mungkin menghalangi], tikus: Object3D, senapan: id}
 const tembak=b=>tembakan.push({...b,u:0,T:Math.min(.3,Math.max(.08,b.titik().distanceTo(b.asal)/260)),b:peluru()});
 function filmkan(b){tutup();if(bedilId!==b.senapan){bedil.clear();const g=buatModel('senapan-'+b.senapan).akar;g.rotation.y=Math.PI/2;g.position.set(0,-.05,1.7);bedil.add(g);bedilId=b.senapan}
  const garis=new T.Line3(b.asal,b.titik()),q=V(),sembunyi=b.latar.filter(o=>{const p=o.position.clone().add(V(0,1,0));return o.visible&&(garis.closestPointToPoint(p,true,q).distanceTo(p)<1.6||o.position.distanceTo(b.tikus.position)<3.5)});
  sembunyi.forEach(o=>o.visible=false);sinema={...b,t:0,b:peluru(),sembunyi,kena:false}}
 function tutup(){if(!sinema)return;const S=sinema;sinema=null;scene.remove(S.b);S.sembunyi.forEach(o=>o.visible=true);bedil.visible=kilat.visible=false;rings.forEach(o=>o.visible=false);if(!S.kena)S.tiba();S.selesai?.()}
 // mengembalikan kecepatan dunia: gerak lambat selama kamera peluru
 function langkah(dt,mata){for(let i=tembakan.length;i--;){const p=tembakan[i];p.u+=dt/p.T;const A=p.titik(),d=A.clone().sub(p.asal),L=d.length();d.normalize();arahkan(p.b,d,p.asal.clone().addScaledVector(d,L*Math.min(1,p.u)));const besar=Math.max(.35,mata.distanceTo(p.b.position)*.045);p.b.userData.i.scale.setScalar(besar);p.b.userData.j.scale.set(besar,besar,Math.min(L*.4,L*p.u));if(p.u>=1){scene.remove(p.b);tembakan.splice(i,1);p.tiba()}}
  if(sinema){sinema.t+=dt;if(sinema.t>=TK&&!sinema.kena){sinema.kena=true;sinema.tiba()}if(sinema.t>TS)tutup()}
  const ws=!sinema?1:sinema.kena?.6:.07;for(let i=serpih.length;i--;){const p=serpih[i],w=dt*ws;p.h-=w;p.v.y-=w*4.2;p.v.multiplyScalar(1-w*.9);p.o.position.addScaledVector(p.v,w);if(p.o.position.y<p.dasar+.12){p.o.position.y=p.dasar+.12;p.v.set(0,0,0)}else p.o.rotation.set(p.q+=w*5,p.q*.7,0);if(p.h<=0){scene.remove(p.o);serpih.splice(i,1)}}
  return ws}
 function rekam(K){const S=sinema,A=S.titik(),O=S.asal,d=A.clone().sub(O),L=d.length();d.normalize();const sp=V(0,1,0).cross(d).normalize(),s=Math.max(0,Math.min(1,(S.t-TB)/(TK-TB))),u=1-Math.pow(1-s,1.5),p=O.clone().addScaledVector(d,L*u);
  arahkan(S.b,d,p);S.b.visible=S.t>TB&&!S.kena;S.b.userData.i.rotation.z=S.t*9;S.b.userData.j.scale.set(1,1,Math.min(5,L*u));
  rings.forEach((o,i)=>{const j=.9+i*1.1+(S.t*2)%1.1;o.visible=S.b.visible&&L*u>j;o.position.copy(p).addScaledVector(d,-j);o.lookAt(p);o.scale.setScalar(.5+j*.35)});
  const h=S.t-TB,mundur=h>0?Math.exp(-h*7)*.35:0;bedil.visible=S.t<TB+.75;bedil.position.copy(O).addScaledVector(d,-mundur);bedil.lookAt(O.clone().sub(d.clone().multiplyScalar(9)));kilat.visible=h>0&&h<.1;kilat.position.copy(O).addScaledVector(d,.15);
  const kA=O.clone().addScaledVector(sp,2.2).addScaledVector(d,1.1).add(V(0,.35,0)),lA=O.clone().addScaledVector(d,-.75),kB=p.clone().addScaledVector(d,-1.7).addScaledVector(sp,.5).add(V(0,.32,0)),lB=p.clone().addScaledVector(d,2.2),a=.75+Math.max(0,S.t-TK)*.16,kC=A.clone().addScaledVector(d,-3.4*Math.cos(a)).addScaledVector(sp,3.4*Math.sin(a)).add(V(0,.45,0)),lC=A.clone().add(V(0,.12,0));
  const x=halus((S.t-TB-.15)/.55),y=halus((S.t-2.1)/.85),k=kA.lerp(kB,x).lerp(kC,y),l=lA.lerp(lB,x).lerp(lC,y),g=S.kena?Math.exp(-(S.t-TK)*6)*.09:0;k.y=Math.max(.35,k.y+Math.sin(S.t*70)*g);K.position.copy(k);K.fov=K.aspect<1.2?56:42;K.lookAt(l);K.updateProjectionMatrix()}
 return{hambur,tembak,filmkan,tutup,langkah,rekam,get sinema(){return sinema},get melayang(){return tembakan.length},bersih(){if(sinema){sinema.kena=true;sinema.selesai=null;tutup()}for(const p of tembakan)scene.remove(p.b);for(const p of serpih)scene.remove(p.o);tembakan.length=serpih.length=0}}}

// cap DISITA mendarat .42 detik setelah disegel; sejak = detik sejak disegel
export function capkan(o,sejak){if(!o.cap){o.cap=new T.Sprite(mCap);o.cap.raycast=()=>{};o.cap.renderOrder=5;o.m.akar.add(o.cap)}o.cap.visible=sejak>.42;const k=1+2.2*Math.max(0,1-(sejak-.42)/.16);o.cap.scale.set(.95*k,.356*k,1);o.cap.position.set(0,.95,.4)}
