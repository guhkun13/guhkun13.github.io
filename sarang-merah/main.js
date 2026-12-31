import{kata}from'./bahasa.js?v=cfbfb428';
import * as THREE from 'three';
import{GLTFLoader}from'./vendor/GLTFLoader.js';
import{RGBELoader}from'./vendor/RGBELoader.js';
import*as B from'./balistik.js?v=cfbfb428';
import*as S from'./suara.js?v=cfbfb428';
import{buatMusuh,ZONA,JENIS}from'./musuh.js?v=cfbfb428';
import{buatMisi,LEVEL,HADIAH,KARGO,MALAM,TELUR,KEPUNG,PULANG,RATU_MERAH}from'./misi.js?v=cfbfb428';
import{buatTelur}from'./telur.js?v=cfbfb428';
import{buatMalam}from'./malam.js?v=cfbfb428';
import{cariSenapan}from'./senapan.js?v=cfbfb428';
import{TAHAP,GIGIT_RATU,PANGGIL,sisaTelur}from'./ratu.js?v=cfbfb428';
import{buatKargo}from'./kargo.js?v=cfbfb428';
import{TERBANG}from'./penerbang.js?v=cfbfb428';
import{buatPos,POS}from'./pos.js?v=cfbfb428';
import{buatAsam,RADIUS}from'./asam.js?v=cfbfb428';
import{buatBayangan}from'./bayangan.js?v=cfbfb428';
import{buatDarah}from'./darah.js?v=cfbfb428';
import{RUPA,LAPIS,buatNgarai,langit as buatLangit,buatDebuAngin}from'./wilayah.js?v=cfbfb428';
/* 2B */import{buatToko,faktorKitin,efek,jatah,BOS}from'./toko.js?v=cfbfb428';
import{buatRiwayat}from'./riwayat.js?v=cfbfb428';
import{buatPeta}from'./peta.js?v=cfbfb428';
import{buatBuku,idMusuh,terbukti}from'./buku.js?v=cfbfb428';
import{buatBentuk,ADA_BENTUK}from'./bentuk.js?v=cfbfb428';
import{buatPrestasi}from'./prestasi.js?v=cfbfb428';
/* 2B */import{buatBarang}from'./barang.js?v=cfbfb428';
const MIL=.001;const $=i=>document.getElementById(i),{sin,cos,tan,abs,max,min,hypot,PI,random,exp,floor}=Math;
const fmt=(n,d=1)=>n.toFixed(d).replace('.',kata(',','.')),clamp=(v,a,b)=>min(b,max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};

/* ---------- Renderer ---------- */
const kanvas=$('layar'),R=new THREE.WebGLRenderer({canvas:kanvas,powerPreference:'high-performance'});
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.8;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(55,1,.03,5000);cam.rotation.order='YXZ';scene.add(cam);
scene.fog=new THREE.FogExp2(0xcf7a50,.00125);
const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});
const post=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:rt.texture},asp:{value:1},scope:{value:0},waktu:{value:0},angin:{value:0},zoom:{value:4},geser:{value:new THREE.Vector2()},dram:{value:0}},
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float asp,scope,waktu,angin,zoom,dram;uniform vec2 geser;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec2 c=(u-.5)*vec2(asp,1.);vec2 p=u;float r=length(c)/.46;
 if(scope>.5){vec2 q=c*vec2(38.,60.)-vec2(angin*1.6,2.2)*waktu;p+=(vec2(n(q),n(q+31.))-.5)*.00013*zoom;}
 vec3 k=texture2D(t,p).rgb;
 if(scope>.5){vec2 e=(p-.5)*.004*r*r;k.r=texture2D(t,p+e).r;k.b=texture2D(t,p-e).b;
  k*=1.-smoothstep(.90,1.,r);k*=1.-smoothstep(.72,1.02,length(c/.46-geser));if(r>1.)k=vec3(.004)*(1.-smoothstep(1.,1.09,r));}
 else{if(dram>.01){vec3 s=k;for(int i=1;i<7;i++)s+=texture2D(t,u-(u-.5)*dram*.016*float(i)).rgb;k=mix(k,s/7.,smoothstep(.08,.55,length(u-.5)));float l=dot(k,vec3(.3,.6,.1));float m=smoothstep(.0,.035,k.r-max(k.g,k.b)*1.7);k=mix(k,mix(vec3(l)*vec3(.92,.98,1.06),k*1.25,m),min(1.,dram)*.42);}k*=1.-(.35+.4*min(1.,dram))*smoothstep(.5,1.2,length(u-.5)*1.4);}
 gl_FragColor=vec4(k,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
const pScene=new THREE.Scene(),pCam=new THREE.Camera();{const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),post);m.frustumCulled=false;pScene.add(m)}
// Kanvas selalu berukuran penuh; yang menyesuaikan hanya ukuran gambar 3D (rt), jadi pergantiannya tidak mengedipkan layar.
let W=1,H=1,penuh=1,skala=1; // skala: bagian dari ketajaman penuh
function ukur(){W=innerWidth;H=innerHeight;penuh=min(devicePixelRatio,1.5);R.setPixelRatio(penuh);R.setSize(W,H,false);ukurRt();cam.aspect=W/H;post.uniforms.asp.value=W/H;const d=min(devicePixelRatio,2);garis.width=W*d;garis.height=H*d;ctx.setTransform(d,0,0,d,0,0);tanda=''}
const ukurRt=()=>{const k=penuh*skala;rt.setSize(floor(W*k),floor(H*k))};
const garis=$('garis'),ctx=garis.getContext('2d');let tanda='';addEventListener('resize',ukur);

/* ---------- Medan ---------- */
const hs=(x,y)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)};
const ns=(x,y)=>{const i=floor(x),j=floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return lerp(lerp(hs(i,j),hs(i+1,j),f),lerp(hs(i,j+1),hs(i+1,j+1),f),g)*2-1};
// wil: wilayah yang sedang dipakai (0 Dataran Karat, 1 Ngarai Angin). Semua pembaca tinggi() ikut berganti lewat pakaiWilayah().
const ngarai=buatNgarai(ns);let wil=0;const isiWil=[[],[]],batuWil=[[],[]],suryaWil=[],langitWil=[];
function tinggi(x,z){if(wil)return ngarai.tinggi(x,z);const d=-z,lebar=45+max(0,d)*.09,t=max(0,abs(x+18*sin(d/310))-lebar);
 let y=6*exp(-(d*d*(d<0?.15:1)+x*x*.35)/900)+11*ss(150,1050,d)+Math.pow(330*(1-exp(-t/330))/190,1.45)*78*(1+.22*ns(x/210,z/210))+150*ss(1080,2300,d)*(1+.25*ns(x/420,z/420));
 const kasar=clamp(t/60+ss(1040,1200,d),0,1);y+=ns(x/37,z/37)*(.35+5*kasar)+ns(x/9,z/9)*(.12+.8*kasar)*ss(2,14,hypot(x,z));return y}
const matahari=new THREE.DirectionalLight(0xffe2b8,3.6);matahari.castShadow=true;matahari.shadow.mapSize.set(2048,2048);matahari.shadow.bias=-.0004;matahari.shadow.normalBias=.03;scene.add(matahari,matahari.target);
const arahSurya=new THREE.Vector3(.75,.55,.6).normalize();
const uWaktu={value:0},uAngin={value:new THREE.Vector2()};
const pusat=new THREE.Vector3();
const teduh=buatBayangan(scene);
function fokusBayangan(x,y,z,r){teduh.fokus(x,z,r);pusat.set(x,y,z);matahari.target.position.copy(pusat);matahari.position.copy(pusat).addScaledVector(arahSurya,r*3+40);const c=matahari.shadow.camera;if(c.right!==r){c.left=c.bottom=-r;c.right=c.top=r;c.near=1;c.far=r*6+90;c.updateProjectionMatrix()}}

