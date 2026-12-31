import{kata}from'./bahasa.js?v=cfbfb428';
// Musuh: kecoa yang memburu pemain di posisinya sekarang (mata). Gerak ditulis sebagai satu fungsi supaya prediksi peluru sama dengan kenyataan.
import*as T from'three';
import{siapKecoa}from'./kecoa.js?v=cfbfb428';
import{rakitPemanggil,rakitRatu,lahirRatu,kenaRatu,sasaranRatu,denyutRatu,majuPemanggil,majuRatu,carisembunyi,hinggapRatu,majuTebing,jadiMerah,ludahRatu,rupaRatu,BATAS_HIDUP,PANGGIL}from'./ratu.js?v=cfbfb428';
import{KARGO,KEPUNG,RATU_MERAH}from'./misi.js?v=cfbfb428';
import{TERBANG,rakitPenerbang,cariTebing,lahirPenerbang,gerakTerbang,sisaTukik,jatuhkan,gugurkan,majuGugur,sikap}from'./penerbang.js?v=cfbfb428';
const R=Math.random,lerp=(a,b,t)=>a+(b-a)*t,V=()=>new T.Vector3(),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),max0=i=>Math.max(0,i);
// menetap: berjalan ke tempatnya (tx, tz) lalu diam. tuli: tidak tertarik umpan suara.
export const JENIS={pelari:{nama:kata('Pelari','Runner'),nilai:10,laju:14,zig:.62,jumlah:12,ancam:1},perisai:{nama:kata('Perisai','Shieldback'),nilai:25,laju:6,zig:.07,jumlah:4,ancam:2.5},peludah:{nama:kata('Peludah','Spitter'),nilai:30,laju:7,zig:0,jumlah:3,ancam:3,menetap:true,tuli:true},pemanggil:{nama:kata('Pemanggil','Caller'),nilai:50,laju:4,zig:0,jumlah:2,ancam:3,menetap:true,tuli:true},ratu:{nama:kata('Ratu muda','Young Queen'),nilai:500,laju:3,zig:0,jumlah:1,ancam:9,tuli:true},penerbang:{nama:kata('Penerbang','Flyer'),nilai:35,laju:18,zig:0,jumlah:3,ancam:3,tuli:true}};
export const ZONA={kepala:kata('Kepala','Head'),dada:kata('Dada','Chest'),jantung:kata('Jantung','Heart'),perut:kata('Perut','Belly'),kaki:kata('Kaki','Leg'),tanduk:kata('Antena','Antenna'),pelat:kata('Pelat','Plate'),kantong:kata('Kantong asam','Acid sac'),telur:kata('Telur','Egg'),buntal:kata('Perut','Belly'),sayap:kata('Pangkal sayap','Wing base'),selaput:kata('Selaput sayap','Wing membrane')};
const KELILING=4.6,TEMPAT={pelari:[0,.5,-.5,.95,-.95,2.4],perisai:[1.75,-1.75,1.35,-1.35]}; // tempat menggerogoti (radian dari arah pos tengah); Perisai menyamping supaya kepalanya terlihat
export const ISI=1.8; // detik kantong menggembung sebelum menyembur
const ORGAN={otak:[0,.53,.88,.13],jantung:[0,.56,.02,.15]};
export function buatMusuh({scene,tinggi,terlihat,bersihLuka,batuan,gigit,debu,mata,pos,siaga,ludah,peristiwa=()=>true,ngarai,wilayah=()=>0,posKini=()=>pos[1],lihatTitik,pindah=()=>null,kargo=null,sembunyiD=()=>null,tebing=()=>false}){
 const kecoa=siapKecoa(),daftar=[],ray=new T.Raycaster(),a=V(),b=V(),c=V(),bola=new T.SphereGeometry(1,18,14);
 const hantu=new T.MeshStandardMaterial({color:0x9fc4d8,transparent:true,opacity:.2,depthWrite:false,roughness:.4,emissive:0x35586b,emissiveIntensity:.5}),mo=x=>new T.MeshStandardMaterial({color:x,emissive:x,emissiveIntensity:.45,roughness:.5}),mOrgan={otak:mo(0xd9a79a),jantung:mo(0xd8c060)},kilat=new T.MeshBasicMaterial({color:0xff5a3a});
 const baja=new T.MeshStandardMaterial({color:0x3f444b,metalness:.6,roughness:.4,side:T.DoubleSide}),kubah=new T.SphereGeometry(1,26,12,0,7,0,Math.PI*.5),duri=new T.ConeGeometry(.05,.28,8),wrn={};
 const kantongG=new T.SphereGeometry(1,20,14),KANTONG=[[.4,.42,.42,0,.98,-.78],[.27,.3,.28,.33,.84,-.36],[.27,.3,.28,-.33,.84,-.36],[.22,.22,.22,0,.9,-1.2]],pijarT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d'),g=k.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.3,'#fff8');g.addColorStop(1,'#fff0');k.fillStyle=g;k.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
 const cat=(r,x)=>r.mesh.forEach(o=>{const m=o.material;if(!m.map)return;const k=m.uuid+x;if(!wrn[k]){wrn[k]=m.clone();wrn[k].color.multiply(new T.Color(x))}o.material=o.userData.mat=wrn[k]});
 let kecepatan=1,jedaLudah=0,jedaUdara=0; // 1 = laju penuh; game memakai .75
 // misi 13: kemiringan tanah di satu titik (arah naik), untuk berjalan di muka tebing
 const lereng=(x,z)=>{const e=.6,gx=(tinggi(x+e,z)-tinggi(x-e,z))/(2*e),gz=(tinggi(x,z+e)-tinggi(x,z-e))/(2*e);return{gx,gz,g:Math.hypot(gx,gz)}};
 class Musuh{
  constructor(j){this.j=JENIS[j];this.jenis=j;this.akar=new T.Group();this.akar.rotation.order='YXZ';kecoa.buat(this);this.tp=.5;this.besar=1;this.jari=2.6;this.atap=1.1;this.pos=this.akar.position;
   if(j==='pelari'){this.tubuh.scale.set(.84,.94,1.12);cat(this,0xb89a90)}
   else if(j==='peludah'){cat(this,0x7f9a4a);this.kantongM=new T.MeshStandardMaterial({color:0xc6f03a,emissive:0x8fc414,emissiveIntensity:.9,transparent:true,opacity:.9,roughness:.12});this.kantong=new T.Group();this.kantong.position.set(0,.55,-.7);this.tubuh.add(this.kantong);for(const[a,b,c,x,y,z]of KANTONG){const o=new T.Mesh(kantongG,this.kantongM);o.scale.set(a,b,c);o.position.set(x,y-.55,z+.7);o.userData={bag:'kantong',mat:this.kantongM};o.castShadow=true;this.kantong.add(o);this.mesh.push(o)}
    this.pijar=new T.Sprite(new T.SpriteMaterial({map:pijarT,color:0xc8ff3a,transparent:true,opacity:.35,depthWrite:false,blending:T.AdditiveBlending,fog:false}));this.pijar.position.set(0,.45,0);this.kantong.add(this.pijar);this.akar.scale.setScalar(1.25)}
   else if(j==='pemanggil')rakitPemanggil(this,pijarT);else if(j==='ratu')rakitRatu(this,pijarT);else if(j==='penerbang')rakitPenerbang(this,pijarT);
   else{cat(this,0x8a7a78);const pas=(g,s,x,y,z,rz=0)=>{const o=new T.Mesh(g,baja);o.scale.set(...s);o.position.set(x,y,z);o.rotation.z=rz;o.userData={bag:'pelat',mat:baja};o.castShadow=o.receiveShadow=true;this.tubuh.add(o);this.mesh.push(o)};for(let i=0;i<5;i++){const q=.05*Math.abs(i-1.5);pas(kubah,[.68-q,.5-q*.6,.36],0,.44,.44-i*.4)}for(const s of[-1,1])for(let i=0;i<3;i++)pas(duri,[1,1,1],s*.42,.84,.3-i*.45,-s*.7);this.akar.scale.setScalar(1.12)}
   this.mx.update(0);this.akar.updateMatrixWorld(true);this.organ={};for(const[n,o]of Object.entries(ORGAN)){const s=new T.Mesh(bola,mOrgan[n]);s.scale.setScalar(o[3]*this.besar);s.position.set(o[0],o[1],o[2]).multiplyScalar(this.besar);(n==='otak'?this.kpl:this.tubuh).attach(s);s.visible=false;s.renderOrder=3;s.userData.r=o[3];this.organ[n]=s}
   this.ada=this.hidup=false;this.akar.visible=false;scene.add(this.akar)}
  lahir(x,z,tenang){bersihLuka(this);this.j=JENIS[this.jenis];Object.assign(this,{hidup:true,ada:true,luka:false,berdarah:false,laju:0,hadap:Math.atan2(mata.x-x,mata.z-z)+(tenang?(R()-.5)*2.4:0),t:R()*6,f:R()*6.3,w:1.5+R()*.9,jalur:(R()-.5)*7,mundur:0,terhuyung:0,serang:0,tiba:0,isi:0,salvo:0,tLudah:.3+R()*.8,berdiri:0,tMati:0,keadaan:tenang?'tenang':'maju',v:this.j.laju*(.92+R()*.16)*kecepatan});if(this.kantong)this.kantong.visible=true;Object.assign(this,{tHidup:0,tPanggil:PANGGIL.tiap,panggilan:0,dicatat:false,umpanT:-1,asal:null,tunggu:0,udara:false,tukik:false,gugur:null,tDengung:.6,lari:false,incar:false});if(this.jenis==='ratu')lahirRatu(this);if(this.j.menetap)this.kembung(0);if(this.tembusPandang)this.hantu(false);this.mx.stopAllAction();this.tubuh.rotation.x=0;this.akar.visible=true;this.taruh(x,z);this.akar.rotation.set(0,this.hadap,0);this.mx.update(.001)}
  kembung(k){this.k8=k;this.kantong.scale.setScalar(1+k*.45);this.kantongM.emissiveIntensity=.9+k*2.6;this.pijar.scale.setScalar(3.2+k*5);this.pijar.material.opacity=.35+k*.5}
  jalurX(d){return ngarai.tengah(d)}
  taruh(x,z){this.pos.set(x,tinggi(x,z),z)}
  // satu langkah gerak; s = musuh sendiri atau salinannya
  gerak(s,dt){if(this.tebing){s.t+=dt;return}if(this.udara)return gerakTerbang(this,s,dt,udara);s.t+=dt;if(s.tunggu>0){s.tunggu-=dt;s.laju=0;return}const P=mata,X=s.x-P.x,Z=s.z-P.z,D=Math.hypot(X,Z);let arah,v=this.v*(this.luka?.45:1);
   if(s.mundur>0){s.mundur-=dt;arah=Math.atan2(X,Z);v*=this.jenis==='ratu'?2.8:.8}
   else if(this.j.menetap){const tx=this.tx-s.x,tz=this.tz-s.z;const q=Math.hypot(tx,tz);if(q<1)s.tiba=1;v*=Math.min(1,.2+q/6);arah=s.tiba?Math.atan2(-X,-Z)+(this.jenis==='pemanggil'?(this.f>3.15?1.15:-1.15):0):Math.atan2(tx,tz);if(s.tiba)v=0}
   else{arah=Math.atan2(s.jalur*Math.min(1,D/60)-X,-Z)+this.j.zig*Math.min(1,D/45)*Math.sin(s.t*this.w+this.f);if(D<(this.jenis==='ratu'?6.5:3))v=0;
    // pengincar kargo: ke tempatnya di sekeliling kargo, lalu menghadap kargo
    if(this.incar&&!(s.mundur>0)){const ux=this.kx-s.x,uz=this.kz-s.z,U=Math.hypot(ux,uz);v=this.v*(this.luka?.45:1);if(U<1.3){arah=Math.atan2(kargo.x-s.x,kargo.z-s.z);v=0}else{arah=Math.atan2(ux,uz)+this.j.zig*Math.min(1,U/45)*Math.sin(s.t*this.w+this.f);v*=Math.min(1,.25+U/9)}}}
/* 2B */   if(!this.j.tuli&&s.t<this.umpanT&&!(s.mundur>0)){const ux=this.umpanX-s.x,uz=this.umpanZ-s.z,U=Math.hypot(ux,uz);arah=Math.atan2(ux,uz)+this.j.zig*Math.min(1,U/45)*Math.sin(s.t*this.w+this.f);v=U<4.5?0:this.v*(this.luka?.45:1)}
   if(s.terhuyung>0){s.terhuyung-=dt;v*=.15}
   s.berdiri=0;if(this.jenis==='perisai'&&D>10&&!(s.mundur>0)){const u=(s.t+this.f)%8.5;if(u<2){v=0;s.berdiri=1}}
   if(!s.tiba)for(const[bx,,bz,br]of batuan){const dx=bx-s.x,dz=bz-s.z,q=dx*dx+dz*dz,l=br+(this.jenis==='ratu'?7:4);if(q>l*l)continue;const sisi=Math.sin(s.hadap)*dz-Math.cos(s.hadap)*dx;arah+=(sisi>0?1:-1)*1.1*(1-Math.sqrt(q)/l)*-1}
   s.laju=lerp(s.laju,v,1-Math.exp(-dt*(v?2.5:5)));let p=arah-s.hadap;p=Math.atan2(Math.sin(p),Math.cos(p));s.hadap+=p*Math.min(1,dt*5);const k=this.asal?lereng(s.x,s.z).g:0,q=k>.6?KEPUNG.dinding/Math.hypot(1,k):1;s.x+=Math.sin(s.hadap)*s.laju*q*dt;s.z+=Math.cos(s.hadap)*s.laju*q*dt}
  salin(){return this.udara?{...this.u,t:this.t}:{x:this.pos.x,z:this.pos.z,hadap:this.hadap,laju:this.laju,t:this.t,mundur:this.mundur,terhuyung:this.terhuyung,jalur:this.jalur,tiba:this.tiba,tunggu:this.tunggu}}
  ramalan(T8,dt=.02){if(this.tebing||this.keadaan!=='maju')return null;const o=[0,0,0],s=this.salin(),x0=s.x,y0=this.pos.y,z0=s.z;for(let t=0;t<T8;t+=dt){this.gerak(s,dt);o.push(s.x-x0,(s.y??tinggi(s.x,s.z))-y0,s.z-z0)}return{o,dt}}
  bangun(){if(this.hidup&&this.keadaan==='tenang'){this.keadaan='maju';this.t=0}}
  mati(sisi){if(this.udara)gugurkan(this);if(this.tebing){const N=this.dinding.wall;this.tebing=false;this.udara=true;this.gugur={x:N.x*4,y:1,z:N.z*4};this.isi=0}this.hidup=false;this.keadaan='mati';this.tMati=0;this.sisiMati=sisi;this.laju*=.6;this.tubuh.rotation.x=0}
  hantu(on){for(const m of this.mesh){m.material=on?hantu:m.userData.mat;m.castShadow=!on}for(const o of Object.values(this.organ))o.visible=on;this.tembusPandang=on}
  organKena(z){const k={kepala:'otak',jantung:'jantung'}[z],o=this.organ[k];if(!o)return;o.material=kilat;o.scale.multiplyScalar(1.18);setTimeout(()=>{o.material=mOrgan[k];o.scale.divideScalar(1.18)},420)}
  pusat(o=V()){if(this.udara||this.tebing)return o.set(0,this.tp,0).applyQuaternion(this.akar.quaternion).add(this.pos);return o.set(this.pos.x,this.pos.y+this.tp,this.pos.z)}
  // titik lemah yang sekarang terbuka
  sasaran(){return this.jenis==='ratu'?sasaranRatu(this):this.kantong?this.kantong.getWorldPosition(V()):this.udara?this.sendi.map(o=>o.getWorldPosition(V())).sort((p,q)=>p.distanceToSquared(mata)-q.distanceToSquared(mata))[0]:this.tulang('otak')}
  tulang(n){return this.organ[n].getWorldPosition(V())}
  jarak(){return Math.hypot(this.pos.x-mata.x,this.udara||this.tebing?this.pos.y-mata.y:0,this.pos.z-mata.z)}
  sisaTukik(){return sisaTukik(this)}
  // Penerbang di udara: satu langkah, lalu kabarkan perubahan fase
  layang(dt){const s=this.salin(),f=s.fase;this.gerak(s,dt);this.t=s.t;this.u=s;this.hadap=s.h;this.laju=Math.cos(s.pit)*s.k;this.pos.set(s.x,s.y,s.z);this.tukik=s.fase==='ancang'||s.fase==='tukik';if(s.fase!==f){if(s.fase==='siap'){jedaUdara=5;peristiwa('kepak',this)}else if(s.fase==='ancang')peristiwa('tukik',this);else if(s.fase==='rayap'){this.udara=false;this.laju=0;this.terhuyung=1.4;this.v=TERBANG.rayap*kecepatan;this.akar.rotation.set(0,this.hadap,0);debu(s.x,s.y+.3,s.z,16,.5,0xcdb8a8,1.6);peristiwa('mendarat',this)}}
   if(s.sampai){s.sampai=0;peristiwa('sambar',this)}if(s.fase==='luncur'&&(this.tDengung-=dt)<=0){this.tDengung=1.05;peristiwa('dengung',this)}}
  // menggerogoti kargo: hanya saat menempel, tidak sedang berdiri atau tertarik umpan
  get menggigit(){return this.hidup&&this.incar&&!this.berdiri&&this.t>=this.umpanT&&Math.hypot(this.pos.x-kargo.x,this.pos.z-kargo.z)<KELILING+1.6}
  kunyah(dt){if(!this.menggigit){this.tKunyah=.6;return}if((this.tKunyah-=dt)<=0){this.tKunyah=KARGO.jeda;peristiwa('kunyah',this)}}
  // Peludah: diam di tempatnya, menggembungkan kantong (peringatan), lalu menyembur ke pos pemain
  sembur(dt){if(this.isi>0){this.isi+=dt;this.kembung(Math.min(1,this.isi/ISI));if(this.isi>=ISI){this.isi=0;this.tLudah=(8+R()*3)/kecepatan;this.kembung(0);ludah(this)}}
   else{if(this.k8>0)this.kembung(0);this.tLudah-=dt;if(this.tLudah<=0&&(jedaLudah<=0||this.salvo)&&siaga(this)){this.isi=.001;this.salvo=0;jedaLudah=3.2}}}
  maju(dt){if(!this.ada)return;const tb=this.tubuh;if(this.jenis==='ratu')denyutRatu(this,dt);
   if(this.keadaan==='mati'){this.mx.update(dt);this.tMati+=dt;if(this.sayap)sikap(this,dt);if(this.gugur){if(majuGugur(this,dt,udara)){debu(this.pos.x,this.pos.y+.3,this.pos.z,14,.5,0xcdb8a8,1.5);peristiwa('mendarat',this)}return}if(this.laju>.05){this.taruh(this.pos.x+Math.sin(this.hadap)*this.laju*dt,this.pos.z+Math.cos(this.hadap)*this.laju*dt);this.laju*=Math.exp(-dt*3)}if(this.asal){const L=lereng(this.pos.x,this.pos.z);if(L.g>.6){const k=9*dt/Math.hypot(1,L.g)/L.g;this.taruh(this.pos.x-L.gx*k,this.pos.z-L.gz*k)}}if(this.tMati>9){this.pos.y-=dt*.35*this.besar;if(this.tMati>12){this.ada=false;this.akar.visible=false}}return}
   if(this.udara){if(this.keadaan==='maju')this.layang(dt);else if(this.u.fase==='pamer')this.pos.y=this.u.y+Math.sin(this.jam*1.3)*.25}
   else if(this.tebing){majuTebing(this,dt,aksi);this.mx.update(dt*.3)}
   else if(this.keadaan==='maju'){const s=this.salin();this.gerak(s,dt);Object.assign(this,{hadap:s.hadap,laju:s.laju,t:s.t,mundur:s.mundur,terhuyung:s.terhuyung,berdiri:s.berdiri,tiba:s.tiba});if(this.tunggu>0&&s.tunggu<=0&&this.komando)peristiwa('kepung',this);this.tunggu=s.tunggu;if(this.jenis==='pemanggil')majuPemanggil(this,dt,aksi);else if(this.jenis==='ratu'){majuRatu(this,dt,aksi);if(this.merah){ludahRatu(this,dt,aksi);if(this.jerit){this.jerit=0;aksi.tetas(this,RATU_MERAH.jerit)}}}else if(s.tiba)this.sembur(dt);else if(this.incar)this.kunyah(dt);this.taruh(s.x,s.z);const e=.9,sn=Math.sin(this.hadap),cs=Math.cos(this.hadap);this.akar.rotation.set(-Math.atan2(tinggi(s.x+sn*e,s.z+cs*e)-tinggi(s.x-sn*e,s.z-cs*e),2*e)*.8,this.hadap,0);
    if(this.laju>4&&R()<dt*3.5)debu(s.x-sn,this.pos.y+.15,s.z-cs,1,.24,0xd08a60,1);if(this.lari&&this.laju>1.5&&R()<dt*16)debu(s.x-sn*1.6,this.pos.y+.3,s.z-cs*1.6,2,.8,0xfff2e2,1.5);
    const R8=this.jenis==='ratu';if(this.jarak()<(R8?8:3.6)&&!(this.mundur>0)){this.serang+=dt;if(this.serang>(R8?1.3:.75)){this.serang=0;this.mundur=R8?7:2.2;gigit(this)}}else this.serang=0}
   this.mx.update(dt);if(this.sayap)sikap(this,dt);const tegak=this.serang>0?-.5*Math.min(1,this.serang/.4):this.berdiri?-1.05:this.isi>0?.3:0;tb.rotation.x=lerp(tb.rotation.x,tegak,1-Math.exp(-dt*7));if(tb.rotation.x<-.05)tb.position.y+=Math.sin(-tb.rotation.x)*.75;else if(tb.rotation.x>.03)tb.position.y+=Math.sin(tb.rotation.x)*.7}
 }
 // Pelari tambahan dari panggilan dan tetasan, dibatasi jumlah musuh hidup dan isi kolam
 const ruang=()=>Math.min(BATAS_HIDUP-daftar.filter(r=>r.ada&&r.hidup).length,daftar.filter(r=>r.jenis==='pelari'&&!(r.ada&&r.hidup)).length);
 const tambah=(n,x,z,sebar)=>{let k=0;for(;k<n&&ruang()>0;k++){const r=ambil('pelari');if(!r)break;r.lahir(x+(k-(n-1)/2)*sebar+(R()-.5)*2,z+(R()-.5)*5,false);debu(r.pos.x,r.pos.y+.3,r.pos.z,4,.4,0xd08a60,1.4)}return k};
 const sembunyi=(r,dari=null)=>{const o=pindah(),dD=o?.d||sembunyiD(),h=daftar.filter(q=>q!==r&&q.jenis==='pemanggil'&&q.ada&&q.hidup).map(q=>({x:q.tx,z:q.tz}));if(dari)h.push(dari);const c=hindar=>carisembunyi({batuan,pos,terlihat,tinggi,hindar,dari,...dD&&{d:dD,dalam:udara.dalam}});return c(h)||dD&&c(dari?[dari]:[])};
 const terlihatPos=r=>pos.some(o=>terlihat(r.pos.x,r.pos.z,o));
 const aksi={ruang,pindah,siaga:r=>siaga(r),ludah:r=>ludah(r),lompat:r=>peristiwa('lompat',r),sampaiDinding:r=>{debu(r.pos.x,r.pos.y,r.pos.z,16,1.2,0xcdb8a8,1.2);peristiwa('hinggap',r)},
  get dunia(){return{tinggi,ngarai,pos,lihatTitik}},
  // sesudah memanggil: lari ke tempat lain. Sampai di tempat yang tertutup dari semua pos: pindah lagi
  lari:r=>{const q=sembunyi(r,{x:r.pos.x,z:r.pos.z});if(!q)return;r.tx=q.x;r.tz=q.z;r.tiba=0;r.vJalan=r.lari?r.vJalan:r.v;r.lari=true;r.v=pindah().laju},sampai:r=>{if(!terlihatPos(r))aksi.lari(r)},siap:r=>peristiwa('siap',r),panggil:r=>{const l=Math.hypot(r.pos.x-mata.x,r.pos.z-mata.z)||1,k=18/l;peristiwa('panggil',r,tambah(Math.min(PANGGIL.n,ruang()),r.pos.x+(r.pos.x-mata.x)*k,r.pos.z+(r.pos.z-mata.z)*k,6))},
  // pemain yang terlalu lama di satu pos membuat tetasan memutar dari samping (aturan yang sama dengan serbuan level 4)
  tetas:(r,n)=>{const sisi=peristiwa('sisi',r)||0,a=sisi*.95,dx=r.pos.x-mata.x,dz=r.pos.z-mata.z,l=Math.hypot(dx,dz)||1,D=sisi?Math.min(l,190):l+6,c=Math.cos(a),s=Math.sin(a),x=dx/l,z=dz/l;const X=mata.x+(x*c-z*s)*D,Z=mata.z+(x*s+z*c)*D;peristiwa('tetas',r,tambah(n,r.tebing?udara.dalam(X,Z,14):X,Z,r.tebing?2:5),sisi)}};
 // yang dibutuhkan Penerbang dari dunia; giliran: hanya satu yang menukik, dan lepas landas tidak bersamaan
 const udara={tinggi,pos:posKini,dalam:(x,z,m)=>wilayah()?ngarai.dalam(x,z,m):x,giliran:m=>m.serempak||!daftar.some(r=>r!==m&&r.ada&&r.hidup&&r.tukik)&&(m.u.fase!=='hinggap'||jedaUdara<=0)};
 for(const j in JENIS)for(let i=0;i<JENIS[j].jumlah;i++)daftar.push(new Musuh(j));
 const garis=(p,d,q)=>{a.copy(q).sub(p);const t=a.dot(d);return b.copy(p).addScaledVector(d,t).distanceTo(q)};
 function sinar(p0,d,jauh,t8=0,ram=null){let h=null;const p=V();for(const r of daftar){if(!r.ada||!r.hidup)continue;p.copy(p0);const q8=ram?.get(r);if(q8){const u=Math.min(t8/q8.dt,q8.o.length/3-1.001),i=Math.floor(u)*3,f=u-Math.floor(u);p.x-=lerp(q8.o[i],q8.o[i+3],f);p.y-=lerp(q8.o[i+1],q8.o[i+4],f);p.z-=lerp(q8.o[i+2],q8.o[i+5],f)}r.pusat(c);a.copy(c).sub(p);const t=a.dot(d);if(t<-r.jari||t>jauh+r.jari||b.copy(p).addScaledVector(d,t).distanceTo(c)>r.jari)continue;r.akar.updateMatrixWorld(true);
   ray.set(p,d);ray.near=0;ray.far=jauh;let q=ray.intersectObjects(r.mesh,false);
   // pijar pangkal sayap lebih lebar dari bolanya: tembakan yang menyerempet pijar tetap dihitung kena sendi, kecuali mengenai badan
   const sd=r.udara&&r.u.fase!=='jatuh'&&r.sendi&&!q.some(x=>!['tanduk','kaki','selaput'].includes(x.object.userData.bag))&&r.sendi.map(o=>({object:o,point:o.getWorldPosition(V())})).filter(o=>garis(p,d,o.point)<.42).sort((m,n)=>garis(p,d,m.point)-garis(p,d,n.point))[0];if(sd){sd.distance=sd.point.distanceTo(p);q=sd.distance<jauh?[sd]:[]}
   if(!q.length)continue;if(!sd){ray.far=q[0].distance+(r.jenis==='ratu'?14:3*r.besar);q=ray.intersectObjects(r.mesh,false)}const bg=x=>x.object.userData.bag,k=q.find(x=>!['tanduk','kaki','selaput'].includes(bg(x)))||q.find(x=>bg(x)!=='tanduk')||q[0];if(h&&h.jarak<k.distance)continue;
   let z=bg(k);if(z==='selaput'&&k.object.worldToLocal(c.copy(k.point)).x<.95)z='sayap';if(r.jenis!=='ratu'&&(z==='badan'||z==='dada')){const o=n=>garis(p,d,r.organ[n].getWorldPosition(c))<r.organ[n].userData.r;z=o('otak')?'kepala':o('jantung')?'jantung':z==='badan'?'perut':z}
   h={rusa:r,geser:p0.clone().sub(p),jarak:k.distance,titik:k.point.clone(),zona:z,tulang:k.object,lokal:k.object.worldToLocal(k.point.clone())}}return h}
 const marah=(r,e)=>{if(r.merah&&e.ganti){r.jerit=1;r.v*=RATU_MERAH.marah;r.isi=0}};
 function kena(h,dirX,ganda=false){const r=h.rusa,z=h.zona,lari=r.laju>3;if(z==='tanduk'&&r.jenis!=='ratu')return{lari};if(z==='pelat'){r.terhuyung=.5;return{pantul:true,lari}}
  if(r.jenis==='ratu'){let e=kenaRatu(r,z,h.tulang);if(ganda&&!e.salah&&!e.mati&&!e.ganti)e=kenaRatu(r);marah(r,e);if(e.mati)r.mati(Math.cos(r.hadap)*dirX+Math.sin(r.hadap)>0?1:-1);return{...e,ratu:true,lari}}
  if(z==='kantong'){r.mati(1);r.kantong.visible=false;return{mati:true,ledak:true,lari}}
  if(z==='selaput')return{lari,selaput:true};if(z==='sayap'&&r.udara&&r.u.fase!=='jatuh'){jatuhkan(r,h.tulang.userData.s);return{lari,jatuh:true}}
  if(z==='kaki'&&!r.luka){r.luka=true;return{lari,luka:true}}r.mati(Math.cos(r.hadap)*dirX+Math.sin(r.hadap)>0?1:-1);return{mati:true,lari}}
 function keluar(h,d){const r=h.rusa;r.akar.updateMatrixWorld(true);const L8=r.jenis==='ratu'?7:2.9;ray.set(c.copy(h.titik).addScaledVector(d,L8),a.copy(d).negate());ray.near=0;ray.far=L8;const q=ray.intersectObjects(r.mesh.filter(m=>['kepala','buntal'].includes(h.zona)?m.userData.bag===h.zona:['badan','dada'].includes(m.userData.bag)),false)[0];return q?{titik:q.point.clone(),tebal:Math.max(.08,L8-q.distance)}:{titik:h.titik.clone().addScaledVector(d,.18),tebal:.18}}
 const hapus=()=>{jedaLudah=jedaUdara=0;daftar.forEach(r=>{r.ada=r.hidup=false;r.udara=r.tukik=false;r.gugur=null;r.akar.visible=false;bersihLuka(r)})},ambil=j=>daftar.find(r=>r.jenis===j&&!r.ada)||daftar.filter(r=>r.jenis===j&&!r.hidup).sort((p,q)=>q.tMati-p.tMati)[0];
 // ledakan terhadap Ratu: satu kena pada tahap yang terbuka
 const hantam=r=>{const e=kenaRatu(r);marah(r,e);if(e.mati)r.mati(1);return e};
 // Pelari yang keluar dari telur (misi 12)
 const menetas=(n,x,z)=>tambah(n,x,z,3);
 return{daftar,sinar,kena,hantam,rupaRatu,ruang,keluar,hapus,menetas,hidup:()=>daftar.filter(r=>r.ada&&r.hidup),setKecepatan:v=>kecepatan=v,
  // sisi: -1/1 memutar serbuan ke samping kiri/kanan pemain dan lebih dekat; Peludahnya langsung menyembur serempak ke pos yang sudah dihafal
  lahir({p=0,s=0,l=0,m=0,r:ratu=0,t=0,d:[d0,d1],kepung=false},tenang,sisi=0,merah=false){const N8=wilayah(),lama8=new Set(daftar.filter(r=>r.ada&&r.hidup));if(N8)p=Math.min(p,Math.max(0,BATAS_HIDUP-daftar.filter(r=>r.ada&&r.hidup).length-s-t-l-m-ratu)); // sisa serbuan lama ikut dihitung
   for(let k=0;k<t;k++){const r=ambil('penerbang'),q=r&&N8&&cariTebing({tinggi,ngarai,pos,lihatTitik,hindar:daftar.filter(o=>o.udara&&o.ada&&o.hidup).map(o=>o.duduk)});if(!q)continue;r.lahir(q.x,q.z,tenang);lahirPenerbang(r,q,tenang,k,sisi,udara)}
   for(let k=0;k<m;k++){const r=ambil('pemanggil'),q=r&&sembunyi(r);if(!q)continue;r.tx=q.x;r.tz=q.z;const u=tenang?0:(10+R()*8)/Math.hypot(q.x,q.z);r.lahir(q.x*(1+u),q.z*(1+u),tenang)}
   if(ratu){const r=ambil('ratu');let x=0,z=-300;for(let n=0;n<120;n++){const a=(R()-.5)*.4,D=295+R()*12;x=Math.sin(a)*D;z=-Math.cos(a)*D;if(pos.every(o=>terlihat(x,z,o)))break}if(merah&&N8)x=udara.dalam(x,z,14);r.lahir(x,z,false);r.j=JENIS.ratu;if(merah){jadiMerah(r);r.j={...JENIS.ratu,nama:kata('Ratu Merah','Red Queen')};r.v=RATU_MERAH.laju*kecepatan}if(tebing()&&N8&&hinggapRatu(r,{tinggi,ngarai,pos,lihatTitik}))r.j={...JENIS.ratu,nama:kata('Ratu tebing','Cliff Queen')}}
   if(sisi){const k=N8?.47:.78;d0*=k;d1*=k}const put=sisi*(N8?.26:.85+R()*.12),cp=Math.cos(put),sp=Math.sin(put),letak=(x,z)=>{const X=mata.x+x*cp-z*sp,Z=mata.z+x*sp+z*cp;return[udara.dalam(X,Z,7),Z]};const px=(R()-.5)*.24,L0=[...Array(s).fill('perisai'),...Array(p).fill('pelari')];
   // Peludah: tempat berhenti dipilih yang terlihat dari semua pos; dua kawan berjalan di dekatnya
   for(let k=0;k<l;k++){const r=ambil('peludah');if(!r)continue;let q,e;for(let n=0;n<150;n++){const a=(R()-.5)*.5+(l>1?(k-.5)*.35:0)-sisi*n*.005,D=(sisi?.85:1)*(285+R()*25);q=letak(Math.sin(a)*D,-Math.cos(a)*D);const D2=D+(sisi?.6:8+R()*14);e=letak(Math.sin(a)*D2,-Math.cos(a)*D2);if(pos.every(o=>terlihat(...q,o))&&batuan.every(([bx,,bz,br])=>Math.hypot(bx-q[0],bz-q[1])>br+7)&&(!tenang||terlihat(...e)))break}r.tx=q[0];r.tz=q[1];r.lahir(...e,tenang);if(sisi){r.salvo=1;r.tLudah=.1}
    for(let n=0;n<2&&L0.length>2;n++){const t=ambil(L0.shift());if(t)t.lahir(e[0]+(n?-1:1)*(5+R()*3),e[1]+(R()-.5)*7,tenang)}}
   // misi 13: bergiliran depan, kiri, kanan, belakang; yang dari tebing mulai turun dengan jeda, urutannya diacak
   const urut=['kiri','kanan','belakang'].sort(()=>R()-.5),giliran=['belakang','kiri','kanan'],komando=new Set();
   L0.forEach((j,i,L)=>{const r=ambil(j);if(!r)return;const dari=kepung?[...giliran,'depan'][i%4]:null; // tebing didahulukan: kelompok depan sudah ditambah pengawal Peludah
    if(dari&&dari!=='depan'){const t=lerp(...KEPUNG.naik,R()),u=lerp(...KEPUNG.sisi,R()),k=dari==='kiri'?-1:1,x=dari==='belakang'?(R()*2-1)*KEPUNG.belakang:ngarai.tengah(u)+k*(ngarai.lebar(u,k)+t),z=dari==='belakang'?44+t:-u;
     r.lahir(x,z,tenang);r.asal=dari;r.tunggu=KEPUNG.jeda[urut.indexOf(dari)];r.komando=!komando.has(dari);komando.add(dari);const g=lereng(x,z),h=r.hadap;r.akar.rotation.set(-Math.atan(g.gx*Math.sin(h)+g.gz*Math.cos(h))*.8,h,0);return}
    let x=0,z=-d0;for(let n=0;n<50;n++){const D=d0+R()*(d1-d0);x=D*px+(i-(L.length-1)/2)*(5+R()*3);z=-Math.sqrt(Math.max(1,D*D-x*x));if(!tenang||terlihat(...letak(x,z)))break}r.lahir(...letak(x,z),tenang)});
   // sebagian mengincar kargo, dipilih acak; tiap pengincar mendapat tempat kosong di sekelilingnya
   if(kargo?.ada)for(const j in KARGO.bagian){const B=daftar.filter(r=>r.jenis===j&&r.ada&&r.hidup&&!lama8.has(r)).sort(()=>R()-.5),n=Math.round(B.length*KARGO.bagian[j]);for(const r of B.slice(0,n)){const isi=daftar.filter(q=>q.hidup&&q.ada&&q.incar&&q.jenis===j).map(q=>q.tempat),i=TEMPAT[j].findIndex((_,i)=>!isi.includes(i)),a=Math.atan2(-kargo.x,-kargo.z)+TEMPAT[j][max0(i)];Object.assign(r,{tempat:max0(i),kx:kargo.x+Math.sin(a)*KELILING,kz:kargo.z+Math.cos(a)*KELILING,tKunyah:.6,incar:true})}}},
  // hiasan beranda: berdiri dekat kamera
  pamer(L,merah=false){hapus();const t=[[2.6,-8.5,-.35],[6.4,-15,-.7],[1.6,-21,.1],[9.5,-25,-.9],[5,-34,-.2]];L.forEach((j,i)=>{const r=ambil(j);if(r&&t[i]){r.lahir(t[i][0],t[i][1],true);if(r.sayap){r.udara=true;r.gugur=null;r.rusak=0;r.buka=1;r.tukik=false;r.u={fase:'pamer',x:t[i][0],y:tinggi(...t[i])+(i?7:2.2),z:t[i][1],h:t[i][2],pit:0,k:0,miring:0,tf:0};r.pos.y=r.u.y;r.qDuduk=r.akar.quaternion.clone()}r.hadap=t[i][2];r.akar.rotation.set(0,r.hadap,0);if(merah&&j==='ratu')rupaRatu(r,true)}})},
  bangun(){daftar.forEach(r=>r.bangun())},maju(dt){jedaLudah-=dt;jedaUdara-=dt;for(const r of daftar)r.maju(dt)}}}
