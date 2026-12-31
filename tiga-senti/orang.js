// Gambar para pengangkut: jalan dan lari dari klip model, lalu tangan dan kaki diarahkan ke pikulan lewat kode.
import*as T from'three';import{clone}from'./vendor/SkeletonUtils.js';import{TIM}from'./tim.js';
const V=(...a)=>new T.Vector3(...a),qa=new T.Quaternion(),qb=new T.Quaternion(),BAHU=1.5,LANTAI=.16;
export const tinggiPikul=u=>LANTAI+(BAHU-LANTAI)*u;
const putar=(b,q)=>{b.getWorldQuaternion(qa);b.parent.getWorldQuaternion(qb);b.quaternion.copy(qb.invert().multiply(q.clone().multiply(qa)));b.updateMatrixWorld(true)};
const arahkan=(b,anak,ke)=>{const p=b.getWorldPosition(V());putar(b,new T.Quaternion().setFromUnitVectors(anak.getWorldPosition(V()).sub(p).normalize(),ke.clone().sub(p).normalize()))};
// dua ruas (lengan atas + bawah, paha + betis) supaya ujungnya sampai ke titik; siku atau lutut menekuk ke arah 'lipat'
function jangkau(a,b,c,ke,lipat){const A=a.getWorldPosition(V()),B=b.getWorldPosition(V()),C=c.getWorldPosition(V()),la=A.distanceTo(B),lb=B.distanceTo(C),n=ke.clone().sub(A),d=Math.min(la+lb-.004,Math.max(Math.abs(la-lb)+.02,n.length()));n.normalize();
 const j=(la*la-lb*lb+d*d)/(2*d),h=Math.sqrt(Math.max(0,la*la-j*j)),s=lipat.clone().addScaledVector(n,-lipat.dot(n)).normalize();arahkan(a,b,A.clone().addScaledVector(n,j).addScaledVector(s,h));arahkan(b,c,A.addScaledVector(n,d))}
