// Penerbang (3A): bentuk, jalur terbang 3D, dan sikap tubuh. gerakTerbang() dipakai untuk gerak nyata dan ramalan peluru, jadi tidak boleh mengacak atau mengubah apa pun selain s.
// fase: datang > hinggap > siap (sayap bergetar) > luncur (lurus dan tetap) > ancang (mengunci pos) > tukik > naik > luncur ... ; kena pangkal sayap: jatuh > rayap
import*as T from'three';
const V=(...a)=>new T.Vector3(...a),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),R=Math.random,{sin,cos,hypot,atan2,PI,exp}=Math;
export const TERBANG={siap:1.3,ancang:1.2,tukik:1.45,rayap:4.2,kena:9,skala:1.5,atas:24,jarak:80};
const selisih=(a,b)=>atan2(sin(a-b),cos(a-b)),acak=(m,n)=>{const s=sin(m.f*91.7+n*47.3)*43758.5;return s-Math.floor(s)};
// ---------- bentuk ----------
const uratT=()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const k=c.getContext('2d');k.fillStyle='#e8c48a';k.fillRect(0,0,512,256);k.strokeStyle='#6a2c12';for(let i=0;i<15;i++){k.lineWidth=i%3?2:4;k.beginPath();k.moveTo(0,128);k.quadraticCurveTo(150,128+(i-7)*13,512,(i+.5)*17);k.stroke()}k.lineWidth=1.3;for(let i=0;i<60;i++){const x=60+R()*440,y=R()*256;k.beginPath();k.moveTo(x,y);k.lineTo(x+6,y+16);k.stroke()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
// sayap datar: pangkal di titik nol, memanjang ke +x
const helai=(p,l)=>{const s=new T.Shape();s.moveTo(0,-.05);s.bezierCurveTo(p*.3,-l*.75,p*.85,-l*.7,p,-l*.05);s.bezierCurveTo(p*.95,l*.55,p*.4,l*.5,0,.05);const g=new T.ShapeGeometry(s,14),a=g.attributes.position,u=g.attributes.uv;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);u.setXY(i,x/p,y/l*.6+.5);a.setXYZ(i,x,Math.sin(x/p*PI)*.07,-y)}g.computeVertexNormals();return g};
let B;const bersama=()=>B??={urat:uratT(),depan:helai(2.15,.62),belakang:helai(1.75,.95),sendi:new T.SphereGeometry(.15,16,12)};
export function rakitPenerbang(m,pijarT){const b=bersama(),S={};
 for(const o of m.mesh){const a=o.material;if(!a.map)continue;const n=S[a.uuid]??=a.clone();if(o.userData.bag==='dada'){n.map=null;n.color.set(0xb85a16);n.roughness=.35}else n.roughness=.65,n.color.multiply(new T.Color(o.userData.bag==='kepala'?0xd04a30:0xff7a58));o.material=o.userData.mat=n}
 // tutup sayap kecoa biasa diganti empat sayap berengsel
 const tutup=m.mesh[1];tutup.removeFromParent();m.mesh.splice(1,1);
 m.sendiM=new T.MeshStandardMaterial({color:0xff8a1a,emissive:0xff5a00,emissiveIntensity:.8,roughness:.35});
 const mat=o=>new T.MeshStandardMaterial({map:b.urat,color:o?0xffd9a0:0xc98a62,transparent:true,opacity:o?.78:.62,side:T.DoubleSide,depthWrite:false,roughness:.8,envMapIntensity:.6}),mD=mat(1),mB=mat(0);
 m.sayap=[];m.sendi=[];const pasang=(g,mt,bag,ke)=>{const o=new T.Mesh(g,mt);o.userData={bag,mat:mt};o.castShadow=g===b.depan||g===b.belakang;ke.add(o);m.mesh.push(o);return o};
 for(const s of[1,-1]){const G=new T.Group();G.scale.x=s;m.tubuh.add(G);const j=pasang(b.sendi,m.sendiM,'sayap',G);j.position.set(.4,.68,.36);j.userData.s=s;m.sendi.push(j);
  const p=new T.Sprite(new T.SpriteMaterial({map:pijarT,color:0xffa030,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending,fog:false}));p.position.copy(j.position);p.scale.setScalar(1.05);G.add(p);(m.pijarS??=[]).push(p);
  for(const[g,mt,z,y,d]of[[b.depan,mD,.42,.72,1],[b.belakang,mB,.2,.68,0]]){const w=pasang(g,mt,'selaput',G);w.position.set(.42,y,z);w.rotation.order='YZX';w.userData.s=s;w.userData.depan=d;m.sayap.push(w)}}
 m.buka=0;m.akar.scale.setScalar(m.besar=TERBANG.skala);m.jari=4.6;m.tp=.8;m.atap=1.9}
