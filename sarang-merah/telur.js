// Ladang telur (misi 12): telur di lantai ngarai, hitungan menetas, dan bentuknya. Angka keseimbangan ada di TELUR, misi.js.
import*as T from'three';
import{TELUR}from'./misi.js?v=ccf2f164';
const KUNING=new T.Color(0xffc978),MERAH=new T.Color(0xff3a1c);
export function buatTelur({scene,tinggi,ngarai,batuan,pos,terlihat}){
 const G=new T.Group();G.visible=false;scene.add(G);
 const c=document.createElement('canvas');c.width=c.height=64;{const k=c.getContext('2d'),g=k.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#fff8');g.addColorStop(1,'#fff0');k.fillStyle=g;k.fillRect(0,0,64,64)}const pijarT=new T.CanvasTexture(c);
 // kulit krem berbercak dengan urat bercabang, supaya terbaca sebagai telur
 const u=document.createElement('canvas');u.width=256;u.height=128;{const k=u.getContext('2d');let n=7;const acak=()=>(n=(n*16807)%2147483647)/2147483647;k.fillStyle='#efe0bc';k.fillRect(0,0,256,128);
  for(let i=0;i<60;i++){k.fillStyle=`rgba(${acak()<.5?'150,90,50':'255,246,222'},${.12+acak()*.2})`;k.beginPath();k.ellipse(acak()*256,acak()*128,3+acak()*12,2+acak()*8,acak()*3,0,7);k.fill()}
  const urat=(x,y,a,l,w)=>{k.lineWidth=w;k.beginPath();k.moveTo(x,y);for(let j=0;j<l;j++){a+=(acak()-.5)*1.3;x+=Math.cos(a)*5;y+=Math.sin(a)*5;k.lineTo(x,y);if(w>.8&&acak()<.22){k.stroke();urat(x,y,a+(acak()<.5?-1:1),l-j,w*.55);k.lineWidth=w;k.beginPath();k.moveTo(x,y)}}k.stroke()};
  k.strokeStyle='rgba(140,45,35,.6)';for(let i=0;i<9;i++)urat(i*29+acak()*10,128,-1.57,13,1.9)}
 const kulit=new T.CanvasTexture(u);kulit.colorSpace=T.SRGBColorSpace;
 const bulat=new T.SphereGeometry(1,24,18),{lebar:lb,tinggi:tg}=TELUR,cangkang=new T.SphereGeometry(1,18,8,0,Math.PI*2,Math.PI*.62,Math.PI*.38),
  lendir=new T.MeshStandardMaterial({color:0x3a1420,roughness:.25,metalness:.1}),mCangkang=new T.MeshStandardMaterial({color:0xc9bd92,roughness:.6,side:T.DoubleSide});
 const daftar=[];
 TELUR.kelompok.forEach((_,k)=>{for(let j=0;j<TELUR.isiKelompok;j++){
  const mat=new T.MeshStandardMaterial({map:kulit,emissiveMap:kulit,emissive:KUNING.clone(),emissiveIntensity:TELUR.nyala,roughness:.35}),o=new T.Group(),badan=new T.Mesh(bulat,mat),sisa=new T.Mesh(cangkang,mCangkang),
   alas=new T.Mesh(bulat,lendir),pijar=new T.Sprite(new T.SpriteMaterial({map:pijarT,color:0xffc978,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));
  badan.castShadow=true;badan.position.y=tg;sisa.scale.set(lb*1.05,tg,lb*1.05);sisa.position.y=tg*.9;alas.scale.set(lb*1.8,.16,lb*1.8);pijar.position.y=tg;o.add(badan,sisa,alas,pijar);G.add(o);
  daftar.push({k,j,o,badan,sisa,pijar,mat,x:0,y:0,z:0,sisaWaktu:0,keadaan:'utuh'})}});
 const jauhBatu=(x,z)=>batuan.every(([bx,,bz,br])=>Math.hypot(bx-x,bz-z)>br+2);
 // letak: di sekitar pusat kelompok, terlihat dari semua pos, tidak menempel batu atau telur lain
 const letak=(D,f,j,terpakai)=>{let b=null;for(let i=0;i<120;i++){const a=i*2.4+j*2.1,r=3+i*.22,d=D+Math.cos(a)*r,x=ngarai.tengah(d)+f*ngarai.lebar(d,f<0?-1:1)+Math.sin(a)*r,z=-d;
   if(terpakai.some(q=>Math.hypot(q.x-x,q.z-z)<3))continue;const n=pos.filter(o=>terlihat(x,z,o)).length-(jauhBatu(x,z)?0:2);if(!b||n>b.n)b={x:ngarai.dalam(x,z,4),z,n};if(n===pos.length)break}return b};
 const t={daftar,ada:false,G,menetas:0,hancur:0,jam:0};
 const tandai=(e,keadaan)=>{e.keadaan=keadaan;e.badan.visible=e.pijar.visible=false;e.sisa.visible=true};
 return Object.assign(t,{
  taruh(on){t.ada=G.visible=on;if(!on)return;t.menetas=t.hancur=t.jam=0;const terpakai=[];
   for(const e of daftar){const[D,f,urut]=TELUR.kelompok[e.k],q=letak(D,f,e.j,terpakai);terpakai.push(q);
    Object.assign(e,{x:q.x,z:q.z,y:tinggi(q.x,q.z),keadaan:'utuh',sisaWaktu:TELUR.awal+urut*TELUR.jedaKelompok+e.j*TELUR.jedaTelur});e.o.position.set(e.x,e.y-.05,e.z);e.badan.visible=e.pijar.visible=true;e.sisa.visible=false}},
  utuh:()=>t.ada?daftar.filter(e=>e.keadaan==='utuh'):[],
  gagal:()=>t.ada&&t.menetas>=TELUR.gagal,
  tengah:(e,v=new T.Vector3())=>v.set(e.x,e.y+tg,e.z),
  // telur pertama yang dilewati garis tembak sebelum jarak jauh: {e, jarak} atau null. Bentuknya lonjong, jadi sumbu tegak dipipihkan.
  sinar(p,d,jauh){let h=null;const s=lb/tg;for(const e of t.utuh()){const ox=p.x-e.x,oy=(p.y-e.y-tg)*s,oz=p.z-e.z,dy=d.y*s,A=d.x*d.x+dy*dy+d.z*d.z,B=ox*d.x+oy*dy+oz*d.z,C=ox*ox+oy*oy+oz*oz-lb*lb,D=B*B-A*C;if(D<0)continue;const j=(-B-Math.sqrt(D))/A;if(j>0&&j<jauh&&(!h||j<h.jarak))h={e,jarak:j}}return h},
  pecah(e){if(e.keadaan!=='utuh')return false;tandai(e,'hancur');t.hancur++;return true},
  // hitungan berjalan sesudah kawanan tahu posisi pemain; mengembalikan telur yang menetas di langkah ini
  maju(dt,jalan){if(!t.ada)return[];t.jam+=dt;const lahir=[];for(const e of daftar){if(e.keadaan!=='utuh')continue;if(jalan&&(e.sisaWaktu-=dt)<=0){tandai(e,'menetas');t.menetas++;lahir.push(e);continue}
    const g=Math.min(1,Math.max(0,1-e.sisaWaktu/TELUR.genting)),d=Math.sin(t.jam*(2+9*g)+e.j*2+e.k),b=1+.16*g+(.02+.09*g)*d;
    e.badan.scale.set(lb*b,tg*(2-b),lb*b);e.mat.emissive.copy(KUNING).lerp(MERAH,g);e.mat.emissiveIntensity=TELUR.nyala*(1+g*(.8+.8*d));e.pijar.material.color.copy(e.mat.emissive);e.pijar.material.opacity=.2+g*(.4+.2*d);e.pijar.scale.setScalar(3+g*3)}return lahir}})}
