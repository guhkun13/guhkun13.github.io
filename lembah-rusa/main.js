import * as THREE from 'three';
import{GLTFLoader}from'./vendor/GLTFLoader.js';
import{RGBELoader}from'./vendor/RGBELoader.js';
import*as B from'./balistik.js?v=e566779a';
import*as S from'./suara.js?v=e566779a';
import{buatHewan,ZONA}from'./hewan.js?v=e566779a';
import{buatDarah}from'./darah.js?v=e566779a';
const $=i=>document.getElementById(i),{sin,cos,tan,abs,max,min,hypot,PI,random,exp,floor}=Math;
const fmt=(n,d=1)=>n.toFixed(d).replace('.',','),clamp=(v,a,b)=>min(b,max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const gauss=()=>Math.sqrt(-2*Math.log(1-random()))*cos(2*PI*random()),MIL=.001;

/* ---------- Renderer ---------- */
const kanvas=$('layar'),R=new THREE.WebGLRenderer({canvas:kanvas,powerPreference:'high-performance'});
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.8;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(55,1,.03,5000);cam.rotation.order='YXZ';scene.add(cam);
scene.fog=new THREE.FogExp2(0xb4b7b4,.00042);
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
let W=1,H=1,skala=min(devicePixelRatio,1.5);
function ukur(){W=innerWidth;H=innerHeight;R.setPixelRatio(skala);R.setSize(W,H,false);rt.setSize(floor(W*skala),floor(H*skala));cam.aspect=W/H;post.uniforms.asp.value=W/H;const d=min(devicePixelRatio,2);garis.width=W*d;garis.height=H*d;ctx.setTransform(d,0,0,d,0,0);tanda=''}
const garis=$('garis'),ctx=garis.getContext('2d');let tanda='';addEventListener('resize',ukur);

/* ---------- Medan ---------- */
const hs=(x,y)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)};
const ns=(x,y)=>{const i=floor(x),j=floor(y);let f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return lerp(lerp(hs(i,j),hs(i+1,j),f),lerp(hs(i,j+1),hs(i+1,j+1),f),g)*2-1};
function tinggi(x,z){const d=-z,lebar=45+max(0,d)*.09,t=max(0,abs(x+18*sin(d/310))-lebar);
 let y=6*exp(-(d*d*(d<0?.15:1)+x*x*.35)/900)+11*ss(150,1050,d)+Math.pow(330*(1-exp(-t/330))/190,1.45)*78*(1+.22*ns(x/210,z/210))+150*ss(1080,2300,d)*(1+.25*ns(x/420,z/420));
 const kasar=clamp(t/60+ss(1040,1200,d),0,1);y+=ns(x/37,z/37)*(.35+5*kasar)+ns(x/9,z/9)*(.12+.8*kasar)*ss(2,14,hypot(x,z));return y}
const matahari=new THREE.DirectionalLight(0xffe2b8,3.6);matahari.castShadow=true;matahari.shadow.mapSize.set(2048,2048);matahari.shadow.bias=-.0004;matahari.shadow.normalBias=.03;scene.add(matahari,matahari.target);
const arahSurya=new THREE.Vector3(.75,.55,.6).normalize();
const uWaktu={value:0},uAngin={value:new THREE.Vector2()};
const pusat=new THREE.Vector3();
function fokusBayangan(x,y,z,r){pusat.set(x,y,z);matahari.target.position.copy(pusat);matahari.position.copy(pusat).addScaledVector(arahSurya,r*3+40);const c=matahari.shadow.camera;if(c.right!==r){c.left=c.bottom=-r;c.right=c.top=r;c.near=1;c.far=r*6+90;c.updateProjectionMatrix()}}

