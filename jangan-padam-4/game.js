{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,hp=matchMedia('(pointer:coarse)').matches;
if(!window.THREE)$('muat').textContent='Mesin 3D gagal dimuat. Periksa koneksi, lalu muat ulang halaman.';
const V3=THREE.Vector3,rd=new THREE.WebGLRenderer({canvas:$('c'),antialias:!hp,powerPreference:'high-performance'});
rd.outputEncoding=THREE.sRGBEncoding;rd.toneMapping=THREE.ACESFilmicToneMapping;rd.toneMappingExposure=1.2;rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.shadowMap.autoUpdate=false;
const sc=new THREE.Scene();sc.background=new THREE.Color('#04060c');sc.fog=new THREE.Fog('#04060c',6,26);
const cam=new THREE.PerspectiveCamera(68,1.6,.04,70);cam.rotation.order='YXZ';sc.add(cam);
const rnd=(a,b)=>a+Math.random()*(b-a),ease=(a,b,k)=>a+(b-a)*Math.min(1,k),acak=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

// ---------- tekstur kanvas ----------
const tex=(w,h,f,rep=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const bercak=(g,w,h,n,c)=>{for(let i=0;i<n;i++){const x=rnd(0,w),y=rnd(0,h),r=rnd(10,w*.22),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}};
const kayu=(a,b,n)=>tex(512,512,(g,w,h)=>{const p=h/n;for(let i=0;i<n;i++){g.fillStyle=i%2?a:b;g.fillRect(0,i*p,w,p);g.globalAlpha=.17;for(let k=0;k<22;k++){g.strokeStyle=k%3?'#140b06':'#b98a62';g.beginPath();const y=i*p+rnd(2,p-2);g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rnd(-5,5),w*.6,y+rnd(-5,5),w,y);g.stroke()}g.globalAlpha=1;g.fillStyle='#0c0705';g.fillRect(0,i*p,w,3)}bercak(g,w,h,8,'rgba(10,5,2,.3)')});
const tembok=tex(512,512,(g,w,h)=>{g.fillStyle='#b3a88c';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${Math.random()<.5?'50,36,20':'230,220,196'},.06)`;g.fillRect(rnd(0,w),rnd(0,h),3,3)}g.save();g.scale(1,2.2);bercak(g,w,h/2.2,14,'rgba(60,42,22,.14)');g.restore();const y=h*.72;g.fillStyle='#4a2a17';g.fillRect(0,y,w,h-y);for(let i=0;i<8;i++){g.fillStyle='#2c170b';g.fillRect(i*64,y,4,h-y);g.strokeStyle='#6f4526';g.lineWidth=3;g.strokeRect(i*64+13,y+20,42,h-y-56)}g.fillStyle='#6b3f20';g.fillRect(0,y-7,w,11);g.fillStyle='#24130a';g.fillRect(0,h-22,w,22)});
const tegel=tex(256,256,(g,w,h)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#7a3f26':'#874a2d';g.fillRect(i*64,j*64,64,64)}g.fillStyle='#3a1c10';for(let i=0;i<4;i++){g.fillRect(i*64,0,3,h);g.fillRect(0,i*64,w,3)}bercak(g,w,h,10,'rgba(20,8,4,.42)')});
const kawung=(a,b,c)=>tex(256,256,g=>{g.fillStyle=a;g.fillRect(0,0,256,256);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*64+32,y=j*64+32;for(let k=0;k<4;k++){g.save();g.translate(x,y);g.rotate(Math.PI/4+k*Math.PI/2);g.fillStyle=b;g.beginPath();g.ellipse(21,0,19,11,0,0,7);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(21,0,7,3,0,0,7);g.fill();g.restore()}}});
const parang=(a,b,c)=>tex(256,256,g=>{g.fillStyle=a;g.fillRect(0,0,256,256);g.lineWidth=9;for(let i=-4;i<8;i++){g.strokeStyle=b;g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64+256,256);g.stroke();for(let k=0;k<8;k++){g.fillStyle=c;g.beginPath();g.ellipse(i*64+30+k*32,k*32,13,7,-.5,0,7);g.fill()}}});
const tikar=tex(128,128,g=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#a08650':'#8a713f';g.fillRect(i*16,j*16,16,16);g.fillStyle='#0002';if((i+j)%2)g.fillRect(i*16,j*16+7,16,2);else g.fillRect(i*16+7,j*16,2,16)}});
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.85,...o}),B=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
const mt={dinding:M('#fff',{map:tembok}),lantai:M('#fff',{map:tegel,roughness:.5}),atap:M('#fff',{map:kayu('#2e1d13','#38241a',6)}),kayu:M('#fff',{map:kayu('#6a4024','#744829',3),roughness:.55}),tua:M('#fff',{map:kayu('#3b2115','#46291a',3),roughness:.6}),ukir:M('#fff',{map:tex(128,256,g=>{g.fillStyle='#4a2814';g.fillRect(0,0,128,256);g.strokeStyle='#9a6a30';g.lineWidth=4;g.strokeRect(10,10,108,236);for(let y=40;y<230;y+=44)for(const s of[-1,1]){g.beginPath();g.arc(64+s*18,y,16,0,5);g.stroke();g.beginPath();g.arc(64+s*18,y,6,0,7);g.stroke()}},false),roughness:.55}),kuning:M('#94691f',{metalness:.55,roughness:.35}),besi:M('#25221f',{metalness:.3,roughness:.6}),tanah:M('#6b3a22'),gelap:M('#120c08'),putih:M('#b8ab8c'),karung:M('#8a734c'),tikar:M('#fff',{map:tikar}),rotan:M('#8a5c2a'),b1:M('#fff',{map:kawung('#2b1408','#b98a4a','#33180a'),side:2}),b2:M('#fff',{map:parang('#10182f','#c6b68c','#5c2f14'),side:2}),b3:M('#fff',{map:kawung('#141c38','#a7b0c0','#141c38'),side:2}),b4:M('#fff',{map:parang('#4a1f10','#d0b27a','#1f0d06'),side:2}),kelambu:M('#c9c6b8',{transparent:true,opacity:.2,side:2,depthWrite:false}),tumbuh:M('#142015')};

// ---------- alat bangun ----------
let P=sc;const solids=[],walls=[],grup={};
const ruang=n=>{P=grup[n]=grup[n]||new THREE.Group();if(!P.parent)sc.add(P)};
const add=(g,m,x,y,z,p=P,ry=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=o.receiveShadow=true;p.add(o);return o};
const bx=(w,h,d,m,x,y,z,p,ry)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,p,ry);
const cyl=(a,b,h,m,x,y,z,p,s=16)=>add(new THREE.CylinderGeometry(a,b,h,s),m,x,y,z,p);
const bola=(r,m,x,y,z,p)=>add(new THREE.SphereGeometry(r,14,10),m,x,y,z,p);
const putar=(L,m,x,y,z,p)=>add(new THREE.LatheGeometry(L.map(a=>new THREE.Vector2(...a)),20),m,x,y,z,p);
const block=(x,z,w,d)=>{const s={x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2};solids.push(s);return s};
const fit=(m,k=3)=>{const p=m.geometry.attributes.position,n=m.geometry.attributes.normal,u=m.geometry.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i)+m.position.x,y=p.getY(i)+m.position.y,z=p.getZ(i)+m.position.z;Math.abs(n.getY(i))>.5?u.setXY(i,z/2,x/2):u.setXY(i,(Math.abs(n.getX(i))>.5?z:x)/k,y/k)}return m};
const wall=(ax,c,a,b,ops=[],h=3)=>{const T=.16,X=ax==='x',kot=(w,hh,d,m,at,y)=>X?bx(w,hh,d,m,at,y,c):bx(d,hh,w,m,c,y,at),put=(p,q,y0,y1)=>{if(q-p>.01&&y1-y0>.01)fit(kot(q-p,y1-y0,T,mt.dinding,(p+q)/2,(y0+y1)/2))},col=(p,q)=>{if(q-p>.01)walls.push(X?block((p+q)/2,c,q-p,T):block(c,(p+q)/2,T,q-p))};let at=a,from=a;
 for(const o of ops.sort((m,n)=>m.at-n.at)){const p=o.at-o.w/2,q=o.at+o.w/2;put(at,p,0,h);put(p,q,o.y1,h);if(o.win)put(p,q,0,o.y0);else{col(from,p);from=q}at=q;const H=o.y1-o.y0;for(const s of[-1,1])kot(.08,H,.24,mt.tua,o.at+s*o.w/2,o.y0+H/2);kot(o.w+.2,.1,.26,mt.tua,o.at,o.y1);if(o.win){kot(o.w+.2,.07,.24,mt.tua,o.at,o.y0);for(let i=1;i<5;i++)kot(.035,H,.04,mt.tua,o.at-o.w/2+i*o.w/5,o.y0+H/2)}}
 put(at,b,0,h);col(from,b)};
const D=(at,w=.96)=>({at,w,y0:0,y1:2.12}),J=at=>({at,w:1.3,y0:.95,y1:2.3,win:1});
const lantai=(x0,x1,z0,z1,h=3)=>{fit(bx(x1-x0,.1,z1-z0,mt.lantai,(x0+x1)/2,-.05,(z0+z1)/2));fit(bx(x1-x0,.1,z1-z0,mt.atap,(x0+x1)/2,h+.05,(z0+z1)/2))};
const meja=(x,z,w,d,h=.72,m=mt.kayu)=>{bx(w,.05,d,m,x,h,z);bx(w-.08,.12,d-.08,m,x,h-.08,z);for(const a of[-1,1])for(const b of[-1,1])bx(.06,h,.06,mt.tua,x+a*(w/2-.05),h/2,z+b*(d/2-.05));block(x,z,w,d)};
const kursi=(x,z,r,p=P)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=r;p.add(g);bx(.44,.04,.42,mt.rotan,0,.43,0,g);for(const a of[-.19,.19])for(const b of[-.18,.18])bx(.045,.43,.045,mt.tua,a,.21,b,g);for(const a of[-.19,.19])bx(.045,.6,.045,mt.tua,a,.72,-.19,g);for(const a of[-.1,0,.1])bx(.03,.42,.02,mt.tua,a,.68,-.19,g);bx(.46,.1,.04,mt.tua,0,.98,-.19,g);return g};
const lemari=(x,z,w,d,h,sisi)=>{bx(w,h,d,mt.tua,x,h/2,z);bx(w+.08,.07,d+.08,mt.kayu,x,h,z);const X=sisi==='x+'||sisi==='x-',s=sisi[1]==='+'?1:-1;for(const a of[-1,1])X?bx(.02,h-.3,d/2-.06,mt.ukir,x+s*(w/2+.005),h/2,z+a*d/4):bx(w/2-.06,h-.3,.02,mt.ukir,x+a*w/4,h/2,z+s*(d/2+.005));block(x,z,w,d)};
const ranjang=(x,z,w,l)=>{bx(w,.1,l,mt.tua,x,.42,z);bx(w-.08,.14,l-.08,mt.putih,x,.53,z);bx(w-.06,.05,l*.6,mt.b1,x,.62,z+l*.17);bx(w*.7,.1,.3,mt.putih,x,.65,z-l/2+.25);bx(w,.55,.05,mt.ukir,x,.85,z-l/2);for(const a of[-1,1])for(const b of[-1,1])bx(.06,2,.06,mt.tua,x+a*w/2,1,z+b*l/2);for(const b of[-1,1])bx(w,.05,.05,mt.tua,x,2,z+b*l/2);for(const a of[-1,1])bx(.05,.05,l,mt.tua,x+a*w/2,2,z);for(const a of[-1,1]){const k=bx(.01,1.35,l,mt.kelambu,x+a*w/2,1.32,z);k.castShadow=false}block(x,z,w,l)};
const tempayan=(x,z,s=1)=>{putar([[.01,0],[.18,.01],[.3,.25],[.33,.45],[.26,.66],[.2,.72],[.24,.78],[.2,.78]].map(a=>a.map(v=>v*s)),mt.tanah,x,0,z);block(x,z,.56*s,.56*s)};

// ---------- rumah ----------
ruang('rumah');
wall('x',0,-10,10,[J(-7.5),D(0,2.2),J(7.5)]);wall('z',-5,-13,0,[D(-4.5)]);wall('z',5,-13,0,[D(-2.5)]);wall('x',-9,-10,5,[D(-7.5),D(-3.4),D(0),D(3.4)]);wall('z',-1.7,-13,-9);wall('z',1.7,-13,-9);wall('x',-13,-10,10,[J(-7),J(-3),J(3.2),J(8.2)]);wall('z',-10,-13,0,[J(-4.5)]);wall('z',10,-13,0,[J(-2.2),J(-6.6)]);wall('x',-5,5,10,[D(7.5)]);
lantai(-10,10,-13,0);lantai(-5.4,5.4,0,7.4,3.05);
for(const x of[-5,-1.6,1.6,5])for(const z of[3.6,7]){if(Math.abs(x)<2&&z<4)continue;bx(.24,3,.24,mt.kayu,x,1.5,z);bx(.38,.3,.38,mt.gelap,x,.15,z);bx(.34,.2,.34,mt.ukir,x,2.8,z);block(x,z,.3,.3)}
for(const x of[-5,5]){bx(.1,.08,7,mt.kayu,x,.78,3.5);for(let z=.3;z<7;z+=.28)bx(.05,.76,.05,mt.tua,x,.38,z);block(x,3.5,.2,7)}bx(10,.08,.1,mt.kayu,0,.78,7);for(let x=-4.8;x<5;x+=.28)bx(.05,.76,.05,mt.tua,x,.38,7);block(0,7,10,.2);
for(let i=0;i<4;i++)bx(10.4,.14,.12,mt.tua,0,2.95,1.2+i*1.7);for(const z of[-2.6,-6.4])bx(10,.18,.16,mt.tua,0,2.9,z);
// pendopo
meja(3.4,.62,.7,.5);meja(-4.2,5.2,.6,1.6,.42);bx(.6,.02,1.4,mt.tikar,-4.2,.45,5.2);
for(const s of[-1,1])bx(.09,1.5,.09,mt.ukir,-3.4+s*.62,.75,.75);bx(1.5,.12,.12,mt.ukir,-3.4,1.52,.75);block(-3.4,.75,1.4,.3);const gong=new THREE.Group();gong.position.set(-3.4,1.48,.75);sc.add(gong);{const a=cyl(.42,.42,.09,mt.kuning,0,-.6,0,gong,32);a.rotation.x=Math.PI/2;bola(.1,mt.kuning,0,-.6,.05,gong);for(const s of[-1,1])bx(.012,.25,.012,mt.karung,s*.25,-.12,0,gong)}
kursi(4.2,3,-1.6);block(4.2,3,.44,.44);kursi(4.2,4.4,-1.5);block(4.2,4.4,.44,.44);tempayan(-4.4,2.6,.8);
// dalem
for(const x of[-2.2,2.2])for(const z of[-2.6,-6.4]){bx(.28,3,.28,mt.kayu,x,1.5,z);bx(.42,.34,.42,mt.gelap,x,.17,z);bx(.31,.9,.31,mt.ukir,x,2.2,z);block(x,z,.36,.36)}
bx(2,.02,2.6,mt.tikar,0,.012,-4.5);bx(.5,.1,.3,mt.b2,-.55,.08,-5.5);const jarik=bx(.62,.07,.42,mt.b1,.5,.06,-3.7,sc);
meja(-4.45,-7.4,.75,1.5);{putar([[.01,0],[.13,0],[.17,.1],[.16,.1],[.12,.02]],mt.rotan,-4.4,.745,-6.95);for(let i=0;i<5;i++){const c=cyl(.016,.016,.2,mt.putih,-4.46+i*.03,.83,-6.95+(i%2)*.04);c.rotation.z=.25-i*.1}for(let i=0;i<3;i++)bx(.07,.025,.045,i%2?mt.b4:mt.kuning,-4.25,.76+i*.026,-7.25,P,i*.3)}
lemari(4.62,-6.4,.6,1.7,2,'x-');lemari(-4.62,-1.6,.6,1.3,1.1,'x+');putar([[.01,0],[.09,0],[.13,.13],[.05,.24],[.08,.3]],mt.b3,-4.6,1.14,-1.6);
for(const[x,z,m]of[[4.9,-4.4,0],[-4.9,-2.9,1]]){bx(.04,.75,.6,mt.tua,x,1.75,z);bx(.045,.62,.48,M('#fff',{map:tex(128,160,g=>{g.fillStyle='#6d5d40';g.fillRect(0,0,128,160);g.fillStyle='#2a2016';g.beginPath();g.ellipse(64,150,46,54,0,0,7);g.fill();g.fillStyle='#a98f66';g.beginPath();g.ellipse(64,66,23,29,0,0,7);g.fill();g.fillStyle='#1b140d';g.beginPath();m?g.arc(64,50,25,3.1,6.3):g.ellipse(64,44,27,15,0,0,7);g.fill();if(m){g.beginPath();g.arc(64,24,11,0,7);g.fill()}for(const s of[-9,9]){g.fillRect(64+s-3,64,6,3)}g.fillRect(56,82,16,2)},false)}),x*.999-Math.sign(x)*.004,1.75,z)}
const goyang=new THREE.Group();goyang.position.set(3.7,0,-1.3);goyang.rotation.y=-2.4;sc.add(goyang);{const k=kursi(0,0,0,goyang);for(const s of[-1,1])bx(.05,.05,.9,mt.tua,s*.19,.03,0,k)}block(3.7,-1.3,.5,.5);
// kamar Simbah
ranjang(-4.2,-11.7,1.3,2);meja(-2.25,-12.55,.7,.6);lemari(-2.05,-10.6,.5,.9,1.7,'x-');
// kamar Ratri
ranjang(4.3,-11.8,1,1.8);meja(2.25,-12.55,.7,.6);bx(.6,.4,.4,mt.ukir,2.15,.2,-10.6);block(2.15,-10.6,.6,.4);
const bolaR=add(new THREE.IcosahedronGeometry(.11,1),M('#a5732f',{flatShading:true}),3.1,.11,-11.2,sc);
// ruang batik
const kain=[];[[-6.4,-1.6,'b1'],[-8.3,-1.3,'b3'],[-6.5,-6.4,'b2'],[-8.6,-5.3,'b4'],[-6.6,-7.7,'b3']].forEach(([x,z,m],i)=>{bx(1.7,.05,.05,mt.rotan,x,2.2,z);for(const s of[-1,1]){bx(.04,.8,.02,mt.karung,x+s*.8,2.6,z)}const g=new THREE.PlaneGeometry(1.5,1.75,10,10);{const u=g.attributes.uv;for(let k=0;k<u.count;k++)u.setXY(k,u.getX(k)*2,u.getY(k)*2.3)}const o=add(g,mt[m],x,1.3,z,sc);o.userData.a=[...g.attributes.position.array];o.userData.f=i*1.7;kain.push(o)});
putar([[.01,0],[.24,0],[.27,.3],[.2,.34]],mt.tanah,-8.4,0,-3.2);putar([[.01,.34],[.16,.36],[.24,.44],[.22,.44],[.01,.38]],mt.besi,-8.4,0,-3.2);block(-8.4,-3.2,.5,.5);for(const[x,z]of[[-7.6,-3.4],[-8.7,-4],[-9.1,-2.7]]){cyl(.17,.15,.2,mt.kayu,x,.1,z);block(x,z,.24,.24)}
meja(-9.45,-7.6,.7,1.7);bx(.4,.03,.6,mt.b2,-9.45,.76,-7.2);for(let i=0;i<4;i++)bx(.014,.014,.16,mt.rotan,-9.3+i*.03,.755,-7.75,P,i*.5);lemari(-5.45,-2.6,.5,1.2,1.6,'x-');
// gudang
bx(1,.55,.6,mt.ukir,-9.3,.28,-12.5);block(-9.3,-12.5,1,.6);for(const[x,z,s]of[[-5.7,-12.4,1],[-6.4,-12.5,.9],[-5.75,-11.7,.85]]){putar([[.01,0],[.3,.02],[.34,.3],[.28,.6],[.1,.72],[.14,.82]].map(a=>a.map(v=>v*s)),mt.karung,x,0,z);block(x,z,.6*s,.6*s)}
for(const y of[.35,.95,1.55]){bx(.4,.04,1.5,mt.kayu,-9.7,y,-10.4);for(let i=0;i<4;i++)i%2?putar([[.01,0],[.08,0],[.1,.12],[.05,.2]],mt.tanah,-9.7,y+.02,-10.95+i*.35):bx(.24,.16,.22,mt.rotan,-9.7,y+.1,-10.95+i*.35)}for(const z of[-11.12,-9.68])bx(.4,1.7,.05,mt.tua,-9.7,.85,z);block(-9.7,-10.4,.42,1.5);
// ruang makan
meja(7.6,-2.2,1.9,.95,.72,mt.kayu);const kur=[[7,-1.4,Math.PI],[8.2,-1.4,Math.PI],[7,-3,0],[8.2,-3,0]].map(([x,z,r])=>{block(x,z,.4,.4);return kursi(x,z,r,sc)});lemari(9.65,-4,.55,1.3,.95,'x-');for(const[x,z]of[[7.1,-2.45],[8.1,-2],[8.1,-2.5]]){cyl(.11,.07,.02,mt.putih,x,.755,z)}putar([[.01,0],[.1,.01],[.13,.09],[.05,.15],[.03,.18]],mt.putih,7.65,.745,-2.2);
// pawon
bx(.9,.62,2.2,mt.tanah,9.45,.31,-9.6);block(9.45,-9.6,.9,2.2);for(const z of[-10.2,-9]){putar([[.01,0],[.17,.02],[.25,.16],[.2,.27],[.24,.3]],mt.besi,9.45,.62,z);bx(.02,.3,.4,mt.gelap,8.995,.26,z)}for(let i=0;i<6;i++){const k=cyl(.035,.04,.7,mt.kayu,8.5+(i%3)*.1,.04+(i>2?.08:0),-7.9);k.rotation.x=Math.PI/2}
tempayan(5.6,-12.4);tempayan(6.25,-12.5,.8);meja(7.4,-12.55,1.1,.6);meja(5.45,-8.2,.6,1.5);cyl(.2,.13,.16,mt.rotan,5.45,.83,-8.6);for(let i=0;i<4;i++)bola(.045,M(['#6a2d18','#7d6a22','#5a2016','#3f5a24'][i]),5.42+(i%2)*.09,.92,-8.64+(i>>1)*.09);for(let i=0;i<4;i++){bx(.03,.03,.1,mt.besi,5.13,1.72,-9.8-i*.35);cyl(.12,.1,.05,mt.besi,5.18,1.5,-9.8-i*.35).rotation.z=Math.PI/2}
// senthong tengah
ruang('tengah');bx(3.2,.12,.1,mt.ukir,0,2.45,-11.6);for(const s of[-1,1])bx(.12,2.5,.12,mt.ukir,s*1.55,1.25,-11.6);block(0,-11.75,3.4,.4);bx(.7,.3,.5,mt.ukir,0,.15,-10.95);block(0,-10.95,.6,.4);const selendang=bx(.3,.04,.24,mt.b4,-.14,.33,-10.95);
const kelirM=B('#fff',{fog:false,transparent:true,opacity:0,map:tex(256,256,g=>{const r=g.createRadialGradient(128,176,6,128,150,190);r.addColorStop(0,'#ffd98f');r.addColorStop(.35,'#c67e36');r.addColorStop(1,'#1c0c05');g.fillStyle=r;g.fillRect(0,0,256,256)},false)}),kelir=add(new THREE.PlaneGeometry(3,2.1),kelirM,0,1.4,-11.62,sc);kelir.castShadow=false;
// ---------- luar rumah ----------
{const lt=new THREE.Mesh(new THREE.SphereGeometry(60,24,16),B('#fff',{side:1,fog:false,map:tex(1024,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h*.55);q.addColorStop(0,'#04060f');q.addColorStop(1,'#0f1729');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<420;i++){g.fillStyle=`rgba(220,228,255,${rnd(.15,.8)})`;const s=rnd(.6,1.8);g.fillRect(rnd(0,w),rnd(0,h*.5),s,s)}},false)}));sc.add(lt);
 const t=fit(new THREE.Mesh(new THREE.PlaneGeometry(90,90),M('#0b100c')));t.rotation.x=-Math.PI/2;t.position.y=-.2;sc.add(t);
 const daun=new THREE.Shape();daun.moveTo(-.1,0);daun.lineTo(-.07,4);for(let i=0;i<=9;i++){const a=Math.PI-i*Math.PI/9,r=i%2?.7:2.2;daun.lineTo(Math.cos(a)*r,4.2+Math.sin(a)*r*.55-(r>1?.5*Math.abs(Math.cos(a)):0))}daun.lineTo(.07,4);daun.lineTo(.1,0);const g=new THREE.ShapeGeometry(daun),m=B('#04070a',{side:2,fog:false});for(let i=0;i<22;i++){const a=-.3+i/22*6.283,r=rnd(17,26),o=new THREE.Mesh(g,m);o.position.set(Math.sin(a)*r,-.3,-3+Math.cos(a)*r);o.scale.setScalar(rnd(.8,1.5));o.lookAt(0,-.3,-3);sc.add(o)}}
const kabur=(a,b)=>tex(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,a);q.addColorStop(.3,b);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,128,128)},false);
const spr=(map,s,o=1,p=sc)=>{const k=new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,opacity:o,depthWrite:false,fog:false,toneMapped:false,blending:THREE.AdditiveBlending}));k.scale.setScalar(s);p.add(k);return k};
const cahaya=kabur('rgba(255,214,140,.9)','rgba(255,160,60,.22)');{const b=spr(kabur('rgba(255,252,235,1)','rgba(235,238,255,.95)'),4);b.position.set(-22,24,38);spr(kabur('rgba(190,205,255,.4)','rgba(150,170,230,.13)'),22).position.set(-22,24,38);spr(cahaya,9,.7).position.set(16,1,36)}
const nyalaT=tex(64,128,g=>{for(const[c,w,h]of[['rgba(255,120,20,.5)',22,58],['rgba(255,190,70,.9)',15,46],['rgba(255,246,205,1)',8,30]]){g.fillStyle=c;g.shadowColor=c;g.shadowBlur=12;g.beginPath();g.moveTo(32,118-h*1.75);g.bezierCurveTo(32+w*1.4,118-h*.7,32+w,116,32,116);g.bezierCurveTo(32-w,116,32-w*1.4,118-h*.7,32,118-h*1.75);g.fill()}g.fillStyle='rgba(70,110,255,.5)';g.beginPath();g.ellipse(32,112,8,5,0,0,7);g.fill()},false);
const api3=(p,s)=>{const f=spr(nyalaT,1,1,p);f.center.set(.5,.08);f.scale.set(s*.5,s,1);return f};

// ---------- pintu: semua terbuka, kecuali ruang batik ----------
let pBatik=null;[['x',-9,-3.4,1],['x',-9,3.4,1],['z',-5,-4.5,1],['z',5,-2.5,-1],['x',-5,7.5,1],['x',-9,-7.5,1],['x',-9,0,1]].forEach(([ax,c,at,k],i)=>{const g=new THREE.Group();ax==='x'?g.position.set(at-.45,0,c):(g.position.set(c,0,at+.45),g.rotation.y=Math.PI/2);sc.add(g);bx(.9,2.08,.05,i===6?mt.kayu:mt.tua,.45,1.05,0,g);for(const s of[-1,1]){bx(.66,1.5,.012,mt.ukir,.45,1.15,s*.03,g);cyl(.03,.03,.05,mt.kuning,.82,1.02,s*.05,g).rotation.x=Math.PI/2}
 if(i===2)pBatik={g,ry:g.rotation.y,s:{x0:-5.08,x1:-4.92,z0:-4.98,z1:-4.02}};else g.rotation.y+=k*1.65});
// cahaya tipis di bawah pintu ruang batik, buat yang jeli
const celah=add(new THREE.PlaneGeometry(.45,.9),B('#ff9a3c',{transparent:true,opacity:.2,depthWrite:false,blending:THREE.AdditiveBlending}),-4.68,.012,-4.5,sc);celah.rotation.x=-Math.PI/2;celah.castShadow=false;

// ---------- ruangan dan pelita ----------
const R={pendopo:['pendopo',0,3.5],dalem:['ruang tengah',0,-4.5],simbah:['kamar Simbah',-3.4,-11],anak:['kamar anak',3.3,-11],tengah:['senthong tengah',0,-10.3],makan:['ruang makan',7.5,-2.5],pawon:['dapur',7.5,-9],batik:['ruang batik',-7.5,-4.5]};
const di=(x,z)=>z>0?'pendopo':z>-9?(x<-5?'batik':x<5?'dalem':z>-5?'makan':'pawon'):x<-5?'batik':x<-1.7?'simbah':x<1.7?'tengah':x<5?'anak':'pawon';
const L=[['pendopo',3.4,.745,.62],['dalem',-4.45,.745,-7.75],['simbah',-2.25,.745,-12.55],['anak',2.25,.745,-12.55],['tengah',0,.3,-10.95],['makan',9.6,.985,-4.1],['pawon',7.4,.745,-12.55]].map(([r,x,y,z])=>{const g=new THREE.Group();g.position.set(x,y,z);sc.add(g);putar([[.01,0],[.075,0],[.08,.02],[.05,.04],[.075,.08],[.06,.12],[.03,.135]],mt.kuning,0,0,0,g);const k=putar([[.04,.13],[.058,.19],[.045,.25],[.03,.33]],M('#cfd8d8',{transparent:true,opacity:.22,side:2,depthWrite:false,roughness:.1}),0,0,0,g);k.castShadow=false;const f=api3(g,.13);f.position.y=.14;const h=spr(cahaya,.9,.55,g);h.position.y=.2;return{r,x,y,z,f,h,on:true,dia:false,g:0}});

// ---------- anak-anak ----------
const kabutT=kabur('rgba(255,255,255,.55)','rgba(255,255,255,.2)');
const buatAnak=(t,baju,kain,putri)=>{const o=new THREE.Group(),w={kulit:M('#a8693f'),baju:M(baju),kain:M('#fff',{map:kain,roughness:.9}),rambut:M('#120d0a',{roughness:.6}),mata:B('#0a0605')},dasar={};for(const k in w)dasar[k]=w[k].color.clone();
 const badan=new THREE.Group();o.add(badan);putar([[.01,0],[.15,.01],[.155,.12],[.125,.42],[.118,.5]],w.kain,0,.04,0,badan);putar([[.12,.5],[.135,.6],[.145,.74],[.1,.84],[.045,.87],[.04,.92]],w.baju,0,0,0,badan);
 const kep=new THREE.Group();kep.position.y=.93;badan.add(kep);const m=bola(.115,w.kulit,0,.08,0,kep);m.scale.set(.95,1.08,.96);const r=add(new THREE.SphereGeometry(.124,18,12,0,6.3,0,1.75),w.rambut,0,.1,-.014,kep);r.rotation.x=-.32;for(const s of[-1,1]){bola(.011,w.mata,s*.04,.075,.107,kep);bola(.022,w.kulit,s*.11,.07,0,kep)}bola(.014,w.kulit,0,.055,.113,kep);
 if(putri)bola(.055,w.rambut,0,.1,-.135,kep);else{const q=add(new THREE.CylinderGeometry(.121,.126,.05,18,1,true),w.kain,0,.135,-.008,kep);q.rotation.x=-.16}
 const tangan=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.13,.8,0);a.rotation.z=s*.16;badan.add(a);add(new THREE.CapsuleGeometry(.036,.18,4,8),w.baju,0,-.12,0,a);bola(.035,w.kulit,0,-.27,0,a);return a});const kaki=[-1,1].map(s=>{const k=bx(.07,.045,.14,w.kulit,s*.06,.022,.02,o);return k});
 o.scale.setScalar(t);sc.add(o);return{m:o,badan,kep,tangan,kaki,w,dasar,langkah:0,x:0,z:0,ry:0,v:0}};
const LE=Object.assign(buatAnak(1,'#c9b78d',mt.b2.map,false),{st:'belum',t:0,jalur:[],tp:0,api:null});
// sosok berkerudung kain: dipakai si kecil sampai dia dikenali, dan oleh bayangan yang hilang saat didekati
const buatSosok=()=>{const o=new THREE.Group(),m=M('#0e0d10',{transparent:true,roughness:1,side:2}),k=add(new THREE.LatheGeometry([[.27,0],[.25,.12],[.215,.45],[.2,.8],[.19,.98],[.165,1.12],[.125,1.24],[.06,1.31],[.001,1.33]].map(a=>new THREE.Vector2(...a)),56),m,0,0,0,o),a=k.geometry.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),u=Math.atan2(z,x),q=1+Math.sin(u*9+Math.sin(y*3)*.8)*.1*(1.33-y)+Math.sin(u*4+y)*.035;a.setXYZ(i,x*q,y,z*q*.88+(y>1?.05*(y-1)/.3:0))}k.geometry.computeVertexNormals();const h=spr(kabur('rgba(120,146,205,.5)','rgba(90,115,175,.16)'),1,.0,o);h.position.y=.75;h.scale.set(1.5,2.3,1);o.visible=false;sc.add(o);return{m:o,k,bahan:m,h,x:0,z:0,o:0,ada:false,lihat:0,t:0}};
const KAIN=buatSosok(),HANTU=buatSosok();
const TIGA=[Object.assign(buatAnak(1.16,'#8f3b2a',mt.b3.map,true),{n:'Sari',x0:3.1,z0:-10.9,di:'kamar anak'}),Object.assign(buatAnak(1.08,'#4c6354',mt.b4.map,false),{n:'Darmo',x0:7.6,z0:-9.6,di:'dapur'}),Object.assign(buatAnak(1,'#c9b78d',mt.b2.map,false),{n:'Si kecil',x0:-1.15,z0:-10.2,di:'senthong tengah',kecil:true})];
// ---------- kobaran dan asap ----------
const KOBAR=[];for(let x=-9.4;x<4.8;x+=hp?1.25:.95)for(let z=-8.5;z<-.4;z+=hp?1.25:.95){if(Math.abs(x+5)<.35)continue;const X=x+rnd(-.3,.3),Z=z+rnd(-.3,.3),f=api3(sc,1);f.position.set(X,0,Z);f.visible=false;KOBAR.push({f,d:Math.hypot(X+7.5,Z+4.5),q:rnd(0,6),s:rnd(1,2.3)})}
const ASAP=[];for(let i=0;i<14;i++){const k=new THREE.Sprite(new THREE.SpriteMaterial({map:kabutT,color:'#2a1a12',transparent:true,opacity:0,depthWrite:false,fog:false}));k.scale.set(4.2,2.2,1);k.position.set(rnd(-6,5),2.5,rnd(-8.5,0));k.userData={x:k.position.x,z:k.position.z,q:rnd(0,6)};sc.add(k);ASAP.push(k)}
const KEPUL=[0,1,2].map(()=>{const k=new THREE.Sprite(new THREE.SpriteMaterial({map:kabutT,color:'#8d93a3',transparent:true,opacity:0,depthWrite:false}));k.userData.t=0;sc.add(k);return k});

// ---------- gabungkan benda diam supaya ringan ----------
for(const n in grup){const g=grup[n],per=new Map();g.updateMatrixWorld(true);const buang=[];g.traverse(o=>{if(!o.isMesh)return;const e=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld);if(!per.has(o.material))per.set(o.material,[]);per.get(o.material).push(e);buang.push(o)});g.clear();for(const[m,a]of per){const e=new THREE.BufferGeometry();for(const[k,s]of[['position',3],['normal',3],['uv',2]]){const t=new Float32Array(a.reduce((x,q)=>x+q.attributes[k].array.length,0));let i=0;for(const q of a){t.set(q.attributes[k].array,i);i+=q.attributes[k].array.length}e.setAttribute(k,new THREE.BufferAttribute(t,s))}const o=new THREE.Mesh(e,m);o.receiveShadow=true;o.castShadow=!m.transparent;g.add(o)}buang.forEach(o=>o.geometry.dispose())}

// ---------- lampu ----------
rd.shadowMap.autoUpdate=true;rd.shadowMap.type=hp?THREE.BasicShadowMap:THREE.PCFShadowMap;
const hemi=new THREE.HemisphereLight('#7f95c4','#1c1512',.17);sc.add(hemi);
const pl=(c,i,d,x=0,y=2,z=0)=>{const l=new THREE.PointLight(c,i,d,1.7);l.position.set(x,y,z);sc.add(l);return l};
const bulan=pl('#6d8cc9',.5,9,0,2.2,3.5),lApi=pl('#ff5a1c',0,24,-7,2.4,-4.5),lm=Array.from({length:hp?2:3},()=>{const l=pl('#ffab4e',0,10.5);l.castShadow=true;l.shadow.mapSize.setScalar(hp?128:256);l.shadow.camera.near=.12;l.shadow.bias=-.006;l.shadow.normalBias=.04;l.shadow.radius=2.5;l.shadow.autoUpdate=false;l.shadow.needsUpdate=true;return l});
const arangN=60,arang=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(arangN*3).map((_,i)=>i%3===1?rnd(0,2.8):rnd(-4,4)),3)),new THREE.PointsMaterial({color:'#ff9a40',size:.03,transparent:true,opacity:0,depthWrite:false,fog:false,toneMapped:false}));arang.frustumCulled=false;sc.add(arang);

// ---------- angka yang boleh diubah: [biasa, santai] ----------
const ATUR={jalan:[2.1,2.1],lari:[3.4,3.4],tiup:[1.9,2.1],panggil:[8,9],
 besar:[70,120],          // detik api yang dinyalakan lagi membesar sampai menyambar kain
 jeda1:[9,14],jeda2:[7,12],jeda3:[5,10],// detik dia bersembunyi, makin percaya makin sering
 tunggu:[16,26],          // detik dia menunggui api
 anakJalan:[2.5,2.2],anakLari:[4.4,3.8],
 kagetLari:[6,4],kagetDekat:[2.2,1.3],// meter: kamu berlari, atau mendekat tanpa memanggil
 berhenti:[8,14],sampai:[1.5,1.7],percaya:[3,3],kebakaran:[50,85]};
const at=k=>ATUR[k][santai?1:0];

// ---------- keadaan ----------
// mode: awal, main, api, tamat
let px=0,pz=5,yaw=0,pit=-.03,play=false,T=0,waktu=0,walk=0,phase=0,capT=0,santai=false,near=null,lariT=false,S={};
const nol=()=>({mode:'main',percaya:0,tiupN:0,kabur:0,gagal:0,awas:0,panggilT:0,lari:false,r:0,t:0,cari:0,ikutT:9,ikutN:0,hantuT:0,ulang:0,tahu:{}});S=nol();S.mode='awal';
const say=(t,s=4.5)=>{$('cap').firstChild.textContent=t;$('cap').style.opacity=1;capT=s},awas=t=>{if($('awas').textContent!==t)$('awas').textContent=t};
const menyala=()=>L.filter(p=>p.on);
let hudS='';const hud=()=>{const n=TIGA.filter(a=>a.m.visible&&!a.ikut),a=S.mode==='api'?'Bawa tiga anak ke pendopo':`Pelita menyala: <b>${menyala().length}</b>`,q=S.mode==='api'?(n.length?n.map(a=>`<span>${a.n}: <b>${a.di}</b></span>`).join(''):'<span>Semua ikut. <b>Keluar!</b></span>'):'';if(hudS!==a+q){hudS=a+q;$('obj').innerHTML=a;$('bekal').innerHTML=q}};
const KS='jangan_padam_4_mbok',save=()=>{try{localStorage.setItem(KS,JSON.stringify({l:L.map(p=>[p.on?1:0,p.dia?1:0,+p.g.toFixed(2)]),p:S.percaya,n:S.tiupN,k:S.kabur,g:S.gagal,api:S.mode==='api'?1:0,waktu,santai}))}catch{}};
const lepas=()=>{if(document.pointerLockElement)document.exitPointerLock()},kunci=()=>{if(hp)return;try{const p=$('c').requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch{}};
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement&&!play)document.exitPointerLock()});
// tombol dijalankan dulu, baru tetikus dikunci: tombolnya bisa saja langsung membuka surat berikutnya
const doc=(html,btns)=>{play=false;keys.clear();stick=look=null;$('stik').style.display='none';lepas();$('ov').innerHTML='<div>'+html+btns.map((b,i)=>`<button class="${i?'':'go'}" id="b${i}">${b[0]}</button> `).join('')+'</div>';$('ov').hidden=false;btns.forEach((b,i)=>$('b'+i).onclick=()=>{$('ov').hidden=true;play=true;b[1]();if(play){$('c').focus({preventScroll:true});kunci()}});$('b0').focus({preventScroll:true})};
const surat=(t,b)=>doc(`<div class="surat">${t}</div>`,b);

// ---------- pandangan dan jalan ----------
const lihat=(ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az;for(const s of walls){let a=0,b=1;for(const[p,d,l,h]of[[ax,dx,s.x0,s.x1],[az,dz,s.z0,s.z1]]){if(Math.abs(d)<1e-6){if(p<l||p>h){a=2;break}}else{let m=(l-p)/d,n=(h-p)/d;if(m>n)[m,n]=[n,m];a=Math.max(a,m);b=Math.min(b,n)}}if(a<=b)return false}return true};
const jarak=o=>Math.hypot(o.x-px,o.z-pz),hadap=(x,z)=>{const d=Math.hypot(x-px,z-pz)||1;return((x-px)*-Math.sin(yaw)+(z-pz)*-Math.cos(yaw))/d};
const arah=(x,z)=>{const a=x-px,b=z-pz,f=-Math.sin(yaw)*a-Math.cos(yaw)*b,k=Math.cos(yaw)*a-Math.sin(yaw)*b;return Math.abs(k)>Math.abs(f)?k>0?'kanan':'kiri':f>0?'depan':'belakang'};
const kena=(x,z,r)=>solids.some(s=>x>s.x0-r&&x<s.x1+r&&z>s.z0-r&&z<s.z1+r);
const SEL=.25,NX=80,NZ=80;let PETA;const buatPeta=()=>{PETA=new Uint8Array(NX*NZ);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)PETA[j*NX+i]=kena(-10+(i+.5)*SEL,-13+(j+.5)*SEL,.245)?1:0};
const sel=(x,z)=>{const I=Math.max(0,Math.min(NX-1,Math.floor((x+10)/SEL))),J=Math.max(0,Math.min(NZ-1,Math.floor((z+13)/SEL)));let b=J*NX+I,m=1e9;if(!PETA[b])return b;for(let j=-5;j<6;j++)for(let i=-5;i<6;i++){const u=I+i,v=J+j,d=i*i+j*j;if(u>=0&&v>=0&&u<NX&&v<NZ&&d<m&&!PETA[v*NX+u]&&lihat(x,z,-10+(u+.5)*SEL,-13+(v+.5)*SEL)){m=d;b=v*NX+u}}return b};
const cariJalan=(ax,az,bx,bz)=>{const a=sel(ax,az),b=sel(bx,bz),dari=new Int32Array(NX*NZ).fill(-1),q=[b];dari[b]=b;for(let h=0;h<q.length&&dari[a]<0;h++){const n=q[h],i=n%NX;for(const[m,ok]of[[n-1,i>0],[n+1,i<NX-1],[n-NX,n>=NX],[n+NX,n<NX*(NZ-1)]])if(ok&&!PETA[m]&&dari[m]<0){dari[m]=n;q.push(m)}}if(dari[a]<0)return[];const r=[];for(let n=a;;n=dari[n]){r.push([-10+(n%NX+.5)*SEL,-13+((n/NX|0)+.5)*SEL]);if(n===b)break}
 // luruskan belokan tangga supaya jalannya wajar
 const o=[r[0]];for(let i=0;i<r.length-1;){let j=i+1;for(let k=Math.min(r.length-1,i+14);k>i+1;k--){const[x0,z0]=r[i],[x1,z1]=r[k],n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.12);let ok=true;for(let u=1;u<n&&ok;u++)if(kena(x0+(x1-x0)*u/n,z0+(z1-z0)*u/n,.25))ok=false;if(ok){j=k;break}}o.push(r[j]);i=j}return o};
const ikuti=(o,v,dt)=>{let s=v*dt;while(o.jalur.length&&s>0){const[x,z]=o.jalur[0],a=x-o.x,b=z-o.z,d=Math.hypot(a,b);if(d>.02)o.ry=Math.atan2(a,b);if(d<=s){o.x=x;o.z=z;o.jalur.shift();s-=d}else{o.x+=a/d*s;o.z+=b/d*s;s=0}}return!o.jalur.length};
const pintuBatik=buka=>{for(const a of[solids,walls]){const i=a.indexOf(pBatik.s);if(buka&&i>=0)a.splice(i,1);if(!buka&&i<0)a.push(pBatik.s)}pBatik.g.rotation.y=pBatik.ry+(buka?1.65:0);celah.visible=!buka;buatPeta();lm.forEach(l=>l.shadow.needsUpdate=true)};
const setApi=(p,on,dia=false)=>{p.on=on;p.dia=dia;p.g=0};
const kepul=p=>{const k=KEPUL.reduce((a,b)=>a.userData.t<b.userData.t?a:b);k.position.set(p.x,p.y+.2,p.z);k.userData.t=1.8;k.userData.y=p.y+.2};

// ---------- babak seram: sebelum dia dikenali (percaya < 2) ----------
const asing=()=>S.mode==='main'&&S.percaya<2,sekali=(k,t,s)=>{if(!S.tahu[k]){S.tahu[k]=1;say(t,s)}};
const munculHantu=()=>{const c=[];for(let j=0;j<NZ;j+=2)for(let i=0;i<NX;i+=2){if(PETA[j*NX+i])continue;const x=-10+(i+.5)*SEL,z=-13+(j+.5)*SEL,d=Math.hypot(x-px,z-pz);if(d<3.9||d>7.5||z>2.6||hadap(x,z)>.5||kena(x,z,.3))continue;const r=di(x,z);if(L.some(p=>p.on&&p.r===r)||!lihat(px,pz,x,z))continue;c.push([x,z,r!==di(px,pz)?1:0])}
 const b=c.filter(a=>a[2]),q=b.length?b:c;if(!q.length)return false;const[x,z]=q[Math.random()*q.length|0];Object.assign(HANTU,{x,z,ada:true,o:1,lihat:0,t:14});return true};
const hilang=()=>{HANTU.ada=false;S.hantuT=S.tahu.hantu?0:3;desis(.9,240,.16,[HANTU.x,HANTU.z])};
const gerakSeram=dt=>{
 if(HANTU.ada){const d=jarak(HANTU),los=lihat(px,pz,HANTU.x,HANTU.z),h=hadap(HANTU.x,HANTU.z),v=los&&h>.74;HANTU.t-=dt;if(v){HANTU.lihat+=dt;if(HANTU.lihat>.7)sekali('hantu','Ada yang berdiri di sana.',3)}
  if(!asing()||d<3.3||HANTU.lihat>.4&&(!los||h<.25)||HANTU.lihat>6||HANTU.t<0&&!v)hilang()}
 if(!asing())return;
 if(S.hantuT>0&&!HANTU.ada&&(S.hantuT-=dt)<=0&&!(LE.st!=='belum'&&lihat(px,pz,LE.x,LE.z))&&!munculHantu()&&!S.tahu.hantu)S.hantuT=1.5;
 // pelita yang sudah ditiup menyala lagi, sebelum ada siapa pun yang kelihatan
 if(S.ulang>0&&(S.ulang-=dt)<=0){const p=pilihApi(true);if(p){setApi(p,true);bKorek([p.x,p.z]);say(`Pelita di ${R[p.r][0]} tadi sudah Anda tiup. Sekarang menyala lagi.`,6);save()}else S.ulang=1}
 // langkah yang mengikuti: satu langkah sesudah langkahmu, berhenti kalau kamu menoleh
 if(S.tiupN>1&&S.ikutN===0&&(S.ikutT-=dt)<0&&!HANTU.ada&&!(LE.m.visible&&lihat(px,pz,LE.x,LE.z))){S.ikutN=9;S.ikutY=yaw;S.gema=0}
 if(S.ikutN>0){const b=Math.abs(Math.atan2(Math.sin(yaw-S.ikutY),Math.cos(yaw-S.ikutY)));if(b>1.35){if(S.ikutN<8)sekali('toleh','Langkah di belakang Anda ikut berhenti.',4);S.ikutN=0;S.ikutT=rnd(16,28)}else S.ikutY+=Math.atan2(Math.sin(yaw-S.ikutY),Math.cos(yaw-S.ikutY))*Math.min(1,dt*1.2);
  if(S.gema>0&&(S.gema-=dt)<=0&&S.ikutN>0){const a=[px+Math.sin(yaw)*2.1,pz+Math.cos(yaw)*2.1];rekam('kayu',.42,a,1.3)||desis(.1,420,.16,a);if(--S.ikutN===6)sekali('ikut','Ada langkah lain. Tepat di belakang Anda.',4);if(!S.ikutN)S.ikutT=rnd(16,28)}}};

// ---------- si kecil ----------
const lampuDi=(x,z)=>L.find(p=>p.r===di(x,z)),pergi=(x,z,st)=>{LE.jalur=cariJalan(LE.x,LE.z,x,z);LE.st=st};
const pilihApi=jauh=>{const c=L.filter(p=>!p.on&&p.r!==di(px,pz)&&!lihat(px,pz,p.x,p.z));return!c.length?null:jauh?c.sort((a,b)=>jarak(b)-jarak(a))[0]:c[Math.random()*c.length|0]};
const kabur2=t=>{S.kabur++;const p=pilihApi(true)||L.filter(p=>p.r!==di(LE.x,LE.z)).sort((a,b)=>jarak(b)-jarak(a))[0];LE.api=p;pergi(p.x,p.z,'lari');if(asing())t='Sosok itu berbalik. Lalu ruangannya kosong.';if(S.kabur%3===0)t+=` Jangan dikejar. Panggil dulu (${hp?'tombol Panggil':'R'}).`;say(t,6)};
const UCAP=['Ujung selendang Anda dipegang sebentar. Tangannya kecil, dan dingin.','Kain itu jatuh. Di bawahnya cuma anak kecil yang gemetar. “Saya cuma tidak suka gelap, Mbok.”'];
const pamit=()=>{const c=L.filter(p=>p.r!==di(px,pz)),q=c[Math.random()*c.length|0];pergi(q.x,q.z,'pamit')};
const gerakLe=dt=>{
 if(LE.st==='belum'){if(S.tiupN>=3){LE.st='diam';LE.t=3}return}
 LE.t-=dt;const d=jarak(LE),los=lihat(px,pz,LE.x,LE.z),p=lampuDi(LE.x,LE.z);
 if(LE.st==='diam'){if(LE.t<0){const a=pilihApi();if(a){LE.api=a;pergi(a.x,a.z,'jalan')}else LE.t=1}}
 else if(LE.st==='jalan'||LE.st==='lari'){if(ikuti(LE,at(LE.st==='lari'?'anakLari':'anakJalan'),dt)){LE.st='korek';LE.t=1}}
 else if(LE.st==='korek'){LE.ry=Math.atan2(LE.api.x-LE.x,LE.api.z-LE.z);if(LE.t<0){if(!LE.api.on){setApi(LE.api,true,true);bKorek([LE.x,LE.z]);if(!los)say(asing()?`Cesss. Pelita di ${R[LE.api.r][0]} menyala lagi.`:`Cesss. Ada korek digesek, dari arah ${arah(LE.x,LE.z)}.`,4);save()}LE.st='tunggu';LE.t=at('tunggu')}}
 else if(LE.st==='tunggu'){if(LE.t<0){LE.st='diam';LE.t=at('jeda'+(S.percaya+1))*.5}}
 else if(LE.st==='dipanggil'){LE.ry=Math.atan2(px-LE.x,pz-LE.z);if(d<at('sampai')&&los){S.percaya++;denting(440+S.percaya*110,.1,2.5);save();if(S.percaya>=at('percaya'))return mengaku();say(UCAP[S.percaya-1],7);if(S.percaya===2){LE.st='buka';LE.t=calm?3:4.5;KAIN.jatuh=1}else pamit();return}if(LE.t<0){LE.st='tunggu';LE.t=5}}
 else if(LE.st==='buka'){LE.ry=Math.atan2(px-LE.x,pz-LE.z);if(LE.t<0)pamit();return}
 else if(LE.st==='pamit'){if(ikuti(LE,at('anakJalan'),dt)){LE.st='diam';LE.t=at('jeda'+(S.percaya+1))}return}
 if(LE.st==='tunggu'&&asing()&&los&&hadap(LE.x,LE.z)>.75)sekali('api','Ada yang berdiri di dekat api. Tidak bergerak.',5);
 if(LE.st==='tunggu'||LE.st==='dipanggil'||LE.st==='korek'){
  if(S.lari&&los&&d<at('kagetLari'))return kabur2('Dia kaget mendengar langkah Anda, lalu lari.');
  if(LE.st!=='korek'&&!(p&&p.on))return kabur2('Begitu gelap, dia lari mencari terang.');
  if(LE.st!=='dipanggil'&&los&&d<at('kagetDekat'))return kabur2('Anda terlalu dekat. Dia lari.')}};
const panggil=()=>{if(!play||S.panggilT>0)return;S.panggilT=1.2;suaraMbok();
 if(S.mode==='api'){const a=TIGA[2];if(!a.ikut&&jarak(a)<6&&lihat(px,pz,a.x,a.z)){a.ikut=true;denting(659,.1,2.5);say('“Le, Mbok tidak marah.” Dia berdiri dan memegang ujung kain Anda.',6)}else say('“Anak-anak, ikut Mbok!”',2);return}
 const ada=LE.st!=='belum'&&jarak(LE)<at('panggil')&&lihat(px,pz,LE.x,LE.z);if(!ada&&HANTU.ada&&lihat(px,pz,HANTU.x,HANTU.z)&&hadap(HANTU.x,HANTU.z)>.6){hilang();return say('“Siapa di situ?” Tidak dijawab. Tempat itu sekarang kosong.',4)}if(!ada)return say('“Siapa di situ?” Tidak ada yang menjawab.',2.5);
 if(LE.st==='buka')return;if(LE.st==='lari'||LE.st==='pamit')return say('Dia sedang lari dan tidak mendengar.',2.5);const p=lampuDi(LE.x,LE.z);if(!p||!p.on)return kabur2('Di sini gelap. Dia lari mencari terang.');
 LE.st='dipanggil';LE.t=at('berhenti');LE.jalur=[];say(asing()?'“Sini. Tidak apa-apa.” Sosok itu menoleh, lalu menunggu. Dekati pelan-pelan.':'“Sini, tidak apa-apa.” Dia berhenti. Dekati pelan-pelan.',5)};
const target=()=>S.mode!=='main'?null:L.find(p=>p.on&&Math.hypot(p.x-px,p.z-pz)<at('tiup')&&hadap(p.x,p.z)>.5&&lihat(px,pz,p.x,p.z));
const TUTUR={1:'Satu padam. Bulan mulai kelihatan di lantai.',2:'Semua orang di rumah ini sudah tidur. Seharusnya.',3:'Ada yang berjalan di dalam. Bukan Anda.'};
const tiup=()=>{const p=play&&target();if(!p)return;setApi(p,false);S.tiupN++;S.cari=0;kepul(p);desis(.55,900,.3);const n=menyala().length;if(TUTUR[S.tiupN])say(TUTUR[S.tiupN],5);else if(!n)say('Semua padam. Tetapi Anda tidak sendirian.',5);if(asing()){if(S.tiupN===2)S.ulang=7;if(S.tiupN>1&&!HANTU.ada&&(S.tiupN<4||Math.random()<.6))S.hantuT=rnd(.4,1.4)}save()};

// ---------- kebakaran ----------
const mengaku=()=>{S.mode='api';surat('“Mbok, jangan marah.”<br><br>Yang menyalakan api semalaman cuma si kecil. Dia takut gelap, dan malu bilang.<br><br>“Ada satu lagi, Mbok. Saya sembunyikan. Di ruang batik.”<br><br><b>Bau kain terbakar sudah sampai ke sini.</b>',[['Selamatkan anak-anak',()=>mulaiApi()]])};
const mulaiApi=()=>{S.mode='api';S.t=0;S.r=2;L.forEach(p=>setApi(p,false));LE.m.visible=KAIN.m.visible=false;HANTU.ada=false;LE.st='belum';pintuBatik(true);TIGA.forEach(a=>{a.x=a.x0;a.z=a.z0;a.ry=a.kecil?Math.PI*.75:0;a.ikut=false;a.jalur=[];a.m.visible=true});S.ux??=px;S.uz??=pz;px=S.ux;pz=S.uz;hud();save();say('Si kecil lari ketakutan. Kumpulkan tiga anak, lalu bawa ke pendopo!',7)};
const gerakApi=dt=>{S.t+=dt;S.r=2+6.5*S.t/at('kebakaran');if(gApi)gApi.gain.value=Math.min(.5,.1+S.r*.05);if(Math.random()<dt*5)desis(.05,rnd(1800,4200),.1,[-6,-4.5]);
 const a=px+7.5,b=pz+4.5,d=Math.hypot(a,b),r=di(px,pz);if((r==='dalem'||r==='batik')&&d<S.r+.5){const g=4.2*dt;gerak(a/d*g,b/d*g);awas('Panas! Cari jalan memutar')}else awas('');
 let dep={x:px,z:pz};for(const k of TIGA){const x=k.x,z=k.z;if(k.ikut){const q=Math.hypot(dep.x-k.x,dep.z-k.z);if(q>.95){k.jalur=lihat(k.x,k.z,dep.x,dep.z)&&q<1.6?[[dep.x,dep.z]]:cariJalan(k.x,k.z,dep.x,dep.z).slice(1);ikuti(k,Math.min(5,q*3),dt)}dep=k}else if(jarak(k)<1.7&&lihat(px,pz,k.x,k.z)){if(k.kecil){if(capT<1)say(`Dia menutup muka. “Saya takut Mbok marah.” Panggil dia (${hp?'tombol Panggil':'R'}).`,3)}else{k.ikut=true;denting(587,.1,2);say(`${k.n} ikut di belakang Anda.`,3)}}}
 hud();const n=TIGA.filter(a=>a.ikut).length;if(pz>1.6){if(n===3)return akhir();if(capT<=0)say(`Baru ${n} anak. Masih ada yang di dalam.`,3)}
 if(S.t>at('kebakaran')){S.gagal++;surat('Asap menutup jalan ke pendopo.<br><br>Ingat lagi: Sari di kamar anak, Darmo di dapur, dan si kecil di senthong tengah.',[['Coba lagi dari saat api muncul',()=>mulaiApi()]])}};

// ---------- akhir ----------
const jamT=s=>`${s/60|0} menit ${Math.round(s%60)} detik`;
const akhir=()=>{S.mode='tamat';awas('');if(gApi)gApi.gain.value=.08;surat('“Satu, dua, tiga.” Pas.<br><br>Dari halaman, rumah itu terang sekali. Si kecil tidak berani melihat wajah Mbok Nah.<br><br>“Ini semua gara-gara saya, Mbok.”',[['“Mbok tidak marah. Terima kasih sudah bilang.”',()=>tamat(0)],['“Besok kalau takut gelap, panggil Mbok.”',()=>tamat(1)]])};
const AKHIR=['Si kecil mengangguk. Tangisnya berhenti.<br><br>Mbok Nah masuk sekali lagi, memastikan tidak ada anak yang tertinggal. Semua selamat. Sejak malam itu ia tidak pernah kelihatan lagi.<br><br>Bertahun-tahun kemudian, si kecil sudah jadi Bapak. Anaknya memecahkan guci, lalu menangis di pojok. Bapak ikut duduk di lantai.<br><br><b>“Bapak tidak marah, Ratri. Terima kasih sudah bilang.”</b>','Si kecil memegang ujung selendang itu lama sekali.<br><br>Mbok Nah masuk sekali lagi, memastikan tidak ada anak yang tertinggal. Semua selamat. Sejak malam itu ia tidak pernah kelihatan lagi.<br><br>Tetapi setiap ada anak yang takut gelap di rumah ini, selalu ada yang datang menemani. Apinya ditiup, selimutnya dirapikan.<br><br><b>Tidak ada anak yang perlu menyembunyikan lilin lagi.</b>'];
const tamat=i=>{let r=0;const k='jangan_padam_4_mbok_rekor'+(santai?'_santai':'');try{localStorage.removeItem(KS);r=+localStorage.getItem(k)||0;if(!r||waktu<r)localStorage.setItem(k,waktu)}catch{}S.akhir=1;doc(`<div class="surat">${AKHIR[i]}</div><p style="font:400 21px/1.4 var(--judul);color:var(--api)">“Yang bahaya bukan apinya, Le.<br>Yang bahaya api yang disembunyikan.”</p><p>${jamT(waktu)}. Si kecil kabur ${S.kabur} kali.${r?(waktu<r?' Rekor baru.':' Rekor '+jamT(r)+'.'):''} Ada satu akhir lain.</p>`,[['Main lagi',()=>mulai({santai})]]);Horor.tamat()};
const mulai=o=>{o=o||{};santai=!!o.santai;waktu=o.waktu||0;S=nol();Object.assign(S,{percaya:o.p||0,tiupN:o.n||0,kabur:o.k||0,gagal:o.g||0});L.forEach((p,i)=>{setApi(p,o.l?!!o.l[i][0]:true,o.l?!!o.l[i][1]:false);if(o.l)p.g=Math.min(.7,o.l[i][2])});
 px=0;pz=5;yaw=0;pit=-.03;walk=0;Object.assign(LE,{x:-1,z:-10,st:'belum',t:0,jalur:[]});HANTU.ada=false;KAIN.jatuh=0;LE.m.visible=false;TIGA.forEach(a=>{a.ikut=false;a.m.visible=false});pintuBatik(false);awas('');$('ov').hidden=true;play=true;hud();audio();if(gApi)gApi.gain.value=0;$('c').focus({preventScroll:true});kunci();
 if(o.api){px=0;pz=-2;mulaiApi()}else say(o.l?'Lanjut. Tiup pelita yang masih menyala.':'Tiup semua pelita. Yang pertama ada di sebelah kanan pintu.',7)};

// ---------- kendali ----------
const act=()=>{if(play)near==='panggil'?panggil():tiup()};
const keys=new Set(),KEY={w:'u',arrowup:'u',s:'d',arrowdown:'d',a:'l',d:'r',arrowleft:'tl',arrowright:'tr',shift:'lari'};
addEventListener('keydown',e=>{if(!play||e.ctrlKey||e.metaKey||e.altKey||(e.target!==$('c')&&e.target!==document.body&&!(e.key!==' '&&$('pad').contains(e.target))))return;const k=e.key.toLowerCase(),f={e:tiup,r:panggil}[k];if(KEY[k])keys.add(KEY[k]);else if(f){if(!e.repeat)f()}else return;e.preventDefault()});
addEventListener('keyup',e=>keys.delete(KEY[e.key.toLowerCase()]));addEventListener('blur',()=>keys.clear());
const cv=$('c');for(const[i,f]of[['aksi',act],['panggil',panggil],['lari',()=>{lariT=!lariT;$('lari').setAttribute('aria-pressed',lariT)}]])$(i).onclick=()=>{f();if(play)cv.focus({preventScroll:true})};
// HP: sisi kiri berjalan, sisi kanan menoleh, ketuk untuk berinteraksi
let stick=null,look=null;const toleh=(dx,dy,k)=>{k*=Horor.peka;yaw-=dx*k;pit=Math.max(-1.2,Math.min(1.2,pit-dy*k))};
cv.addEventListener('pointerdown',e=>{if(!play)return;if(e.pointerType==='mouse'){if(document.pointerLockElement){act()}else{look={id:e.pointerId,x:e.clientX,y:e.clientY};kunci()}return}e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch{}const b=cv.getBoundingClientRect(),o={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,dx:0,dy:0,t:performance.now(),far:0};if(e.clientX-b.left<b.width*.45&&!stick){stick=o;const s=$('stik').style;s.display='block';s.left=e.clientX-b.left+'px';s.top=e.clientY-b.top+'px';$('stik').firstChild.style.transform=''}else if(!look)look=o});
cv.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('pointermove',e=>{if(!play)return;if(document.pointerLockElement===cv){if(Math.abs(e.movementX)<300)toleh(e.movementX,e.movementY,.0022);return}if(stick&&e.pointerId===stick.id){let x=e.clientX-stick.x0,y=e.clientY-stick.y0;const l=Math.hypot(x,y);stick.far=Math.max(stick.far,l);if(l>56){x*=56/l;y*=56/l}stick.dx=x/56;stick.dy=y/56;$('stik').firstChild.style.transform=`translate(${x}px,${y}px)`}else if(look&&e.pointerId===look.id){toleh(e.clientX-look.x,e.clientY-look.y,.0052);look.far=Math.max(look.far||0,Math.hypot(e.clientX-look.x0,e.clientY-look.y0)||0);look.x=e.clientX;look.y=e.clientY}});
const up=e=>{for(const o of[stick,look])if(o&&o.id===e.pointerId&&o.t&&e.type==='pointerup'&&performance.now()-o.t<260&&o.far<9)act();if(stick&&stick.id===e.pointerId){stick=null;$('stik').style.display='none'}if(look&&look.id===e.pointerId)look=null};document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
$('penuh').onclick=()=>{const p=$('game').classList.toggle('penuh');$('penuh').textContent=p?'Kecilkan':'Penuh';if(p)$('game').requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){$('game').classList.remove('penuh');$('penuh').textContent='Penuh'}});
let dirty=true;new ResizeObserver(()=>dirty=true).observe($('view'));const size=()=>{const w=$('view').clientWidth,h=$('view').clientHeight;if(!w||!h)return;dirty=false;rd.setPixelRatio(Math.min(devicePixelRatio||1,hp?1.25:1.5));rd.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?80:68;cam.updateProjectionMatrix()};

// ---------- suara, semuanya dibuat di tempat ----------
let ac,ms,bz;const audio=()=>{try{if(ac)return ac.resume();ac=new AudioContext();ms=ac.createGain();ms.gain.value=$('suara').getAttribute('aria-pressed')==='true'?1:0;ms.connect(ac.destination);bz=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate);const d=bz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),n=ac.createGain();s.buffer=bz;s.loop=true;f.frequency.value=260;n.gain.value=.045;s.connect(f).connect(n).connect(ms);s.start();Horor.suara(ac,ms)}catch{ac=null}};
const tempat=(at,vol)=>{const p=ac.createStereoPanner();if(at){const d=Math.hypot(at[0]-px,at[1]-pz)||1;p.pan.value=Math.max(-.9,Math.min(.9,((at[0]-px)*Math.cos(yaw)-(at[1]-pz)*Math.sin(yaw))/d));vol*=Math.max(.35,1-d/18)}p.connect(ms);return[p,vol]};
const rekam=(n,v,at,r)=>Horor.bunyi(n,v,at&&[at[0]-px,at[1]-pz,yaw],r);
const nada=(type,f0,f1,len,vol,at,serang=.02,mulaiT=0)=>{if(!ac)return;const o=ac.createOscillator(),n=ac.createGain(),t=ac.currentTime+mulaiT,[p,v]=tempat(at,vol);o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f1,t+len);n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(v,t+serang);n.gain.exponentialRampToValueAtTime(.0004,t+len);o.connect(n).connect(p);o.start(t);o.stop(t+len+.05)};
const desis=(len,fr,vol,at)=>{if(!ac)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),n=ac.createGain(),t=ac.currentTime,[p,v]=tempat(at,vol);s.buffer=bz;f.type='bandpass';f.Q.value=.9;f.frequency.setValueAtTime(fr*.7,t);f.frequency.linearRampToValueAtTime(fr*1.3,t+len*.5);f.frequency.linearRampToValueAtTime(fr*.6,t+len);n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(v,t+len*(fr>3000?.08:.45));n.gain.linearRampToValueAtTime(0,t+len);s.connect(f).connect(n).connect(p);s.start(t,Math.random()*1.5);s.stop(t+len+.05)};
const denting=(f,v,len,at)=>{nada('sine',f,f,len,v,at,.006);nada('sine',f*2.76,f*2.76,len*.4,v*.3,at,.004)};
const PG=[294,318,346,408,440,475,536];
$('suara').onclick=e=>{const v=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',v);if(ms)ms.gain.value=v?Horor.vol:0};
let gApi=null,gRendah=null;const bKorek=a=>{rekam('korek',.75,a)||desis(.4,3800,.3,a)},suaraMbok=()=>{nada('triangle',330,294,.28,.05,null,.05);nada('triangle',294,247,.5,.05,null,.05,.26)};
let jkT=0,gmT=2,gmI=0;const latar=dt=>{if(!ac)return;if(!gApi){const s=ac.createBufferSource(),f=ac.createBiquadFilter();gApi=ac.createGain();gApi.gain.value=0;s.buffer=bz;s.loop=true;f.type='lowpass';f.frequency.value=520;s.connect(f).connect(gApi).connect(ms);s.start();gRendah=ac.createGain();gRendah.gain.value=0;gRendah.connect(ms);for(const h of[82,86.5,123.6]){const o=ac.createOscillator();o.type='triangle';o.frequency.value=h;o.connect(gRendah);o.start()}}const sm=asing()&&S.tiupN>0;gRendah.gain.value=ease(gRendah.gain.value,sm?.012+(7-menyala().length)*.006:0,dt*.8);if(S.mode==='api'||HANTU.ada&&HANTU.lihat>.1)return;if((jkT-=dt)<0){jkT=rnd(.5,1.6);for(let i=0;i<3;i++)nada('sine',4300,4250,.05,pz>0?.012:.005,[-8,12],.01,i*.075)}
 // makin sedikit pelita, gamelan dari balai desa makin jarang
 if((gmT-=dt)<0){const n=menyala().length;gmT=.62+(7-n)*.16;if(Math.random()<.35+n*.07)denting(PG[[0,2,4,2,5,4,2,1][gmI%8]]*(gmI%3?1:2),pz>0?.02:.01,1.5,[16,30]);gmI++}};

// ---------- langkah permainan ----------
const gerak=(x,z)=>{const d=kena(px,pz,.24);if(d||!kena(px+x,pz,.24))px+=x;if(d||!kena(px,pz+z,.24))pz+=z};
const step=dt=>{T+=dt;waktu+=dt;S.panggilT-=dt;latar(dt);if(capT>0&&(capT-=dt)<=0)$('cap').style.opacity=0;
 if(keys.has('tl'))yaw+=dt*1.9;if(keys.has('tr'))yaw-=dt*1.9;let f=(keys.has('u')?1:0)-(keys.has('d')?1:0),s=(keys.has('r')?1:0)-(keys.has('l')?1:0);if(stick){f-=stick.dy;s+=stick.dx}const l=Math.hypot(f,s);S.lari=l>.12&&(keys.has('lari')||lariT);
 if(l>.12){const v=at(S.lari?'lari':'jalan')*dt/Math.max(1,l),x=px,z=pz;gerak((-Math.sin(yaw)*f+Math.cos(yaw)*s)*v,(-Math.cos(yaw)*f-Math.sin(yaw)*s)*v);if(Math.hypot(px-x,pz-z)>dt*.3){walk+=dt*Math.min(1,l)*(S.lari?8.5:6);const p=Math.floor(walk/Math.PI);if(p!==phase){phase=p;rekam('kayu',S.lari?.3:.17)||desis(.12,320,.13);if(S.ikutN>0)S.gema=S.lari?.16:.27}}}
 if(S.mode==='api')gerakApi(dt);else if(S.mode==='main'){gerakSeram(dt);gerakLe(dt);if(S.mode!=='main'||!play)return;
  let bahaya='';for(const p of L)if(p.on&&p.dia){p.g+=dt/at('besar');if(p.g>.5)bahaya=`Api di ${R[p.r][0]} makin besar`;if(p.g>=1){S.gagal++;const n=R[p.r][0];L.forEach(q=>{if(q.dia)setApi(q,false)});LE.st='diam';LE.t=6;LE.jalur=[];awas('');hud();save();surat(`Api di ${n} menyambar kain. Untung masih sempat disiram.<br><br>Api yang tidak ditunggui cepat sekali membesar.`,[['Lanjut dari sini',()=>{}]]);return}}awas(bahaya);
  if((S.cari+=dt)>45&&capT<=0){S.cari=20;const p=menyala().sort((a,b)=>jarak(a)-jarak(b))[0];if(p)say(`Masih ada api di ${R[p.r][0]}.`,4)}hud()}
 // langkah kaki si kecil terdengar sebelum kelihatan
 for(const a of[LE,...TIGA]){const v=Math.hypot(a.x-(a.lx??a.x),a.z-(a.lz??a.z))/dt;a.lx=a.x;a.lz=a.z;a.v=ease(a.v,v>9?0:v,dt*10);a.langkah+=dt*a.v*3.6;if(a===LE&&LE.st!=='belum'&&(LE.tp-=dt*a.v)<0&&a.v>.5){LE.tp=.8;if(jarak(a)<13)rekam('kayu',.34,[a.x,a.z],1.35)||desis(.1,420,.12,[a.x,a.z])}}
 const q=target(),bisa=S.mode==='main'?!q&&LE.st==='tunggu'&&jarak(LE)<at('panggil')&&hadap(LE.x,LE.z)>.75&&lihat(px,pz,LE.x,LE.z):S.mode==='api'&&!TIGA[2].ikut&&jarak(TIGA[2])<6&&lihat(px,pz,TIGA[2].x,TIGA[2].z);near=q?'tiup':bisa?'panggil':null;
 const t=q?'Tiup pelita':bisa?asing()?'Panggil':'Panggil dia':'Tidak ada apa-apa';if($('aksi').textContent!==t){$('aksi').textContent=t;$('aksi').disabled=!near;$('titik').innerHTML=near?(hp?'':`<kbd>${q?'E':'R'}</kbd> `)+t:'';$('titik').className=near?'ada':''}};

// ---------- gambar ----------
const FD=new THREE.Color('#04060c'),FA=new THREE.Color('#2c1208'),GELAP=new THREE.Color('#0d0f16');let fr=0,apiK=0;
const pose=(a,takut)=>{const g=calm?0:1,j=Math.min(1,a.v/2.2),k=Math.sin(a.langkah*2);a.m.position.set(a.x,g*Math.abs(k)*.02*j,a.z);let d=a.ry-a.m.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));a.m.rotation.y+=d*.18;a.kaki.forEach((q,i)=>q.position.z=.02+(i?1:-1)*k*.11*j);a.badan.rotation.x=.12*j+(takut?.3:0);a.badan.rotation.z=g*k*.03*j;a.tangan.forEach((q,i)=>{q.rotation.x=takut?-2.35:(i?-1:1)*k*.55*j;q.rotation.z=takut?(i?-.42:.42):(i?.16:-.16)});a.kep.rotation.x=takut?.25:g*Math.sin(T*1.1+a.x)*.05};
const draw=dt=>{const as=asing(),ey=1.42,g=calm?0:1;cam.position.set(px,ey+g*Math.sin(walk*2)*.02,pz);cam.rotation.set(pit,yaw,g*Math.sin(walk)*.004);
 const kd=g*(Math.sin(T*9.7)*.05+Math.sin(T*23.1)*.035+Math.sin(T*3.1)*.04),apiT=S.mode==='api'||S.mode==='tamat'?1:0;apiK=apiT?ease(apiK,1,dt*1.5):0;
 L.forEach((p,i)=>{p.f.visible=p.h.visible=p.on;if(p.on){const b=1+p.g*3,w=g*Math.sin(T*8+i)*(.05+p.g*.12);p.f.scale.set(.065*b,.13*b*(1+w),1);p.h.scale.setScalar(.9+p.g*2)}});
 // cahaya dibagi ke pelita terdekat; yang tampak dari sini didahulukan
 const urut=menyala().map(p=>[p,jarak(p)-(p.r===di(px,pz)?20:lihat(px,pz,p.x,p.z)?9:0)]).sort((a,b)=>a[1]-b[1]).slice(0,lm.length).map(a=>a[0]);
 lm.forEach(l=>{const p=l.userData.p;if(p&&(!p.on||!urut.includes(p))){l.intensity=ease(l.intensity,0,dt*14);if(l.intensity<.04)l.userData.p=null}});
 for(const p of urut)if(!lm.some(l=>l.userData.p===p)){const l=lm.find(l=>!l.userData.p);if(!l)break;l.userData.p=p;const c=R[p.r],q=[c[1]-p.x,c[2]-p.z],d=Math.hypot(...q)||1,j=p.r==='tengah'?.15:.4;l.position.set(p.x+q[0]/d*j,p.y+.6,p.z+q[1]/d*j);l.shadow.needsUpdate=true}
 lm.forEach((l,i)=>{const p=l.userData.p;if(!p){l.intensity=0;return}if(p.on&&urut.includes(p))l.intensity=ease(l.intensity,(2+p.g*1.6)*(1+kd*(.5+p.g*2))*(as&&LE.st!=='belum'&&LE.api&&jarak(p)<9&&Math.hypot(LE.x-p.x,LE.z-p.z)<3?.62+g*Math.sin(T*13)*.1:1),dt*7);if((LE.m.visible||KAIN.m.visible)&&fr%2===0&&LE.v>.05&&Math.hypot(LE.x-p.x,LE.z-p.z)<8)l.shadow.needsUpdate=true});
 const r=di(px,pz),c=R[r],gel=!L.some(p=>p.on&&p.r===r);bulan.position.lerp(new V3(c[1],2.3,c[2]),Math.min(1,dt*4));bulan.intensity=ease(bulan.intensity,apiT?.2:gel?.62:.22,dt*2);hemi.intensity=.17+apiK*.12;
 LE.m.visible=S.mode==='main'&&LE.st!=='belum';
 // kain menutupi si kecil sampai dikenali, lalu jatuh dan tertinggal di lantai
 KAIN.m.visible=S.mode==='main'&&(as?LE.st!=='belum':KAIN.jatuh>0);if(as&&KAIN.m.visible){KAIN.m.position.set(LE.x,0,LE.z);let d=(LE.st==='tunggu'?Math.atan2(px-LE.x,pz-LE.z):LE.ry)-KAIN.m.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));KAIN.m.rotation.y+=d*Math.min(1,dt*(LE.v>.3?8:1.1));KAIN.k.rotation.z=g*Math.sin(LE.langkah)*.05*Math.min(1,LE.v);KAIN.k.scale.set(1,1,1)}else if(KAIN.jatuh>0){KAIN.jatuh=Math.max(.05,KAIN.jatuh-dt*(calm?9:1.7));const q=KAIN.jatuh*KAIN.jatuh;KAIN.k.rotation.z=0;KAIN.k.scale.set(1.7-q*.7,Math.max(.03,q),1.7-q*.7)}
 HANTU.o=HANTU.ada?1:Math.max(0,HANTU.o-dt*3.2);HANTU.m.visible=HANTU.o>0&&S.mode==='main';if(HANTU.m.visible){HANTU.m.position.set(HANTU.x,0,HANTU.z);HANTU.m.rotation.y=Math.atan2(px-HANTU.x,pz-HANTU.z);HANTU.bahan.opacity=HANTU.o;HANTU.h.material.opacity=HANTU.o*.95}
 if(as)LE.m.visible=false;if(LE.m.visible){pose(LE);const k=[.05,.4,.9,1][S.percaya];for(const n in LE.w)LE.w[n].color.copy(LE.dasar[n]).lerp(GELAP,1-k)}
 TIGA.forEach(a=>{if(a.m.visible)pose(a,a.kecil&&!a.ikut)});
 KEPUL.forEach(k=>{const t=k.userData.t=Math.max(0,k.userData.t-dt);k.material.opacity=t>0?Math.min(1,t)*.35:0;k.position.y=k.userData.y+(1.8-t)*.35||0;k.scale.setScalar(.12+(1.8-t)*.22)});
 // api dan asap
 KOBAR.forEach(k=>{const v=apiT>0&&k.d<S.r;k.f.visible=v;if(v){const s=k.s*Math.min(1,(S.r-k.d)*.9+.25);k.f.scale.set(s*(.62+g*Math.sin(T*7+k.q)*.08),s*(1+g*Math.sin(T*9.3+k.q*2)*.16),1);k.f.material.rotation=g*Math.sin(T*3+k.q)*.08}});
 kain.forEach(k=>k.visible=!(apiT&&S.r>3+k.userData.f*.25));ASAP.forEach(k=>{const u=k.userData;k.material.opacity=apiK*Math.min(.55,S.r*.07);k.position.set(u.x+g*Math.sin(T*.4+u.q)*.6,2.45+Math.sin(T*.6+u.q)*.12-S.r*.05,u.z)});
 lApi.intensity=apiK*(1.5+S.r*.2)*(1+kd*2);lApi.position.x=-7.2+S.r*.55;sc.fog.color.copy(FD).lerp(FA,apiK);sc.fog.far=26-apiK*7;arang.material.opacity=apiK*.8;if(apiK>.05&&g){arang.position.set(px,0,pz);const p=arang.geometry.attributes.position;for(let i=0;i<arangN;i++){let y=p.getY(i)+dt*(.5+i%5*.18);if(y>2.9)y=0;p.setY(i,y)}p.needsUpdate=true}
 fr++;rd.render(sc,cam)};
let last=0;const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;if(dirty)size();if(!UJI){if(play)step(dt);else T+=dt}if(!window.DIAM)draw(dt);requestAnimationFrame(loop)};
const UJI=location.hash==='#uji';

// layar judul
pintuBatik(false);jarik.scale.set(.75,1.6,.75);TIGA.forEach(a=>a.m.visible=false);LE.m.visible=false;px=.6;pz=2.6;yaw=.12;L.forEach(p=>p.on=p.r!=='tengah'&&p.r!=='pendopo');
$('muat').textContent='';$('mulai').disabled=$('santai').disabled=false;$('mulai').onclick=()=>mulai();$('santai').onclick=()=>mulai({santai:true});
try{const s=JSON.parse(localStorage.getItem(KS));if(s&&Array.isArray(s.l)&&s.l.length===L.length&&s.n>0&&s.p<3+(s.api||0)){$('lanjut').hidden=false;$('lanjut').onclick=()=>mulai(s)}}catch{}
if(UJI)window.U={HANTU,KAIN,munculHantu,asing,step,draw,tiup,panggil,keys,LE,L,TIGA,ATUR,cariJalan,lihat,jarak,mulai,rd,S:()=>S,play:()=>play,waktu:()=>waktu,pos:()=>[px,pz,yaw],hadapkan:(x,z)=>{yaw=Math.atan2(px-x,pz-z);pit=0},taruh:(x,z,y)=>{px=x;pz=z;yaw=y}};
Horor.siap({main:()=>play,doc,rd});
requestAnimationFrame(loop);
}