// ---------- tempat hinggap ----------
// titik di muka tebing 150-215 m, setinggi 15-27 m, diutamakan yang terlihat dari ketiga pos
export function cariTebing({tinggi,ngarai,pos,lihatTitik,hindar=[]}){let b=null;const p=V();
 for(let n=0;n<70&&!(b&&b.n===pos.length);n++){const s=R()<.5?-1:1,d=150+R()*65,L=ngarai.tengah(d)+s*ngarai.lebar(d,s),y0=tinggi(L-s*3,-d),mau=y0+15+R()*12;let t=0;while(t<10&&tinggi(L+s*t,-d)<mau)t+=.1;const x=L+s*t,z=-d,e=.35;
  if(hindar.some(h=>hypot(h.x-x,h.z-z)<26))continue;const N=V(tinggi(x-e,z)-tinggi(x+e,z),2*e,tinggi(x,z-e)-tinggi(x,z+e)).normalize();p.set(x,tinggi(x,z),z).addScaledVector(N,1.1);const k=pos.filter(o=>lihatTitik(p,o)).length;if(!b||k>b.n)b={x,y:tinggi(x,z),z,N,n:k}}return b}
// sikap duduk: perut ke tebing, kepala ke atas agak menyerong
export const dudukQ=(N,a)=>{const f=V(0,1,0).addScaledVector(N,-N.y).normalize().applyAxisAngle(N,a),x=V().crossVectors(N,f);return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,N,f))};
export function lahirPenerbang(m,q,tenang,urut,sisi,a){const N=q.N;m.udara=true;m.gugur=null;m.rusak=0;m.tukik=false;m.buka=0;m.qDuduk=dudukQ(N,(R()-.5)*1.1);m.duduk={x:q.x,y:q.y,z:q.z,h:atan2(N.x,N.z)};m.tDuduk=(tenang?2.5:2)+R()*2+urut*2;m.serempak=!!sisi;m.nx=N.x;m.nz=N.z;
 m.u={x:q.x,y:q.y,z:q.z,h:m.duduk.h,pit:0,k:0,miring:0,fase:'hinggap',tf:0,ke:0,tx:0,ty:0,tz:0};
 if(!tenang){Object.assign(m.u,{fase:'datang',x:m.jalurX(-q.z+80),y:q.y+20,z:q.z-80,k:m.v,h:0,tx:q.x+N.x*4,ty:q.y+1,tz:q.z+N.z*4});
  // pemain terlalu lama di satu pos: tidak hinggap dulu, langsung meluncur ke pos itu
  if(sisi){m.u.fase='luncur';m.u.tf=9;m.u.z=-160-urut*32;m.u.x=a.dalam(sisi*40,m.u.z,12);titik(m,m.u,a)}m.u.h=atan2(m.u.tx-m.u.x,m.u.tz-m.u.z)}
 m.pos.set(m.u.x,m.u.y,m.u.z);if(tenang)m.akar.quaternion.copy(m.qDuduk);else m.akar.rotation.set(0,m.u.h,0);m.hadap=m.u.h;m.laju=0;sikap(m,.001)}