/* ---------- Pemuatan ---------- */
const man=new THREE.LoadingManager();man.onProgress=(_,a,b)=>$('muat').firstChild.style.width=a/b*100+'%';
const gl=new GLTFLoader(man),tl=new THREE.TextureLoader(man),A='./assets/';
const tex=(p,srgb,rep=1)=>{const t=tl.load(A+p);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
const muat=n=>gl.loadAsync(A+n+'/'+n+'.gltf').then(g=>g.scene);

const bendera=[],batuan=[];let H8,darah;let senapan,bA,bB,bP,pelurup,asap;
function medan(){
 const nx=170,nz=330,pos=[],uv=[],idx=[],col=[];
 for(let j=0;j<=nz;j++){const v=j/nz,d=-70+70*min(1,v*8)+(v>.125?Math.pow((v-.125)/.875,1.7)*2500:0);
  for(let i=0;i<=nx;i++){const u=i/nx*2-1,x=Math.sign(u)*(abs(u)*60+Math.pow(abs(u),2.6)*(280+d*.42+30));const y=tinggi(x,-d);pos.push(x,y,-d);uv.push(x/3.2,d/3.2);const c=.82+.22*ns(x/48,d/48)+.1*ns(x/7,d/7);col.push(c*1.02,c,c*.93);
   if(i<nx&&j<nz){const a=j*(nx+1)+i,b=a+nx+1;idx.push(a,a+1,b,b,a+1,b+1)}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 const batu=tex('rocky_terrain_02/Diffuse.jpg',1),m=new THREE.MeshStandardMaterial({map:tex('withered_grass/Diffuse.jpg',1),normalMap:tex('withered_grass/nor_gl.jpg'),roughness:.96,vertexColors:true});
 m.onBeforeCompile=s=>{s.uniforms.batu={value:batu};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;varying vec3 wn;').replace('#include <begin_vertex>','#include <begin_vertex>\nwp=position;wn=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wp;varying vec3 wn;uniform sampler2D batu;').replace('#include <map_fragment>',`
  vec3 a1=texture2D(map,vMapUv).rgb,a2=texture2D(map,vMapUv.yx*.173).rgb,b1,b2;vec3 wg=pow(abs(normalize(wn)),vec3(4.));wg/=wg.x+wg.y+wg.z;
  b1=texture2D(batu,wp.xz*.11).rgb*wg.y+texture2D(batu,wp.xy*.11).rgb*wg.z+texture2D(batu,wp.zy*.11).rgb*wg.x;
  b2=texture2D(batu,wp.xz*.017).rgb*wg.y+texture2D(batu,wp.xy*.017).rgb*wg.z+texture2D(batu,wp.zy*.017).rgb*wg.x;
  vec3 mk=texture2D(map,wp.xz*.0043).rgb;a1*=.75+mk.g*.9;a1=mix(a1,a1*vec3(.86,1.02,.72),smoothstep(.25,.5,mk.r));
  float bb=smoothstep(.10,.34,1.-normalize(wn).y+(b2.g-.35)*.35);
  diffuseColor.rgb*=mix(mix(a1,a2,.45),mix(b1,b2,.5),bb);`)};
 const t=new THREE.Mesh(g,m);t.receiveShadow=true;scene.add(t);

 // rumpun rumput: 1 instance = 11 helai
 const rumpun=(n,lebar,tinggiH,sebar)=>{const gp=[],gn=[],gi=[];for(let k=0;k<n;k++){const a=hs(k,1)*PI*2,r=hs(k,2)*sebar,h=tinggiH*(.45+hs(k,3)*.75),w=lebar*(.7+hs(k,4)*.6),x=cos(a)*r,z=sin(a)*r,l=(hs(k,5)-.5)*h*.9,m=(hs(k,7)-.5)*h*.9,q=hs(k,6)*PI,c=cos(q)*w,d=sin(q)*w,o=gp.length/3;
  gp.push(x-c,0,z-d,x+c,0,z+d,x+l*.3-c*.7,h*.55,z+m*.3-d*.7,x+l*.3+c*.7,h*.55,z+m*.3+d*.7,x+l,h,z+m);for(let i=0;i<5;i++)gn.push(0,1,0);gi.push(o,o+1,o+2,o+2,o+1,o+3,o+2,o+3,o+4)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(gp,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(gn,3));g.setIndex(gi);return g};
 const gg=rumpun(16,.0021,.26,.13),gj=rumpun(12,.0048,.3,.24);
 const gm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9,side:THREE.DoubleSide});
 gm.onBeforeCompile=s=>{s.uniforms.waktu=uWaktu;s.uniforms.ang=uAngin;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float waktu;uniform vec2 ang;varying float tg;').replace('#include <project_vertex>',`
  tg=position.y;vec4 mw=instanceMatrix*vec4(transformed,1.);float f=position.y*position.y*3.;float g1=sin(mw.x*.35+mw.z*.22-waktu*2.1)*.5+.7+.25*sin(waktu*6.+mw.x*3.);
  mw.xz+=ang*f*g1*.13;vec4 mvPosition=viewMatrix*modelMatrix*mw;gl_Position=projectionMatrix*mvPosition;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float tg;').replace('#include <map_fragment>','diffuseColor.rgb*=min(1.15,.4+tg*3.2);').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')};
 const o=new THREE.Object3D(),c=new THREE.Color();
 const tanam=(geo,mat,n,titik,warna)=>{const im=new THREE.InstancedMesh(geo,mat,n);let k=0;for(let i=0;i<n*3&&k<n;i++){const p=titik(i);if(!p)continue;o.position.set(p[0],p[3]??tinggi(p[0],p[1])-.02,p[1]);o.rotation.set((random()-.5)*.15,random()*6.3,(random()-.5)*.15);o.scale.setScalar(p[2]);o.updateMatrix();im.setMatrixAt(k,o.matrix);if(warna)im.setColorAt(k,warna(c));k++}im.count=k;im.computeBoundingSphere();im.receiveShadow=true;scene.add(im);return im};
 const wr=c=>c.setHSL(.108+random()*.045,.34+random()*.14,.36+random()*.2);
 tanam(gg,gm,16000,()=>{const x=(random()-.5)*(1+random())*26,z=4-random()*(.3+random())*44;return abs(x)<.8&&z>-4||hypot(x,z)<1.1?null:[x,z,(.5+random()*.6)*(abs(x)<2.2?.6:1)]},wr);
 for(let d=40;d<1100;d+=106)tanam(gj,gm,5200,()=>{const z=-d-random()*106,x=(random()-.5)*(70-z*.16);return[x,z,1+random()*1.3]},wr);
 return tanam}
function hiasan(tanam,semak,batu){
 semak.updateMatrixWorld(true);batu.updateMatrixWorld(true);const sm=[];semak.traverse(m=>m.isMesh&&sm.push(m));
 const jauh=(x,z)=>abs(x)>4-z*.012; // jalur tengah tetap terbuka
 sm.forEach((m,k)=>{m.geometry.computeBoundingBox();m.material.alphaTest=.4;m.material.side=THREE.DoubleSide;for(let d=30;d<1300;d+=320)tanam(m.geometry,m.material,60,()=>{const z=-d-random()*320,x=(random()-.5)*(90-z*.3);return jauh(x,z)?[x,z,1.5+random()*3]:null}).castShadow=true});
 let bm;batu.traverse(m=>{if(m.isMesh)bm=m});for(let d=20;d<1300;d+=430)tanam(bm.geometry,bm.material,16,()=>{const z=-d-random()*430,x=(random()-.5)*(110-z*.35),s=3+random()*random()*22;if(!jauh(x,z))return null;const y=tinggi(x,z)-s*.03;batuan.push([x,y+s*.05,z,s*.085]);return[x,z,s,y]}).castShadow=true;bm.material.color.setScalar(2.1);bm.material.metalness=0}

/* ---------- Bendera angin ---------- */
function buatBendera(){const besi=new THREE.MeshStandardMaterial({color:0x4b443a,roughness:.75,metalness:.6});
 const kain=new THREE.MeshStandardMaterial({color:0xd8401c,side:THREE.DoubleSide,roughness:.9});
 [[60,5],[300,-20],[600,-10],[880,8]].forEach(([d,x])=>{const z=-d,y=tinggi(x,z),t=new THREE.Mesh(new THREE.CylinderGeometry(.03,.04,4),besi);t.position.set(x,y+2,z);t.castShadow=true;scene.add(t);
  const g=new THREE.PlaneGeometry(1.5,.7,14,4);g.translate(.75,-.35,0);const p=new THREE.Group(),m=new THREE.Mesh(g,kain);m.castShadow=true;p.add(m);p.position.set(x,y+4,z);p.scale.setScalar(1+d/900);scene.add(p);bendera.push({p,m,g,asli:g.attributes.position.array.slice(),d})})}

/* ---------- Angin ---------- */
let angin={v:3,arah:PI/2}; // arah = tujuan hembusan; PI/2 ke kanan (+x)
const acakAngin=()=>{angin={v:1+random()*5.5,arah:(random()<.5?1:-1)*(PI/2)*(.55+random()*.75)};S.setAngin(angin.v)};
function anginDi(d,t,o={}){const g=1+.22*ns(d/260+3,t/6)+.1*ns(d/90,t/2.1+9),a=angin.arah+.16*ns(d/400,t/11+40);o.x=sin(a)*angin.v*g;o.z=-cos(a)*angin.v*g;return o}

/* ---------- Senapan ---------- */
const alat=new THREE.Group(),HIP=new THREE.Vector3(.095,-.165,-.52),ADS=new THREE.Vector3(.008,-.068,-.30);
function siapSenapan(m){
 m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;if(o.material.transparent)o.castShadow=false}});
 const c=k=>m.getObjectByName('bolt_action_rifle_7_62_'+k);bA=c('bolt_a');bB=c('bolt_b');bP=c('trigger');pelurup=c('bullet_54mm');
 bA.userData.x=bA.position.x;bB.userData.x=bB.position.x;pelurup.userData.p=pelurup.position.clone();pelurup.visible=false;
 m.rotation.y=PI/2;alat.add(m);cam.add(alat);senapan=m;
 const kr=document.createElement('canvas');kr.width=kr.height=64;const k=kr.getContext('2d'),gd=k.createRadialGradient(32,32,2,32,32,32);gd.addColorStop(0,'#fff');gd.addColorStop(1,'#fff0');k.fillStyle=gd;k.fillRect(0,0,64,64);tAsap=new THREE.CanvasTexture(kr);
 // karung pasir di bawah kayu depan
 const kp=new THREE.CapsuleGeometry(.1,.26,8,20);{const p=kp.attributes.position;for(let i=0;i<p.count;i++){const n=1+.07*ns(p.getX(i)*22,p.getY(i)*22+p.getZ(i)*17);p.setXYZ(i,p.getX(i)*n,p.getY(i)*n,p.getZ(i)*n*.72)}kp.computeVertexNormals()}
 const km=new THREE.MeshStandardMaterial({color:0x6b5d40,roughness:1,normalMap:tex('withered_grass/nor_gl.jpg')});[[-.17,0],[.17,.02],[0,.13]].forEach(([x,y],i)=>{const s=new THREE.Mesh(kp,km);s.rotation.set(PI/2,0,PI/2+i*.12);s.position.set(.09+x,mata.y-.42+y,-1.02-(i==2?0:.02));s.castShadow=s.receiveShadow=true;scene.add(s)})}
let tAsap;const partikel=[];
function debu(x,y,z,n,uk,warna,naik=1.2){for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tAsap,color:warna,transparent:true,opacity:.5,depthWrite:false}));s.position.set(x,y,z);scene.add(s);partikel.push({s,uk,t:0,l:.9+random()*1.1,vx:(random()-.5)*uk*2,vy:random()*naik*uk*2.5,vz:(random()-.5)*uk*2})}}
const kilat=new THREE.PointLight(0xffb060,0,12);cam.add(kilat);kilat.position.set(.07,-.1,-1.2);