/* ---------- Pemuatan ---------- */
const man=new THREE.LoadingManager();man.onProgress=(_,a,b)=>$('muat').firstChild.style.width=a/b*100+'%';
const gl=new GLTFLoader(man),tl=new THREE.TextureLoader(man),A='./assets/';
const tex=(p,srgb,rep=1)=>{const t=tl.load(A+p);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
const muat=n=>gl.loadAsync(A+n+'/'+n+'.gltf').then(g=>g.scene);

const bendera=[],batuan=[]; // batuan: x, y, z, jari-jari bola tabrak, putaran
let debuAngin,H8,darah,pos,asam,kargo,malam,telur;let senapan,bA,bB,bP,pelurup,asap;
function medan(){
 const nx=170,nz=330,pos=[],uv=[],idx=[],col=[];
 for(let j=0;j<=nz;j++){const v=j/nz,d=-70+70*min(1,v*8)+(v>.125?Math.pow((v-.125)/.875,1.7)*2500:0);
  for(let i=0;i<=nx;i++){const u=i/nx*2-1,x=Math.sign(u)*(abs(u)*60+Math.pow(abs(u),2.6)*(280+d*.42+30));const y=tinggi(x,-d);pos.push(x,y,-d);uv.push(x/3.2,d/3.2);const c=.82+.22*ns(x/48,d/48)+.1*ns(x/7,d/7);col.push(c*1.7,c*.66,c*.42);
   if(i<nx&&j<nz){const a=j*(nx+1)+i,b=a+nx+1;idx.push(a,a+1,b,b,a+1,b+1)}}}
 const jaring=(pos,uv,col,idx,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();const t=new THREE.Mesh(g,m);t.receiveShadow=true;scene.add(t);isiWil[wil].push(t)};
 const batu=tex('rocky_terrain_02/Diffuse.jpg',1),rumput={map:tex('withered_grass/Diffuse.jpg',1),normalMap:tex('withered_grass/nor_gl.jpg')};
 const bahan=tambahan=>{const m=new THREE.MeshStandardMaterial({...rumput,roughness:.96,vertexColors:true});m.customProgramCacheKey=()=>'tanah'+tambahan.length;m.onBeforeCompile=s=>{s.uniforms.batu={value:batu};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;varying vec3 wn;').replace('#include <begin_vertex>','#include <begin_vertex>\nwp=position;wn=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wp;varying vec3 wn;uniform sampler2D batu;').replace('#include <map_fragment>',`
  // sumbu dan lapisan batu yang tidak terlihat dilewati; turunan dihitung di luar cabang
  vec3 a1=texture2D(map,vMapUv).rgb,a2=texture2D(map,vMapUv.yx*.173).rgb,b1=vec3(0.),b2=vec3(0.),dX=dFdx(wp),dY=dFdy(wp),wg=pow(abs(normalize(wn)),vec3(4.));wg/=wg.x+wg.y+wg.z;
  #define SUMBU(o,k) if(wg.y>.02)o+=textureGrad(batu,wp.xz*k,dX.xz*k,dY.xz*k).rgb*wg.y;if(wg.z>.02)o+=textureGrad(batu,wp.xy*k,dX.xy*k,dY.xy*k).rgb*wg.z;if(wg.x>.02)o+=textureGrad(batu,wp.zy*k,dX.zy*k,dY.zy*k).rgb*wg.x;
  SUMBU(b2,.017)
  vec3 mk=texture2D(map,wp.xz*.0043).rgb;a1*=.75+mk.g*.9;a1=mix(a1,a1*vec3(.86,1.02,.72),smoothstep(.25,.5,mk.r));
  float bb=smoothstep(.10,.34,1.-normalize(wn).y+(b2.g-.35)*.35);
  if(bb>.01){SUMBU(b1,.11)}
  diffuseColor.rgb*=mix(mix(a1,a2,.45),mix(b1,b2,.5),bb);${tambahan}`)};return m};
 jaring(pos,uv,col,idx,bahan(''));
 // Ngarai Angin: lantai pasir pucat, tebing berlapis
 wil=1;{const{kol,D,x}=ngarai.kisi(),n=kol.length,P=[],U=[],C=[],I=[];D.forEach((d,j)=>kol.forEach((k,i)=>{const X=x(k,d),y=tinggi(X,-d),c=.86+.2*ns(X/48,d/48)+.1*ns(X/7,d/7),b=ss(0,6,k[2]);P.push(X,y,-d);U.push(X/3.2,d/3.2);C.push(c*lerp(1.75,1.3,b),c*lerp(1.28,.86,b),c*lerp(1.02,.8,b));if(j<D.length-1&&i<n-1){const a=j*n+i,q=a+n;I.push(a,a+1,q,q,a+1,q+1)}}));jaring(P,U,C,I,bahan(LAPIS))}wil=0;

 const o=new THREE.Object3D(),c=new THREE.Color();
 const tanam=(geo,mat,n,titik,warna)=>{const im=new THREE.InstancedMesh(geo,mat,n);let k=0;for(let i=0;i<n*3&&k<n;i++){const p=titik(i);if(!p)continue;o.position.set(p[0],p[3]??tinggi(p[0],p[1])-.02,p[1]);const put=random()*6.3;p[4]?.push(put);o.rotation.set((random()-.5)*.15,put,(random()-.5)*.15);o.scale.setScalar(p[2]);o.updateMatrix();im.setMatrixAt(k,o.matrix);if(warna)im.setColorAt(k,warna(c));k++}im.count=k;im.computeBoundingSphere();im.receiveShadow=true;scene.add(im);isiWil[wil].push(im);return im};
 return tanam}
function hiasan(tanam,semak,batu){
 semak.updateMatrixWorld(true);batu.updateMatrixWorld(true);const sm=[];semak.traverse(m=>m.isMesh&&sm.push(m));
 const jauh=(x,z)=>abs(x)>4-z*.012; // jalur tengah tetap terbuka
 sm.forEach((m,k)=>{m.geometry.computeBoundingBox();m.material.alphaTest=.4;m.material.side=THREE.DoubleSide;m.material.color.setRGB(1.1,.55,.4);for(let d=30;d<1300;d+=320)teduh.tambah(tanam(m.geometry,m.material,60,()=>{const z=-d-random()*320,x=(random()-.5)*(90-z*.3);return jauh(x,z)?[x,z,1.5+random()*3]:null}))});
 let bm;batu.traverse(m=>{if(m.isMesh)bm=m});for(let d=20;d<1300;d+=430)teduh.tambah(tanam(bm.geometry,bm.material,16,()=>{const z=-d-random()*430,x=(random()-.5)*(110-z*.35),s=3+random()*random()*22;if(!jauh(x,z))return null;const y=tinggi(x,z)-s*.03,b=[x,y+s*.05,z,s*.085];batuan.push(b);return[x,z,s,y,b]}));bm.material.color.setRGB(2.3,1.25,.9);bm.material.metalness=0;
 // batu persembunyian Pemanggil: hanya ada di level yang memakainya, jadi level lain tidak berubah
 const L=[-.43,-.17,.19,.45].map(a=>{a+=(random()-.5)*.08;const D=348+random()*18,x=sin(a)*D,z=-cos(a)*D,s=21+random()*6;return[x,z,s,tinggi(x,z)-s*.03,[]]}),im=tanam(bm.geometry,bm.material,4,i=>L[i]);im.castShadow=true;im.visible=false;isiWil[0].pop();const isiBatu=L=>L.map(([x,z,s,y,p])=>[x,y+s*.05,z,s*.085,...p]),SB=[{im,isi:isiBatu(L)}];
 batuSembunyi=on=>SB.forEach(({im,isi},i)=>{const n=on&&i===wil;if(im.visible===n)return;im.visible=n;n?batuan.push(...isi):batuan.splice(batuan.indexOf(isi[0]),isi.length)});
 // isi ngarai: semak sedikit, batu runtuhan di kaki tebing
 batuWil[0]=batuan.splice(0);wil=1;const di=(d,m,u)=>{const s=random()<.5?-1:1;return ngarai.tengah(d)+s*(ngarai.lebar(d,s)-m-random()**u*46)};
 for(const m of sm){const b=m.material.clone();b.color.setRGB(1,.86,.62);for(let d=16;d<560;d+=182)teduh.tambah(tanam(m.geometry,b,38,()=>{const D=d+random()*182,x=di(D,2,1.6);return jauh(x,-D)?[x,-D,1.2+random()*2.6]:null}),1)}
 const b2=bm.material.clone();b2.color.setRGB(1.75,1.3,1.25);for(let d=26;d<640;d+=307)teduh.tambah(tanam(bm.geometry,b2,15,()=>{const D=d+random()*307,x=di(D,1,2.4),s=3+random()*random()*20;if(!jauh(x,-D)||abs(x)<34&&D<60)return null;const y=tinggi(x,-D)-s*.03,b=[x,y+s*.05,-D,s*.085];batuan.push(b);return[x,-D,s,y,b]}),1);
 {const L=[[-.72,300],[-.4,352],[-.12,290],[.2,345],[.5,295],[.74,350]].map(([f,D])=>{D+=(random()-.5)*14;const x=ngarai.tengah(D)+f*ngarai.lebar(D,f<0?-1:1),s=21+random()*6;return[x,-D,s,tinggi(x,-D)-s*.03,[]]}),im=tanam(bm.geometry,b2,L.length,i=>L[i]);im.castShadow=true;im.visible=false;isiWil[1].pop();SB.push({im,isi:isiBatu(L)})}
 batuWil[1]=batuan.splice(0);wil=0;batuan.push(...batuWil[0]);for(const o of isiWil[1])o.visible=false}
let batuSembunyi=()=>{};
// ganti wilayah: tidak membuat apa pun yang baru, hanya menukar yang tampil dan yang ditabrak
function pakaiWilayah(n){if(n===wil)return;batuSembunyi(false);kargo?.taruh(false);telur?.taruh(false);batuWil[wil]=batuan.splice(0);wil=n;batuan.push(...batuWil[n]);isiWil.forEach((L,i)=>L.forEach(o=>o.visible=i===n));teduh.pakai(n);rupaWilayah()}
// gelap: misi malam sedang tampil. rupa: baris RUPA yang dipakai (2 = malam, medannya tetap ngarai)
let gelap=false;const rupa=()=>gelap?2:wil;
function rupaWilayah(){gelap=!!LEVEL[LV()].malam;malam?.nyala(gelap,LEVEL[LV()].kepung?KEPUNG.suar:LEVEL[LV()].pulang?PULANG.suar:null);const r=RUPA[rupa()];scene.fog.color.set(r.kabut);scene.fog.density=r.pekat;matahari.color.set(r.surya);matahari.intensity=r.kuat;arahSurya.copy(suryaWil[rupa()]);scene.background=langitWil[rupa()];document.body.classList.toggle('ngarai',!!wil)}
const wilayahLevel=()=>LEVEL[LV()].wilayah||0;

/* ---------- Badai (misi 9): semua angkanya di sini ---------- */
const BADAI={kabut:0x9a7266,pekatKencang:.0102,pekatJeda:.0063,pandangKencang:150,pandangJeda:240,derik:1.7};
const badai=()=>!!misi&&!!LEVEL[misi.n].badai;
const buta=r=>badai()&&r.jarak()>g.pandang;
let tDerik=0,iDerik=0;
function majuBadai(dt){if(!badai())return;const k=clamp((ngarai.alun(g.t)-.14)/.86,0,1);g.pandang=lerp(BADAI.pandangJeda,BADAI.pandangKencang,k);scene.fog.density=lerp(BADAI.pekatJeda,BADAI.pekatKencang,k);scene.fog.color.set(BADAI.kabut);(warnaBadai??=new THREE.Color(BADAI.kabut));scene.background=warnaBadai;matahari.intensity=2.2;
 if((tDerik-=dt)>0||g.dengar)return;tDerik=BADAI.derik;const L=H8.hidup().filter(r=>r.keadaan==='maju'&&buta(r)).sort((a,b)=>a.jarak()-b.jarak()).slice(0,4);if(!L.length)return;const r=L[iDerik++%L.length];g.dengar={r,t:1.2};S.dari(geser(r.pos),()=>S.derik(r.jarak()))}
let warnaBadai;

/* ---------- Bendera angin ---------- */
function buatBendera(){const besi=new THREE.MeshStandardMaterial({color:0x4b443a,roughness:.75,metalness:.6});
 const kain=new THREE.MeshStandardMaterial({color:0xe8f0f2,side:THREE.DoubleSide,roughness:.9});
 [[60,5],[300,-20],[600,-10],[880,8],[95,-27,1],[150,25,1]].forEach(([d,x,w=0])=>{const z=-d,y=tinggi(x,z),t=new THREE.Mesh(new THREE.CylinderGeometry(.03,.04,4),besi);t.position.set(x,y+2,z);t.castShadow=true;t.scale.setScalar(1+w*.5);if(w)t.position.y+=1;scene.add(t);
  const g=new THREE.PlaneGeometry(1.5,.7,14,4);g.translate(.75,-.35,0);const p=new THREE.Group(),m=new THREE.Mesh(g,kain);m.castShadow=true;p.add(m);p.position.set(x,y+4+w*1.95,z);p.scale.setScalar(1+d/900+w*1.1);scene.add(p);if(w)isiWil[1].push(t,p);bendera.push({p,m,g,asli:g.attributes.position.array.slice(),d})})}

/* ---------- Angin ---------- */
let angin={v:3,arah:PI/2}; // arah = tujuan hembusan; PI/2 ke kanan (+x)
const acakAngin=()=>{if(LEVEL[LV()].alun){angin={v:8.4+random()*1.4,arah:(random()<.5?1:-1)*(PI/2)*(.86+random()*.28),alun:true};S.setAngin(angin.v*ngarai.alun(g.t));return}angin={v:1+random()*5.5,arah:(random()<.5?1:-1)*(PI/2)*(.55+random()*.75)};S.setAngin(angin.v)};
// alun: hembusan dan jeda datang serempak di seluruh ngarai, jadi bendera mana pun bisa dibaca
function anginDi(d,t,o={}){const g=angin.alun?ngarai.alun(t)*(1+.09*ns(d/260+3,t/6)+.05*ns(d/90,t/2.1+9)):1+.22*ns(d/260+3,t/6)+.1*ns(d/90,t/2.1+9),a=angin.arah+.16*ns(d/400,t/11+40);o.x=sin(a)*angin.v*g;o.z=-cos(a)*angin.v*g;return o}

/* ---------- Senapan ---------- */
const alat=new THREE.Group(),HIP=new THREE.Vector3(.095,-.165,-.52),ADS=new THREE.Vector3(.008,-.068,-.30);
const bentuk={},wadahBentuk=new THREE.Group();wadahBentuk.rotation.y=PI/2;wadahBentuk.position.set(.012,-.035,.03);wadahBentuk.scale.set(.82,.82,.95);const sen=()=>{const s=cariSenapan(cat.toko?.senapan),i=efek(cat,'isi'),b=efek(cat,'betah');return i||b?{...s,isi:s.isi*(i||1),betah:s.betah+b}:s};
function pasangSenapan(){const id=sen().id;senapan.visible=!bentuk[id];for(const i in bentuk)bentuk[i].g.visible=i===id}
function siapSenapan(m){
 m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;if(o.material.transparent)o.castShadow=false}});
 const c=k=>m.getObjectByName('bolt_action_rifle_7_62_'+k);bA=c('bolt_a');bB=c('bolt_b');bP=c('trigger');pelurup=c('bullet_54mm');
 bA.userData.x=bA.position.x;bB.userData.x=bB.position.x;pelurup.userData.p=pelurup.position.clone();pelurup.visible=false;
 m.rotation.y=PI/2;alat.add(m);cam.add(alat);senapan=m;
 for(const i of ADA_BENTUK){bentuk[i]=buatBentuk(i);wadahBentuk.add(bentuk[i].g)}alat.add(wadahBentuk);pasangSenapan();
 const kr=document.createElement('canvas');kr.width=kr.height=64;const k=kr.getContext('2d'),gd=k.createRadialGradient(32,32,2,32,32,32);gd.addColorStop(0,'#fff');gd.addColorStop(1,'#fff0');k.fillStyle=gd;k.fillRect(0,0,64,64);tAsap=new THREE.CanvasTexture(kr);
 // karung pasir di bawah kayu depan
 const kp=new THREE.CapsuleGeometry(.1,.26,8,20);{const p=kp.attributes.position;for(let i=0;i<p.count;i++){const n=1+.07*ns(p.getX(i)*22,p.getY(i)*22+p.getZ(i)*17);p.setXYZ(i,p.getX(i)*n,p.getY(i)*n,p.getZ(i)*n*.72)}kp.computeVertexNormals()}
 const km=new THREE.MeshStandardMaterial({color:0x7a4a34,roughness:1,normalMap:tex('withered_grass/nor_gl.jpg')});[[-.17,0],[.17,.02],[0,.13]].forEach(([x,y],i)=>{const s=new THREE.Mesh(kp,km);s.rotation.set(PI/2,0,PI/2+i*.12);s.position.set(.09+x,mata.y-.42+y,-1.02-(i==2?0:.02));s.castShadow=s.receiveShadow=true;scene.add(s)});return km}
let tAsap;const partikel=[];
/* ---------- Potret (Buku musuh dan Gudang): benda dipinjam sebentar, digambar sekali, lalu dikembalikan ---------- */
const sPotret=new THREE.Scene(),kPotret=new THREE.PerspectiveCamera(24,1,.05,200),gambarPotret={};sPotret.background=new THREE.Color(0x4a2014);
{const a=new THREE.DirectionalLight(0xffe2b8,3.2),b=new THREE.DirectionalLight(0x9fc4ff,1.2);a.position.set(2,3,3);b.position.set(-3,1,-2);sPotret.add(a,b,new THREE.HemisphereLight(0xffd8b8,0x3a1c10,1.3))}
function potret(kunci,o,arah,isi){if(gambarPotret[kunci])return gambarPotret[kunci];
 const induk=o.parent,p=o.position.clone(),q=o.quaternion.clone(),tampak=o.visible;sPotret.add(o);o.position.set(0,0,0);o.rotation.set(0,0,0);o.visible=true;o.updateMatrixWorld(true);
 const kotak=new THREE.Box3();o.traverseVisible(m=>{if(m.isMesh)kotak.expandByObject(m)});const c=kotak.getCenter(new THREE.Vector3()),uk=kotak.getSize(new THREE.Vector3()),r=uk.length()/2;
 const W8=kanvas.width,H8_=kanvas.height,lw=min(W8,H8_*1.5),lh=lw/1.5,sudutY=tan(kPotret.fov*PI/360)*lh/H8_;
 kPotret.aspect=W8/H8_;kPotret.updateProjectionMatrix();kPotret.position.set(...arah).normalize().multiplyScalar(r*isi/sudutY).add(c);kPotret.lookAt(c);
 sPotret.environment=scene.environment;sPotret.environmentIntensity=.5;R.setRenderTarget(null);R.render(sPotret,kPotret);
 const k=document.createElement('canvas');k.width=480;k.height=320;k.getContext('2d').drawImage(kanvas,(W8-lw)/2,(H8_-lh)/2,lw,lh,0,0,480,320);
 if(induk)induk.add(o);o.position.copy(p);o.quaternion.copy(q);o.visible=tampak;return gambarPotret[kunci]=k.toDataURL('image/jpeg',.88)}
function potretMusuh(id){const jenis=id.startsWith('ratu')?'ratu':id,L=H8.daftar.filter(r=>r.jenis===jenis),r=L.find(r=>!r.ada)||L[0];if(jenis==='ratu')H8.rupaRatu(r,id==='ratumerah');
 if(!r.ada){r.mx.stopAllAction();r.tubuh.rotation.set(0,0,0);r.tubuh.position.set(0,0,0);r.akar.visible=false}
 return potret('m-'+id,r.akar,id==='ratutebing'?[.25,1,.55]:[.8,.5,.75],.6)}
const potretSenapan=id=>senapan?potret('s-'+id,bentuk[id]?.g||senapan,[.12,.1,1],.62):'';
function debu(x,y,z,n,uk,warna,naik=1.2){for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tAsap,color:warna,transparent:true,opacity:.5,depthWrite:false}));s.position.set(x,y,z);scene.add(s);partikel.push({s,uk,t:0,l:.9+random()*1.1,vx:(random()-.5)*uk*2,vy:random()*naik*uk*2.5,vz:(random()-.5)*uk*2})}}
const kilat=new THREE.PointLight(0xffb060,0,12);cam.add(kilat);kilat.position.set(.07,-.1,-1.2);

/* ---------- Garis pandang ---------- */
const mata=new THREE.Vector3();
const kenaBatu=(p,d,j)=>{let m=Infinity;for(const[x,y,z,r]of batuan){const ax=x-p.x,ay=y-p.y,az=z-p.z,t=ax*d.x+ay*d.y+az*d.z;if(t<0||t-r>j)continue;const q=ax*ax+ay*ay+az*az-t*t;if(q<r*r)m=min(m,t-Math.sqrt(r*r-q))}return m};
function kenaTanah(p,d,j){let t=.5;
 if(wil){let a=0;while(t<j){const h=p.y+d.y*t-tinggi(p.x+d.x*t,p.z+d.z*t);if(h<0){let b=t;for(let i=0;i<7;i++){const m=(a+b)/2;p.y+d.y*m<tinggi(p.x+d.x*m,p.z+d.z*m)?b=m:a=m}return b}a=t;t+=clamp(h*.16,.25,3)}return Infinity}
 while(t<j){const x=p.x+d.x*t,y=p.y+d.y*t,z=p.z+d.z*t,h=y-tinggi(x,z);if(h<0)return t;t+=max(.25,h*.5)}return Infinity}
const terlihat=(x,z,o=mata)=>{const y=tinggi(x,z);return[.45,1.2].every(h=>{const d=new THREE.Vector3(x-o.x,y+h-o.y,z-o.z),j=d.length();d.normalize();return kenaTanah(o,d,j-.5)>=j-.6&&kenaBatu(o,d,j)>=j})};

const lihatTitik=(p,o=mata)=>{const d=tv.copy(p).sub(o),j=d.length();d.divideScalar(j);return kenaTanah(o,d,j)>=j&&kenaBatu(o,d,j)>=j};
const lihatMusuh=(r,o=mata)=>r.udara||r.tebing?lihatTitik(r.pusat(new THREE.Vector3()),o):terlihat(r.pos.x,r.pos.z,o);

/* ---------- Catatan pemain ---------- */
const KUNCI='sarang-merah-v1',KOSONG={kitin:0,bintang:{},buka:0,hs:0,bunuh:0,tembak:0,kena:0,jauh:0,main:0,pilih:0,set:{animasi:true,darah:null}};
let cat=structuredClone(KOSONG);try{const j=JSON.parse(localStorage.getItem(KUNCI));if(j)cat={...cat,...j,bintang:{...j.bintang},set:{...cat.set,...j.set}}}catch{}
for(const k of['kitin','hs','bunuh','tembak','kena','jauh','main'])cat[k]=max(0,+cat[k]||0);delete cat.set.mode;delete cat.set.fisika; // simpanan lama: mode Pro dan fisika peluru dihapus 31-12-2026
for(const i in cat.bintang)if(!Array.isArray(cat.bintang[i])||!(+i>=0))delete cat.bintang[i];cat.buka=clamp(Math.trunc(+cat.buka)||0,0,LEVEL.length-1); // nilai aneh tidak menggagalkan game
for(const i in cat.bintang)if(cat.bintang[i]?.[0])cat.buka=max(cat.buka,min(+i+1,LEVEL.length-1)); // simpanan lama: level baru terbuka bila level sebelumnya sudah menang
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(cat))}catch{}},atur=cat.set,angka=n=>Math.round(n).toLocaleString(kata('id-ID','en-US'));

/* ---------- Keadaan permainan ---------- */
const g={main:false,yaw:0,pitch:0,zoom:6,teropong:false,ads:0,peluru:5,siap:true,aksi:null,napas:1,tahan:false,kick:0,kickV:0,kickX:0,t:0,skor:0,hsSesi:0,denyut:0,nyawa:3,kitin:0,runtun:0,sinT:-99,goyang:0,st:null};let misi=null,akhirT=null;
let terbang=[],antre=[],tombol={},sin8=null;
const nanti=(d,f)=>antre.push({t:g.t+d,f});
let pesanT=0;const pesan=(s,d=5)=>{$('pesan').textContent=s;pesanT=performance.now()+d*1000};
const fovAsli=()=>22/g.zoom*PI/180,fovCam=()=>2*Math.atan(tan(fovAsli()/2)/.92);
const arahBidik=new THREE.Vector3(),NAIK=new THREE.Vector3(0,1,0);
function goyang(o){const t=g.t,k=.2,a=((g.tahan?.10:.55)+(g.napas<.25?(.25-g.napas)*3:0))*k;o.y=(sin(t*1.55)*.8+sin(t*3.7+1)*.18+sin(t*7.3)*.06)*a*MIL;o.x=(sin(t*.93+2)*.5+sin(t*2.9)*.2+sin(t*6.1)*.06)*a*MIL;return o}
const gy={x:0,y:0},tv=new THREE.Vector3(),tw=new THREE.Vector3();
function dekat(batas=1){let b=null,m=batas;for(const s of H8.daftar){if(!s.ada||!s.hidup)continue;s.pusat(tv).sub(mata);const q=tv.angleTo(arahBidik);if(q<m){m=q;b=s}}return b}
const idBuku=r=>idMusuh(r.jenis,!!misi&&!!LEVEL[misi.n].tebing,r.merah);
// musuh yang muncul dan yang roboh (oleh apa pun) dicatat di Buku musuh
function catatBuku(){for(const r of H8.daftar){if(!r.ada)continue;if(r.hidup){if(r.dibuku!==false){r.dibuku=false;buku.lihat(idBuku(r))}}else if(r.dibuku===false){r.dibuku=true;buku.bunuh(idBuku(r))}}}
const jarakKe=s=>s.pusat(tv).distanceTo(mata);
const dekatnya=()=>H8.hidup().filter(r=>r.keadaan==='maju').reduce((m,r)=>min(m,r.jarak()),Infinity);

/* ---------- Menembak ---------- */
function tembak(){
 if(sin8){lewati();return}if(akhirT||pos.jalan)return;if(g.aksi)return;if(!g.siap){S.klik(0,3000,.12);petunjuk();return}
 g.siap=false;g.peluru--;cat.tembak++;g.st.tembak++;pos.diam++;S.tembak(sen().peredam);const s=B.SENAPAN,atas=new THREE.Vector3(0,1,0).applyQuaternion(cam.quaternion),dir=arahBidik.clone();
 const b={o:mata.clone(),p:mata.clone().addScaledVector(atas,-s.tinggiTeropong),arah:dir,t:0,tempuh:0,v:B.PELURU.v0,tuju:dekat(.06)};
/* 2B */ barang.tembak(b);if(sen().tembus)b.tembus=true;
 // yang ada di titik merah saat pelatuk ditarik pasti kena: tanpa waktu terbang, angin, atau jatuh. Kamera peluru hanya tontonan, peluru tetap mengejar titik kena itu.
 const jt=min(kenaTanah(mata,dir,2500),kenaBatu(mata,dir,2500),2500),h0=H8.sinar(mata,dir,jt),te=telur.sinar(mata,dir,h0?h0.jarak:jt),h=te?null:h0;b.asal=b.p.clone();b.h=h;b.telur=te?.e;b.akhir=h?h.titik.clone():mata.clone().addScaledVector(dir,te?te.jarak:jt);terbang.push(b);
 g.kickV=.26;g.kickX=(random()-.3)*.12;kilat.intensity=30;const m=mata.clone().addScaledVector(arahBidik,1.1);debu(m.x,m.y-.12,m.z,7,.16,0xd8cdb8,.8);
 g.tembakan=(g.tembakan||0)+1;if(misi?.fase==='intai')g.gema={t:g.t};if(istimewa(b))mulaiSinema(b);else{b.kilat=true;nanti(sen().jeda,otomatis)}petunjuk();simpan()}
// kamera peluru memotong ketegangan, jadi hanya untuk tembakan istimewa saat tidak ada musuh lain di dekat pos
function istimewa(b){if(!atur.animasi||!b.h||['tanduk','pelat','kantong','sayap','selaput'].includes(b.h.zona)||asam.ancaman()||H8.hidup().some(r=>r.isi>0||r.tukik))return false;if(b.h.rusa.jenis==='ratu'&&!(b.h.rusa.tahap===TAHAP.length-1&&b.h.rusa.sisa.at(-1)===1&&b.h.zona==='kepala'))return false;const L=H8.hidup().filter(r=>r!==b.h.rusa),aman=L.every(r=>r.keadaan!=='maju'||r.jarak()>90);if(!aman||b.h.zona==='kaki')return false;const terakhir=b.h.rusa.jenis==='ratu'||!L.length&&misi.ke>=misi.total;return terakhir||performance.now()-g.sinT>14000&&b.h.jarak>=0&&b.h.titik.distanceTo(mata)>60}
const otomatis=()=>{if(!g.main)return;if(g.peluru<=0)isi();else bolt()};
function bolt(){if(sin8||pos.jalan||g.aksi||g.siap)return;if(g.peluru<=0){isi();return}g.aksi={n:'bolt',t:0,d:1.05,k:sen().bolt*(g.runtun>=3?1.18:1)};sen().otomatis?S.klik(0,2200,.2):S.bolt()}
function isi(){if(sin8||pos.jalan||g.aksi||g.peluru>=sen().magasin)return;g.aksi={n:'isi',t:0,d:3.6,k:sen().isi,balik:g.teropong};g.teropong=false;S.klik(0,1900,.35);S.klik(.2,1300,.4);for(let i=0;i<5;i++)S.klik(.75+i*.42,1700,.25);S.klik(3.1,1500,.45);S.klik(3.35,2200,.4)}
function kenaRusa(b,h){const r=h.rusa,D=Math.round(h.titik.distanceTo(b.o)),hs=h.zona==='kepala',e=H8.kena(h,b.arah.x,!!sen().ganda),z=ZONA[h.zona];b.kena=h;b.D=D;if(sen().sentak&&!e.pantul&&!e.salah)sentak(r);
 const id=idBuku(r);if(terbukti(id,h.zona,e)&&buku.lemah(id))nanti(1.6,()=>pesan(kata(`Buku musuh: titik lemah ${buku.nama(id)} tercatat.`,`Bestiary: ${buku.nama(id)} weak point recorded.`),3));
 if(e.ratu&&(e.salah||e.telur)){if(e.salah){b.mati=true;pantulRatu(h.titik,D,e.incar);if(sin8?.b===b)selesaiSinema()}else{cat.kena++;g.st.kena++;g.runtun++;pesan(efekRatu(r,e,D,b.arah),e.ganti?5:3);simpan()}return}
 if(r.isi>0&&r.jenis==='pemanggil'&&e.mati)nanti(.9,()=>pesan(kata('Panggilan terputus!','Call cut off!'),2.5));
 if(e.pantul){b.mati=true;g.st.pantul++;g.runtun=0;S.baja(D);const p=h.titik;debu(p.x,p.y,p.z,10,.05,0xffe0a0,2);for(let i=partikel.length-10;i<partikel.length;i++)partikel[i].terang=1;pesan(kata(`Memantul dari pelat, ${D} m. Tembak kepala, atau perut saat ia berdiri.`,`Bounced off the plate, ${D} m. Shoot the head, or the belly when it stands up.`),4);return}
 if(e.selaput){g.runtun=0;pesan(kata('Hanya merobek ujung sayap. Incar pangkalnya yang menyala.','Only tore the wing tip. Aim for the glowing base.'),3);return}
 if(h.zona==='tanduk'){g.runtun=0;pesan(kata('Hanya mengenai antena.','Only hit an antenna.'),3);return}
 if(e.ledak)ledakan(r);else nanti(D/B.SUARA,()=>atur.darah?S.daging(D):S.klik(0,900,.3));
 if(!e.ledak){const k=hs?1.35:h.zona==='kaki'?.45:1.1;b.luar=H8.keluar(h,b.arah);b.luar.kuat=k;b.luar.lokal=h.tulang.worldToLocal(b.luar.titik.clone());if(!atur.darah)debu(h.titik.x,h.titik.y,h.titik.z,3,.05,0xe8dcc0,1);else{darah.masuk(r,h.tulang,h.titik,b.arah,k);const gen=()=>darah.genangan(o=>o.copy(b.luar.lokal).applyMatrix4(h.tulang.matrixWorld),.55+k*.45);if(e.mati&&r.gugur)r.saatDarat=gen;else if(e.mati)gen();else r.berdarah=!e.jatuh}}
 cat.kena++;g.st.kena++;g.runtun++;cat.jauh=max(cat.jauh,D);if(e.ratu&&!e.mati){pesan(efekRatu(r,e,D,b.arah),e.ganti?5:3);simpan();return}if(e.jatuh){g.st.jatuh++;S.pekik(D);percik(h.titik,16,.3,0xffb040,2,.8);pesan(kata(`Pangkal sayapnya putus, ${D} m! Ia jatuh dan masih merayap, habisi.`,`Wing base severed, ${D} m! It fell and is still crawling, finish it.`),4.5);if(misi?.fase==='intai')nanti(.35,()=>misi?.bangun());simpan();return}if(!e.mati){pesan(kata(`Kakinya kena, ${D} m. Ia melambat, tembak lagi.`,`Leg hit, ${D} m. It slowed down, shoot again.`),3);return}
 cat.bunuh++;g.st.bunuh++;if(hs){cat.hs++;g.st.hs++;g.denyut=performance.now()}if(r.jenis==='perisai'&&(h.zona==='perut'||h.zona==='jantung'))g.st.perut++;if(D<=50)g.st.berani++;if(D>=150)g.st.jauhB++;if(malam.terang(r.pos.x,r.pos.z))g.st.suar++;if(r.asal==='belakang')g.st.belakang++;
 if(e.ratu)S.ratu();const nilai=e.ratu?nilaiRatu():Math.round(r.j.nilai*/* 2B */faktorKitin(misi)*(hs?1.5:1)*(D<=50?2:1));g.kitin+=nilai;b.nilai=nilai;b.mati8=true;S.pekik(D);
 pesan(kata(`${hs?'Headshot':z}. ${r.j.nama}, ${D} m. +${nilai} kitin${D<=50&&!e.ratu?', dekat sekali':''}${g.runtun===3?'. Tiga beruntun: bolt lebih cepat':''}`,`${hs?'Headshot':z}. ${r.j.nama}, ${D} m. +${nilai} chitin${D<=50&&!e.ratu?', point blank':''}${g.runtun===3?'. Three in a row: faster bolt':''}`),3.5);if(misi?.fase==='intai')nanti(.35,()=>misi?.bangun());simpan()}
// Penahan serbuan: kecoa darat di dekat yang kena ikut terhuyung
function sentak(r){const s=sen();for(const q of H8.hidup())if(q!==r&&!q.udara&&!q.tebing&&q.jenis!=='ratu'&&hypot(q.pos.x-r.pos.x,q.pos.z-r.pos.z)<=s.sentak){q.terhuyung=max(q.terhuyung,s.lamaSentak);debu(q.pos.x,q.pos.y+.3,q.pos.z,3,.35,0xcdb8a8,1.2)}}
// Ratu Merah roboh: seluruh sarang ikut runtuh
function majuMerah(){if(!misi||!LEVEL[misi.n].merah||g.runtuh||!H8.daftar.some(r=>r.merah&&r.ada&&!r.hidup))return;g.runtuh=true;asam.hapus();const L=H8.hidup();for(const r of L){r.mati(random()<.5?-1:1);if(r.kantong)r.kantong.visible=false;debu(r.pos.x,r.pos.y+.4,r.pos.z,6,.5,0xcdb8a8,1.4)}if(L.length)nanti(.8,()=>pesan(kata('Ratu Merah mati. Seluruh sarang ikut runtuh.','The Red Queen is dead. The whole nest collapses with her.'),4))}
// Ratu: kitinnya tetap, tanpa pengali. Pantulan dan telur pecah punya tanda sendiri, dan ledakan dihitung paling banyak satu kena.
const nilaiRatu=()=>Math.round((LEVEL[misi.n].merah?RATU_MERAH.kitin:JENIS.ratu.nilai)*(cat.bintang[misi?.n]?.[0]?.4:1)*faktorKitin(misi)); // sesudah menang pertama hadiahnya turun supaya toko tetap berarti
function percik(p,n,uk,w,naik,terang){const a=partikel.length;debu(p.x,p.y,p.z,n,uk,w,naik);for(let i=a;i<partikel.length;i++)partikel[i].terang=terang}
function pantulRatu(p,D,incar){g.runtun=0;g.st.salah++;S.baja(D);percik(p,14,.16,0xffe0a0,2,1);pesan(kata(`Memantul, kulit di situ keras. ${incar}`,`Bounced off, the hide is hard there. ${incar}`),4)}
function efekRatu(r,e,D,arah){const p=e.titik,t=TAHAP[e.tahap],sisa=r.sisa[e.tahap];if(e.telur){percik(p,26,.34,0xffc93a,2.6,.95);percik(p,10,.7,0xfff0b0,1.2,.8);nanti(D/B.SUARA,()=>S.telur(D));if(atur.darah)darah.keluar(r,r.buntal,p,new THREE.Vector3(arah.x*.5,.8,arah.z*.5).normalize(),1.3);else bintang(p,NAIK)}
 if(e.ganti){nanti(.25,S.ratu);return kata(`${t.nama} ${e.telur?'habis':'hancur'}. ${e.ganti.incar}`,`${t.nama} destroyed. ${e.ganti.incar}`)}return e.telur?kata(`Telur pecah, sisa ${sisa}.`,`Egg burst, ${sisa} left.`):kata(`${t.nama} kena, tinggal ${sisa} tembakan lagi.`,`${t.nama} hit, ${sisa} more to go.`)}
function hantamRatu(r,nama){const e=H8.hantam(r),D=Math.round(r.jarak()),k=efekRatu(r,e,D,NAIK);if(!e.telur){percik(e.titik,14,.3,0xe8dcc0,1.6,.6);S.daging(D)}if(!e.mati)return kata(`${nama} mengenai Ratu. ${k}`,`${nama} hit the Queen. ${k}`);S.ratu();const v=nilaiRatu();g.kitin+=v;cat.bunuh++;g.st.bunuh++;return kata(`${nama} merobohkan ${r.j.nama}! +${v} kitin`,`${nama} killed the ${r.j.nama}! +${v} chitin`)}
// kejadian dari musuh.js: 'siap' = Pemanggil mulai memanggil, 'panggil', 'tetas', 'sisi' = arah tetasan bila pemain terlalu lama di satu pos
function peristiwa(n,r,k,sisi){if(!g.main||akhirT||!misi)return n==='sisi'?0:false;
 if(n==='kepak'){S.kepak(r.jarak());pesan(kata(`Penerbang lepas landas dari tebing ${r.pos.x<mata.x?'kiri':'kanan'}!`,`A Flyer took off from the ${r.pos.x<mata.x?'left':'right'} cliff!`),3);return}
 if(n==='dengung'){S.dengung(r.jarak());return}
 if(n==='tukik'){g.st.tukik++;S.tukik();return}
 if(n==='mendarat'){const D=r.jarak();nanti(D/B.SUARA,()=>S.tanah(D/3));if(D<60)S.roboh();r.saatDarat?.();r.saatDarat=null;return}
 if(n==='sambar'){S.sambar();if(hypot(r.u.tx0-mata.x,r.u.tz0-mata.z)<TERBANG.kena)gigit(r);else{g.st.hindar++;pesan(kata('Tukikannya meleset! Ia naik lagi, tembak sekarang.','Its dive missed! It is climbing, shoot now.'),3)}return}
 if(n==='kunyah'){kunyah(r);return}
 if(n==='kepung'){S.dari(geser(r.pos),()=>S.derik(r.jarak()));pesan(kata(`Mereka turun dari tebing ${ASAL[r.asal][0]}!`,`They are climbing down the ${ASAL[r.asal][1]} cliff!`),3);return}
 if(n==='lompat'){S.ratu();pesan(kata(`Ratu melompat! Cari di dinding ${r.loncat.ke.x<mata.x?'kiri':'kanan'}.`,`The Queen leaps! Look at the ${r.loncat.ke.x<mata.x?'left':'right'} wall.`),3.5);return}
 if(n==='hinggap'){S.tanah(60);return}
 if(n==='siap'){dengar(r,S.siapPanggil);return true}
 if(n==='panggil'){g.st.panggil++;g.st.terpanggil+=k;dengar(r,S.panggil);pesan(k?kata(`Pemanggil mendatangkan ${k} Pelari!`,`The Caller brought in ${k} Runners!`):kata('Panggilannya tidak dijawab.','Its call went unanswered.'),3.5)}
 if(n==='sisi'){if(!adaPos()||pos.diam<sen().betah)return 0;pos.diam=0;g.st.samping++;return random()<.5?-1:1}
 if(n==='tetas'&&k){S.tetas();pesan(sisi?kata(`Kamu terlalu lama di satu pos. ${k} Pelari memutar dari ${sisi<0?'kiri':'kanan'}!`,`Too long in one post. ${k} Runners are flanking from the ${sisi<0?'left':'right'}!`):kata(`Ratu menetaskan ${k} Pelari.`,`The Queen hatched ${k} Runners.`),3)}}
// ---------- misi 13: empat arah ----------
const ASAL={kiri:['kiri','left'],kanan:['kanan','right'],belakang:['belakang','rear']};
const terkepung=()=>!!misi&&!!LEVEL[misi.n].kepung,putar=a=>Math.atan2(sin(a),cos(a));
const balik=()=>{g.yaw=putar(g.yaw+PI);g.pitch=-.005};
// pengaman: Pemanggil atau Peludah yang tidak terjangkau tidak boleh membuat misi macet
function majuKepung(dt){if(!(terkepung()||pulangan())||akhirT||misi.ke<misi.total)return;if(g.st.bunuh!==g.bunuhLama){g.bunuhLama=g.st.bunuh;g.tMacet=0}if((g.tMacet+=dt)<KEPUNG.macet)return;g.tMacet=0;const L=H8.hidup().filter(r=>r.j.menetap);if(!L.length)return;for(const r of L){r.j={...r.j,menetap:false};r.v=KEPUNG.keluar*.75;r.tiba=r.isi=0;if(r.kantong)r.kembung(0)}pesan(kata('Yang bersembunyi keluar menyerbu!','The hidden ones are charging out!'),4)}
// ---------- misi 14: mundur lewat tiga pos ----------
const pulangan=()=>!!misi&&!!LEVEL[misi.n].pulang,keBerikut=()=>g.garis+2;
function ajakMundur(){S.serbuan();pesan(kata(`Jalan ke pos ${keBerikut()} terbuka! Tekan S untuk mundur.`,`The way to post ${keBerikut()} is open! Press S to fall back.`),4)}
function mundur(i){if(pos.jalan||sin8||akhirT)return false;const n=H8.hidup().filter(r=>r.jenis!=='pemanggil').length;g.st.mundur++;g.st.tinggal+=n;g.garis=i;asam.hapus();pos.mundur(PULANG.garis[i]);asam.pindah();pos.minta=0;g.teropong=false;S.langkahLari();pesan(n?kata(`Mundur! ${n} kecoa mengejar.`,`Fall back! ${n} roaches are following.`):kata('Mundur! Pos bersih.','Fall back! The post is clear.'),3);petunjuk();return true}
// hitungan relatif terhadap arah pandang: depan, kiri, kanan, belakang
let hKepungLama='';
function hudKepung(){const e=$('kepung'),on=terkepung();e.hidden=!on;if(!on){hKepungLama='';return}const n=[0,0,0,0],awas=[0,0,0,0];for(const r of H8.hidup()){const D=r.jarak();if(r.jenis==='pemanggil'||D>KEPUNG.radar)continue;const a=sudut(r.pos),i=abs(a)<PI/4?0:abs(a)>PI*.75?3:a<0?1:2;n[i]++;if(D<KEPUNG.dekat)awas[i]=1}
 const nama=[kata('Depan','Front'),kata('Kiri','Left'),kata('Kanan','Right'),kata('Belakang','Back')],h=nama.map((t,i)=>`<span class="a${i} ${awas[i]?'gawat':n[i]?'ada':''}">${t} <b>${n[i]}</b></span>`).join('')+'<kbd>S</kbd>';if(h!==hKepungLama)e.innerHTML=hKepungLama=h}
// ---------- misi 7: arah suara Pemanggil ----------
const berpindah=()=>misi&&LEVEL[misi.n].pindah,sudut=p=>{const a=g.yaw-Math.atan2(-(p.x-mata.x),-(p.z-mata.z));return Math.atan2(sin(a),cos(a))},geser=p=>clamp(sudut(p)/.3,-1,1); // sebarannya hanya sekitar 20 derajat, jadi geserannya diperbesar
function dengar(r,bunyi){if(!berpindah()&&!badai())return bunyi();g.dengar={r,t:3};S.dari(geser(r.pos),bunyi)}
function majuDengar(dt){const d=g.dengar,e=$('dengar');if(d&&(d.t-=dt)>0&&d.r.hidup){const a=sudut(d.r.pos);S.putar(geser(d.r.pos));e.className='hud '+(abs(a)<.035?'ki ka':a<0?'ki':'ka')}else if(d){g.dengar=null;e.className='hud'}}
// Pemanggil yang diam tidak diberi penanda. Sesudah jatah panggilannya habis dan hanya ia yang tersisa, penandanya muncul supaya misi selalu bisa selesai.
const samar=r=>r.jenis==='pemanggil'&&berpindah()&&!r.lari&&!(r.panggilan>=berpindah().maks&&H8.hidup().every(q=>q.jenis==='pemanggil'));
// ---------- misi 12: telur ----------
function hancurTelur(e){if(!telur.pecah(e))return 0;const p=telur.tengah(e),D=p.distanceTo(mata),v=Math.round(TELUR.nilai*faktorKitin(misi));g.kitin+=v;g.st.telur++;percik(p,26,.34,0xffc93a,2.6,.95);percik(p,10,.8,0xfff0b0,1.2,.8);nanti(D/B.SUARA,()=>S.telur(D));return v}
function kenaTelur(b){const D=Math.round(b.akhir.distanceTo(b.o)),v=hancurTelur(b.telur);if(!v)return;cat.kena++;g.st.kena++;g.runtun++;pesan(kata(`Telur pecah, ${D} m. +${v} kitin. Sisa ${telur.utuh().length}.`,`Egg burst, ${D} m. +${v} chitin. ${telur.utuh().length} left.`),3);if(misi?.fase==='intai')nanti(.35,()=>misi?.bangun());simpan()}
function majuTelur(dt){if(!telur.ada)return;for(const e of telur.maju(dt,!!misi&&misi.mulai&&misi.fase!=='menang'&&!akhirT)){const p=telur.tengah(e),D=p.distanceTo(mata),n=H8.menetas(TELUR.pelari,e.x,e.z);g.st.menetas++;percik(p,16,.4,0xff6a3a,1.8,.8);nanti(D/B.SUARA,()=>S.dari(geser(p),S.tetas));
  pesan(n?kata(`Telur menetas! ${n} Pelari keluar (${telur.menetas} dari ${TELUR.gagal}).`,`An egg hatched! ${n} Runners crawled out (${telur.menetas} of ${TELUR.gagal}).`):kata(`Telur menetas! (${telur.menetas} dari ${TELUR.gagal})`,`An egg hatched! (${telur.menetas} of ${TELUR.gagal})`),3.5)}
 if(misi&&!akhirT&&telur.gagal()){if(sin8)selesaiSinema();g.st.oleh='telur';akhirT={t:2,menang:false}}}
const palingMatang=()=>telur.utuh().sort((a,b)=>a.sisaWaktu-b.sisaWaktu);
// ---------- misi 8: kargo ----------
function kunyah(r){if(misi.fase==='menang')return;const D=hypot(kargo.x-mata.x,kargo.z-mata.z);if(g.t-(g.tKargo??-99)>9)pesan(kata('Kargo digerogoti! Tembak yang bertanda biru.','The cargo is being gnawed! Shoot the ones marked blue.'),3.5);g.tKargo=g.t;
 debu(r.pos.x+sin(r.hadap)*1.6,r.pos.y+1,r.pos.z+cos(r.hadap)*1.6,2,.2,0xffd9a0,1.6);nanti(D/B.SUARA,()=>S.dari(geser(kargo),S.kunyah));kargo.gigit(r.jenis);g.st.kargo=kargo.persen();
 if(kargo.sisa<=0){if(sin8)selesaiSinema();g.st.oleh='kargo';S.kargoHancur();percik({x:kargo.x,y:kargo.y+1.5,z:kargo.z},34,1.1,0xffa040,2,.9);debu(kargo.x,kargo.y+1,kargo.z,20,1.4,0x5a4038,1.4);pesan(kata('Kargo hancur!','The cargo is destroyed!'),3);akhirT={t:2,menang:false}}}
let hKargoLama='';
function hudKargo(){if(misi&&telur.ada){const e=$('hKargo'),h=`t|${telur.hancur}|${telur.menetas}`;e.hidden=false;if(h===hKargoLama)return;hKargoLama=h;e.style.setProperty('--k',telur.hancur/telur.daftar.length*100+'%');e.classList.toggle('tipis',telur.menetas>=TELUR.gagal-1);e.children[0].textContent=kata(`Telur hancur ${telur.hancur} dari ${telur.daftar.length}`,`Eggs destroyed ${telur.hancur} of ${telur.daftar.length}`);e.children[2].textContent=telur.menetas?kata(`${telur.menetas} menetas, gagal di ${TELUR.gagal}`,`${telur.menetas} hatched, fail at ${TELUR.gagal}`):'';return}const on=!!misi&&kargo.ada;$('hKargo').hidden=!on;if(!on)return;const v=Math.ceil(kargo.persen()),n=H8.hidup().filter(r=>r.menggigit).length,h=v+'|'+n;if(h===hKargoLama)return;hKargoLama=h;const e=$('hKargo');e.style.setProperty('--k',v+'%');e.classList.toggle('tipis',v<30);e.children[0].textContent=kata(`Kargo ${v}%`,`Cargo ${v}%`);e.children[2].textContent=n?kata(`${n} kecoa menggerogoti`,`${n} roach${n>1?'es':''} gnawing`):''}
// kantong asam pecah: Pelari dekat roboh, Perisai roboh bila sangat dekat, selain itu pincang. Peludah lain ikut meledak.
function ledakan(r){const p=r.pusat(new THREE.Vector3());p.y+=.6;asam.ledak(p);nanti(p.distanceTo(mata)/B.SUARA,()=>S.ledakAsam(p.distanceTo(mata)));let n=0,k=0;
 for(const e of telur.utuh())if(hypot(e.x-p.x,e.z-p.z)<=LEDAK)hancurTelur(e);
 for(const q of H8.hidup()){if(q===r)continue;const d=hypot(q.pos.x-p.x,q.udara?q.pos.y-p.y:0,q.pos.z-p.z);if(d>LEDAK)continue;if(q.jenis==='ratu'){const t=hantamRatu(q,kata('Ledakan asam','Acid blast'));nanti(1,()=>pesan(t,4));continue}if(q.jenis==='perisai'&&d>9){q.luka=true;continue}const v=Math.round(q.j.nilai*/* 2B */faktorKitin(misi));n++;k+=v;g.kitin+=v;cat.bunuh++;g.st.bunuh++;g.st.ledak++;q.mati(q.pos.x>p.x?1:-1);if(q.kantong){q.kantong.visible=false;nanti(.18,()=>ledakan(q))}}
 if(n)nanti(.9,()=>pesan(kata(`Ledakan asam merobohkan ${n} kecoa lain. +${k} kitin`,`The acid blast killed ${n} more roaches. +${k} chitin`),3.5))}
const LEDAK=14;
function meleset(b){if(b.kena||b.lapor)return;b.lapor=true;g.runtun=0;g.st.meleset++;const s=b.tuju;if(!s?.hidup)return;pesan(kata('Meleset.','Missed.'),2.5)}
function tumbuk(b,x,y,z){const d=hypot(x-mata.x,z-mata.z);debu(x,y+.08,z,9,.2+d*.0003,0xa8946c,1.5);nanti(d/B.SUARA,()=>S.tanah(d));if(!b.kena){if(misi?.fase==='intai')misi.bangun();meleset(b)}b.mati=true}
function majuPeluru(dt){for(let i=terbang.length;i--;){const b=terbang[i];b.t+=dt;
/* 2B */ barang.peluru(b);
  if(b.kena){ // sudah tembus: lanjut lurus dengan sisa tenaga
   const v=b.v*.55,l=v*dt;b.p.addScaledVector(b.arah,l);b.tempuh+=l;b.lewat=(b.lewat||0)+l;if(b.luar&&!b.luar.sudah&&b.lewat>=b.luar.tebal){const u=b.luar;u.sudah=true;u.titik.copy(u.lokal).applyMatrix4(b.kena.tulang.matrixWorld);atur.darah?darah.keluar(b.kena.rusa,b.kena.tulang,u.titik,b.arah,u.kuat):bintang(u.titik,b.arah)}if(b.p.y<tinggi(b.p.x,b.p.z))tumbuk(b,b.p.x,b.p.y,b.p.z);else if(b.lewat>60)b.mati=true}
  else{b.tempuh+=b.kilat?1e5:b.v*dt;if(b.h)b.akhir.copy(b.h.lokal).applyMatrix4(b.h.tulang.matrixWorld);const L=b.asal.distanceTo(b.akhir);b.arah.copy(b.akhir).sub(b.asal).normalize();
   if(b.tempuh>=L){b.tempuh=L;b.p.copy(b.akhir);if(b.h){b.h.titik.copy(b.akhir);if(b.h.rusa.hidup)kenaRusa(b,b.h);else b.mati=true}else if(b.telur){kenaTelur(b);b.mati=true}else if(L<2490)tumbuk(b,b.p.x,b.p.y,b.p.z);else{meleset(b);b.mati=true}}else b.p.copy(b.asal).addScaledVector(b.arah,b.tempuh)}
  if(b.mati){terbang.splice(i,1)}}
 if(g.gema){const d=(g.t-g.gema.t)*B.SUARA;if(H8.hidup().some(r=>r.jarak()<d)){misi?.bangun();g.gema=null}else if(d>1500)g.gema=null}}

// pengganti darah: debu dan bintang
const tBintang=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d');k.fillStyle='#fff';k.beginPath();for(let i=0;i<10;i++){const r=i%2?12:30,a=i*PI/5-PI/2;k.lineTo(32+cos(a)*r,32+sin(a)*r)}k.fill();return new THREE.CanvasTexture(c)})();
function bintang(p,d){debu(p.x,p.y,p.z,8,.09,0xf2e6cc,1);const n=partikel.length;debu(p.x,p.y,p.z,34,.055,0xffffff,1);for(let i=n;i<partikel.length;i++){const q=partikel[i],l=1+random()*4,s=()=>(random()-.5)*2.6;q.s.material.map=tBintang;q.s.material.color.set([0xffc21a,0xff7a2a,0x3fc4ff,0xfff06a][i%4]);q.s.material.rotation=random()*6;q.terang=1;q.vx=d.x*l+s();q.vy=d.y*l+1+random()*2;q.vz=d.z*l+s()}}

/* ---------- Kamera peluru ---------- */
const mPeluru=new THREE.Group();{const P=[[0,0],[.0034,0],[.00396,.004],[.00396,.0165],[.0037,.021],[.0029,.0262],[.0017,.030],[.0006,.0322],[0,.0325]].map(a=>new THREE.Vector2(...a));const ge=new THREE.LatheGeometry(P,28);ge.translate(0,-.016,0);ge.rotateX(PI/2);
 const m=new THREE.Mesh(ge,new THREE.MeshStandardMaterial({color:0xc07a45,metalness:1,roughness:.24}));m.castShadow=true;mPeluru.add(m);const gr=new THREE.Mesh(new THREE.TorusGeometry(.00398,.00018,6,28),new THREE.MeshStandardMaterial({color:0x5a3318,metalness:1,roughness:.5}));gr.position.z=-.004;mPeluru.add(gr);
 for(let i=0;i<4;i++){const a=i*PI/2,q=new THREE.Mesh(new THREE.BoxGeometry(.0011,.0003,.011),gr.material);q.position.set(cos(a)*.00392,sin(a)*.00392,-.006);q.rotation.z=a+PI/2;q.rotation.y=.1;mPeluru.add(q)}
 const kerucut=new THREE.ConeGeometry(.03,.5,28,1,true);kerucut.rotateX(PI/2);kerucut.translate(0,0,-.232);const w=kerucut.attributes.position,c=[];for(let i=0;i<w.count;i++){const k=clamp((w.getZ(i)+.48)/.5,0,1);c.push(k,k,k)}kerucut.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
 const jejak=new THREE.Mesh(kerucut,new THREE.MeshBasicMaterial({color:0xdfeaf2,vertexColors:true,transparent:true,opacity:.03,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,depthWrite:false,fog:false}));mPeluru.userData={jejak};mPeluru.add(jejak);mPeluru.visible=false;scene.add(mPeluru)}
function mulaiSinema(b){sin8={b,nyata:0,fase:'ikut',sisi:random()<.5?-1:1,laju:0,kam:new THREE.Vector3(),liat:new THREE.Vector3(),k:0,rusa:null};document.body.classList.add('sinema');S.desing(.25)}
// urutan: ikut peluru > masuk tubuh (tembus pandang) > semburan keluar, sangat lambat > rusa roboh
function lajuSinema(dt){const s=sin8,b=s.b;s.nyata+=dt;s.rusa=b.h.rusa;s.dram=(s.dram||0)*exp(-dt*(s.fase==='semprot'?.7:2));
 if(s.fase==='akhir'){s.tA+=dt;if(!s.roboh&&s.tA>.75){s.roboh=true;S.roboh();s.getar=.35}if(s.tA>2.2)selesaiSinema();return lerp(.3,1,ss(.2,1.5,s.tA))}
 if(s.fase==='semprot'){s.tS+=dt;if(s.tS>1.25){s.fase='akhir';s.tA=0}return lerp(.012,.3,ss(.25,1.25,s.tS))}
 if(b.mati&&!b.kena||s.nyata>12){selesaiSinema();return 1}
 s.d=b.kena?0:b.p.distanceTo(b.akhir);
 if(atur.darah&&!s.rusa.tembusPandang&&s.d<2.4&&!b.luar?.sudah){s.rusa.hantu(true);S.desing(.4,260)}
 if(b.kena&&!s.masuk){s.masuk=true;s.getar=.5;s.dram=.5;S.klik(0,500,.5);if(atur.darah)s.rusa.organKena(b.kena.zona)}
 if(b.luar?.sudah){s.fase='semprot';s.tS=0;s.getar=1;s.dram=atur.darah?1.5:.2;s.rusa.hantu(false);atur.darah?S.hantam(b.kena.zona==='kepala'):S.klik(0,1400,.5);s.keluar=b.luar.titik.clone();s.arah=b.arah.clone();const c=$('cap');c.innerHTML='';const j=document.createElement('b');j.textContent=b.mati8?(b.kena.zona==='kepala'?'Headshot':atur.darah?ZONA[b.kena.zona]:kata('Kena','Hit')):atur.darah?kata('Terluka','Wounded'):kata('Kena, masih lari','Hit, still running');const k=document.createElement('span');k.textContent=`${b.D} m`+(b.nilai?kata(` · +${b.nilai} kitin`,` · +${b.nilai} chitin`):'');c.append(j,k);nantiNyata(1050,()=>sin8===s&&c.classList.add('on'));return .012}
 const L=s.jauhAwal??=min(1100,s.d),jelajah=max(70,L/1.4);let v=b.kena?.62:clamp((s.d-.1)*3.4,.9,jelajah);v=min(v,7*exp(s.nyata*4.5));return clamp(v/max(60,b.v*(b.kena?.55:1)),1e-4,1)}
const nantiNyata=(ms,f)=>setTimeout(f,ms);
function kameraSinema(dt){const s=sin8,b=s.b,a=s.arah||b.arah,kn=new THREE.Vector3().crossVectors(a,NAIK).normalize();
 if(s.fase==='ikut'){s.k+=((1-ss(2,26,s.d??99))-s.k)*(1-exp(-dt*5));const k=s.k,mb=lerp(.34,.75,k),ms=lerp(.075,2.05,k)*s.sisi,mu=lerp(.055,.25,k);s.kam.copy(b.p).addScaledVector(a,-mb).addScaledVector(kn,ms);s.kam.y+=mu;s.liat.copy(b.p).addScaledVector(a,lerp(.25,.15,k));
  mPeluru.position.copy(b.p);mPeluru.lookAt(tw.copy(b.p).add(a));mPeluru.rotateZ(s.nyata*22);mPeluru.scale.setScalar(lerp(1.5,3.6,k));mPeluru.userData.jejak.visible=b.v>360&&!b.kena}
 else if(s.fase==='semprot'){const m=1-exp(-dt*3.2);tw.copy(s.keluar).addScaledVector(a,1.15).addScaledVector(kn,(s.rusa.jenis==='ratu'?5.6:2.7)*s.sisi);tw.y+=.4;s.kam.lerp(tw,m);tw.copy(s.keluar).addScaledVector(a,.3);s.liat.lerp(tw,1-exp(-dt*9));mPeluru.position.copy(b.p);mPeluru.lookAt(tw.copy(b.p).add(a))}
 else{s.rusa.pusat(tw);tw.y-=.4;const q=tv.copy(s.kam).sub(tw);q.y=0;const l=q.length()||1;s.kam.addScaledVector(q,(3.9*(s.rusa.jenis==='ratu'?2.2:1)-l)/l*(1-exp(-dt*1.6))).addScaledVector(kn.crossVectors(q.normalize(),NAIK),dt*.35);s.kam.y+=(max(tw.y+.45,tinggi(s.kam.x,s.kam.z)+.35)-s.kam.y)*(1-exp(-dt*1.8));s.liat.lerp(tw,1-exp(-dt*3))}
 mPeluru.visible=s.fase==='ikut'||s.fase==='semprot'&&!b.mati;s.kam.y=max(s.kam.y,tinggi(s.kam.x,s.kam.z)+.14);
 s.getar=(s.getar||0)*exp(-dt*4.5);const e=s.getar*.045,t=s.nyata;cam.fov=lerp(46,40,s.k)-s.getar*5;cam.near=.02;cam.position.copy(s.kam);cam.position.x+=sin(t*71)*e;cam.position.y+=sin(t*83+1)*e;cam.position.z+=sin(t*67+2)*e;cam.lookAt(s.liat);cam.rotateZ(sin(t*59)*e*.5);
 $('sinInfo').textContent=s.fase==='ikut'?`${fmt(b.tempuh,0)} m   ·   ${fmt(b.v*(b.kena?.55:1),0)} m/s`:''}
function selesaiSinema(){if(!sin8)return;g.sinT=performance.now();sin8.rusa?.tembusPandang&&sin8.rusa.hantu(false);sin8=null;mPeluru.visible=false;document.body.classList.remove('sinema');$('cap').classList.remove('on');nanti(.2,otomatis);petunjuk()}
function lewati(){const b=sin8.b;selesaiSinema();for(let i=0;i<900&&terbang.includes(b)&&!b.kena;i++)langkahMain(.01)}

/* ---------- Tampilan ---------- */
function petunjuk(){let p='';if(pos.jalan){$('petunjuk').textContent='';return}if(!g.teropong)p=dekatnya()<40?'':kata('Klik kanan untuk membidik lewat teropong','Right-click to aim through the scope');else if(!g.tembakan)p=kata('Letakkan titik merah di sasaran, lalu klik kiri','Put the red dot on the target, then left-click');if(g.aksi||sin8)p='';$('petunjuk').textContent=p}
function hud(){
 let j='',te;let s=g.teropong?dekat(.02):null;if(s&&buta(s))s=null;if(s){const D=jarakKe(s);j=`${s.j.nama}${s.jenis==='ratu'?kata(', incar ',', aim for the ')+TAHAP[s.tahap].nama.toLowerCase():s.incar?kata(', mengincar kargo',', after the cargo'):''} · ${fmt(D,0)} m`}else if(g.teropong&&(te=telur.sinar(mata,arahBidik,1500))){j=kata('Telur','Egg')+(misi?.mulai?kata(`, menetas ${Math.ceil(te.e.sisaWaktu)} dtk`,`, hatches in ${Math.ceil(te.e.sisaWaktu)} s`):'')+` · ${fmt(te.jarak,0)} m`}else if(g.teropong){const D=min(kenaTanah(mata,arahBidik,1500),kenaBatu(mata,arahBidik,1500));if(D<1500)j=`${fmt(D,0)} m`}$('jarak').textContent=j;
 $('hPeluru').textContent=`${g.peluru} / ${sen().magasin}`+(g.siap?'':' · bolt');$('hZoom').textContent=g.teropong?fmt(g.zoom,0)+'×':'';$('hKitin').textContent=angka(g.kitin)+kata(' kitin',' chitin');$('hKitin').style.color=performance.now()-g.denyut<1500?'#d6f24a':'';
 document.querySelectorAll('#hNyawa i').forEach((e,i)=>e.className=i<g.nyawa?'':'habis');
 const m=misi;if(m){const L=LEVEL[m.n],n=H8.hidup().length;$('hMisi').textContent=L.waktu?(m.mulai?kata(`Kapal tiba ${floor(m.sisaWaktu/60)}:${String(floor(m.sisaWaktu%60)).padStart(2,'0')}`,`Ship arrives ${floor(m.sisaWaktu/60)}:${String(floor(m.sisaWaktu%60)).padStart(2,'0')}`):L.nama):(L.pulang?kata(`Pos ${g.garis+1} dari ${PULANG.garis.length} · `,`Post ${g.garis+1} of ${PULANG.garis.length} · `):'')+kata(`Serbuan ${max(1,m.ke)} dari ${m.total}`,`Wave ${max(1,m.ke)} of ${m.total}`);$('hSisa').textContent=m.fase==='mundur'?kata(`Tekan S untuk mundur, ${n} musuh tersisa`,`Press S to fall back, ${n} enemies left`):m.fase==='jalan'?kata('Lari ke pos berikutnya','Running to the next post'):m.fase==='intai'?kata('Mereka belum tahu posisimu','They do not know where you are'):m.fase==='jeda'?kata('Napas sebentar, isi peluru','Catch your breath, reload'):telur.ada&&!n&&m.ke>=m.total?kata(`Habisi sisa ${telur.utuh().length} telur`,`Finish the last ${telur.utuh().length} eggs`):kata(`${n} musuh tersisa`,`${n} enemies left`)}
 hudPos();hudKargo();hudKepung();
 $('napas').firstChild.style.width=g.napas*100+'%';if(performance.now()>pesanT)$('pesan').textContent=''}
// peringatan asam dan keadaan ketiga pos (mulai level 4)
const tombolPos=()=>[pos.i>0&&'Q',pos.i<2&&'T'].filter(Boolean).join(kata(' atau ',' or '));
function arahKe(p){let a=g.yaw-Math.atan2(-(p.x-mata.x),-(p.z-mata.z));a=Math.atan2(sin(a),cos(a));return abs(a)>2.4?kata('belakang','rear'):abs(a)<.3?kata('depan','front'):kata(`${abs(a)<.9?'depan ':''}${a>0?'kanan':'kiri'}`,`${abs(a)<.9?'front ':''}${a>0?'right':'left'}`)}
const arahSisi=r=>{const a=sudut(r.pos);return abs(a)<.035?kata('di depan','straight ahead'):a<0?kata('di kiri','to your left'):kata('di kanan','to your right')};
function hudPos(){const on=adaPos();$('hPos').hidden=!on;let w='',k='';if(on){const kini=pos.jalan?pos.jalan.ke:pos.i,a=asam.ancaman(kini),L=H8.hidup(),r=L.find(r=>r.isi>0&&r.jenis==='peludah')||L.find(r=>r.isi>0),q8=L.find(r=>r.jenis==='ratu'),diGenang=!pos.jalan&&asam.genangan(pos.i)>0,tk=L.filter(r=>r.tukik).sort((a,b)=>a.sisaTukik()-b.sisaTukik())[0],lc=L.find(r=>r.udara&&r.keadaan==='maju'&&['siap','luncur','naik'].includes(r.u.fase));
  if(a){k='gawat';w=pos.jalan?kata(`Asam menuju pos ${POS[kini].nama}: ${fmt(a.sisa)} dtk`,`Acid heading for the ${POS[kini].nama} post: ${fmt(a.sisa)} s`):kata(`Asam dari ${arahKe(a.asal)}: ${fmt(a.sisa)} dtk. Tekan ${tombolPos()} untuk pindah!`,`Acid from the ${arahKe(a.asal)}: ${fmt(a.sisa)} s. Press ${tombolPos()} to move!`)}
  else if(diGenang){k='gawat';w=kata(`Kamu berdiri di asam! Tekan ${tombolPos()} untuk pindah`,`You are standing in acid! Press ${tombolPos()} to move`)}
  else if(tk){k='terbang';const T8=tk.sisaTukik(),aman=hypot(tk.u.tx-(pos.jalan?POS[kini].x:mata.x),tk.u.tz-(pos.jalan?POS[kini].z:mata.z))>=TERBANG.kena;w=aman?kata(`Penerbang menukik ke pos ${posDekat(tk.u.tx)}. Kamu lolos`,`Flyer diving on the ${posDekat(tk.u.tx)} post. You got away`):kata(`Penerbang menukik dari ${arahKe(tk.pos)}: ${fmt(T8)} dtk. Tekan ${tombolPos()}!`,`Flyer diving from the ${arahKe(tk.pos)}: ${fmt(T8)} s. Press ${tombolPos()}!`)}
  else if(misi.fase==='mundur'){k='bos';const d=Math.ceil(PULANG.batas-misi.t);w=kata(`Mundur ke pos ${keBerikut()}! Tekan S (otomatis ${d} dtk)`,`Fall back to post ${keBerikut()}! Press S (automatic in ${d} s)`)}
  else if(terkepung()&&L.some(r=>!r.udara&&r.keadaan==='maju'&&r.jarak()<KEPUNG.dekat&&abs(sudut(r.pos))>PI*.6)){k='bos';w=kata('Ada yang di belakangmu! Tekan S untuk balik badan','Something is behind you! Press S to turn around')}
  else if(q8&&q8.jarak()<45&&!(q8.mundur>0)){k='bos';w=kata(`Ratu hampir sampai, ${fmt(q8.jarak(),0)} m. ${TAHAP[q8.tahap].incar}`,`The Queen is almost here, ${fmt(q8.jarak(),0)} m. ${TAHAP[q8.tahap].incar}`)}
  else if(r?.jenis==='pemanggil'&&berpindah()){k='bos';const a=sudut(r.pos);w=kata(`Pemanggil memanggil dari ${abs(a)<.035?'arah depan':a<0?'sebelah kiri':'sebelah kanan'}. Cari dan tembak!`,`A Caller is calling, ${abs(a)<.035?'straight ahead':a<0?'to your left':'to your right'}. Find it and shoot!`)}
  else if(r?.jenis==='pemanggil'){k='bos';w=kata(`Pemanggil memanggil kawanan dari ${arahKe(r.pos)}, ${fmt(r.jarak(),0)} m. Tembak sekarang!`,`A Caller is calling the swarm from the ${arahKe(r.pos)}, ${fmt(r.jarak(),0)} m. Shoot it now!`)}
  else if(L.some(r=>r.lari)&&berpindah()){const p=L.find(r=>r.lari);w=kata(`Pemanggil lari ke persembunyian baru, ${arahSisi(p)}!`,`A Caller is running to a new hiding place, ${arahSisi(p)}!`)}
  else if(L.length&&misi.fase!=='intai'&&L.every(r=>r.jenis==='pemanggil')&&L.some(samar)){const p=L.find(r=>terlihat(r.pos.x,r.pos.z));w=kata(`Tersisa Pemanggil. Cari di sekitar batu, atau tunggu panggilannya${p||pos.jalan?'':`. Tertutup dari pos ini, tekan ${tombolPos()}`}`,`Only a Caller left. Search around the rocks, or wait for its call${p||pos.jalan?'':`. Hidden from this post, press ${tombolPos()}`}`)}
  else if(L.length&&misi.fase!=='intai'&&L.every(r=>r.jenis==='pemanggil')){const p=L.find(r=>terlihat(r.pos.x,r.pos.z))||L[0];w=kata(`Tersisa Pemanggil di ${arahKe(p.pos)}, ${fmt(p.jarak(),0)} m${terlihat(p.pos.x,p.pos.z)||pos.jalan?'':`. Tertutup dari pos ini, tekan ${tombolPos()}`}`,`Only a Caller left, ${arahKe(p.pos)}, ${fmt(p.jarak(),0)} m${terlihat(p.pos.x,p.pos.z)||pos.jalan?'':`. Hidden from this post, press ${tombolPos()}`}`)}
  else if(telur.ada&&misi.mulai&&palingMatang()[0]?.sisaWaktu<=8){k='bos';const e=palingMatang()[0],p=telur.tengah(e);w=kata(`Telur menetas ${Math.ceil(e.sisaWaktu)} dtk lagi, ${arahSisi({pos:p})}, ${fmt(p.distanceTo(mata),0)} m`,`An egg hatches in ${Math.ceil(e.sisaWaktu)} s, ${arahSisi({pos:p})}, ${fmt(p.distanceTo(mata),0)} m`)}
  else if(lc)w=lc.u.fase==='siap'?kata(`Penerbang membuka sayap di tebing, arah ${arahKe(lc.pos)}, ${fmt(lc.jarak(),0)} m`,`A Flyer is spreading its wings on the cliff, ${arahKe(lc.pos)}, ${fmt(lc.jarak(),0)} m`):lc.u.fase==='naik'?kata(`Penerbang menanjak lagi, arah ${arahKe(lc.pos)}, ${fmt(lc.jarak(),0)} m. Ia akan kembali`,`The Flyer is climbing, ${arahKe(lc.pos)}, ${fmt(lc.jarak(),0)} m. It will be back`):kata(`Penerbang meluncur di atas, arah ${arahKe(lc.pos)}, ${fmt(lc.jarak(),0)} m. Incar pangkal sayapnya`,`Flyer gliding overhead, ${arahKe(lc.pos)}, ${fmt(lc.jarak(),0)} m. Aim for the wing base`);
  else if(r?.jenis==='ratu')w=kata(`Ratu bersiap menyembur dari ${arahKe(r.pos)}, ${fmt(r.jarak(),0)} m`,`The Queen is about to spit from the ${arahKe(r.pos)}, ${fmt(r.jarak(),0)} m`);
  else if(r)w=kata(`Peludah bersiap menyembur dari ${arahKe(r.pos)}, ${fmt(r.jarak(),0)} m`,`A Spitter is about to spit from the ${arahKe(r.pos)}, ${fmt(r.jarak(),0)} m`);
  const h=(pos.i>0?'<kbd>Q</kbd>':'')+POS.map((q,i)=>{const s=asam.genangan(i),t=asam.ancaman(i);return`<span class="${i===pos.i&&!pos.jalan||pos.jalan?.ke===i?'sini':''} ${s||t?'asam':''}">${q.nama}${t?' !':s?` ${Math.ceil(s)}`:''}</span>`}).join('')+(pos.i<2?'<kbd>T</kbd>':'')+`<small>${pos.jalan?kata('Pindah pos…','Moving…'):pos.diam>=sen().betah?kata('Mereka hafal pos ini. Pindah!','They know this post. Move!'):pos.siap>0?kata('Mengatur napas','Catching breath'):kata('Pindah pos','Change post')}</small>`;if(h!==hPosLama)$('hPos').innerHTML=hPosLama=h}
 $('awas').textContent=w;$('awas').className='hud '+k;$('tepiAsam').style.opacity=k==='gawat'?.75:0;hudBos()}
const posDekat=x=>POS.reduce((a,b)=>abs(b.x-x)<abs(a.x-x)?b:a).nama;
let hPosLama='',hBosLama='';
// bilah nyawa Ratu: tiga ruas tahap, yang terbuka diberi nama terang
function hudBos(){const r=misi&&H8.hidup().find(r=>r.jenis==='ratu'),h=r?`<div><b>${r.j.nama}</b> <span>${fmt(r.jarak(),0)} m</span></div><ol>${TAHAP.map((t,i)=>`<li class="${i===r.tahap?'kini':i<r.tahap?'habis':''}"><span>${Array.from({length:r.maks[i]},(_,k)=>`<i class="${k<r.sisa[i]?'':'habis'}"></i>`).join('')}</span>${t.nama}</li>`).join('')}</ol>`:'';if(h===hBosLama)return;$('hBos').innerHTML=hBosLama=h;$('hBos').hidden=!r;document.body.classList.toggle('bos',!!r)}
// kargo: nama dan jarak di atas berkas suarnya, atau di tepi layar bila di luar pandangan
function tandaKargo(){tv.set(kargo.x,kargo.y+11,kargo.z);const D=hypot(kargo.x-mata.x,kargo.z-mata.z);tw.copy(tv).project(cam);const blk=tw.z>1;let x=(tw.x*.5+.5)*W,y=clamp((-tw.y*.5+.5)*H,190,H-90);const luar=blk||x<60||x>W-60;if(luar){x=(blk?tw.x>0:x<W/2)?60:W-60;y=H*.42}ctx.font='700 14px Saira,Arial';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#270e08';ctx.fillStyle=kargo.sisa<KARGO.tahan*.3?'#ff8a6a':'#8fdcff';const t=(luar?x<W/2?'◀ ':'':'')+kata('Kargo','Cargo')+` ${fmt(D,0)} m`+(luar&&x>W/2?' ▶':'');ctx.strokeText(t,x,y);ctx.fillText(t,x,y)}
// telur: tanda lonjong di atasnya; yang hampir menetas memakai hitungan detik, di luar pandangan pakai panah
function tandaTelur(){ctx.font='700 14px Saira,Arial';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#270e08';palingMatang().forEach((e,i)=>{const gawat=e.sisaWaktu<=TELUR.genting,D=hypot(e.x-mata.x,e.z-mata.z);telur.tengah(e,tv).y+=TELUR.tinggi+.3;tw.copy(tv).project(cam);const blk=tw.z>1;let x=(tw.x*.5+.5)*W,y=(-tw.y*.5+.5)*H;const t=misi.mulai&&(gawat||!i)?`${Math.ceil(e.sisaWaktu)} ${kata('dtk','s')}`:'';ctx.fillStyle=gawat?(g.t%.5<.25?'#fff':'#ff6a3a'):'#ffe08a';
 if(!blk&&x>10&&x<W-10){y=clamp(y,90,H-90);ctx.beginPath();ctx.ellipse(x,y-7,4,6,0,0,7);ctx.stroke();ctx.fill();if(t){ctx.strokeText(t,x,y-18);ctx.fillText(t,x,y-18)}}
 else if(gawat&&!i){const ki=blk?tw.x>0:x<W/2;x=ki?60:W-60;y=H*.34;const s=(ki?'◀ ':'')+kata('Telur','Egg')+` ${fmt(D,0)} m`+(ki?'':' ▶');ctx.strokeText(s,x,y);ctx.fillText(s,x,y);ctx.strokeText(t,x,y+18);ctx.fillText(t,x,y+18)}})}
// penanda musuh: segitiga di atas kepala (belah ketupat biru: mengincar kargo), atau panah di tepi layar bila di luar pandangan
function penanda(){ctx.clearRect(0,0,W,H);const dkt=dekatnya();tanda='x';if(!g.main||sin8)return;if(kargo.ada)tandaKargo();if(telur.ada&&misi)tandaTelur();for(const r of H8.hidup()){if(samar(r)||buta(r)||gelap&&r.jarak()>MALAM.tanda&&!r.merah)continue;const D=r.jarak(),ancam=r.keadaan==='maju';r.pusat(tv);tv.y+=r.atap;tw.copy(tv).project(cam);const blk=tw.z>1;let x=(tw.x*.5+.5)*W,y=(-tw.y*.5+.5)*H;const wr=r.incar&&D>=60?(r.menggigit&&g.t%.5<.2?'#fff':'#5fd0ff'):r.tukik?(g.t%.3<.15?'#fff':'#ff3b1f'):D<60?'#ff3b1f':r.sayap?'#ffb84a':r.kantong?'#d6f24a':r.jenis==='pemanggil'?(r.isi>0&&g.t%.4<.2?'#fff':'#ff6a4a'):r.jenis==='ratu'?'#ffd23a':ancam?'#ffd9a8':'#fff';
  ctx.fillStyle=wr;ctx.strokeStyle='#270e08';ctx.lineWidth=2;ctx.font='600 14px Saira,Arial';ctx.textAlign='center';if(r.udara&&!blk&&x>10&&x<W-10&&y<140){ // di atas layar atau tertutup spanduk: panah ke atas
   const px=H/2/tan(cam.fov*PI/360)/D;y=max(W<1200?192:172,y+(r.atap+2.4)*px+24);const u=r.tukik?18:12;ctx.beginPath();ctx.moveTo(x,y-u);ctx.lineTo(x-u,y+u*.5);ctx.lineTo(x+u,y+u*.5);ctx.closePath();ctx.stroke();ctx.fill();const t=`${fmt(D,0)} m`;ctx.strokeText(t,x,y+u+14);ctx.fillText(t,x,y+u+14)}
  else if(!blk&&x>10&&x<W-10){y=clamp(y,90,H-90);ctx.beginPath();if(r.incar){ctx.moveTo(x,y);ctx.lineTo(x-7,y-8);ctx.lineTo(x,y-16);ctx.lineTo(x+7,y-8)}else{ctx.moveTo(x,y);ctx.lineTo(x-6,y-10);ctx.lineTo(x+6,y-10)}ctx.closePath();ctx.stroke();ctx.fill();if(!r.incar&&D<120||r.incar&&D<60||r.isi>0||r.jenis==='ratu'||r.udara||D<=dkt+.1||dkt===Infinity&&r===H8.hidup()[0]){const t=`${fmt(D,0)} m`;ctx.strokeText(t,x,y-15);ctx.fillText(t,x,y-15)}}
  else if(ancam&&(D<200||r.isi>0||r.jenis==='ratu'||r.udara)){const ki=blk?tw.x>0:x<W/2;x=ki?26:W-26;y=H*.5;const k=ki?-1:1,u=D<60?18:12;ctx.beginPath();ctx.moveTo(x+k*u,y);ctx.lineTo(x-k*u*.5,y-u);ctx.lineTo(x-k*u*.5,y+u);ctx.closePath();ctx.stroke();ctx.fill();ctx.fillText(`${fmt(D,0)} m`,x,y+u+20)}}
 if(!g.teropong){ctx.fillStyle='#ff2a1a';ctx.strokeStyle='#0008';ctx.beginPath();ctx.arc(W/2,H/2,2.6,0,7);ctx.stroke();ctx.fill()}}
function garisBidik(){const on=g.main&&g.teropong&&g.ads>.95&&!sin8,k=on?`${W}|${H}|${g.zoom}`:'';if(on&&k===tanda)return;tanda=k;ctx.clearRect(0,0,W,H);if(!on){penanda();return}
 const mil=H/2/tan(fovCam()/2)*MIL,cx=W/2,cy=H/2,r=H*.46;ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.clip();ctx.strokeStyle=ctx.fillStyle='#0b0a08';
 const L=(a,b,c,d,w=1.3)=>{ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(cx+a,cy+b);ctx.lineTo(cx+c,cy+d);ctx.stroke()},n=floor(r/mil),st=mil*.5>7?.5:1,c=max(7,.3*mil);
 L(-r,0,-c,0);L(c,0,r,0);L(0,-r,0,-c);L(0,c,0,r);
 ctx.font=`600 ${clamp(mil*.42,11,17)}px Arial`;ctx.textBaseline='middle';for(let i=st;i<=n;i+=st){const u=i%1?4:8,p=i*mil;L(-p,-u,-p,u);L(p,-u,p,u);L(-u,p,u,p);L(-u,-p,u,-p);if(i%(mil<13?5:2)===0){ctx.textAlign='left';ctx.fillText(i,cx+12,cy+p);ctx.textAlign='center';ctx.fillText(i,cx+p,cy+20);ctx.fillText(i,cx-p,cy+20)}}
 const m=min(n,10);[[-m,0,-r/mil,0],[m,0,r/mil,0]].forEach(a=>L(...a.map(v=>v*mil),5));ctx.fillStyle='#ff2a1a';ctx.shadowColor='#ff2a1a';ctx.shadowBlur=6;ctx.beginPath();ctx.arc(cx,cy,2.4,0,7);ctx.fill();ctx.restore()}
const LV=()=>clamp(Math.trunc(+cat.pilih)||0,0,LEVEL.length-1);
function beranda(){prestasi.beranda();const n=LV(),L=LEVEL[n],b=k=>cat.bintang[k]||[];$('bKitin').textContent=angka(cat.kitin)+kata(' kitin',' chitin');$('mNama').textContent=kata(`Misi ${n+1}: ${L.nama}`,`Mission ${n+1}: ${L.nama}`);$('mAjar').textContent=L.ajar;$('mBaru').textContent=L.baru;$('mBintang').innerHTML=[kata('Selesaikan misi','Complete the mission'),L.pos?kata('Tidak pernah terluka','Never get hurt'):kata('Tidak pernah tergigit','Never get bitten'),L.bintang[0]].map((t,i)=>`<li class="${b(n)[i]?'ok':''}">${t}</li>`).join('');
/* 2B */ toko.beranda();
 peta({level:LEVEL,pilih:n,buka:cat.buka,bintang:cat.bintang});
 $('catat').textContent=cat.tembak?(cat.bintang[LEVEL.length-1]?.[0]?kata('Nara-4 aman. ','Nara-4 is safe. '):'')+prestasi.pangkat()+'. '+kata(`${angka(cat.bunuh)} kecoa dibasmi, ${angka(cat.hs)} headshot, terjauh ${cat.jauh} m, akurasi ${Math.round(cat.kena/cat.tembak*100)}%`,`${angka(cat.bunuh)} roaches killed, ${angka(cat.hs)} headshots, longest ${cat.jauh} m, accuracy ${Math.round(cat.kena/cat.tembak*100)}%`):kata('Belum ada catatan. Tembakan pertamamu menunggu.','No records yet. Your first shot awaits.');
 $('animasi').checked=atur.animasi;$('darah').checked=atur.darah!==false}
const pamer=()=>{pakaiWilayah(wilayahLevel());rupaWilayah();H8.pamer(LV()===14?['pelari','ratu','perisai','penerbang','peludah']:LV()===13?['pelari','perisai','pelari','peludah','penerbang']:LV()===12?['penerbang','pelari','perisai','pelari','penerbang']:LV()===11?['pelari','pelari','pelari','peludah','pelari']:LV()===10?['pelari','pelari','perisai','peludah','pemanggil']:LV()===9?['perisai','ratu','pelari','peludah','penerbang']:LV()===8?['pelari','perisai','pelari','pemanggil','penerbang']:LV()===7?['perisai','pelari','peludah','pelari','penerbang']:LV()===6?['pemanggil','pelari','pelari','perisai','penerbang']:LV()===5?['penerbang','pelari','pelari','perisai','penerbang']:LV()===4?['pemanggil','ratu','pelari','perisai','pelari']:LV()===3?['peludah','pelari','pelari','perisai','peludah']:LV()?['perisai','pelari','pelari','pelari','perisai']:['pelari','pelari','pelari','pelari'],!!LEVEL[LV()].merah)};
const layar=n=>{for(const i of['rumah','jeda','hasil','tanya','tamat'])$(i).hidden=i!==n;$('menu').hidden=!n;document.body.classList.toggle('main',!n);document.body.classList.toggle('rumah',n==='rumah')};

const namaBintang=n=>[kata('Selesaikan misi','Complete the mission'),LEVEL[n].pos?kata('Tidak pernah terluka','Never get hurt'):kata('Tidak pernah tergigit','Never get bitten'),LEVEL[n].bintang[0]];
/* 2B */let barang,buku;const peta=buatPeta(),toko=buatToko({cat,potret:potretSenapan,hampir:()=>prestasi.hampir(),simpan,layar,beranda,bintang:()=>{for(let n=0;n<=cat.buka;n++){const i=namaBintang(n).findIndex((_,k)=>!cat.bintang[n]?.[k]);if(i>=0)return kata('Bintang berikutnya, misi ','Next star, mission ')+`${n+1}: ${namaBintang(n)[i]}`}return''}});
const prestasi=buatPrestasi({cat,simpan,layar,beranda,bunyi:S.prestasi});
buku=buatBuku({cat,level:LEVEL,simpan,layar,beranda,potret:potretMusuh});
buatRiwayat({layar,beranda,lama:cat.tembak>0});
/* ---------- Masukan ---------- */
const kunci=()=>{try{const p=kanvas.requestPointerLock();p?.catch?.(()=>{})}catch{}};
const adaPos=()=>!!misi&&!!LEVEL[misi.n].pos;
function bersihPos(){g.garis=0;pos.garis(0);pos.taruh(1);pos.minta=0;asam.hapus();asam.pindah()}
function siapkan(dari=0){selesaiSinema();pakaiWilayah(wilayahLevel());rupaWilayah();g.pandang=BADAI.pandangKencang;bersihPos();pos.hias.visible=!!LEVEL[LV()].pos;pos.jalur.visible=!!LEVEL[LV()].pulang;if(LEVEL[LV()].pulang){g.garis=floor(dari/PULANG.tiap);pos.garis(PULANG.garis[g.garis]);pos.taruh(1);asam.pindah()}batuSembunyi(LEVEL[LV()].serbuan.some(s=>s.m));kargo.taruh(!!LEVEL[LV()].kargo);kargo.siap(dari);telur.taruh(!!LEVEL[LV()].telur);hKargoLama='';g.dengar=null;g.tKargo=null;$('dengar').className='hud';terbang=[];antre=[];darah.hapus();H8.hapus();H8.setKecepatan(.75);for(const r of H8.daftar)delete r.dibuku;pasangSenapan();akhirT=null;g.nyawaMaks=3+efek(cat,'nyawa');$('hNyawa').innerHTML='<i></i>'.repeat(g.nyawaMaks);g.runtuh=false;Object.assign(g,{nyawa:g.nyawaMaks,peluru:sen().magasin,siap:true,aksi:null,kitin:0,runtun:0,tembakan:0,tMacet:0,bunuhLama:0,yaw:0,pitch:-.005,teropong:false,gema:null,goyang:0,sinT:-1e9,st:{tembak:0,kena:0,hs:0,bunuh:0,perut:0,pantul:0,meleset:0,gigit:0,berani:0,kosong:0,asam:0,genang:0,samping:0,ledak:0,salah:0,panggil:0,terpanggil:0,pemanggil:0,hidupP:0,jatuh:0,tukik:0,hindar:0,rayap:0,lariP:0,jauhB:0,suar:0,belakang:0,mundur:0,tinggal:0,kepungan:0,telur:0,menetas:0,kargo:kargo.persen()}});acakAngin();
/* 2B */ barang.siap();prestasi.mulai();
 misi=buatMisi(LV(),{ajak:ajakMundur,mundur,tiba:()=>!pos.jalan,lahir:(s,t,sisi)=>{kargo.catat();H8.lahir(s,t,sisi,!!LEVEL[LV()].merah)},bangun:H8.bangun,sisa:()=>H8.hidup().length,telur:()=>telur.utuh().length,sembunyi:()=>H8.hidup().every(r=>r.jenis==='pemanggil'),nyawa:()=>g.nyawa,betah:()=>{if(pos.diam<sen().betah)return 0;pos.diam=0;g.st.samping++;return random()<.5?-1:1},kabar:(n,sisi)=>{S.serbuan();if(LEVEL[LV()].serbuan[n-1]?.r){S.ratu();pesan(LEVEL[LV()].merah?kata('Ratu Merah datang! Pecahkan telur yang menyala di punggungnya.','The Red Queen is coming! Burst the glowing eggs on her back.'):LEVEL[LV()].tebing?kata('Ratu tebing menempel di dinding ngarai! Pecahkan telur yang menyala di punggungnya.','The Cliff Queen is on the canyon wall! Burst the glowing eggs on her back.'):kata('Ratu muda datang! Pecahkan telur yang menyala di punggungnya.','The Young Queen is coming! Burst the glowing eggs on her back.'),7)}else pesan(sisi?kata(`Kamu terlalu lama di satu pos. Serbuan ${n} memutar dari ${sisi<0?'kiri':'kanan'}!`,`Too long in one post. Wave ${n} is flanking from the ${sisi<0?'left':'right'}!`):n>1?kata(`Serbuan ${n} datang!`,`Wave ${n} incoming!`):kata('Mereka tahu kamu di sini!','They know you are here!'),sisi?5:3)}},dari);pesan(dari?kata('Dari serbuan terakhir. Kamu bisa.','From the last wave. You can do this.'):LEVEL[LV()].ajar,7);cat.main++;simpan()}
function mulai(lanjut,dari=0){if(!lanjut&&atur.darah==null){layar('tanya');return}S.mulai();S.setAngin(angin.v);layar(null);if(!lanjut)siapkan(dari);g.main=true;petunjuk();kunci()}
function lepasKunci(){g.main=false;tombol={};g.tahan=false;$('petunjuk').textContent='';$('luka').style.opacity=$('tepiAsam').style.opacity=0;if(document.pointerLockElement)document.exitPointerLock()}
function jeda(){lepasKunci();layar('jeda');$('jedaTeks').textContent=kata(`${LEVEL[misi.n].nama}. ${g.kitin} kitin di misi ini.`,`${LEVEL[misi.n].nama}. ${g.kitin} chitin this mission.`)}
function pulang(){lepasKunci();if(misi&&$('hasil').hidden){cat.kitin+=floor(g.kitin/2);simpan()}selesaiSinema();terbang=[];antre=[];misi=null;akhirT=null;darah.hapus();bersihPos();barang.siap();pos.hias.visible=false;batuSembunyi(false);kargo.taruh(false);telur.taruh(false);rupaWilayah();pamer();beranda();layar('rumah')}
/* ---------- Pindah pos dan asam ---------- */
const bahaya=i=>asam.genangan(i)>2.4||!!asam.ancaman(i);
function pindah(s){if(!adaPos()||sin8||pos.jalan||akhirT)return;const ke=pos.tujuan(s,bahaya);if(ke<0){pesan(kata(`Tidak ada pos lagi di ${s<0?'kiri':'kanan'}.`,`No more posts on the ${s<0?'left':'right'}.`),2);return}
 if(pos.siap>0&&!asam.genangan(pos.i)){pos.minta=s;return} // masih mengatur napas: berangkat begitu siap
 pos.minta=0;pos.mulai(ke);g.teropong=false;S.langkahLari();petunjuk()}
function majuPos(dt){if(pos.maju(dt)){petunjuk();if(!g.siap&&!g.aksi)otomatis()}if(pos.minta&&pos.siap<=0&&!pos.jalan)pindah(pos.minta);asam.maju(dt);
 if(!pos.jalan&&asam.genangan(pos.i)>0){pos.rendam+=dt;if(pos.rendam>2){pos.rendam=-2;gigit(null,'genang')}}}
// Peludah mulai mengisi: boleh kalau pertempuran masih berjalan
function siaga(){if(!g.main||akhirT||!adaPos())return false;S.siapSembur();return true}
function ludah(r){S.sembur();asam.luncur((r.kantong||r.kpl).getWorldPosition(new THREE.Vector3()),pos.jalan?pos.jalan.ke:pos.i,5.4)}
function jatuh(i,p){const d=hypot(p.x-mata.x,p.z-mata.z);S.asamJatuh(d<RADIUS);if(d<RADIUS&&pos.rendam<-.5)return;if(d<RADIUS){pos.rendam=-1.5;gigit(null,'asam')}else if(g.main)pesan(kata(`Asam meleset. Pos ${POS[i].nama} tergenang 10 detik.`,`The acid missed. ${POS[i].nama} post is flooded for 10 seconds.`),3)}
function gigit(r,asam8){if(!g.main||akhirT||!misi)return;if(sin8)selesaiSinema();g.nyawa-=r?.jenis==='ratu'?min(GIGIT_RATU,g.nyawa):1;g.st.gigit++;g.st.oleh=asam8||r.jenis;if(r?.asal&&r.asal!=='depan')g.st.kepungan++;if(r?.sayap&&!r.udara)g.st.rayap++;if(asam8)g.st[asam8]++;else if(!g.peluru||g.aksi?.n==='isi')g.st.kosong++;g.goyang=1;g.runtun=0;S.gigit();if(g.nyawa===1)S.detak();pesan(g.nyawa>0?asam8?asam8==='asam'?kata('Kena asam! Genangannya masih membakar, pindah pos.','Acid hit you! The pool still burns, change post.'):kata('Genangan asam membakarmu! Pindah pos.','The acid pool is burning you! Change post.'):r.jenis==='ratu'?kata('Ratu menghantam pos! Dua nyawa hilang. Ia mundur, habisi sekarang.','The Queen smashed your post! Two lives lost. She is backing off, finish her now.'):r.udara?kata('Penerbang menyambarmu! Ia naik lagi, tembak sekarang.','The Flyer struck you! It is climbing, shoot now.'):kata(`Digigit ${r.j.nama}! Ia mundur sebentar, tembak sekarang.`,`Bitten by a ${r.j.nama}! It is backing off, shoot now.`):'',3);if(g.nyawa<=0)akhirT={t:1.1,menang:false}}
// satu sebab dan satu saran, dipilih dari apa yang benar-benar terjadi
function sebab(){const s=g.st,a=s.tembak?s.kena/s.tembak:0;if(s.oleh==='telur')return kata(`${TELUR.gagal} telur menetas, jadi misi gagal. Dahulukan telur yang merah dan berdenyut, hitungannya tampil di atasnya. Pindah pos kalau telurnya tertutup.`,`${TELUR.gagal} eggs hatched, so the mission failed. Shoot the red, pulsing eggs first: the countdown shows above them. Change post if an egg is hidden.`);if(s.oleh==='kargo')return kata('Kargo habis digerogoti, jadi misi gagal walau posmu bertahan. Tembak yang bertanda biru sebelum sampai ke kargo, dan dahulukan Perisai karena gigitannya paling merusak.','The roaches gnawed the cargo to pieces, so the mission failed even though your post held. Shoot the ones marked blue before they reach the cargo, Shieldbacks first: their bite does the most damage.');const hd=Math.round(s.hidupP);if(s.kepungan&&(s.oleh==='pelari'||s.oleh==='perisai'))return kata(`${s.kepungan} gigitan datang dari tebing. Lihat hitungan empat arah di kiri atas, tekan S untuk balik badan, dan habisi mereka saat masih merayap di batu.`,`${s.kepungan} bites came from the cliffs. Watch the four-way count at the top left, press S to turn around, and kill them while they are still crawling on the rock.`);if(s.oleh==='ratu'){const q=H8.daftar.find(r=>r.jenis==='ratu');return kata(`${q.merah?'Ratu Merah':'Ratu muda'} sampai ke posmu dengan ${q.tahap===0?`${q.sisa[0]} telur tersisa`:q.tahap===1?'perut yang belum hancur':'kepala yang belum hancur'}. ${s.salah>=4?`${s.salah} tembakan memantul: incar hanya bagian yang menyala.`:'Tembak bagian yang menyala sejak ia masih jauh: telur, perut, lalu kepala.'}`,`The ${q.merah?'Red':'Young'} Queen reached your post with ${q.tahap===0?`${q.sisa[0]} eggs left`:q.tahap===1?'her belly still intact':'her head still intact'}. ${s.salah>=4?`${s.salah} shots bounced off: aim only at the glowing part.`:'Shoot the glowing part while she is still far away: eggs, belly, then head.'}`)}if(s.oleh==='penerbang')return s.rayap?kata('Penerbang yang jatuh merayap sampai ke posmu. Sayapnya putus tidak berarti ia mati: tembak sekali lagi sebelum ia dekat.','A downed Flyer crawled to your post. A broken wing does not mean it is dead: shoot it once more before it gets close.'):s.hindar?kata(`Penerbang menukik ${s.tukik} kali dan menyambarmu. Kamu sudah bisa menghindar: tekan Q atau T setiap kali peringatan merah muncul.`,`Flyers dived ${s.tukik} times and got you. You already know how to dodge: press Q or T every time the red warning appears.`):kata('Penerbang menukik ke posmu dari atas. Begitu peringatan merah muncul, tekan Q atau T supaya tukikannya meleset, lalu tembak saat ia naik.','A Flyer dived on your post from above. When the red warning appears, press Q or T to make it miss, then shoot as it climbs.');if(s.oleh==='genang')return kata(`Kamu bertahan di pos yang tergenang asam. Genangan membakar selama 10 detik: segera tekan Q atau T ke pos yang tidak hijau.`,'You stayed in a post flooded with acid. The pool burns for 10 seconds: quickly press Q or T to reach a post that is not green.');if(s.oleh==='asam')return kata(`Semburan asam mengenaimu ${s.asam} kali. Asam butuh sekitar 5 detik untuk sampai: begitu peringatan hijau muncul, tekan Q atau T. Atau tembak kantong di punggung Peludah lebih dulu.`,`Acid hit you ${s.asam} times. It takes about 5 seconds to land: when the green warning appears, press Q or T. Or shoot the sac on the Spitter’s back first.`);if(s.panggil&&s.terpanggil)return kata(`Pemanggil hidup ${hd} detik dan mendatangkan ${s.terpanggil} Pelari. Incar dia lebih dulu.`,`The Caller lived for ${hd} seconds and brought in ${s.terpanggil} Runners. Take it out first.`);if(s.samping&&s.gigit)return kata(`Kamu ${s.samping} kali terlalu lama menembak dari satu pos, jadi serbuan memutar dari samping. Pindah pos sebelum ${sen().betah} tembakan.`,`You fired too long from one post ${s.samping} times, so the wave came around the side. Move before ${sen().betah} shots.`);if(s.pantul>=3)return kata(`Pelurumu memantul ${s.pantul} kali dari pelat Perisai. Tembak kepalanya, atau tunggu ia berdiri dan incar perutnya.`,`Your bullets bounced off Shieldback plates ${s.pantul} times. Shoot the head, or wait until it stands up and hit the belly.`);if(s.salah>=4)return kata(`${s.salah} tembakan memantul dari kulit Ratu. Incar hanya bagian yang menyala: telur, perut, lalu kepala.`,`${s.salah} shots bounced off the Queen’s hide. Aim only at the glowing part: eggs, belly, then head.`);if(s.kosong)return kata('Kamu digigit saat magasin kosong atau sedang mengisi. Isi peluru di sela serbuan dengan R.','You were bitten with an empty magazine or while reloading. Reload with R between waves.');if(s.tembak<4)return kata('Kamu jarang menembak. Mulai saat mereka masih jauh.','You rarely fired. Start while they are still far away.');if(a<.4)return kata(`Hanya ${Math.round(a*100)}% tembakan kena. Tahan napas dengan Shift dan tembak saat titik merah menempel di badannya.`,`Only ${Math.round(a*100)}% of your shots hit. Hold your breath with Shift and fire when the red dot is on the body.`);return kata('Yang terdekat dibiarkan terlalu lama. Dahulukan musuh yang jaraknya di bawah 100 m.','You left the nearest one alone too long. Prioritise enemies closer than 100 m.')}
function selesai(menang){const n=misi.n,L=LEVEL[n],s=g.st,sampelLama=jatah(cat),dari=L.telur?0:max(0,misi.ke-1);let dapat=g.kitin;const lama=cat.bintang[n]||[];if(menang){dapat+=HADIAH(n);cat.bintang[n]=[true,lama[1]||!s.gigit,lama[2]||!!L.bintang[1](s)];cat.buka=max(cat.buka,min(n+1,LEVEL.length-1));cat.pilih=min(n+1,LEVEL.length-1)}else dapat=Math.floor(dapat/2);cat.kitin+=dapat;simpan();lepasKunci();selesaiSinema();menang?S.menang():S.kalah();
prestasi.selesai(menang,s,g.runtun,g.nyawa);
/* 2B */ toko.selesai(n,menang);
 $('hasil').className='kotak '+(menang?'menang':'kalah');$('hJudul').textContent=menang?kata(`${L.nama} selesai`,`${L.nama} complete`):s.oleh==='kargo'?kata('Kargo hancur','Cargo destroyed'):s.oleh==='telur'?kata('Telur menetas','The eggs hatched'):kata('Pos direbut','Post overrun');$('hTeks').textContent=menang?kata(`${L.telur?`${s.telur} telur, `:''}${s.bunuh} musuh, ${s.hs} headshot, akurasi ${s.tembak?Math.round(s.kena/s.tembak*100):0}%.`,`${L.telur?`${s.telur} eggs, `:''}${s.bunuh} kills, ${s.hs} headshots, accuracy ${s.tembak?Math.round(s.kena/s.tembak*100):0}%.`):sebab();$('hDapat').textContent=menang?kata(`+${dapat} kitin, termasuk ${HADIAH(n)} bonus misi`,`+${dapat} chitin, including a ${HADIAH(n)} mission bonus`):s.oleh==='kargo'?kata(`+${dapat} kitin. Separuhnya hilang bersama kargo.`,`+${dapat} chitin. Half was lost with the cargo.`):kata(`+${dapat} kitin. Separuhnya hilang bersama pos ini.`,`+${dapat} chitin. Half was lost with this post.`);
 $('hBintang').innerHTML=menang?[kata('Misi selesai','Mission complete'),L.pos?kata('Tidak terluka','Not hurt'):kata('Tidak tergigit','Not bitten'),L.bintang[0]].map((t,i)=>`<li class="${[true,!s.gigit,!!L.bintang[1](s)][i]?'ok':''}">${t}</li>`).join(''):'';const akhir=n===LEVEL.length-1;$('hUtama').textContent=menang?(akhir?kata('Lihat akhir cerita','See the ending'):kata(`Misi ${n+2}: ${LEVEL[n+1].nama}`,`Mission ${n+2}: ${LEVEL[n+1].nama}`)):dari?kata(`Ulang dari serbuan ${dari+1}`,`Retry from wave ${dari+1}`):kata('Ulang','Retry');g.lanjut=()=>{if(menang&&akhir){tamat();return}if(menang&&!akhir)cat.pilih=n+1;misi=null;mulai(false,menang?0:dari)};$('hKet').textContent=(menang&&L.tutup||'')+(menang&&jatah(cat)>sampelLama?kata(' Kamu mendapat 1 Sampel Ratu: pilih peningkatan di Gudang.',' You got 1 Queen Sample: choose an upgrade in the Armory.'):'');layar('hasil');$('hUtama').focus()}
function tamat(){const n=LEVEL.reduce((a,_,i)=>a+[0,1,2].filter(k=>cat.bintang[i]?.[k]).length,0);
 $('tmCatat').innerHTML=[[kata('Kecoa dibasmi','Roaches killed'),angka(cat.bunuh)],['Headshot',angka(cat.hs)],[kata('Tembakan terjauh','Longest hit'),cat.jauh+' m'],[kata('Akurasi','Accuracy'),(cat.tembak?Math.round(cat.kena/cat.tembak*100):0)+'%'],[kata('Bintang','Stars'),`${n} / ${LEVEL.length*3}`],[kata('Pangkat','Rank'),prestasi.pangkat()]].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
 layar('tamat');$('tm-pulang').focus()}
$('tm-pulang').onclick=pulang;$('mulai').onclick=()=>mulai(false);$('lanjut').onclick=()=>mulai(true);$('ulangi').onclick=()=>mulai(false);$('hUtama').onclick=()=>g.lanjut();for(const i of['pulang1','pulang2'])$(i).onclick=pulang;
$('t-ya').onclick=()=>{pilihDarah(true);mulai(false)};$('t-tidak').onclick=()=>{pilihDarah(false);mulai(false)};
$('daftar').onclick=e=>{const b=e.target.closest('[data-lv]');if(!b||b.disabled||!H8)return;cat.pilih=+b.dataset.lv;simpan();beranda();pamer();$('lv-'+cat.pilih).focus()};
function pilihDarah(on){atur.darah=on;if(!on&&darah){darah.hapus();for(const r of H8.daftar){darah.bersihLuka(r);r.berdarah=false}}simpan();beranda()}
$('darah').onchange=e=>pilihDarah(e.target.checked);$('animasi').onchange=e=>{atur.animasi=e.target.checked;simpan()};
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&g.main)jeda()});
addEventListener('blur',()=>{if(g.main)jeda()});
addEventListener('mousemove',e=>{if(!g.main||sin8)return;const k=(g.teropong?fovCam():cam.fov*PI/180)/H*(g.teropong?.75:1);const by=adaPos()?2.4:1.25;g.yaw=terkepung()?putar(g.yaw-e.movementX*k):clamp(g.yaw-e.movementX*k,-by,by);g.pitch=clamp(g.pitch-e.movementY*k,-.4,wil?1.1:.3)});
addEventListener('mousedown',e=>{if(!g.main)return;if(!document.pointerLockElement)kunci();if(e.button===0)tembak();if(e.button===2&&!sin8&&!pos.jalan&&g.aksi?.n!=='isi'){g.teropong=!g.teropong;petunjuk()}});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('wheel',e=>{if(g.main&&g.teropong&&!sin8)g.zoom=clamp(g.zoom-Math.sign(e.deltaY),.../* 2B */barang.zoom())},{passive:true});
addEventListener('keydown',e=>{if(!g.main)return;const k=e.code;if(k==='Space'||k.startsWith('Shift'))e.preventDefault();if(e.repeat)return;tombol[k]=.35;if(k==='Space')sin8?lewati():bolt();if(k==='KeyR')isi();if((k==='KeyS'||k==='ArrowDown')&&!sin8){if(terkepung())balik();else misi?.mundur()}if(k==='KeyQ'||k==='ArrowLeft')pindah(-1);if(k==='KeyT'||k==='ArrowRight')pindah(1);
 if(k==='KeyV'){atur.animasi=!atur.animasi;simpan();pesan(kata(`Animasi peluru ${atur.animasi?'nyala':'mati'}.`,`Bullet camera ${atur.animasi?'on':'off'}.`))}
 petunjuk()});
addEventListener('keyup',e=>{delete tombol[e.code]});


/* ---------- Lingkar utama ---------- */
let habis=false,turun=0;
function animasi(dt){ // bolt, isi, hentakan
 let buka=0,tarik=0;const a=g.aksi;if(a){a.t+=pos.jalan?0:dt*(a.k||1);const u=a.t;
  if(a.n==='bolt'){buka=ss(0,.16,u)-ss(.62,.78,u);tarik=ss(.17,.36,u)-ss(.42,.62,u);if(u>.34&&!a.ej){a.ej=1;selongsong()}}
  else{buka=ss(0,.18,u)-ss(3.2,3.4,u);tarik=ss(.2,.42,u)-ss(2.98,3.2,u);const i=floor((u-.62)/.42),f=(u-.62)/.42-i;pelurup.visible=i>=0&&i<5;if(pelurup.visible)pelurup.position.set(pelurup.userData.p.x+.01,.16-.105*ss(0,.8,f),0)}
  if(u>=a.d){if(a.n==='isi'){g.peluru=sen().magasin;pelurup.visible=false;if(a.balik)g.teropong=true}g.siap=true;g.aksi=null;petunjuk()}}
 bA.rotation.x=-buka*PI/2*.95;bA.position.x=bA.userData.x-tarik*.1;bB.position.x=bB.userData.x-tarik*.1;
 bP.position.x=-.56415-(kilat.intensity>1?.004:0);
 const lain=bentuk[sen().id];if(lain){const u=a?.n==='isi'?a.t:0;lain.bolt.position.set(-tarik*.07,buka*.008,0);lain.mag.position.y=-(ss(.1,.6,u)-ss(2.5,3.1,u))*.2}
 g.kickV-=(g.kick*90+g.kickV*13)*dt;g.kick+=g.kickV*dt;kilat.intensity*=exp(-dt*40);
 g.ads=clamp(g.ads+(g.teropong?dt:-dt)*4.5,0,1);const e=ss(0,1,g.ads);alat.position.lerpVectors(HIP,ADS,e);alat.position.z+=g.kick*1.5;turun=lerp(turun,pos.jalan?1:0,1-exp(-dt*9));alat.position.y-=turun*.16;alat.rotation.set(g.kick*1.6+(a?.n==='isi'?.0:0)-turun*.5,(1-e)*.05,buka*.03);alat.visible=!sin8&&!!misi&&!(g.teropong&&g.ads>.95)}
let wadah=[];const geoS=new THREE.CylinderGeometry(.0058,.0062,.054,12),matS=new THREE.MeshStandardMaterial({color:0xb8893c,metalness:1,roughness:.3});
function selongsong(){const m=new THREE.Mesh(geoS,matS);m.position.set(.1,-.09,-.28).applyMatrix4(cam.matrixWorld);m.rotation.set(PI/2,0,0);scene.add(m);wadah.push({m,vx:1.3+random()*.4,vy:1.3,vz:.3,t:0})}
let tAngin=0;
function dunia(dt){const t=g.t;majuBadai(dt);if(angin.alun&&(tAngin-=dt)<=0){tAngin=.25;const a=anginDi(20,t);S.setAngin(hypot(a.x,a.z))}if(wil)debuAngin.maju(dt,anginDi(40,t));uWaktu.value=t;const w=anginDi(20,t);uAngin.value.set(w.x,w.z);
 for(const b of bendera){const a=anginDi(b.d,t),v=hypot(a.x,a.z),turun=clamp(v*2.237*4,3,82)*PI/180;b.p.rotation.y=Math.atan2(-a.z,a.x); // sudut bendera (derajat) / 4 = mph
  const p=b.g.attributes.position,q=b.asli,c=sin(turun),s=cos(turun);for(let i=0;i<p.count;i++){const x=q[i*3],y=q[i*3+1];p.setXYZ(i,x*c-y*0,y*(.45+.55*c)-x*s,sin(x*5-t*(3+v))*.09*x*min(1.2,.3+v*.15))}p.needsUpdate=true}
 for(let i=partikel.length;i--;){const p=partikel[i];p.t+=dt;const k=p.t/p.l;if(k>=1){scene.remove(p.s);p.s.material.dispose();partikel.splice(i,1);continue}p.vx=lerp(p.vx,w.x,dt*2);p.vz=lerp(p.vz,w.z,dt*2);p.vy*=1-dt*1.5;p.s.position.x+=p.vx*dt;p.s.position.y+=p.vy*dt;p.s.position.z+=p.vz*dt;p.s.scale.setScalar(p.uk*(1+k*5));p.s.material.opacity=(p.terang||.45)*(1-k)}
 for(let i=wadah.length;i--;){const s=wadah[i];s.t+=dt;s.vy-=9.8*dt;s.m.position.x+=s.vx*dt;s.m.position.y+=s.vy*dt;s.m.position.z+=s.vz*dt;s.m.rotation.x+=dt*14;s.m.rotation.z+=dt*9;const h=tinggi(s.m.position.x,s.m.position.z)+.006;if(s.m.position.y<h){s.m.position.y=h;s.vx=s.vz=0;s.vy=0;s.m.rotation.set(0,1,PI/2)}if(s.t>20){scene.remove(s.m);wadah.splice(i,1)}}}
function gambar(dtN=0){const sc=!sin8&&g.teropong&&g.ads>.95,f=sc?fovCam()*180/PI:lerp(55,34,ss(0,1,g.ads));goyang(gy);
 if(sin8)kameraSinema(dtN);else{cam.fov=f;cam.near=sc?1.5:.03;cam.position.copy(mata);const G=g.goyang*.05;cam.rotation.set(g.pitch+gy.y+g.kick*(sc?.55:.9)+sin(g.t*47)*G,g.yaw+gy.x+g.kick*g.kickX*4+sin(g.t*39+1)*G,sin(g.t*31)*G*.8);if(!g.main&&!misi){cam.rotation.set(-.035+sin(performance.now()/4200)*.008,-.02+sin(performance.now()/6100)*.03,0);cam.position.y+=.85}}
 cam.updateProjectionMatrix();cam.updateMatrixWorld();if(!sin8)cam.getWorldDirection(arahBidik);malam.maju(performance.now()/1000,cam,H);
 if(sin8){const p=cam.position;fokusBayangan(p.x,p.y,p.z,(sin8.k>.3||sin8.fase==='akhir')&&sin8.b.h.rusa.jenis!=='ratu'?6:14)}
 else if(sc){const s=dekat(),D=s?jarakKe(s):300;if(s)fokusBayangan(s.pos.x,s.pos.y+.8,s.pos.z,max(9,D*.05));else fokusBayangan(mata.x+arahBidik.x*D,mata.y+arahBidik.y*D,mata.z+arahBidik.z*D,18)}else fokusBayangan(mata.x+sin(-g.yaw)*13,mata.y-.3,mata.z-cos(g.yaw)*13,20);
 const u=post.uniforms;u.scope.value=sc?1:0;u.waktu.value=g.t;u.angin.value=anginDi(200,g.t).x*.6;u.zoom.value=g.zoom;u.dram.value=sin8?sin8.dram||0:0;scene.environmentIntensity=RUPA[rupa()].lingkungan+(sin8?.55*(sin8.k||0):0);u.geser.value.set(gy.x*90,gy.y*90-g.kick*6);
 R.setRenderTarget(rt);R.render(scene,cam);R.setRenderTarget(null);R.render(pScene,pCam);garisBidik()}
function langkahMain(dn){const dt=sin8?dn*lajuSinema(dn):dn;g.t+=dt;g.tahan=!!(tombol.ShiftLeft||tombol.ShiftRight)&&!habis&&g.main;g.napas=clamp(g.napas+(g.tahan?-dt/(efek(cat,'napas')||6):dt/4),0,1);if(g.napas<=0)habis=true;if(habis&&g.napas>.4)habis=false;
 g.goyang*=exp(-dt*1.1);$('luka').style.opacity=clamp(g.goyang*.9+(g.nyawa===1?.28:0),0,1);if(misi&&!akhirT){misi.maju(dt);if(misi.fase==='menang'&&!sin8&&!terbang.length)akhirT={t:1.4,menang:true}}if(akhirT&&!sin8&&(akhirT.t-=dn)<=0){const m=akhirT.menang;akhirT=null;selesai(m);return}
/* 2B */ if(misi)barang.maju(dt);if(misi&&!akhirT)prestasi.main(g.st,g.runtun);
 animasi(dt);majuPos(dt);H8.maju(dt);if(misi)for(const r of H8.daftar)if(r.jenis==='pemanggil'&&r.ada){if(!r.dicatat&&r.hidup){r.dicatat=true;g.st.pemanggil++}g.st.hidupP=max(g.st.hidupP,r.panggilan?r.tHidup:0);if(!r.hidup&&r.lari){r.lari=false;g.st.lariP++}}kargo.maju(dt);majuTelur(dt);majuMerah();majuKepung(dt);majuDengar(dt);darah.maju(dt);for(const r of H8.daftar)if(r.berdarah){if(!r.ada||!r.luka||!r.hidup)r.berdarah=false;else if(atur.darah&&random()<dt*7)darah.jejak(r.pos.x,r.pos.z)}majuPeluru(dt);if(misi)catatBuku();for(let i=antre.length;i--;)if(antre[i]&&antre[i].t<=g.t)antre.splice(i,1)[0].f();dunia(dt)}
let dulu=0,hs2=0;
function putaran(n){const dt=min(.05,(n-dulu)/1000||0);dulu=n;prestasi.kabar(dt,!!sin8);if(g.main&&misi)langkahMain(dt);else if(!misi){alat.visible=false;g.t+=dt;H8.maju(dt);if(wil)debuAngin.maju(dt,anginDi(40,g.t))}gambar(g.main?dt:0);if(g.main&&n-hs2>90){hs2=n;hud()}
 if(g.main&&!document.hidden)aturSkala(dt);requestAnimationFrame(putaran)}
// Turun bertahap saat gambar melambat, naik lagi hanya bila lama lancar. Kenaikan yang langsung gagal membuat percobaan berikutnya makin jarang.
const SKALA={turun:44,naik:56,langkah:.93,jendela:.8,sabar:5,dasar:.6,dasarTeropong:.68};let fr=0,ft=0,lancar=0,sabar=SKALA.sabar,sejakNaik=99;
function aturSkala(dt){fr++;ft+=dt;sejakNaik+=dt;const bawah=g.teropong||sin8?SKALA.dasarTeropong:SKALA.dasar;if(ft<SKALA.jendela)return;const f=fr/ft,lama=skala;fr=ft=0;
 if(f<SKALA.turun){lancar=0;if(skala>bawah){if(sejakNaik<4)sabar=min(60,sabar*2);skala=max(bawah,skala*(f<32?SKALA.langkah**2:SKALA.langkah))}}
 else if(f>SKALA.naik){lancar+=SKALA.jendela;if(lancar>=sabar&&skala<1){skala=min(1,skala/SKALA.langkah);lancar=0;sejakNaik=0}}else lancar=0;
 if(skala<bawah)skala=bawah;if(skala!==lama)ukurRt()}

/* ---------- Mulai ---------- */
(async()=>{try{
 ukur();mata.set(0,tinggi(0,0)+.42,0);
 const[langit,rif,semak,batu]=await Promise.all([new RGBELoader(man).loadAsync(A+'qwantani_late_afternoon_puresky/qwantani_late_afternoon_puresky.hdr'),muat('bolt_action_rifle_7_62'),muat('shrub_03'),muat('rock_07')]);
 // matahari diambil dari piksel paling terang di HDRI
 langit.mapping=THREE.EquirectangularReflectionMapping;{const{data,width:w,height:h}=langit.image;let m=-1,mi=0;for(let i=0;i<w*h;i++){const v=THREE.DataUtils.fromHalfFloat(data[i*4+1]);if(v>m){m=v;mi=i}}
  const u=(mi%w+.5)/w,v=1-(floor(mi/w)+.5)/h,el=(v-.5)*PI,az=(u-.5)*2*PI,ingin=2.35; // dari belakang kiri penembak; three: u = atan2(z,x)/2pi+.5
  arahSurya.set(cos(el)*cos(ingin),sin(el),cos(el)*sin(ingin));const asli=az,baru=Math.atan2(arahSurya.z,arahSurya.x);const rot=asli-baru;scene.backgroundRotation.y=rot;scene.environmentRotation.y=rot;g.surya={el,m,rot}}
 scene.environment=langit;suryaWil.push(arahSurya.clone(),new THREE.Vector3(.45,.68,.58).normalize(),new THREE.Vector3(-.4,.75,.5).normalize());langitWil.push(...RUPA.map(buatLangit));rupaWilayah();
 const karung=siapSenapan(rif);buatBendera();const tanam=medan();hiasan(tanam,semak,batu);debuAngin=buatDebuAngin(scene,tinggi);isiWil[1].push(debuAngin.o);darah=buatDarah({scene,tinggi,kabut:debu});darah.jenis(true);pos=buatPos({scene,tinggi,mata,bahan:karung});asam=buatAsam({scene,tinggi,debu,pos:POS,kam:mata,jatuh});kargo=buatKargo({scene,tinggi,batuan,pos:POS,terlihat,ngarai});H8=buatMusuh({kargo,sembunyiD:()=>LEVEL[LV()].sembunyi,tebing:()=>!!LEVEL[LV()].tebing,pindah:()=>LEVEL[LV()].pindah,ngarai,wilayah:()=>wil,posKini:()=>POS[pos.jalan?pos.jalan.ke:pos.i],lihatTitik,scene,mata,pos:POS,siaga,ludah,peristiwa,tinggi,terlihat,batuan,gigit,debu,bersihLuka:darah.bersihLuka});
  malam=buatMalam({scene,tinggi:ngarai.tinggi,ngarai,H8});telur=buatTelur({scene,tinggi,ngarai,batuan,pos:POS,terlihat});
/* 2B */ barang=buatBarang({scene,tinggi,batuan,cat,g,atur,S,darah,simpan,pesan,H8,debu:(x,y,z,n,uk,w,naik,terang)=>{const a=partikel.length;debu(x,y,z,n,uk,w,naik);if(terang)for(let i=a;i<partikel.length;i++)partikel[i].terang=terang},nilai:r=>Math.round(r.j.nilai*faktorKitin(misi)),sibuk:()=>!!pos.jalan,hantamRatu,pecah:r=>{r.kantong.visible=false;nanti(.18,()=>ledakan(r))},mata:()=>mata,arah:()=>arahBidik,misi:()=>misi,sinema:()=>sin8,akhir:()=>akhirT,jarakTanah:()=>kenaTanah(mata,arahBidik,400)});
 pesan('');beranda();pamer();layar('rumah');$('muat').hidden=true;$('mulai').disabled=false;
 requestAnimationFrame(putaran);window.__siap=true}catch(e){console.error(e);$('mAjar').textContent=kata('Game gagal dimuat: ','The game failed to load: ')+(e.message||e)+kata('. Pastikan WebGL2 aktif, lalu muat ulang halaman.','. Make sure WebGL2 is enabled, then reload the page.')}})();
window.__g={RATU_MERAH,tamat,PULANG,KEPUNG,balik,telur:()=>telur,TELUR,malam:()=>malam,MALAM,buku:()=>buku,bentuk,potretSenapan,potretMusuh,BADAI,kargo:()=>kargo,KARGO,wil:()=>wil,isiWil,ngarai,lihatMusuh,lihatTitik,sen,angin:()=>angin,rt,aturSkala,skala:()=>skala,setSkala:s=>{skala=s;ukurRt()},JENIS,TAHAP,hantamRatu,ledakan,batuan,kenaBatu,pos:()=>pos,asam:()=>asam,POS,terlihat,pindah,hud,pilihDarah,misi:()=>misi,mulaiMisi:siapkan,pulang,sebab,setLevel:n=>{cat.pilih=n},scene,g,H8:()=>H8,mata,tinggi,B,R,cam,THREE,atur,cat,arahBidik,mulai,tembak,langkahMain,gambar,gy,goyang,anginDi,setAngin:a=>angin=a,terbang:()=>terbang,sin8:()=>sin8,lewati};
/* 2B */Object.assign(window.__g,{toko,barang:()=>barang});