// ---------- gerak ----------
// a: pos() = pos pemain (atau tujuannya), dalam(x,z,m), tinggi, giliran(m) = tidak ada Penerbang lain yang sedang menukik
const titik=(m,s,a,luar)=>{const q=a.pos(),h=acak(m,s.ke+(luar?.5:0)),h2=acak(m,s.ke+.25),z=luar?q.z-130-h*22:q.z-TERBANG.jarak;s.tx=a.dalam(luar?(h-.5)*50:q.x*.7+(h>.5?1:-1)*(10+h2*14),z,10);s.tz=z;s.ty=q.y+TERBANG.atas+(luar?5:0)+h2*4};
const ganti=(s,f)=>{s.fase=f;s.tf=0};
export function gerakTerbang(m,s,dt,a){s.t+=dt;s.tf+=dt;const v=m.v*(m.luka?.75:1);
 if(s.fase==='rayap')return;
 if(s.fase==='jatuh'){s.vy-=9*dt;s.vx*=exp(-dt*.5);s.vz*=exp(-dt*.5);s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.x+=(a.dalam(s.x,s.z,4)-s.x)*(1-exp(-dt*1.5));const y=a.tinggi(s.x,s.z);if(s.y<=y){s.y=y;s.k=0;ganti(s,'rayap')}return}
 if(s.fase==='hinggap'||s.fase==='siap'){const k=1-exp(-dt*7),d=m.duduk;s.x+=(d.x-s.x)*k;s.y+=(d.y-s.y)*k;s.z+=(d.z-s.z)*k;s.h=d.h;s.k=0;s.miring=0;
  if(s.fase==='hinggap'){if(s.tf>=m.tDuduk&&a.giliran(m))ganti(s,'siap')}else if(s.tf>=TERBANG.siap){ganti(s,'luncur');s.k=5;s.pit=.15;titik(m,s,a)}return}
 let X=s.tx-s.x,Y=s.ty-s.y,Z=s.tz-s.z;const H=hypot(X,Z),D=hypot(H,Y);let mau=v,belok=s.fase==='datang'?2.4:1.7;
 if(s.fase==='ancang'){mau=v*.35;belok=2.6;Y=H*.12;if(s.tf>=TERBANG.ancang)ganti(s,'tukik')}
 else if(s.fase==='tukik'){mau=v*TERBANG.tukik;belok=9;if(D<3.2){s.sampai=1;s.tx0=s.tx;s.tz0=s.tz;s.ke++;ganti(s,'naik');titik(m,s,a,true)}}
 else if(s.fase==='naik'&&s.tf<4&&Y>4)Y=Math.max(Y,H*.7); // menanjak dulu, baru menjauh
 else if(D<(s.fase==='datang'?5:10)){if(s.fase==='datang')ganti(s,'hinggap');else if(s.fase==='luncur'){if(a.giliran(m)){const q=a.pos();ganti(s,'ancang');s.tx=q.x;s.ty=q.y+2.3;s.tz=q.z}else{s.ke++;ganti(s,'naik');titik(m,s,a,true)}}else{ganti(s,'luncur');titik(m,s,a)}}
 const e=clamp(selisih(atan2(X,Z),s.h),-belok*dt,belok*dt);s.h+=e;s.miring+=(clamp(-e/dt*.45,-.8,.8)-s.miring)*(1-exp(-dt*4));s.pit+=clamp(atan2(Y,H)-s.pit,-1.6*dt*(s.fase==='tukik'?3:1),1.6*dt*(s.fase==='tukik'?3:1));
 s.k+=clamp(mau-s.k,-14*dt,(s.fase==='tukik'?16:9)*dt);const c=cos(s.pit)*s.k;s.x+=sin(s.h)*c*dt;s.z+=cos(s.h)*c*dt;s.y+=sin(s.pit)*s.k*dt;
 if(s.fase!=='datang'&&s.tf>.8)s.x=a.dalam(s.x,s.z,4);const y=a.tinggi(s.x,s.z)+1.7;if(s.y<y&&!(s.fase==='luncur'&&s.tf<1.5)){s.y=y;s.pit=Math.max(0,s.pit)}}
