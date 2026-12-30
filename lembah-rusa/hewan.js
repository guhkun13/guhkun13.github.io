// Rusa: model CDmir (OpenGameArt, CC0). Perilaku kawanan, zona kena, dan tampilan tembus pandang.
import*as T from'three';
import{GLTFLoader}from'./vendor/GLTFLoader.js';
import{siapKecoa}from'./kecoa.js?v=e566779a';
import{clone as klon}from'./vendor/SkeletonUtils.js';
const R=Math.random,lerp=(a,b,t)=>a+(b-a)*t,V=()=>new T.Vector3();
export const JENIS={jantan:{nama:'Rusa jantan',m:'jantan',sk:.31,nilai:1.5},betina:{nama:'Rusa betina',m:'betina',sk:.27,nilai:1},kecoa:{nama:'Kecoa raksasa',m:'kecoa',sk:1,nilai:1.2}};
export const ZONA={kepala:['Kepala',150],leher:['Leher',90],jantung:['Jantung',130],paru:['Paru-paru',110],perut:['Perut',40],kaki:['Kaki',20],tanduk:['Tanduk',0],dada:['Dada',90]};
// pusat organ dalam satuan model, pose berdiri [x,y,z,r]
const ORGAN={kecoa:{otak:[0,.53,.88,.13],jantung:[0,.56,.02,.15]},jantan:{otak:[0,4.66,2.45,.2],jantung:[0,2.55,1.0,.3],paruL:[.22,2.95,.6,.44],paruR:[-.22,2.95,.6,.44]},betina:{otak:[0,4.95,3.1,.2],jantung:[0,2.7,1.35,.3],paruL:[.2,3.1,.95,.44],paruR:[-.2,3.1,.95,.44]}};
const KAWANAN=[[100,190,['betina','betina','jantan']],[250,410,['betina','jantan','betina']],[470,690,['jantan','betina','betina']],[730,980,['jantan','betina']]],JUMLAH_KECOA=[4,4,3,3];
export async function buatHewan({scene,man,tinggi,terlihat,bersihLuka,sasaran='rusa'}){
 const gl=new GLTFLoader(man),tl=new T.TextureLoader(man),A='./assets/rusa/';
 const tx=(n,w)=>{const t=tl.load(A+n+'.jpg');t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(w)t.colorSpace=T.SRGBColorSpace;return t};
 const M=(n,c,nm)=>new T.MeshStandardMaterial({map:tx(n,1),normalMap:nm?tx(n+'-n'):null,color:c,roughness:.88});
 const mata=new T.MeshStandardMaterial({color:0x0c0806,roughness:.15});
 const mat={jantan:{Body:M('jantan-badan',0xfff0dc,1),Head:M('jantan-kepala',0xfff4e4,1),Antlers:M('jantan-tanduk',0xc8b89a,1),Eye:mata},betina:{body:M('betina-badan',0xf6dfbd),head:M('betina-kepala',0xfbe8cc),Eye:mata}};
 const hantu=new T.MeshStandardMaterial({color:0x9fc4d8,transparent:true,opacity:.2,depthWrite:false,roughness:.4,emissive:0x35586b,emissiveIntensity:.5});
 const mo=c=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.45,roughness:.5}),mOrgan={otak:mo(0xd9a79a),jantung:mo(0xb5121b),paruL:mo(0xc9767a),paruR:mo(0xc9767a)},bola=new T.SphereGeometry(1,18,14),kilat=new T.MeshBasicMaterial({color:0xff5a3a});
 const proto={};for(const m of['jantan','betina']){const g=await gl.loadAsync(A+m+'.glb'),buang=[];g.scene.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh)buang.push(o)});buang.forEach(o=>o.removeFromParent());proto[m]=g}
 const kecoa=siapKecoa(),daftar=[],kaw=[],ray=new T.Raycaster(),a=V(),b=V(),c=V();
 class Rusa{
  constructor(j,k){this.j=JENIS[j];this.jenis=j;this.k=k;const p=proto[this.j.m];this.akar=new T.Group();this.sk=this.j.sk*(.94+R()*.12);this.akar.scale.setScalar(this.sk);this.akar.rotation.order='YXZ';this.tp=this.j.m==='kecoa'?.5:3*this.sk;const m=this.j.m==='kecoa'?null:klon(p.scene);if(m)this.akar.add(m);else kecoa.buat(this);
   if(m){this.mesh=[];m.traverse(o=>{if(o.isSkinnedMesh){o.userData.bag=/head/i.test(o.material.name)||o.material.name==='Eye'?'kepala':/antler/i.test(o.material.name)?'tanduk':'badan';o.material=mat[this.j.m][o.material.name]||mata;o.userData.mat=o.material;o.castShadow=o.receiveShadow=true;o.boundingSphere=new T.Sphere(new T.Vector3(0,2.5,0),9);this.mesh.push(o)}});
   this.mx=new T.AnimationMixer(m);this.ak={};for(const c of p.animations)this.ak[c.name]=this.mx.clipAction(c)}
   this.main('Stand',0);this.mx.update(0);this.akar.updateMatrixWorld(true);
   const tul=n=>m?m.getObjectByName(n==='otak'?'Head':'Backbone001'):n==='otak'?this.kpl:this.tubuh;this.organ={};for(const[n,o]of Object.entries(ORGAN[this.j.m])){const s=new T.Mesh(bola,mOrgan[n]);s.scale.setScalar(o[3]*this.sk);if(n.startsWith('paru'))s.scale.multiplyScalar(.72).z*=1.6;s.position.set(o[0],o[1],o[2]).multiplyScalar(this.sk);scene.add(s);s.updateMatrixWorld();tul(n).attach(s);s.visible=false;s.renderOrder=3;s.userData.r=o[3]*this.sk;this.organ[n]=s}
   this.pos=this.akar.position;this.ada=false;this.akar.visible=false;scene.add(this.akar)}
  main(n,f=.35,sekali){if(this.tubuh){this.kini??={timeScale:1,time:0};if(sekali)this.sisiMati=n==='Die.000'?1:-1;return}const x=this.ak[n];if(!x||this.kini===x)return;x.reset().setEffectiveWeight(1);x.timeScale=1;if(sekali){x.setLoop(T.LoopOnce);x.clampWhenFinished=true}x.play();if(this.kini)f?x.crossFadeFrom(this.kini,f,false):this.kini.stop();this.kini=x}
  taruh(x,z){this.pos.set(x,tinggi(x,z),z)}
  tenang(){this.keadaan='tenang';this.laju=0;const r=R();this.main(r<.5?'Eat.001':r<.75?'LookAround.000':'Idle.000',.5);this.ganti=4+R()*8;this.kini.time=R()*3}
  // posisi beberapa detik ke depan bila tidak terganggu; persamaan sama dengan maju()
  ramalan(T,dt=.02){const o=[0,0,0];let{x,z}=this.pos,laju=this.laju,hadap=this.hadap,kaget=this.kaget,k=this.keadaan,arah=this.arah,target=this.target;const x0=x,y0=this.pos.y,z0=z;if(!(kaget>0)&&k!=='lari'&&k!=='datang')return null;
   for(let t=0;t<T;t+=dt){if(kaget>0){kaget-=dt;if(kaget<=0){k='lari';arah=this.arahKabur;target=14;laju=Math.max(laju,4)}}if(k==='lari')laju=lerp(laju,target,1-Math.exp(-dt*2.5));else if(k==='datang'){const dx=this.tuju.x-x,dz=this.tuju.z-z;arah=Math.atan2(dx,dz);laju=lerp(laju,Math.min(8,1.5+Math.hypot(dx,dz)*.8),1-Math.exp(-dt*3))}
    if(k==='lari'||k==='datang'){let s=arah-hadap;s=Math.atan2(Math.sin(s),Math.cos(s));hadap+=s*Math.min(1,dt*5);x+=Math.sin(hadap)*laju*dt;z+=Math.cos(hadap)*laju*dt}o.push(x-x0,tinggi(x,z)-y0,z-z0)}return{o,dt}}
  sadar(arah){if(!this.hidup||this.keadaan==='lari'||this.kaget>0)return;this.kaget=.04+R()*.22;this.arahKabur=arah}
  lari(arah,laju=14){if(!this.hidup)return;this.kaget=0;this.keadaan='lari';this.laju=Math.max(this.laju,4);this.arah=arah+(R()-.5)*.35;this.target=laju*(this.luka?.45:1)*(.92+R()*.16);this.main('Run',.12);this.lamaLari=0}
  mati(sisi,kepala){this.hidup=false;this.kaget=0;this.keadaan='mati';this.laju*=.7;this.goncang=1;this.tMati=0;this.main(sisi>0?'Die.000':'Die.001',.08,true);this.kini.timeScale=kepala?1.05:.7}
  hantu(on){for(const m of this.mesh){m.material=on?hantu:m.userData.mat;m.castShadow=!on}for(const o of Object.values(this.organ))o.visible=on;this.tembusPandang=on}
  organKena(z){const k={kepala:'otak',jantung:'jantung',paru:'paruL'}[z];if(!k)return;const o=this.organ[k];if(!o)return;o.material=kilat;o.scale.multiplyScalar(1.18);setTimeout(()=>{o.material=mOrgan[k];o.scale.divideScalar(1.18)},420)}
  pusat(o=V()){return o.set(this.pos.x,this.pos.y+this.tp,this.pos.z)}
  tulang(n){return this.organ[n].getWorldPosition(V())}
  maju(dt){if(!this.ada)return;this.mx.update(dt);if(this.kaget>0){this.kaget-=dt;if(this.kaget<=0)this.lari(this.arahKabur)}if(this.goncang>.001){this.goncang*=Math.exp(-dt*7);this.akar.rotation.z=Math.sin(this.goncang*16)*.09*this.goncang}
   if(this.keadaan==='mati'){this.tMati+=dt;if(this.laju>.05){this.jalan(dt);this.laju*=Math.exp(-dt*2.2)}if(this.tMati>14){this.pos.y-=dt*.25;if(this.tMati>18){this.ada=false;this.akar.visible=false}}return}
   if(this.keadaan==='tenang'){this.ganti-=dt;if(this.ganti<0)this.tenang()}
   else if(this.keadaan==='lari'){this.lamaLari+=dt;this.laju=lerp(this.laju,this.target,1-Math.exp(-dt*2.5));this.jalan(dt);const D=Math.hypot(this.pos.x,this.pos.z);if(Math.abs(this.pos.x)>85+D*.2||this.lamaLari>26){this.ada=false;this.akar.visible=false}}
   else if(this.keadaan==='datang'){const dx=this.tuju.x-this.pos.x,dz=this.tuju.z-this.pos.z,d=Math.hypot(dx,dz);this.arah=Math.atan2(dx,dz);this.laju=lerp(this.laju,Math.min(8,1.5+d*.8),1-Math.exp(-dt*3));this.jalan(dt);if(d<1.2)this.tenang()}
   if(this.keadaan==='lari'||this.keadaan==='datang')this.kini.timeScale=Math.max(.45,this.laju/11)}
  jalan(dt){let s=this.arah-this.hadap;s=Math.atan2(Math.sin(s),Math.cos(s));this.hadap+=s*Math.min(1,dt*5);const x=this.pos.x+Math.sin(this.hadap)*this.laju*dt,z=this.pos.z+Math.cos(this.hadap)*this.laju*dt;this.taruh(x,z);const e=.9,n=tinggi(x+Math.sin(this.hadap)*e,z+Math.cos(this.hadap)*e),t=tinggi(x-Math.sin(this.hadap)*e,z-Math.cos(this.hadap)*e);this.akar.rotation.set(-Math.atan2(n-t,2*e)*.8,this.hadap,0)}
 }
 const tempat=k=>{for(let i=0;i<60;i++){const d=k.d0+R()*(k.d1-k.d0),x=(R()-.5)*(24+d*.13),z=-Math.sqrt(d*d-x*x);let ok=1;for(const[u,w]of[[0,0],[5,2],[-5,-2]])if(!terlihat(x+u,z+w))ok=0;if(ok)return{x,z}}return{x:0,z:-k.d0}};
 function isiKawanan(k,awal){k.pusat=tempat(k);k.tunggu=0;const sisi=R()<.5?-1:1,D=-k.pusat.z;k.isi.forEach((r,i)=>{const s=(i-(k.isi.length-1)/2)*(3.2+R()*2),x=k.pusat.x+s,z=k.pusat.z+(R()-.5)*7;r.hidup=true;r.luka=false;r.ada=true;r.akar.visible=true;r.laju=0;r.kaget=0;r.goncang=0;bersihLuka(r);r.hadap=(R()<.5?1:-1)*(Math.PI/2)+(R()-.5)*1.1;r.tMati=0;if(r.tembusPandang)r.hantu(false);for(const n of['Die.000','Die.001'])r.ak[n].stop();r.kini=null;r.mx.stopAllAction();
   if(awal){r.taruh(x,z);r.akar.rotation.set(0,r.hadap,0);r.tenang()}else{r.taruh(sisi*(75+D*.18)+s,z);r.tuju={x,z};r.keadaan='datang';r.hadap=-sisi*Math.PI/2;r.main('Run',0);r.laju=7;r.jalan(.001)}})}
 for(const[d0,d1,j]of KAWANAN){const k={d0,d1,isi:[]};k.semua={rusa:j.map(x=>new Rusa(x,k)),kecoa:Array.from({length:JUMLAH_KECOA[kaw.length]},()=>new Rusa('kecoa',k))};kaw.push(k)}
 // ganti jenis sasaran: sembunyikan yang lama, isi ulang semua kawanan
 function pilih(s){for(const r of daftar){r.ada=r.hidup=false;r.akar.visible=false;bersihLuka(r)}daftar.length=0;for(const k of kaw){k.isi=k.semua[s];daftar.push(...k.isi);isiKawanan(k,true)}}
 pilih(sasaran);
 const jarakGaris=(p,d,q)=>{a.copy(q).sub(p);const t=a.dot(d);return b.copy(p).addScaledVector(d,t).distanceTo(q)};
 // sinar lurus dari p arah d; kembalikan sasaran pertama
 function sinar(p0,d,jauh,t8=0,ram=null){let h=null;const p=V();for(const r of daftar){if(!r.ada||!r.hidup)continue;p.copy(p0);const q8=ram?.get(r);if(q8){const u=Math.min(t8/q8.dt,q8.o.length/3-1.001),i=Math.floor(u)*3,f=u-Math.floor(u);p.x-=lerp(q8.o[i],q8.o[i+3],f);p.y-=lerp(q8.o[i+1],q8.o[i+4],f);p.z-=lerp(q8.o[i+2],q8.o[i+5],f)}r.pusat(c);a.copy(c).sub(p);const t=a.dot(d);if(t<-2.5||t>jauh+2.5||b.copy(p).addScaledVector(d,t).distanceTo(c)>2.4)continue;r.akar.updateMatrixWorld(true);
   ray.set(p,d);ray.near=0;ray.far=jauh;let q=ray.intersectObjects(r.mesh,false);if(!q.length)continue;const mulai=q[0].distance;ray.far=mulai+3;q=ray.intersectObjects(r.mesh,false);const bg=x=>x.object.userData.bag,k=q.find(x=>bg(x)!=='tanduk'&&bg(x)!=='kaki')||q.find(x=>bg(x)!=='tanduk')||q[0];if(h&&h.jarak<k.distance)continue;h={rusa:r,geser:p0.clone().sub(p),jarak:k.distance,titik:k.point.clone(),zona:zona(r,p,d,k)};if(!k.object.isSkinnedMesh){h.tulang=k.object;h.lokal=k.object.worldToLocal(k.point.clone());continue}
   const g=k.object.geometry.attributes,i=k.face.a;let w=0,j=0;for(let n=0;n<4;n++){const v=g.skinWeight.getComponent(i,n);if(v>w){w=v;j=g.skinIndex.getComponent(i,n)}}h.tulang=k.object.skeleton.bones[j];h.lokal=h.tulang.worldToLocal(k.point.clone())}return h}
 function zona(r,p,d,k){const bag=k.object.userData.bag;if(bag!=='badan')return bag;const o=n=>r.organ[n]&&jarakGaris(p,d,r.organ[n].getWorldPosition(c))<r.organ[n].userData.r;if(o('otak'))return'kepala';if(o('jantung'))return'jantung';if(o('paruL')||o('paruR'))return'paru';if(!k.object.isSkinnedMesh)return'perut';
  const g=k.object.geometry.attributes,i=k.face.a;let w=0,j=0;for(let n=0;n<4;n++){const v=g.skinWeight.getComponent(i,n);if(v>w){w=v;j=g.skinIndex.getComponent(i,n)}}const n=k.object.skeleton.bones[j].name;return/leg/i.test(n)?'kaki':/Head|Backbone002/.test(n)?'leher':'perut'}
 // efek kena; pro: perut dan kaki hanya melukai
 function kena(h,pro,dirX){const r=h.rusa,z=h.zona,lari=r.keadaan==='lari',fatal=z==='tanduk'?false:z==='kaki'?r.luka:z==='perut'?!pro||r.luka:true;const kabur=x=>Math.atan2(Math.sign(x||R()-.5)*1,-.35);
  if(fatal)r.mati(Math.cos(r.hadap)*dirX+Math.sin(r.hadap)>0?1:-1,z==='kepala');else{r.luka=r.luka||z!=='tanduk';r.lari(kabur(r.pos.x))}
  return{mati:fatal,lari}}
 const arahKabur=k=>k.arahLari=Math.atan2(Math.sign(k.pusat.x||R()-.5),-.35);
 // siapa pun di kawanan yang sama ikut lari begitu satu sadar
 function kawananLari(k){const a=arahKabur(k);k.isi.forEach(r=>r.ada&&r.hidup&&r.sadar(a))}
 function kaget(x,z,radius){for(const k of kaw)if(k.isi.some(r=>r.ada&&Math.hypot(r.pos.x-x,r.pos.z-z)<radius))kawananLari(k)}
 // titik keluar peluru: sinar balik dari sisi seberang
 function keluar(h,d){const r=h.rusa;r.akar.updateMatrixWorld(true);ray.set(c.copy(h.titik).addScaledVector(d,2.9),a.copy(d).negate());ray.near=0;ray.far=2.9;const q=ray.intersectObjects(r.mesh.filter(m=>h.zona==='kepala'?m.userData.bag==='kepala':m.userData.bag!=='tanduk'&&m.userData.bag!=='kaki'),false)[0];return q?{titik:q.point.clone(),tebal:Math.max(.08,2.9-q.distance)}:{titik:h.titik.clone().addScaledVector(d,.18),tebal:.18}}
 return{daftar,kaw,pilih,sinar,kena,kaget,isiKawanan,
  suara(d,radius){for(const k of kaw){if(k.dengar)continue;const D=Math.hypot(k.isi[0].pos.x,k.isi[0].pos.z);if(D<d){k.dengar=true;if(D<radius)kawananLari(k)}}},keluar,
  resetDengar(){kaw.forEach(k=>k.dengar=false)},
  maju(dt){for(const r of daftar)r.maju(dt);for(const k of kaw)if(k.isi.every(r=>!r.ada||!r.hidup)){k.tunggu+=dt;if(k.tunggu>3&&k.isi.every(r=>!r.ada))isiKawanan(k,false)}}}}