/* ---------- Garis pandang ---------- */
const mata=new THREE.Vector3(),nol=B.sudutNol();
const kenaBatu=(p,d,j)=>{let m=Infinity;for(const[x,y,z,r]of batuan){const ax=x-p.x,ay=y-p.y,az=z-p.z,t=ax*d.x+ay*d.y+az*d.z;if(t<0||t-r>j)continue;const q=ax*ax+ay*ay+az*az-t*t;if(q<r*r)m=min(m,t-Math.sqrt(r*r-q))}return m};
function kenaTanah(p,d,j){let t=.5;while(t<j){const x=p.x+d.x*t,y=p.y+d.y*t,z=p.z+d.z*t,h=y-tinggi(x,z);if(h<0)return t;t+=max(.25,h*.5)}return Infinity}
const terlihat=(x,z)=>{const y=tinggi(x,z);return[.45,1.2].every(h=>{const d=new THREE.Vector3(x-mata.x,y+h-mata.y,z-mata.z),j=d.length();d.normalize();return kenaTanah(mata,d,j-.5)>=j-.6&&kenaBatu(mata,d,j)>=j})};

/* ---------- Catatan pemain ---------- */
const KUNCI='sniper-catatan-v1',KOSONG={hs:{pemula:0,pro:0},tembak:0,kena:0,jauh:0,runtun:0,runtunMaks:0,skorMaks:0,log:[],lulus:{},set:{mode:'pemula',fisika:false,animasi:true,sasaran:'rusa',darah:true}};
let cat=structuredClone(KOSONG);try{const j=JSON.parse(localStorage.getItem(KUNCI));if(j)cat={...cat,...j,hs:{...cat.hs,...j.hs},set:{...cat.set,...j.set}}}catch{}
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(cat))}catch{}},atur=cat.set,pro=()=>atur.mode==='pro',kecoa=()=>atur.sasaran==='kecoa',sebut=()=>kecoa()?'kecoa':'rusa',Sebut=()=>kecoa()?'Kecoa':'Rusa',hsSemua=()=>cat.hs.pemula+cat.hs.pro;
const TANTANGAN=[['satu','Headshot pertama',h=>h.hs],['jantan','Headshot rusa jantan',h=>h.hs&&h.jenis==='jantan'],['kecoa','Headshot kecoa raksasa',h=>h.hs&&h.jenis==='kecoa'],['tiga','Tiga headshot berturut-turut',h=>h.hs&&cat.runtun>=3],['jauh3','Headshot dari 300 m',h=>h.hs&&h.d>=300],['lari','Headshot sasaran yang sedang berlari',h=>h.hs&&h.lari],['fisika5','Headshot dari 500 m dengan fisika menyala',h=>h.hs&&h.d>=500&&h.f],['jantung7','Jantung dari 700 m dengan fisika menyala',h=>h.z==='jantung'&&h.d>=700&&h.f],['pro8','Mode Pro: headshot dari 800 m, fisika menyala',h=>h.hs&&h.d>=800&&h.m==='pro'&&h.f]];

/* ---------- Keadaan permainan ---------- */
const g={main:false,yaw:0,pitch:0,elev:0,geser:0,zoom:6,teropong:false,ads:0,peluru:B.SENAPAN.magasin,siap:true,aksi:null,napas:1,tahan:false,kick:0,kickV:0,kickX:0,kartu:false,t:0,skor:0,hsSesi:0,ukur:null,denyut:0};
let terbang=[],antre=[],tombol={},sin8=null;
const nanti=(d,f)=>antre.push({t:g.t+d,f});
let pesanT=0;const pesan=(s,d=5)=>{$('pesan').textContent=s;pesanT=performance.now()+d*1000};
const fovAsli=()=>22/g.zoom*PI/180,fovCam=()=>2*Math.atan(tan(fovAsli()/2)/.92);
const arahBidik=new THREE.Vector3(),NAIK=new THREE.Vector3(0,1,0);
function goyang(o){const t=g.t,k=pro()?1:.2,a=((g.tahan?.10:.55)+(g.napas<.25?(.25-g.napas)*3:0))*k;o.y=(sin(t*1.55)*.8+sin(t*3.7+1)*.18+sin(t*7.3)*.06)*a*MIL;o.x=(sin(t*.93+2)*.5+sin(t*2.9)*.2+sin(t*6.1)*.06)*a*MIL;return o}
const gy={x:0,y:0},tv=new THREE.Vector3(),tw=new THREE.Vector3();
function dekat(batas=1){let b=null,m=batas;for(const s of H8.daftar){if(!s.ada||!s.hidup)continue;s.pusat(tv).sub(mata);const q=tv.angleTo(arahBidik);if(q<m){m=q;b=s}}return b}
const jarakKe=s=>s.pusat(tv).distanceTo(mata);
const tampilAngin=()=>!pro();
function ukurJarak(){const d=arahBidik,h=H8.sinar(mata,d,1500),j=min(h?h.jarak:Infinity,kenaTanah(mata,d,1500),kenaBatu(mata,d,1500));S.klik(0,3800,.1);g.ukur={siap:g.t+.5,teks:j<1500?`${Math.round(j)} m`:'tidak terbaca',sampai:g.t+9}}

/* ---------- Menembak ---------- */
function tembak(){
 if(sin8){lewati();return}if(g.aksi)return;if(!g.siap){S.klik(0,3000,.12);petunjuk();return}
 g.siap=false;g.peluru--;cat.tembak++;S.tembak();const s=B.SENAPAN,fisika=atur.fisika,kanan=tw.set(1,0,0).applyQuaternion(cam.quaternion).clone(),atas=new THREE.Vector3(0,1,0).applyQuaternion(cam.quaternion),dir=arahBidik.clone();
 const b={p:mata.clone().addScaledVector(atas,-s.tinggiTeropong),arah:dir,t:0,tempuh:0,v:B.PELURU.v0,tuju:dekat(.06),cat:null};
 if(fisika){const e=nol+g.elev*MIL+gauss()*s.sebar,q=g.geser*MIL+gauss()*s.sebar,v0=s.sdV*gauss()+B.PELURU.v0,d=dir.clone().addScaledVector(atas,tan(e)).addScaledVector(kanan,tan(q)).normalize();Object.assign(b,{x:b.p.x,y:b.p.y,z:b.p.z,vx:d.x*v0,vy:d.y*v0,vz:d.z*v0,fisika:true});ramal(b)}
 else{ // tanpa fisika: garis lurus ke titik merah, tetapi peluru tetap butuh waktu dan rusa tetap bergerak
  const jt=min(kenaTanah(mata,dir,2500),kenaBatu(mata,dir,2500),2500);Object.assign(b,{x:mata.x,y:mata.y,z:mata.z,vx:dir.x*b.v,vy:dir.y*b.v,vz:dir.z*b.v});b.asal=b.p.clone();b.akhir=mata.clone().addScaledVector(dir,jt);ramal(b,jt)}
 H8.resetDengar();b.bunyi=true;terbang.push(b);
 g.kickV=pro()?.42:.26;g.kickX=(random()-.3)*.12;kilat.intensity=30;const m=mata.clone().addScaledVector(arahBidik,1.1);debu(m.x,m.y-.12,m.z,7,.16,0xd8cdb8,.8);
 g.tembakan=(g.tembakan||0)+1;g.gema={t:g.t};if(atur.animasi&&b.h&&b.h.zona!=='tanduk')mulaiSinema(b);else if(!pro())nanti(.55,otomatis);petunjuk();simpan()}