// detik sampai tukikan tiba; Infinity bila tidak sedang menukik
export const sisaTukik=m=>{const s=m.u;if(!m.udara||!m.tukik)return Infinity;const D=hypot(s.tx-s.x,s.ty-s.y,s.tz-s.z)-3;return(s.fase==='ancang'?TERBANG.ancang-s.tf+.35:0)+Math.max(0,D)/(m.v*TERBANG.tukik*(m.luka?.75:1))};
export function jatuhkan(m,s){const u=m.u,c=cos(u.pit)*u.k,duduk=u.fase==='hinggap'||u.fase==='siap';Object.assign(u,{fase:'jatuh',tf:0,vx:duduk?m.nx*4.5:sin(u.h)*c*.7,vz:duduk?m.nz*4.5:cos(u.h)*c*.7,vy:duduk?1:Math.min(2,sin(u.pit)*u.k*.5)});m.rusak=s||1;m.tukik=false}
// roboh di udara: badan jatuh dulu, baru tergeletak
export function gugurkan(m){const u=m.u,c=cos(u.pit)*u.k,jatuh=u.fase==='jatuh',duduk=u.fase==='hinggap'||u.fase==='siap';m.gugur=jatuh?{x:u.vx,y:u.vy,z:u.vz}:{x:duduk?m.nx*4.5:sin(u.h)*c*.75,y:duduk?1:sin(u.pit)*u.k*.6,z:duduk?m.nz*4.5:cos(u.h)*c*.75};m.tukik=false}
export function majuGugur(m,dt,a){const g=m.gugur,p=m.pos;g.y-=9.8*dt;p.x+=g.x*dt;p.y+=g.y*dt;p.z+=g.z*dt;p.x+=(a.dalam(p.x,p.z,4)-p.x)*(1-exp(-dt*1.5));qa.setFromEuler(eu.set(0,m.hadap,0));m.akar.quaternion.slerp(qa,1-exp(-dt*3));const y=a.tinggi(p.x,p.z);if(p.y<=y){p.y=y;m.gugur=null;m.udara=false;m.laju=0;return true}return false}
// ---------- sikap tubuh dan sayap ----------
const qa=new T.Quaternion(),eu=new T.Euler(0,0,0,'YXZ');
export function sikap(m,dt){const u=m.u,f=m.udara?m.hidup?u.fase:'mati':m.hidup?'rayap':'mati',j=m.jam;
 if(m.hidup&&m.udara){if(f==='hinggap'||f==='siap')m.akar.quaternion.slerp(m.qDuduk,1-exp(-dt*7));else{const x=f==='jatuh'?.5+Math.sin(j*5)*.4:f==='tukik'?-u.pit+.1:f==='ancang'?-.45:-u.pit*.8+.16;qa.setFromEuler(eu.set(x,f==='jatuh'?u.h+u.tf*3.2*m.rusak:u.h,f==='jatuh'?m.rusak*-.7:u.miring));m.akar.quaternion.slerp(qa,1-exp(-dt*(f==='tukik'?7:9)))}
  for(const o of m.kk){const{s,f:q}=o.k;if(f!=='hinggap'&&f!=='siap')o.rotation.set(.75+sin(j*3+q)*.08,0,-s*.3)}}
 const mau={hinggap:0,siap:.8,tukik:.5,rayap:.1,mati:.7}[f]??1;m.buka+=(mau-m.buka)*(1-exp(-dt*6));
 const kepak=f==='siap'?.55:f==='naik'||f==='ancang'?.6:f==='luncur'?(u.tf<1.3?.55:.035):f==='datang'?.06:f==='pamer'?.5:f==='jatuh'?.35:0,fl=sin(j*(kepak>.2?34:9))*kepak;
 for(const w of m.sayap){const{s,depan}=w.userData,rusak=m.rusak===s&&(f==='jatuh'||f==='rayap'||f==='mati'),b=rusak?.75:m.buka,g=(1-b);w.rotation.set(0,g*(depan?1.5:1.42)+b*(depan?-.12:.42)+(f==='tukik'?.5:0),rusak?-.45+fl*.3:b*(.16+(depan?.06:0))+fl*(depan?1:.8)*b+g*(depan?.04:.0))}
 const n=m.hidup&&m.udara&&f!=='jatuh';m.sendiM.emissiveIntensity=n?.75+.45*sin(j*7):.05;for(const p of m.pijarS)p.material.opacity=n?.5+.2*sin(j*7):0}
