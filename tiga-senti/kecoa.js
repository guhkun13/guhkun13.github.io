// Kecoa raksasa: model dibuat dari kode (meniru kecoa Amerika), tubuh sekitar 2 m supaya terlihat dari jauh.
import*as T from'three';
const R=Math.random,V=(...a)=>new T.Vector3(...a);
const gabung=L=>{const P=[],N=[],U=[];for(let g of L){g=g.index?g.toNonIndexed():g;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);U.push(...g.attributes.uv.array)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));return g};
const ruas=(a,b,r0,r1,n=7)=>{const d=b.clone().sub(a),l=d.length();return new T.CylinderGeometry(r1,r0,l,n).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize())).translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)};
const elips=(x,y,z,atas)=>{const g=atas?new T.SphereGeometry(1,36,14,0,7,0,Math.PI*.56):new T.SphereGeometry(1,32,20);g.scale(x,y,z);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/x*.5+.5,p.getZ(i)/z*.5+.5);return g};
const kain=f=>{const c=document.createElement('canvas');c.width=c.height=512;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export function siapKecoa(){
 const cat=(map,color,roughness)=>new T.MeshStandardMaterial({map,color,roughness,side:T.DoubleSide});
 const bintik=(k,n,w)=>{for(let i=0;i<n;i++){k.fillStyle=w;k.globalAlpha=R()*.25;k.fillRect(R()*512,R()*512,1+R()*3,1+R()*9)}k.globalAlpha=1};
 const sayapT=kain(k=>{const g=k.createLinearGradient(0,0,0,512);g.addColorStop(0,'#8a4a20');g.addColorStop(1,'#6b2f12');k.fillStyle=g;k.fillRect(0,0,512,512);k.strokeStyle='#3a1608';k.globalAlpha=.5;for(let s=-1;s<2;s+=2)for(let i=0;i<13;i++){k.lineWidth=i%4?1.2:2.6;k.beginPath();k.moveTo(256+s*(10+i*7),512);k.quadraticCurveTo(256+s*(30+i*24),300,256+s*(6+i*20),0);k.stroke()}k.globalAlpha=1;k.lineWidth=5;k.beginPath();k.moveTo(262,512);k.quadraticCurveTo(230,220,292,0);k.stroke();bintik(k,900,'#2a0e04')});
 const perutT=kain(k=>{k.fillStyle='#6a3517';k.fillRect(0,0,512,512);for(let i=0;i<11;i++){k.fillStyle='#2c1206';k.fillRect(0,i*47,512,9);k.fillStyle='#9a5a2c';k.fillRect(0,i*47+9,512,5)}bintik(k,600,'#1c0a03')});
 const dadaT=kain(k=>{k.fillStyle='#c08a48';k.fillRect(0,0,512,512);k.fillStyle='#4a1d0b';for(const s of[-1,1]){k.beginPath();k.ellipse(256+s*78,262,104,140,s*.25,0,7);k.fill()}k.fillRect(236,150,40,260);bintik(k,500,'#2a0e04')});
 const kakiT=kain(k=>{k.fillStyle='#7d3f1a';k.fillRect(0,0,512,512);bintik(k,900,'#2a0e04')});
 const M={sayap:cat(sayapT,0xffffff,.3),perut:cat(perutT,0xffffff,.45),dada:cat(dadaT,0xffffff,.28),kaki:cat(kakiT,0xffffff,.45),kepala:cat(kakiT,0xb08060,.35),mata:new T.MeshStandardMaterial({color:0x0a0706,roughness:.12}),antena:cat(kakiT,0xffc090,.6)};
 const G={perut:gabung([elips(.41,.19,.86),ruas(V(.12,.02,-.78),V(.26,.08,-1.08),.03,.008),ruas(V(-.12,.02,-.78),V(-.26,.08,-1.08),.03,.008)]),sayap:elips(.46,.25,1.02,true),dada:elips(.42,.19,.33),
  kepala:gabung([elips(.17,.2,.17),...[1,-1].flatMap(s=>[ruas(V(s*.06,-.14,.08),V(s*.12,-.26,.17),.02,.014),ruas(V(s*.12,-.26,.17),V(s*.07,-.33,.24),.014,.01)])]),mata:gabung([1,-1].map(s=>elips(.06,.1,.08).translate(s*.135,.05,.05)))};
 // kaki: pangkal, lutut, pergelangan, ujung (relatif terhadap pangkal; tanah di y=-.42)
 const buatKaki=(s,L)=>{const p=L.map(([x,y,z])=>V(x*s,y,z)),duri=[];for(let i=1;i<7;i++){const a=p[1].clone().lerp(p[2],i/7);for(const q of[1,-1])duri.push(ruas(a,a.clone().add(V(s*.05,-.03,q*.07)),.008,.002,4))}return gabung([ruas(p[0],p[1],.065,.045),new T.SphereGeometry(.046,8,6).translate(...p[1]),ruas(p[1],p[2],.036,.02),ruas(p[2],p[3],.018,.01),...duri])};
 const BENTUK=[[.2,.45,[[0,0,0],[.3,.1,.28],[.46,-.36,.5],[.52,-.42,.68]]],[.24,.12,[[0,0,0],[.44,.16,.02],[.78,-.36,-.12],[.95,-.42,-.16]]],[.22,-.2,[[0,0,0],[.44,.2,-.3],[.78,-.35,-.86],[.88,-.42,-1.08]]]];
 const kaki=[1,-1].flatMap(s=>BENTUK.map(([x,z,L],i)=>({g:buatKaki(s,L),x:x*s,z,s,f:(i+(s>0?0:1))%2*Math.PI})));
 const antena=[1,-1].map(s=>new T.TubeGeometry(new T.CatmullRomCurve3([V(0,0,0),V(s*.12,.22,.25),V(s*.4,.42,.8),V(s*.72,.38,1.35),V(s*.95,.2,1.75)]),26,.011,5));
 // isi r dengan bagian tubuh; r.mx meniru AnimationMixer supaya perilakunya sama dengan rusa
 return{buat(r){const tb=r.tubuh=new T.Group();r.akar.add(tb);r.mesh=[];const pas=(g,m,bag,x,y,z,ke=tb)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.userData={bag,mat:m};o.castShadow=o.receiveShadow=true;ke.add(o);r.mesh.push(o);return o};
   pas(G.perut,M.perut,'badan',0,.5,-.35);pas(G.sayap,M.sayap,'badan',0,.52,-.4);pas(G.dada,M.dada,'dada',0,.57,.5);r.kpl=pas(G.kepala,M.kepala,'kepala',0,.5,.86);pas(G.mata,M.mata,'kepala',0,0,0,r.kpl);
   r.ant=antena.map((g,i)=>pas(g,M.antena,'tanduk',i?-.06:.06,.08,.12,r.kpl));r.kk=kaki.map(k=>Object.assign(pas(k.g,M.kaki,'kaki',k.x,.42,k.z),{k}));
   r.fs=R()*6;r.jam=R()*9;const diam={stop(){}};r.ak={'Die.000':diam,'Die.001':diam};r.kini={timeScale:1,time:0};
   r.mx={stopAllAction(){tb.rotation.z=0;tb.position.y=0;r.sisiMati=0},update(dt){r.jam+=dt;const j=r.jam,l=r.laju||0,mati=r.sisiMati,t=r.tMati||0;
    if(mati){const u=Math.min(1,t/.6),e=u*u*(3-2*u);const b=r.balik??1;tb.rotation.z=mati*Math.PI*e*b;tb.position.y=(b<1?-.2:.76)*e+Math.sin(u*Math.PI)*.35}
    else{r.fs+=dt*(l>.2?5+l*1.7:0);tb.position.y=l>.2?Math.abs(Math.sin(r.fs))*.035:Math.sin(j*1.7)*.008}
    const kejang=mati?Math.exp(-t*.55):0;for(const o of r.kk){const{s,f}=o.k,p=r.fs+f;if(mati)o.rotation.set(0,Math.sin(j*23+f*2+o.k.z*9)*.3*kejang,s*(.25*Math.min(1,t)+Math.sin(j*19+o.k.z*7)*.22*kejang));else{const a=Math.min(1,l/3);o.rotation.set(0,Math.sin(p)*.42*a,s*Math.max(0,Math.cos(p))*.3*a)}}
    r.ant.forEach((o,i)=>{const k=mati?kejang:1;o.rotation.set(Math.sin(j*2.3+i*2)*.16*k,Math.sin(j*1.6+i*3.4)*.3*k,0)});r.kpl.rotation.x=l>.2||mati?0:Math.sin(j*.9)*.12}};
 }}}