const DT8=.0015;
function ramal(b,jt){const ram=new Map();for(const r of H8.daftar)if(r.ada&&r.hidup){const q=r.ramalan(3.2);if(q)ram.set(r,q)}const s={x:b.x,y:b.y,z:b.z,vx:b.vx,vy:b.vy,vz:b.vz,t:0},P=[b.x,b.y,b.z,0],w={},d=new THREE.Vector3(),p=new THREE.Vector3();while(s.t<6){p.set(s.x,s.y,s.z);const t0=s.t;if(b.fisika)B.langkah(s,DT8,anginDi(-s.z,g.t+s.t,w));else{s.x+=s.vx*DT8;s.y+=s.vy*DT8;s.z+=s.vz*DT8;s.t+=DT8}d.set(s.x-p.x,s.y-p.y,s.z-p.z);const l=d.length();d.divideScalar(l);const h=H8.sinar(p,d,l,t0,ram);
  if(h){const e=h.titik.clone().add(h.geser),f=e.distanceTo(p)/l;P.push(e.x,e.y,e.z,l/DT8);b.rekam={P,T:t0+f*DT8,ujung:e};b.h=h;b.akhir=e.clone();return}
  if(b.fisika?s.y<tinggi(s.x,s.z)||kenaBatu(p,d,l)<l:s.t*b.v>jt)return;P.push(s.x,s.y,s.z,l/DT8)}}
const otomatis=()=>{if(!g.main)return;if(g.peluru<=0)isi();else bolt()};
function bolt(){if(sin8||g.aksi||g.siap)return;if(g.peluru<=0){isi();return}g.aksi={n:'bolt',t:0,d:1.05};S.bolt()}
function isi(){if(sin8||g.aksi||g.peluru>=5)return;g.aksi={n:'isi',t:0,d:3.6,balik:g.teropong};g.teropong=false;S.klik(0,1900,.35);S.klik(.2,1300,.4);for(let i=0;i<5;i++)S.klik(.75+i*.42,1700,.25);S.klik(3.1,1500,.45);S.klik(3.35,2200,.4)}
function kenaRusa(b,h){const r=h.rusa,D=Math.round(h.titik.distanceTo(mata)),hs=h.zona==='kepala',e=H8.kena(h,pro(),b.arah.x),z=ZONA[h.zona],f=!!b.fisika;b.kena=h;
 nanti(D/B.SUARA,()=>atur.darah?S.daging(D):S.klik(0,900,.3));H8.kaget(r.pos.x,r.pos.z,22);
 if(h.zona!=='tanduk'){const k=hs?1.35:h.zona==='kaki'?.45:h.zona==='perut'?.8:1.1;b.luar=H8.keluar(h,b.arah);b.luar.kuat=k;b.luar.lokal=h.tulang.worldToLocal(b.luar.titik.clone());if(!atur.darah)debu(h.titik.x,h.titik.y,h.titik.z,3,.05,0xe8dcc0,1);else darah.masuk(r,h.tulang,h.titik,b.arah,k);if(!atur.darah);else if(e.mati)darah.genangan(o=>o.copy(b.luar.lokal).applyMatrix4(h.tulang.matrixWorld),.55+k*.45);else r.berdarah=true}
 if(h.zona==='tanduk'){cat.runtun=0;pesan(`Hanya mengenai ${kecoa()?'antena':'tanduk'}, ${D} m. ${Sebut()} kabur.`);simpan();return}
 b.nilai=0;cat.kena++;cat.jauh=max(cat.jauh,D);if(hs){cat.runtun++;cat.runtunMaks=max(cat.runtunMaks,cat.runtun);cat.hs[atur.mode]++;g.hsSesi++;g.denyut=performance.now()}else cat.runtun=0;
 const nilai=e.mati?Math.round(z[1]*r.j.nilai*(1+D/400)*(e.lari?1.5:1)*(f?1.5:1)*(pro()?1.3:1)):0;g.skor+=nilai;b.nilai=nilai;b.D=D;b.mati8=e.mati;cat.skorMaks=max(cat.skorMaks,g.skor);
 const x={w:Date.now(),jenis:r.jenis,z:h.zona,d:D,m:atur.mode,f,lari:e.lari,hs,mati:e.mati};cat.log.unshift(x);cat.log.length=min(cat.log.length,200);
 const br=TANTANGAN.filter(([id,n,uji])=>!cat.lulus[id]&&e.mati&&uji(x)&&(cat.lulus[id]=x.w)),baru=br.length>1?` ${br.length} tantangan selesai.`:br.length?` Tantangan selesai: ${br[0][1]}.`:'';
 pesan((e.mati?`${hs?'Headshot!':z[0]+'.'} ${r.j.nama}, ${D} m${e.lari?', sedang berlari':''}. +${nilai}.`:`Kena ${z[0].toLowerCase()}, ${D} m. ${Sebut()} ${atur.darah?'terluka dan lari':'masih lari'}, tembak lagi.`)+baru,baru?9:6);simpan()}
