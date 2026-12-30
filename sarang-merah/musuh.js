// Musuh: kecoa yang memburu pemain di (0,0). Gerak ditulis sebagai satu fungsi supaya prediksi peluru sama dengan kenyataan.
import*as T from'three';
import{siapKecoa}from'./kecoa.js?v=8af311af';
const R=Math.random,lerp=(a,b,t)=>a+(b-a)*t,V=()=>new T.Vector3(),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export const JENIS={pelari:{nama:'Pelari',nilai:10,laju:14,zig:.62,jumlah:12,ancam:1},perisai:{nama:'Perisai',nilai:25,laju:6,zig:.07,jumlah:4,ancam:2.5}};
export const ZONA={kepala:'Kepala',dada:'Dada',jantung:'Jantung',perut:'Perut',kaki:'Kaki',tanduk:'Antena',pelat:'Pelat'};
const ORGAN={otak:[0,.53,.88,.13],jantung:[0,.56,.02,.15]};
export function buatMusuh({scene,tinggi,terlihat,bersihLuka,batuan,gigit,debu}){
 const kecoa=siapKecoa(),daftar=[],ray=new T.Raycaster(),a=V(),b=V(),c=V(),bola=new T.SphereGeometry(1,18,14);
 const hantu=new T.MeshStandardMaterial({color:0x9fc4d8,transparent:true,opacity:.2,depthWrite:false,roughness:.4,emissive:0x35586b,emissiveIntensity:.5}),mo=x=>new T.MeshStandardMaterial({color:x,emissive:x,emissiveIntensity:.45,roughness:.5}),mOrgan={otak:mo(0xd9a79a),jantung:mo(0xd8c060)},kilat=new T.MeshBasicMaterial({color:0xff5a3a});
 const baja=new T.MeshStandardMaterial({color:0x3f444b,metalness:.6,roughness:.4,side:T.DoubleSide}),kubah=new T.SphereGeometry(1,26,12,0,7,0,Math.PI*.5),duri=new T.ConeGeometry(.05,.28,8),wrn={};
 const cat=(r,x)=>r.mesh.forEach(o=>{const m=o.material;if(!m.map)return;const k=m.uuid+x;if(!wrn[k]){wrn[k]=m.clone();wrn[k].color.multiply(new T.Color(x))}o.material=o.userData.mat=wrn[k]});
 let kecepatan=1; // Pemula: musuh 25% lebih lambat
 class Musuh{
  constructor(j){this.j=JENIS[j];this.jenis=j;this.akar=new T.Group();this.akar.rotation.order='YXZ';kecoa.buat(this);this.tp=.5;this.pos=this.akar.position;
   if(j==='pelari'){this.tubuh.scale.set(.84,.94,1.12);cat(this,0xb89a90)}
   else{cat(this,0x8a7a78);const pas=(g,s,x,y,z,rz=0)=>{const o=new T.Mesh(g,baja);o.scale.set(...s);o.position.set(x,y,z);o.rotation.z=rz;o.userData={bag:'pelat',mat:baja};o.castShadow=o.receiveShadow=true;this.tubuh.add(o);this.mesh.push(o)};for(let i=0;i<5;i++){const q=.05*Math.abs(i-1.5);pas(kubah,[.68-q,.5-q*.6,.36],0,.44,.44-i*.4)}for(const s of[-1,1])for(let i=0;i<3;i++)pas(duri,[1,1,1],s*.42,.84,.3-i*.45,-s*.7);this.akar.scale.setScalar(1.12)}
   this.mx.update(0);this.akar.updateMatrixWorld(true);this.organ={};for(const[n,o]of Object.entries(ORGAN)){const s=new T.Mesh(bola,mOrgan[n]);s.scale.setScalar(o[3]);s.position.set(o[0],o[1],o[2]);(n==='otak'?this.kpl:this.tubuh).attach(s);s.visible=false;s.renderOrder=3;s.userData.r=o[3];this.organ[n]=s}
   this.ada=this.hidup=false;this.akar.visible=false;scene.add(this.akar)}
  lahir(x,z,tenang){bersihLuka(this);Object.assign(this,{hidup:true,ada:true,luka:false,berdarah:false,laju:0,hadap:Math.atan2(-x,-z)+(tenang?(R()-.5)*2.4:0),t:R()*6,f:R()*6.3,w:1.5+R()*.9,jalur:(R()-.5)*7,mundur:0,terhuyung:0,serang:0,berdiri:0,tMati:0,keadaan:tenang?'tenang':'maju',v:this.j.laju*(.92+R()*.16)*kecepatan});if(this.tembusPandang)this.hantu(false);this.mx.stopAllAction();this.tubuh.rotation.x=0;this.akar.visible=true;this.taruh(x,z);this.akar.rotation.set(0,this.hadap,0);this.mx.update(.001)}
  taruh(x,z){this.pos.set(x,tinggi(x,z),z)}
  // satu langkah gerak; s = musuh sendiri atau salinannya
  gerak(s,dt){s.t+=dt;const D=Math.hypot(s.x,s.z);let arah,v=this.v*(this.luka?.45:1);
   if(s.mundur>0){s.mundur-=dt;arah=Math.atan2(s.x,s.z);v*=.8}
   else{arah=Math.atan2(s.jalur*Math.min(1,D/60)-s.x,-s.z)+this.j.zig*Math.min(1,D/45)*Math.sin(s.t*this.w+this.f);if(D<3)v=0}
   if(s.terhuyung>0){s.terhuyung-=dt;v*=.15}
   s.berdiri=0;if(this.jenis==='perisai'&&D>10&&!(s.mundur>0)){const u=(s.t+this.f)%8.5;if(u<2){v=0;s.berdiri=1}}
   for(const[bx,,bz,br]of batuan){const dx=bx-s.x,dz=bz-s.z,q=dx*dx+dz*dz,l=br+4;if(q>l*l)continue;const sisi=Math.sin(s.hadap)*dz-Math.cos(s.hadap)*dx;arah+=(sisi>0?1:-1)*1.1*(1-Math.sqrt(q)/l)*-1}
   s.laju=lerp(s.laju,v,1-Math.exp(-dt*(v?2.5:5)));let p=arah-s.hadap;p=Math.atan2(Math.sin(p),Math.cos(p));s.hadap+=p*Math.min(1,dt*5);s.x+=Math.sin(s.hadap)*s.laju*dt;s.z+=Math.cos(s.hadap)*s.laju*dt}
  salin(){return{x:this.pos.x,z:this.pos.z,hadap:this.hadap,laju:this.laju,t:this.t,mundur:this.mundur,terhuyung:this.terhuyung,jalur:this.jalur}}
  ramalan(T8,dt=.02){if(this.keadaan!=='maju')return null;const o=[0,0,0],s=this.salin(),x0=s.x,y0=this.pos.y,z0=s.z;for(let t=0;t<T8;t+=dt){this.gerak(s,dt);o.push(s.x-x0,tinggi(s.x,s.z)-y0,s.z-z0)}return{o,dt}}
  bangun(){if(this.hidup&&this.keadaan==='tenang'){this.keadaan='maju';this.t=0}}
  mati(sisi){this.hidup=false;this.keadaan='mati';this.tMati=0;this.sisiMati=sisi;this.laju*=.6;this.tubuh.rotation.x=0}
  hantu(on){for(const m of this.mesh){m.material=on?hantu:m.userData.mat;m.castShadow=!on}for(const o of Object.values(this.organ))o.visible=on;this.tembusPandang=on}
  organKena(z){const k={kepala:'otak',jantung:'jantung'}[z],o=this.organ[k];if(!o)return;o.material=kilat;o.scale.multiplyScalar(1.18);setTimeout(()=>{o.material=mOrgan[k];o.scale.divideScalar(1.18)},420)}
  pusat(o=V()){return o.set(this.pos.x,this.pos.y+this.tp,this.pos.z)}
  tulang(n){return this.organ[n].getWorldPosition(V())}
  jarak(){return Math.hypot(this.pos.x,this.pos.z)}
  maju(dt){if(!this.ada)return;const tb=this.tubuh;
   if(this.keadaan==='mati'){this.mx.update(dt);this.tMati+=dt;if(this.laju>.05){this.taruh(this.pos.x+Math.sin(this.hadap)*this.laju*dt,this.pos.z+Math.cos(this.hadap)*this.laju*dt);this.laju*=Math.exp(-dt*3)}if(this.tMati>9){this.pos.y-=dt*.35;if(this.tMati>12){this.ada=false;this.akar.visible=false}}return}
   if(this.keadaan==='maju'){const s=this.salin();this.gerak(s,dt);Object.assign(this,{hadap:s.hadap,laju:s.laju,t:s.t,mundur:s.mundur,terhuyung:s.terhuyung,berdiri:s.berdiri});this.taruh(s.x,s.z);const e=.9,sn=Math.sin(this.hadap),cs=Math.cos(this.hadap);this.akar.rotation.set(-Math.atan2(tinggi(s.x+sn*e,s.z+cs*e)-tinggi(s.x-sn*e,s.z-cs*e),2*e)*.8,this.hadap,0);
    if(this.laju>4&&R()<dt*3.5)debu(s.x-sn,this.pos.y+.15,s.z-cs,1,.24,0xd08a60,1);
    if(this.jarak()<3.6&&!(this.mundur>0)){this.serang+=dt;if(this.serang>.75){this.serang=0;this.mundur=2.2;gigit(this)}}else this.serang=0}
   this.mx.update(dt);const tegak=this.serang>0?-.5*Math.min(1,this.serang/.4):this.berdiri?-1.05:0;tb.rotation.x=lerp(tb.rotation.x,tegak,1-Math.exp(-dt*7));if(tb.rotation.x<-.05)tb.position.y+=Math.sin(-tb.rotation.x)*.75}
 }
 for(const j in JENIS)for(let i=0;i<JENIS[j].jumlah;i++)daftar.push(new Musuh(j));
 const garis=(p,d,q)=>{a.copy(q).sub(p);const t=a.dot(d);return b.copy(p).addScaledVector(d,t).distanceTo(q)};
 function sinar(p0,d,jauh,t8=0,ram=null){let h=null;const p=V();for(const r of daftar){if(!r.ada||!r.hidup)continue;p.copy(p0);const q8=ram?.get(r);if(q8){const u=Math.min(t8/q8.dt,q8.o.length/3-1.001),i=Math.floor(u)*3,f=u-Math.floor(u);p.x-=lerp(q8.o[i],q8.o[i+3],f);p.y-=lerp(q8.o[i+1],q8.o[i+4],f);p.z-=lerp(q8.o[i+2],q8.o[i+5],f)}r.pusat(c);a.copy(c).sub(p);const t=a.dot(d);if(t<-2.5||t>jauh+2.5||b.copy(p).addScaledVector(d,t).distanceTo(c)>2.6)continue;r.akar.updateMatrixWorld(true);
   ray.set(p,d);ray.near=0;ray.far=jauh;let q=ray.intersectObjects(r.mesh,false);if(!q.length)continue;ray.far=q[0].distance+3;q=ray.intersectObjects(r.mesh,false);const bg=x=>x.object.userData.bag,k=q.find(x=>bg(x)!=='tanduk'&&bg(x)!=='kaki')||q.find(x=>bg(x)!=='tanduk')||q[0];if(h&&h.jarak<k.distance)continue;
   let z=bg(k);if(z==='badan'||z==='dada'){const o=n=>garis(p,d,r.organ[n].getWorldPosition(c))<r.organ[n].userData.r;z=o('otak')?'kepala':o('jantung')?'jantung':z==='badan'?'perut':z}
   h={rusa:r,geser:p0.clone().sub(p),jarak:k.distance,titik:k.point.clone(),zona:z,tulang:k.object,lokal:k.object.worldToLocal(k.point.clone())}}return h}
 function kena(h,dirX){const r=h.rusa,z=h.zona,lari=r.laju>3;if(z==='tanduk')return{lari};if(z==='pelat'){r.terhuyung=.5;return{pantul:true,lari}}
  if(z==='kaki'&&!r.luka){r.luka=true;return{lari,luka:true}}r.mati(Math.cos(r.hadap)*dirX+Math.sin(r.hadap)>0?1:-1);return{mati:true,lari}}
 function keluar(h,d){const r=h.rusa;r.akar.updateMatrixWorld(true);ray.set(c.copy(h.titik).addScaledVector(d,2.9),a.copy(d).negate());ray.near=0;ray.far=2.9;const q=ray.intersectObjects(r.mesh.filter(m=>h.zona==='kepala'?m.userData.bag==='kepala':['badan','dada'].includes(m.userData.bag)),false)[0];return q?{titik:q.point.clone(),tebal:Math.max(.08,2.9-q.distance)}:{titik:h.titik.clone().addScaledVector(d,.18),tebal:.18}}
 const hapus=()=>daftar.forEach(r=>{r.ada=r.hidup=false;r.akar.visible=false;bersihLuka(r)}),ambil=j=>daftar.find(r=>r.jenis===j&&!r.ada)||daftar.filter(r=>r.jenis===j&&!r.hidup).sort((p,q)=>q.tMati-p.tMati)[0];
 return{daftar,sinar,kena,keluar,hapus,hidup:()=>daftar.filter(r=>r.ada&&r.hidup),setKecepatan:v=>kecepatan=v,
  lahir({p=0,s=0,d:[d0,d1]},tenang){const px=(R()-.5)*.24;[...Array(s).fill('perisai'),...Array(p).fill('pelari')].forEach((j,i,L)=>{const r=ambil(j);if(!r)return;let x=0,z=-d0;for(let n=0;n<50;n++){const D=d0+R()*(d1-d0);x=D*px+(i-(L.length-1)/2)*(5+R()*3);z=-Math.sqrt(Math.max(1,D*D-x*x));if(!tenang||terlihat(x,z))break}r.lahir(x,z,tenang)})},
  // hiasan beranda: berdiri dekat kamera
  pamer(L){hapus();const t=[[2.6,-8.5,-.35],[6.4,-15,-.7],[1.6,-21,.1],[9.5,-25,-.9],[5,-34,-.2]];L.forEach((j,i)=>{const r=ambil(j);if(r&&t[i]){r.lahir(t[i][0],t[i][1],true);r.hadap=t[i][2];r.akar.rotation.set(0,r.hadap,0)}})},
  bangun(){daftar.forEach(r=>r.bangun())},maju(dt){for(const r of daftar)r.maju(dt)}}}