const WARNA=[[.62,.47,.32],[.36,.47,.6],[.66,.37,.27],[.42,.52,.33]];
export function siapOrang(gltf,kayu){
 const klip=n=>gltf.animations.find(a=>a.name===n);
 class Orang{
  constructor(k){this.akar=clone(gltf.scene);this.akar.scale.multiplyScalar([1.03,.97,1,.95][k]);this.b={};this.akar.traverse(o=>{if(o.isBone||/mixamorig/.test(o.name))this.b[o.name.replace(/^mixamorig:?/,'')]=o;if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.material=o.material.clone();o.material.color.setRGB(...WARNA[k])}});
   this.mx=new T.AnimationMixer(this.akar);this.a={};for(const n of['Idle','Walk','Run']){const a=this.a[n]=this.mx.clipAction(klip(n));a.play();a.setEffectiveWeight(n==='Idle'?1:0);a.time=k*.23}this.w={Idle:1,Walk:0,Run:0};this.jongkok=0;this.pegang=0;this.nunduk=0}
  gerak(dt,o,tim){const v=o.v,W=this.w,m=v>3?'Run':v>.12?'Walk':'Idle';for(const n in W){W[n]+=((n===m?1:0)-W[n])*Math.min(1,dt*9);this.a[n].setEffectiveWeight(W[n])}this.a.Walk.setEffectiveTimeScale(Math.max(.25,v/1.65));this.a.Run.setEffectiveTimeScale(Math.max(.5,v/4.9));this.mx.update(dt);
   const b=this.b,pikul=o.st==='pikul',hal=(n,t,k)=>{this[n]+=(t-this[n])*Math.min(1,dt*k)};hal('pegang',pikul?1:0,7);hal('nunduk',o.st==='sembunyi'?1:0,6);
   const jk=pikul?(1-tim.u)*.62+.04:this.nunduk*.5;hal('jongkok',jk,pikul?12:7);
   this.akar.position.set(o.x,0,o.z);this.akar.rotation.y=o.arah+Math.PI;this.akar.updateMatrixWorld(true);
   const dep=V(Math.sin(o.arah),0,Math.cos(o.arah));if(o.luka&&v>.1)putar(b.Spine,new T.Quaternion().setFromAxisAngle(dep,.1+.13*Math.sin(this.a.Walk.time/this.a.Walk.getClip().duration*Math.PI*2)));if(this.jongkok<.01&&this.pegang<.01)return;
   const kanan=V(-dep.z,0,dep.x),kaki=['Left','Right'].map(s=>[s,b[s+'Foot'].getWorldPosition(V()),b[s+'Foot'].getWorldQuaternion(new T.Quaternion())]);
   const h=b.Hips.getWorldPosition(V());h.y-=this.jongkok;h.addScaledVector(dep,-this.jongkok*.35);b.Hips.position.copy(b.Hips.parent.worldToLocal(h));b.Hips.updateMatrixWorld(true);
   putar(b.Spine,new T.Quaternion().setFromAxisAngle(kanan,-(this.jongkok*1.15+.05*this.pegang)));
   for(const[s,p,q]of kaki){jangkau(b[s+'UpLeg'],b[s+'Leg'],b[s+'Foot'],p,dep.clone().addScaledVector(kanan,s==='Left'?-.25:.25));const f=b[s+'Foot'];f.parent.getWorldQuaternion(qb);f.quaternion.copy(qb.invert().multiply(q));f.updateMatrixWorld(true)}
   putar(b.Neck,new T.Quaternion().setFromAxisAngle(kanan,this.jongkok*.8));
   if(this.pegang>.05){const y=tinggiPikul(tim.u)+(tim.goyang||0),pus=V(o.x,0,o.z).addScaledVector(kanan,.2*o.s);for(const[n,jauh]of[['Left',.36],['Right',.2]]){const ke=pus.clone().addScaledVector(dep,jauh);ke.y=y+.02;const t=b[n+'Hand'].getWorldPosition(V()).lerp(ke,this.pegang);jangkau(b[n+'Arm'],b[n+'ForeArm'],b[n+'Hand'],t,V(0,-1,0).addScaledVector(kanan,n==='Left'?-.7:.7))}}}
  // bola kena, supaya peluru tidak menembus teman sendiri
  bola(){const p=this.akar.position,t=1-this.jongkok*.6;return[[V(p.x,.45*t,p.z),.28],[V(p.x,1*t,p.z),.32],[V(p.x,1.5*t,p.z),.26]]}
 }
 // regu: empat orang + dua pikulan + bawang yang ikut terangkat
 return class Regu{
  static Orang=Orang;
  constructor(S,bawang){this.g=new T.Group();this.g.userData.regu=true;S.add(this.g);this.bawang=bawang;this.O=[0,1,2,3].map(k=>{const o=new Orang(k);this.g.add(o.akar);return o});this.kayu=new T.Group();this.g.add(this.kayu);const pj=TIM.ujung*2+1.5;
   for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.06,.07,pj,10).rotateX(Math.PI/2),kayu);p.position.x=s*(TIM.sampingPikul-.2);p.castShadow=p.receiveShadow=true;this.kayu.add(p)}
   for(const z of[-.75,.75]){const p=new T.Mesh(new T.CylinderGeometry(.05,.05,TIM.sampingPikul*2,8).rotateZ(Math.PI/2),kayu);p.position.set(0,.08,z);p.castShadow=true;this.kayu.add(p)}this.y0=bawang.position.y;this.jam=0}
  gerak(dt,tim){this.jam+=dt*tim.v*3.8;tim.goyang=Math.sin(this.jam*2)*.025*Math.min(1,tim.v*2);const y=tinggiPikul(tim.u)+tim.goyang;this.kayu.position.set(tim.p[0],y,tim.p[1]);this.kayu.rotation.set(0,tim.arah,Math.sin(this.jam)*.012);
   this.bawang.position.set(tim.p[0],this.y0+y-LANTAI+.1,tim.p[1]);this.bawang.rotation.set(0,.8+tim.arah,Math.sin(this.jam)*.02);tim.O.forEach((o,k)=>this.O[k].gerak(dt,o,tim))}}}