// catat selisih saat peluru melewati rusa yang dibidik
function lewatRusa(b){const s=b.tuju;if(!s||b.cat)return;s.pusat(tw);const D=hypot(tw.x-mata.x,tw.z-mata.z),n=hypot(b.p.x,b.p.z);if(n<D)return;const kx=-b.p.z/n,kz=b.p.x/n,sx=(b.p.x-tw.x)*kx+(b.p.z-tw.z)*kz;b.cat={x:sx/D*1000,y:(b.p.y-tw.y)/D*1000};if(s.laju>2){const a=sin(s.hadap)*kx+cos(s.hadap)*kz;if(abs(a)>.3)b.cat.depan=sx*Math.sign(a)}}
function meleset(b){if(b.kena||b.lapor)return;b.lapor=true;cat.runtun=0;simpan();const s=b.tuju;let p='Meleset. ';const dp=b.cat?.depan;if(dp!=null&&abs(dp)>.5)p+=`Peluru lewat ${fmt(abs(dp))} m di ${dp<0?'belakang':'depan'} ${sebut()}. Bidik ${dp<0?'lebih jauh ke depan':'lebih dekat ke badannya'}.`;else if(b.fisika&&s){if(b.cat){const a=[];if(abs(b.cat.y)>.1)a.push(`${fmt(abs(b.cat.y))} mil ${b.cat.y<0?'terlalu rendah':'terlalu tinggi'}`);if(abs(b.cat.x)>.1)a.push(`${fmt(abs(b.cat.x))} mil ke ${b.cat.x<0?'kiri':'kanan'}`);p+=a.length?'Dari tengah badan: '+a.join(', ')+'.':''}else p+=`Peluru jatuh di depan ${sebut()}. Naikkan elevasi.`}else p+=`Letakkan titik merah tepat di ${sebut()}.`;pesan(p,7)}
function tumbuk(b,x,y,z){const d=hypot(x-mata.x,z-mata.z);debu(x,y+.08,z,9,.2+d*.0003,0xa8946c,1.5);nanti(d/B.SUARA,()=>S.tanah(d));if(!b.kena){H8.kaget(x,z,pro()?30:14);meleset(b)}b.mati=true}
function majuPeluru(dt){for(let i=terbang.length;i--;){const b=terbang[i];b.t+=dt;
  if(b.kena){ // sudah tembus: lanjut lurus dengan sisa tenaga
   const v=b.v*.55,l=v*dt;b.p.addScaledVector(b.arah,l);b.tempuh+=l;b.lewat=(b.lewat||0)+l;if(b.luar&&!b.luar.sudah&&b.lewat>=b.luar.tebal){const u=b.luar;u.sudah=true;u.titik.copy(u.lokal).applyMatrix4(b.kena.tulang.matrixWorld);atur.darah?darah.keluar(b.kena.rusa,b.kena.tulang,u.titik,b.arah,u.kuat):bintang(u.titik,b.arah)}if(b.p.y<tinggi(b.p.x,b.p.z))tumbuk(b,b.p.x,b.p.y,b.p.z);else if(b.lewat>60)b.mati=true}
  else if(b.rekam){const{P,T,ujung}=b.rekam,n=P.length/4-1;b.h.rusa.akar.updateMatrixWorld(true);b.akhir.copy(b.h.lokal).applyMatrix4(b.h.tulang.matrixWorld);const t=min(b.t,T),u=min(n-1e-6,t/DT8),i=floor(u),f=i===n-1?clamp((t-i*DT8)/max(1e-7,T-i*DT8),0,1):u-i,a=i*4,k=(t/T)**2;tw.copy(b.p);b.p.set(lerp(P[a],P[a+4],f),lerp(P[a+1],P[a+5],f),lerp(P[a+2],P[a+6],f));b.arah.set(P[a+4]-P[a],P[a+5]-P[a+1],P[a+6]-P[a+2]).normalize();b.p.addScaledVector(tv.copy(b.akhir).sub(ujung),k);b.v=P[a+7];b.tempuh+=tw.distanceTo(b.p);
   if(b.t>=T){b.p.copy(b.akhir);b.h.titik.copy(b.akhir);if(b.h.rusa.hidup)kenaRusa(b,b.h);else b.mati=true}}
  else if(!b.fisika){b.tempuh+=b.v*dt;if(b.h)b.akhir.copy(b.h.lokal).applyMatrix4(b.h.tulang.matrixWorld);const L=b.asal.distanceTo(b.akhir);b.arah.copy(b.akhir).sub(b.asal).normalize();
   if(b.tempuh>=L){b.p.copy(b.akhir);if(b.h){b.h.titik.copy(b.akhir);if(b.h.rusa.hidup)kenaRusa(b,b.h);else b.mati=true}else if(L<2490)tumbuk(b,b.p.x,b.p.y,b.p.z);else{meleset(b);b.mati=true}}else b.p.copy(b.asal).addScaledVector(b.arah,b.tempuh);lewatRusa(b)}
  else{let sisa=dt;const w={},t0=b.t;while(sisa>1e-9&&!b.mati&&!b.kena){const h=min(.0015,sisa);sisa-=h;const x=b.x,y=b.y,z=b.z,ts=b.tl||0;b.t=ts;B.langkah(b,h,anginDi(-b.z,g.t,w));b.tl=b.t;const dx=b.x-x,dy=b.y-y,dz=b.z-z,l=hypot(dx,dy,dz);b.tempuh+=l;b.v=l/h;b.arah.set(dx/l,dy/l,dz/l);tv.set(x,y,z);
    const ht=H8.sinar(tv.clone(),b.arah,l);if(ht){b.p.copy(ht.titik);kenaRusa(b,ht);break}
    tv.copy(b.p);b.p.set(b.x,b.y,b.z);lewatRusa(b);b.p.copy(tv);tv.set(x,y,z);
    if(b.y<tinggi(b.x,b.z)||kenaBatu(tv,b.arah,l)<l)tumbuk(b,b.x,b.y,b.z);else if(b.t>8){meleset(b);b.mati=true}}
   b.t=t0;if(!b.kena)b.p.set(b.x,b.y,b.z)}
  if(b.mati){terbang.splice(i,1)}}
 if(g.gema){const d=(g.t-g.gema.t)*B.SUARA;H8.suara(d,pro()?600:260);if(d>1200)g.gema=null}}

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
 if(s.fase==='akhir'){s.tA+=dt;if(!s.roboh&&s.tA>.75){s.roboh=true;S.roboh();s.getar=.35}if(s.tA>3)selesaiSinema();return lerp(.3,1,ss(.2,1.5,s.tA))}
 if(s.fase==='semprot'){s.tS+=dt;if(s.tS>1.25){s.fase='akhir';s.tA=0}return lerp(.012,.3,ss(.25,1.25,s.tS))}
 if(b.mati&&!b.kena||s.nyata>12){selesaiSinema();return 1}
 s.d=b.kena?0:b.p.distanceTo(b.akhir);
 if(atur.darah&&!s.rusa.tembusPandang&&s.d<2.4&&!b.luar?.sudah){s.rusa.hantu(true);S.desing(.4,260)}
 if(b.kena&&!s.masuk){s.masuk=true;s.getar=.5;s.dram=.5;S.klik(0,500,.5);if(atur.darah)s.rusa.organKena(b.kena.zona)}
 if(b.luar?.sudah){s.fase='semprot';s.tS=0;s.getar=1;s.dram=atur.darah?1.5:.2;s.rusa.hantu(false);atur.darah?S.hantam(b.kena.zona==='kepala'):S.klik(0,1400,.5);s.keluar=b.luar.titik.clone();s.arah=b.arah.clone();const c=$('cap');c.innerHTML='';const j=document.createElement('b');j.textContent=b.mati8?(b.kena.zona==='kepala'?'Headshot':atur.darah?ZONA[b.kena.zona][0]:'Kena'):atur.darah?'Terluka':'Kena, masih lari';const k=document.createElement('span');k.textContent=`${b.D} m`+(b.nilai?` · +${b.nilai}`:'');c.append(j,k);nantiNyata(1050,()=>sin8===s&&c.classList.add('on'));return .012}
 const L=s.jauhAwal??=min(1100,s.d),jelajah=max(70,L/1.4);let v=b.kena?.62:clamp((s.d-.1)*3.4,.9,jelajah);v=min(v,7*exp(s.nyata*4.5));return clamp(v/max(60,b.v*(b.kena?.55:1)),1e-4,1)}
const nantiNyata=(ms,f)=>setTimeout(f,ms);
function kameraSinema(dt){const s=sin8,b=s.b,a=s.arah||b.arah,kn=new THREE.Vector3().crossVectors(a,NAIK).normalize();
 if(s.fase==='ikut'){s.k+=((1-ss(2,26,s.d??99))-s.k)*(1-exp(-dt*5));const k=s.k,mb=lerp(.34,.75,k),ms=lerp(.075,2.05,k)*s.sisi,mu=lerp(.055,.25,k);s.kam.copy(b.p).addScaledVector(a,-mb).addScaledVector(kn,ms);s.kam.y+=mu;s.liat.copy(b.p).addScaledVector(a,lerp(.25,.15,k));
  mPeluru.position.copy(b.p);mPeluru.lookAt(tw.copy(b.p).add(a));mPeluru.rotateZ(s.nyata*22);mPeluru.scale.setScalar(lerp(1.5,3.6,k));mPeluru.userData.jejak.visible=b.v>360&&!b.kena}
 else if(s.fase==='semprot'){const m=1-exp(-dt*3.2);tw.copy(s.keluar).addScaledVector(a,1.15).addScaledVector(kn,(kecoa()?2.7:2)*s.sisi);tw.y+=kecoa()?.4:.12;s.kam.lerp(tw,m);tw.copy(s.keluar).addScaledVector(a,.3);s.liat.lerp(tw,1-exp(-dt*9));mPeluru.position.copy(b.p);mPeluru.lookAt(tw.copy(b.p).add(a))}
 else{s.rusa.pusat(tw);tw.y-=.4;const q=tv.copy(s.kam).sub(tw);q.y=0;const l=q.length()||1;s.kam.addScaledVector(q,(3.9-l)/l*(1-exp(-dt*1.6))).addScaledVector(kn.crossVectors(q.normalize(),NAIK),dt*.35);s.kam.y+=(max(tw.y+.45,tinggi(s.kam.x,s.kam.z)+.35)-s.kam.y)*(1-exp(-dt*1.8));s.liat.lerp(tw,1-exp(-dt*3))}
 mPeluru.visible=s.fase==='ikut'||s.fase==='semprot'&&!b.mati;s.kam.y=max(s.kam.y,tinggi(s.kam.x,s.kam.z)+.14);
 s.getar=(s.getar||0)*exp(-dt*4.5);const e=s.getar*.045,t=s.nyata;cam.fov=lerp(46,40,s.k)-s.getar*5;cam.near=.02;cam.position.copy(s.kam);cam.position.x+=sin(t*71)*e;cam.position.y+=sin(t*83+1)*e;cam.position.z+=sin(t*67+2)*e;cam.lookAt(s.liat);cam.rotateZ(sin(t*59)*e*.5);
 $('sinInfo').textContent=s.fase==='ikut'?`${fmt(b.tempuh,0)} m   ·   ${fmt(b.v*(b.kena?.55:1),0)} m/s`:''}
function selesaiSinema(){if(!sin8)return;sin8.rusa?.tembusPandang&&sin8.rusa.hantu(false);sin8=null;mPeluru.visible=false;document.body.classList.remove('sinema');$('cap').classList.remove('on');if(!pro())nanti(.2,otomatis);petunjuk()}
function lewati(){const b=sin8.b;selesaiSinema();for(let i=0;i<900&&terbang.includes(b)&&!b.kena;i++)langkahMain(.01)}

/* ---------- Tampilan ---------- */
const kartu=[];for(let d=100;d<=1000;d+=100)kartu.push(B.koreksi(d,nol));
const KARTU='<table><tr><th>Jarak</th><th>Naik (mil)</th><th>Per 1 m/s</th><th>Terbang</th></tr>'+kartu.map(k=>`<tr><td>${k.D} m</td><td>${fmt(k.elev)}</td><td>${fmt(k.angin,2)}</td><td>${fmt(k.t,2)} dtk</td></tr>`).join('')+'</table>Angin samping: kalikan kolom ketiga<br>dengan m/s, lalu geser melawan arahnya.';
function petunjuk(){let p='';if(!g.teropong)p='Klik kanan untuk membidik lewat teropong';else if(!g.tembakan)p=atur.fisika?'Ikuti saran putaran dengan W dan A atau D, lalu tembak':`Letakkan titik merah di kepala ${sebut()}, lalu klik kiri`;if(!g.siap&&pro())p=g.peluru>0?'Tekan Spasi untuk memutar bolt':'Magasin kosong. Tekan R untuk mengisi';if(g.aksi||sin8)p='';$('petunjuk').textContent=p}
const mils=(v,a,b)=>abs(v)<.05?'0,0 mil':`${fmt(abs(v))} ${v<0?a:b}`;
function hud(){const f=atur.fisika;$('hFisika').hidden=!f;$('hTanpa').hidden=f;$('hElev').textContent=fmt(g.elev)+' mil';$('hGeser').textContent=mils(g.geser,'kiri','kanan');
 const w=anginDi(150,g.t);$('hAngin').textContent=!f?'':tampilAngin()?`Angin ${fmt(abs(w.x))} m/s dari ${w.x>0?'kiri':'kanan'}`:'Angin: lihat bendera dan rumput';
 let j='';const s=g.teropong?dekat(.02):null;if(!pro()&&s){const D=jarakKe(s);j=`${s.j.nama} · ${fmt(D,0)} m · peluru tiba ${fmt(f?B.koreksi(D,nol).t:D/B.PELURU.v0,2)} dtk`;if(f){const k=B.koreksi(D,nol),a=anginDi(D*.6,g.t).x;j+=` · saran naik ${fmt(max(0,k.elev))}, geser ${mils(-(k.angin*a+k.spin),'kiri','kanan')}`}}else if(pro()&&g.ukur){j=g.t<g.ukur.siap?'Mengukur…':g.t<g.ukur.sampai?g.ukur.teks:''}$('jarak').textContent=j;
 $('hPeluru').textContent=`${g.peluru} / 5`+(g.siap?'':' · bolt');$('hZoom').textContent=g.teropong?fmt(g.zoom,0)+'×':'';$('hSkor').textContent=`Skor ${g.skor}`;$('hHs').textContent=`Headshot ${g.hsSesi}`;$('hHs').style.color=performance.now()-g.denyut<1500?'#ff6a45':'';$('hMode').textContent=`${pro()?'Pro':'Pemula'} · fisika ${f?'nyala':'mati'} · animasi ${atur.animasi?'nyala':'mati'}`;$('napas').firstChild.style.width=g.napas*100+'%';if(performance.now()>pesanT)$('pesan').textContent=''}
function garisBidik(){const on=g.teropong&&g.ads>.95&&!sin8,k=on?`${W}|${H}|${g.zoom}`:'';if(k===tanda)return;tanda=k;ctx.clearRect(0,0,W,H);if(!on)return;
 const mil=H/2/tan(fovCam()/2)*MIL,cx=W/2,cy=H/2,r=H*.46;ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.clip();ctx.strokeStyle=ctx.fillStyle='#0b0a08';
 const L=(a,b,c,d,w=1.3)=>{ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(cx+a,cy+b);ctx.lineTo(cx+c,cy+d);ctx.stroke()},n=floor(r/mil),st=mil*.5>7?.5:1,c=max(7,.3*mil);
 L(-r,0,-c,0);L(c,0,r,0);L(0,-r,0,-c);L(0,c,0,r);
 ctx.font=`600 ${clamp(mil*.42,11,17)}px Arial`;ctx.textBaseline='middle';for(let i=st;i<=n;i+=st){const u=i%1?4:8,p=i*mil;L(-p,-u,-p,u);L(p,-u,p,u);L(-u,p,u,p);L(-u,-p,u,-p);if(i%(mil<13?5:2)===0){ctx.textAlign='left';ctx.fillText(i,cx+12,cy+p);ctx.textAlign='center';ctx.fillText(i,cx+p,cy+20);ctx.fillText(i,cx-p,cy+20)}}
 const m=min(n,10);[[-m,0,-r/mil,0],[m,0,r/mil,0]].forEach(a=>L(...a.map(v=>v*mil),5));ctx.fillStyle='#ff2a1a';ctx.shadowColor='#ff2a1a';ctx.shadowBlur=6;ctx.beginPath();ctx.arc(cx,cy,2.4,0,7);ctx.fill();ctx.restore()}
const tgl=w=>new Date(w).toLocaleDateString('id-ID',{day:'numeric',month:'short'});
function buku(){const h=cat.log.filter(x=>x.hs),jauh=h.reduce((m,x)=>max(m,x.d),0);$('ringkas').innerHTML=[[hsSemua(),'headshot'],[cat.hs.pro,'di mode Pro'],[jauh?jauh+' m':'–','headshot terjauh'],[cat.runtunMaks,'beruntun terbanyak'],[cat.tembak?Math.round(cat.kena/cat.tembak*100)+'%':'–','tembakan kena']].map(([a,b])=>`<div><b>${a}</b>${b}</div>`).join('');
 $('daftarHs').innerHTML=h.length?'<table><tr><th>Tanggal</th><th>Hewan</th><th>Jarak</th><th>Mode</th></tr>'+h.slice(0,50).map(x=>`<tr><td>${tgl(+x.w)}</td><td>${{jantan:'Rusa jantan',betina:'Rusa betina',kecoa:'Kecoa'}[x.jenis]||'Rusa'}${x.lari?', berlari':''}</td><td>${+x.d} m</td><td>${x.m==='pro'?'Pro':'Pemula'}${x.f?' + fisika':''}</td></tr>`).join('')+'</table>':'<p>Belum ada headshot. Yang pertama akan tercatat di sini.</p>';
 $('tantangan').innerHTML=TANTANGAN.map(([id,n])=>`<li class="${cat.lulus[id]?'ok':''}">${n}</li>`).join('')}
function tampilAtur(){for(const s of['rusa','kecoa'])$('s-'+s).setAttribute('aria-pressed',atur.sasaran===s);$('darah').checked=atur.darah;$('ketDarah').textContent=atur.darah?'Darah dan organ terlihat saat peluru menembus.':'Aman untuk anak: diganti debu dan bintang, tanpa luka dan organ.';if(!g.t||!$('mulai').disabled&&$('lanjut').hidden)$('intro').textContent=kecoa()?'Kecoa raksasa sepanjang 2 m menyerbu lembah, 100 sampai 1.000 m dari tempatmu tiarap. Satu peluru, satu bidikan.':'Kawanan rusa merumput 100 sampai 1.000 m dari tempatmu tiarap. Satu peluru, satu bidikan.';for(const m of['pemula','pro'])$('m-'+m).setAttribute('aria-pressed',atur.mode===m);$('fisika').checked=atur.fisika;$('animasi').checked=atur.animasi;$('ketMode').textContent=pro()?Sebut()+' mendengar tembakan sampai 600 m. Jarak diukur sendiri (E), angin dibaca dari bendera, bolt diputar sendiri.':'Bidikan stabil, pendengaran '+sebut()+' lebih pendek, jarak tampil, bolt otomatis.'}

/* ---------- Masukan ---------- */
const kunci=()=>{try{const p=kanvas.requestPointerLock();p?.catch?.(()=>{})}catch{}};
function mulai(lanjut){S.mulai();S.setAngin(angin.v);$('menu').hidden=true;document.body.classList.add('main');if(!lanjut){selesaiSinema();terbang=[];antre=[];Object.assign(g,{peluru:5,siap:true,aksi:null,elev:0,geser:0,skor:0,hsSesi:0,tembakan:0,yaw:0,pitch:-.005,teropong:false,ukur:null,gema:null});acakAngin();H8.kaw.forEach(k=>H8.isiKawanan(k,true));pesan(atur.fisika?`Kawanan ${sebut()} ada di lembah. Peluru akan jatuh dan terbawa angin.`:`Kawanan ${sebut()} ada di lembah. Peluru tepat ke titik merah.`,6)}
 g.kartu=atur.fisika;$('kartu').hidden=!g.kartu;g.main=true;petunjuk();kunci()}
function jeda(){g.main=false;tombol={};g.tahan=false;$('menu').hidden=false;document.body.classList.remove('main');$('kartu').hidden=true;$('petunjuk').textContent='';$('intro').textContent=`Permainan dijeda. Skor ${g.skor}, headshot ${g.hsSesi} di sesi ini.`;$('lanjut').hidden=false;$('mulai').textContent='Mulai baru';buku();tampilAtur();if(document.pointerLockElement)document.exitPointerLock()}
$('mulai').onclick=()=>mulai(false);$('lanjut').onclick=()=>mulai(true);
for(const m of['pemula','pro'])$('m-'+m).onclick=()=>{atur.mode=m;atur.fisika=m==='pro';simpan();tampilAtur()};
function pilihSasaran(s){atur.sasaran=s;selesaiSinema();terbang=[];darah.hapus();darah.jenis(s==='kecoa');H8.pilih(s);simpan();tampilAtur()}
function pilihDarah(on){atur.darah=on;if(!on){if(sin8)selesaiSinema();darah.hapus();for(const r of H8.daftar){darah.bersihLuka(r);r.berdarah=false}}simpan();tampilAtur()}
for(const s of['rusa','kecoa'])$('s-'+s).onclick=()=>{if(H8&&atur.sasaran!==s)pilihSasaran(s)};$('darah').onchange=e=>{if(H8)pilihDarah(e.target.checked);else e.target.checked=atur.darah};
$('fisika').onchange=e=>{atur.fisika=e.target.checked;simpan()};$('animasi').onchange=e=>{atur.animasi=e.target.checked;simpan()};
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&g.main)jeda()});
addEventListener('blur',()=>{if(g.main)jeda()});
addEventListener('mousemove',e=>{if(!g.main||sin8)return;const k=(g.teropong?fovCam():cam.fov*PI/180)/H*(g.teropong?.75:1);g.yaw=clamp(g.yaw-e.movementX*k,-.75,.75);g.pitch=clamp(g.pitch-e.movementY*k,-.2,.25)});
addEventListener('mousedown',e=>{if(!g.main)return;if(!document.pointerLockElement)kunci();if(e.button===0)tembak();if(e.button===2&&!sin8&&g.aksi?.n!=='isi'){g.teropong=!g.teropong;petunjuk()}});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('wheel',e=>{if(g.main&&g.teropong&&!sin8)g.zoom=clamp(g.zoom-Math.sign(e.deltaY),4,12)},{passive:true});
const putar=k=>{const c={KeyW:[1,0],KeyS:[-1,0],KeyD:[0,1],KeyA:[0,-1]}[k];if(!c||!atur.fisika||sin8)return;g.elev=clamp(Math.round((g.elev+c[0]*.1)*10)/10,-2,25);g.geser=clamp(Math.round((g.geser+c[1]*.1)*10)/10,-10,10);S.klik(0,4200,.1)};
addEventListener('keydown',e=>{if(!g.main)return;const k=e.code;if(k==='Space'||k.startsWith('Shift'))e.preventDefault();if(e.repeat)return;tombol[k]=.35;putar(k);if(k==='Space')sin8?lewati():bolt();if(k==='KeyR')isi();if(k==='KeyX'){g.elev=g.geser=0}if(k==='KeyE'&&!sin8)ukurJarak();
 if(k==='KeyF'&&!sin8){atur.fisika=!atur.fisika;g.kartu=atur.fisika;$('kartu').hidden=!g.kartu;simpan();pesan(atur.fisika?'Fisika peluru nyala: hitung jatuh dan angin.':'Fisika peluru mati: peluru tepat ke titik merah.')}
 if(k==='KeyV'){atur.animasi=!atur.animasi;simpan();pesan(`Animasi peluru ${atur.animasi?'nyala':'mati'}.`)}
 if(k==='KeyC'){g.kartu=!g.kartu;$('kartu').hidden=!g.kartu}petunjuk()});
addEventListener('keyup',e=>{delete tombol[e.code]});


/* ---------- Lingkar utama ---------- */
let habis=false;
function animasi(dt){ // bolt, isi, hentakan
 let buka=0,tarik=0;const a=g.aksi;if(a){a.t+=dt;const u=a.t;
  if(a.n==='bolt'){buka=ss(0,.16,u)-ss(.62,.78,u);tarik=ss(.17,.36,u)-ss(.42,.62,u);if(u>.34&&!a.ej){a.ej=1;selongsong()}}
  else{buka=ss(0,.18,u)-ss(3.2,3.4,u);tarik=ss(.2,.42,u)-ss(2.98,3.2,u);const i=floor((u-.62)/.42),f=(u-.62)/.42-i;pelurup.visible=i>=0&&i<5;if(pelurup.visible)pelurup.position.set(pelurup.userData.p.x+.01,.16-.105*ss(0,.8,f),0)}
  if(u>=a.d){if(a.n==='isi'){g.peluru=5;pelurup.visible=false;if(a.balik)g.teropong=true}g.siap=true;g.aksi=null;petunjuk()}}
 bA.rotation.x=-buka*PI/2*.95;bA.position.x=bA.userData.x-tarik*.1;bB.position.x=bB.userData.x-tarik*.1;
 bP.position.x=-.56415-(kilat.intensity>1?.004:0);
 g.kickV-=(g.kick*90+g.kickV*13)*dt;g.kick+=g.kickV*dt;kilat.intensity*=exp(-dt*40);
 g.ads=clamp(g.ads+(g.teropong?dt:-dt)*4.5,0,1);const e=ss(0,1,g.ads);alat.position.lerpVectors(HIP,ADS,e);alat.position.z+=g.kick*1.5;alat.rotation.set(g.kick*1.6+(a?.n==='isi'?.0:0),(1-e)*.05,buka*.03);alat.visible=!sin8&&!(g.teropong&&g.ads>.95)}
let wadah=[];const geoS=new THREE.CylinderGeometry(.0058,.0062,.054,12),matS=new THREE.MeshStandardMaterial({color:0xb8893c,metalness:1,roughness:.3});
function selongsong(){const m=new THREE.Mesh(geoS,matS);m.position.set(.1,-.09,-.28).applyMatrix4(cam.matrixWorld);m.rotation.set(PI/2,0,0);scene.add(m);wadah.push({m,vx:1.3+random()*.4,vy:1.3,vz:.3,t:0})}
function dunia(dt){const t=g.t;uWaktu.value=t;const w=anginDi(20,t);uAngin.value.set(w.x,w.z);
 for(const b of bendera){const a=anginDi(b.d,t),v=hypot(a.x,a.z),turun=clamp(v*2.237*4,3,82)*PI/180;b.p.rotation.y=Math.atan2(-a.z,a.x); // sudut bendera (derajat) / 4 = mph
  const p=b.g.attributes.position,q=b.asli,c=sin(turun),s=cos(turun);for(let i=0;i<p.count;i++){const x=q[i*3],y=q[i*3+1];p.setXYZ(i,x*c-y*0,y*(.45+.55*c)-x*s,sin(x*5-t*(3+v))*.09*x*min(1.2,.3+v*.15))}p.needsUpdate=true}
 for(let i=partikel.length;i--;){const p=partikel[i];p.t+=dt;const k=p.t/p.l;if(k>=1){scene.remove(p.s);p.s.material.dispose();partikel.splice(i,1);continue}p.vx=lerp(p.vx,w.x,dt*2);p.vz=lerp(p.vz,w.z,dt*2);p.vy*=1-dt*1.5;p.s.position.x+=p.vx*dt;p.s.position.y+=p.vy*dt;p.s.position.z+=p.vz*dt;p.s.scale.setScalar(p.uk*(1+k*5));p.s.material.opacity=(p.terang||.45)*(1-k)}
 for(let i=wadah.length;i--;){const s=wadah[i];s.t+=dt;s.vy-=9.8*dt;s.m.position.x+=s.vx*dt;s.m.position.y+=s.vy*dt;s.m.position.z+=s.vz*dt;s.m.rotation.x+=dt*14;s.m.rotation.z+=dt*9;const h=tinggi(s.m.position.x,s.m.position.z)+.006;if(s.m.position.y<h){s.m.position.y=h;s.vx=s.vz=0;s.vy=0;s.m.rotation.set(0,1,PI/2)}if(s.t>20){scene.remove(s.m);wadah.splice(i,1)}}}
function gambar(dtN=0){const sc=!sin8&&g.teropong&&g.ads>.95,f=sc?fovCam()*180/PI:lerp(55,34,ss(0,1,g.ads));goyang(gy);
 if(sin8)kameraSinema(dtN);else{cam.fov=f;cam.near=sc?1.5:.03;cam.position.copy(mata);cam.rotation.set(g.pitch+gy.y+g.kick*(sc?.55:.9),g.yaw+gy.x+g.kick*g.kickX*4,0)}
 cam.updateProjectionMatrix();cam.updateMatrixWorld();if(!sin8)cam.getWorldDirection(arahBidik);
 if(sin8){const p=cam.position;fokusBayangan(p.x,p.y,p.z,sin8.k>.3||sin8.fase==='akhir'?6:14)}
 else if(sc){const s=dekat(),D=s?jarakKe(s):300;if(s)fokusBayangan(s.pos.x,s.pos.y+.8,s.pos.z,max(9,D*.05));else fokusBayangan(arahBidik.x*D,mata.y+arahBidik.y*D,arahBidik.z*D,18)}else fokusBayangan(0,mata.y-.3,-4,9);
 const u=post.uniforms;u.scope.value=sc?1:0;u.waktu.value=g.t;u.angin.value=anginDi(200,g.t).x*.6;u.zoom.value=g.zoom;u.dram.value=sin8?sin8.dram||0:0;scene.environmentIntensity=.75+(sin8?.55*(sin8.k||0):0);u.geser.value.set(gy.x*90,gy.y*90-g.kick*6);
 R.setRenderTarget(rt);R.render(scene,cam);R.setRenderTarget(null);R.render(pScene,pCam);garisBidik()}
function langkahMain(dn){const dt=sin8?dn*lajuSinema(dn):dn;g.t+=dt;g.tahan=!!(tombol.ShiftLeft||tombol.ShiftRight)&&!habis&&g.main;g.napas=clamp(g.napas+(g.tahan?-dt/6:dt/4),0,1);if(g.napas<=0)habis=true;if(habis&&g.napas>.4)habis=false;
 for(const k in tombol){tombol[k]-=dn;if(tombol[k]<0){tombol[k]=.06;putar(k)}}
 animasi(dt);H8.maju(dt);darah.maju(dt);for(const r of H8.daftar)if(r.berdarah){if(!r.ada||!r.luka||!r.hidup)r.berdarah=false;else if(atur.darah&&random()<dt*7)darah.jejak(r.pos.x,r.pos.z)}majuPeluru(dt);for(let i=antre.length;i--;)if(antre[i]&&antre[i].t<=g.t)antre.splice(i,1)[0].f();dunia(dt)}
let dulu=0,fr=0,ft=0,hs2=0;
function putaran(n){const dt=min(.05,(n-dulu)/1000||0);dulu=n;if(g.main||!g.t)langkahMain(dt);else if(!sin8)H8.maju(dt*.6);gambar(g.main?dt:0);if(g.main&&n-hs2>90){hs2=n;hud()}
 if(g.main){fr++;ft+=dt;if(ft>2.5){const f=fr/ft;if(f<42&&skala>.75){skala=max(.75,skala*.82);ukur()}fr=ft=0}}requestAnimationFrame(putaran)}

/* ---------- Mulai ---------- */
(async()=>{try{
 ukur();mata.set(0,tinggi(0,0)+.42,0);
 const[langit,rif,semak,batu]=await Promise.all([new RGBELoader(man).loadAsync(A+'qwantani_late_afternoon_puresky/qwantani_late_afternoon_puresky.hdr'),muat('bolt_action_rifle_7_62'),muat('shrub_03'),muat('rock_07')]);
 // matahari diambil dari piksel paling terang di HDRI
 langit.mapping=THREE.EquirectangularReflectionMapping;{const{data,width:w,height:h}=langit.image;let m=-1,mi=0;for(let i=0;i<w*h;i++){const v=THREE.DataUtils.fromHalfFloat(data[i*4+1]);if(v>m){m=v;mi=i}}
  const u=(mi%w+.5)/w,v=1-(floor(mi/w)+.5)/h,el=(v-.5)*PI,az=(u-.5)*2*PI,ingin=2.35; // dari belakang kiri penembak; three: u = atan2(z,x)/2pi+.5
  arahSurya.set(cos(el)*cos(ingin),sin(el),cos(el)*sin(ingin));const asli=az,baru=Math.atan2(arahSurya.z,arahSurya.x);const rot=asli-baru;scene.backgroundRotation.y=rot;scene.environmentRotation.y=rot;g.surya={el,m,rot}}
 scene.background=scene.environment=langit;scene.environmentIntensity=.75;
 siapSenapan(rif);buatBendera();const tanam=medan();hiasan(tanam,semak,batu);darah=buatDarah({scene,tinggi,kabut:debu});H8=await buatHewan({scene,man,tinggi,terlihat,bersihLuka:darah.bersihLuka,sasaran:sebut()});darah.jenis(kecoa());
 pesan('');buku();tampilAtur();$('muat').hidden=true;$('mulai').disabled=false;
 requestAnimationFrame(putaran);window.__siap=true}catch(e){console.error(e);$('intro').textContent='Game gagal dimuat: '+(e.message||e)+'. Pastikan WebGL2 aktif, lalu muat ulang halaman.'}})();
window.__g={pilihSasaran,pilihDarah,scene,g,H8:()=>H8,mata,tinggi,B,nol,R,cam,THREE,atur,cat,arahBidik,mulai,tembak,langkahMain,gambar,gy,goyang,anginDi,setAngin:a=>angin=a,terbang:()=>terbang,sin8:()=>sin8,lewati,kartu};
