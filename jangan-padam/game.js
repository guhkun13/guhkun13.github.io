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

// ---------- pintu ----------
const doors=[['x',-9,-3.4,1],['x',-9,3.4,1],['z',-5,-4.5,1],['z',5,-2.5,-1],['x',-5,7.5,1],['x',-9,-7.5,1],['x',-9,0,1]].map(([ax,c,at,k],i)=>{const g=new THREE.Group();ax==='x'?g.position.set(at-.45,0,c):(g.position.set(c,0,at+.45),g.rotation.y=Math.PI/2);sc.add(g);bx(.9,2.08,.05,i===6?mt.kayu:mt.tua,.45,1.05,0,g);for(const s of[-1,1]){bx(.66,1.5,.012,mt.ukir,.45,1.15,s*.03,g);cyl(.03,.03,.05,mt.kuning,.82,1.02,s*.05,g).rotation.x=Math.PI/2}
 return{g,k,i,ry:g.rotation.y,o:false,a:0,s:ax==='x'?{x0:at-.48,x1:at+.48,z0:c-.08,z1:c+.08}:{x0:c-.08,x1:c+.08,z0:at-.48,z1:at+.48},p:ax==='x'?[at,1.1,c]:[c,1.1,at]}});

// ---------- ruangan, pelita, dan barang ----------
// w: arah datangnya angin, k: tempat duduk kucing
const R={pendopo:{l:'Pendopo',c:[0,3.5],w:[0,8],k:[2.4,1.3]},dalem:{l:'Dalem',c:[0,-4.5],w:[0,.5],k:[-3.4,-6.6]},simbah:{l:'Kamar Simbah',c:[-3.4,-11],w:[-3,-13],k:[-3,-12.4]},ratri:{l:'Kamar Ratri',c:[3.3,-11],w:[3.2,-13],k:[3,-12.4]},batik:{l:'Ruang Batik',c:[-7.5,-4.5],w:[-10,-4.5],k:[-8.6,-8.3]},gudang:{l:'Gudang',c:[-7.5,-11],w:[-7,-13],k:[-8.3,-12]},makan:{l:'Ruang Makan',c:[7.5,-2.5],w:[10,-2.2],k:[9,-3.4]},pawon:{l:'Pawon (dapur)',c:[7.5,-9],w:[8.2,-13],k:[7,-11.8]},tengah:{l:'Senthong Tengah',c:[0,-10.3],w:[0,-13],k:[.9,-9.8]}};
const di=(x,z)=>z>0?'pendopo':z>-9?(x<-5?'batik':x<5?'dalem':z>-5?'makan':'pawon'):x<-5?'gudang':x<-1.7?'simbah':x<1.7?'tengah':x<5?'ratri':'pawon';
const L=[['pendopo',3.4,.745,.62,'di meja kecil sebelah pintu'],['dalem',-4.45,.745,-7.75,'di meja persediaan'],['simbah',-2.25,.745,-12.55,'di meja samping ranjang'],['ratri',2.25,.745,-12.55,'di meja samping ranjang'],['batik',-9.45,.745,-8.1,'di ujung meja kerja'],['gudang',-9.2,.555,-12.5,'di atas peti ukir'],['makan',9.6,.985,-4.1,'di lemari pendek'],['pawon',7.4,.745,-12.55,'di meja paling belakang']].map(([r,x,y,z,l])=>{const g=new THREE.Group();g.position.set(x,y,z);sc.add(g);putar([[.01,0],[.075,0],[.08,.02],[.05,.04],[.075,.08],[.06,.12],[.03,.135]],mt.kuning,0,0,0,g);const k=putar([[.04,.13],[.058,.19],[.045,.25],[.03,.33]],M('#cfd8d8',{transparent:true,opacity:.22,side:2,depthWrite:false,roughness:.1}),0,0,0,g);k.castShadow=false;const f=api3(g,.13);f.position.y=.14;const h=spr(cahaya,.9,.55,g);h.position.y=.2;f.visible=h.visible=false;return{r,p:[x,y,z],l,f,h,on:false,b:''}});
const lampuR=r=>L.find(a=>a.r===r);
const SP=[['pendopo',-4.2,.46,4.8,'di balai-balai'],['pendopo',4.4,.01,6.4,'di lantai, pojok depan'],['dalem',-4.6,1.14,-1.3,'di lemari pendek'],['dalem',.3,.03,-5.4,'di atas tikar'],['simbah',-4.6,.01,-9.6,'di lantai, pojok dekat pintu'],['simbah',-4,.65,-11.3,'di atas ranjang'],['ratri',2.15,.41,-10.6,'di atas peti mainan'],['ratri',4.6,.01,-9.6,'di lantai, pojok dekat pintu'],['batik',-9.4,.78,-7.1,'di meja kerja, di atas kain'],['batik',-9.5,.01,-.6,'di lantai, pojok dekat jendela'],['batik',-5.5,.01,-8.5,'di lantai, di belakang kain'],['gudang',-9.6,.97,-10.4,'di rak, papan tengah'],['gudang',-5.5,.01,-9.6,'di lantai, dekat pintu sebelah kanan'],['makan',7.35,.75,-2.05,'di meja makan'],['makan',5.5,.01,-.6,'di lantai, pojok dekat dalem'],['pawon',5.45,.75,-7.9,'di meja sayur'],['pawon',9.3,.01,-5.7,'di lantai, pojok dekat jendela'],['pawon',9.4,.62,-9.6,'di atas tungku']].map(([r,x,y,z,l])=>({r,p:[x,y,z],l}));
const JB={minyak:'botol minyak',sumbu:'gulungan sumbu',korek:'kotak korek',lilin:'dua batang lilin'};
const bentuk={minyak:g=>{putar([[.01,0],[.05,0],[.055,.1],[.02,.15],[.02,.2]],M('#5d6a22',{roughness:.2,emissive:'#3d4410',emissiveIntensity:.35}),0,0,0,g);cyl(.018,.018,.03,mt.rotan,0,.21,0,g)},sumbu:g=>{for(let i=0;i<3;i++){const o=add(new THREE.TorusGeometry(.05,.013,8,18),M('#cfc09a',{emissive:'#4a4028',emissiveIntensity:.4}),0,.015+i*.022,0,g);o.rotation.x=Math.PI/2}},korek:g=>{bx(.12,.035,.075,M('#8c2a18',{emissive:'#4a120a',emissiveIntensity:.5}),0,.018,0,g,.3);bx(.08,.003,.05,mt.kuning,0,.037,0,g,.3)},lilin:g=>{for(const s of[-1,1]){const c=cyl(.017,.017,.2,M('#d8cba6',{emissive:'#4a4230',emissiveIntensity:.4}),s*.025,.018,0,g);c.rotation.x=Math.PI/2}}};
let brg=[];// {j jenis, s indeks tempat, st 0 di tempat 1 diambil, g}
const pasangBrg=d=>{brg.forEach(b=>sc.remove(b.g));brg=d.map(([j,s,st])=>{const g=new THREE.Group();bentuk[j](g);g.position.set(...SP[s].p);g.scale.setScalar(1.25);g.visible=!st;sc.add(g);return{j,s,st,g}})};

// ---------- kucing ----------
const kc=new THREE.Group(),ekor=new THREE.Group();sc.add(kc);{const p=M('#a39a86'),o=M('#8a4d1c'),h=M('#17120f');putar([[.01,0],[.12,.01],[.13,.1],[.1,.22],[.06,.3],[.01,.32]],p,0,0,-.03,kc);bola(.075,p,0,.34,.03,kc);bola(.06,o,.035,.37,.015,kc);bola(.07,h,-.07,.16,-.05,kc);bola(.07,o,.08,.12,-.04,kc);for(const s of[-1,1]){const t=add(new THREE.ConeGeometry(.026,.06,4),s>0?o:h,s*.045,.42,.02,kc);t.rotation.z=-s*.2;bx(.035,.13,.04,p,s*.045,.065,.08,kc);bola(.0125,B('#b9d66a',{fog:false}),s*.028,.35,.098,kc)}bola(.01,M('#a0584a'),0,.33,.105,kc);kc.add(ekor);ekor.position.set(0,.03,-.13);for(let i=0;i<6;i++)bola(.026-i*.002,i>3?h:o,Math.sin(i*.4)*.1,.01+i*.012,-i*.035,ekor)}

// ---------- bayangan Mbok Nah ----------
const sil=(()=>{const s=new THREE.Shape();s.moveTo(-.27,0);s.bezierCurveTo(-.24,.5,-.2,.7,-.17,.86);s.bezierCurveTo(-.27,1.02,-.24,1.2,-.08,1.27);s.lineTo(-.06,1.32);s.bezierCurveTo(-.15,1.38,-.13,1.56,0,1.57);s.bezierCurveTo(.03,1.6,.06,1.6,.09,1.56);s.bezierCurveTo(.21,1.6,.23,1.42,.1,1.41);s.lineTo(.06,1.31);s.lineTo(.08,1.27);s.bezierCurveTo(.24,1.2,.27,1.02,.17,.86);s.bezierCurveTo(.2,.7,.24,.5,.27,0);return new THREE.ShapeGeometry(s,10)})();
const mbM=B('#131927',{transparent:true,opacity:0,side:2,depthWrite:false,fog:false}),mb=new THREE.Mesh(sil,mbM);mb.visible=false;sc.add(mb);
const mbK=new THREE.Mesh(sil,B('#140804',{transparent:true,opacity:0,side:2,fog:false}));mbK.position.set(.35,.36,-11.6);mbK.scale.setScalar(.98);sc.add(mbK);

// ---------- gabungkan benda diam supaya ringan ----------
for(const n in grup){const g=grup[n],per=new Map();g.updateMatrixWorld(true);const buang=[];g.traverse(o=>{if(!o.isMesh)return;const e=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld);if(!per.has(o.material))per.set(o.material,[]);per.get(o.material).push(e);buang.push(o)});g.clear();for(const[m,a]of per){const e=new THREE.BufferGeometry();for(const[k,s]of[['position',3],['normal',3],['uv',2]]){const t=new Float32Array(a.reduce((x,q)=>x+q.attributes[k].array.length,0));let i=0;for(const q of a){t.set(q.attributes[k].array,i);i+=q.attributes[k].array.length}e.setAttribute(k,new THREE.BufferAttribute(t,s))}const o=new THREE.Mesh(e,m);o.receiveShadow=true;o.castShadow=!m.transparent;g.add(o)}buang.forEach(o=>o.geometry.dispose())}

// ---------- lilin di tangan ----------
const tg=new THREE.Group();cam.add(tg);const TX=.17,TY=-.235,TZ=-.46;tg.position.set(TX,TY,TZ);
const lilG=new THREE.CylinderGeometry(.0165,.0175,1,18);lilG.translate(0,.5,0);
const lilM=B('#fff',{fog:false,map:tex(8,64,g=>{const q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#ffdf9c');q.addColorStop(.25,'#d99f55');q.addColorStop(1,'#7a5836');g.fillStyle=q;g.fillRect(0,0,8,64)},false)}),lil=new THREE.Mesh(lilG,lilM);tg.add(lil);
const sumbu=new THREE.Mesh(new THREE.CylinderGeometry(.0015,.0015,.012,5),B('#1a0f08'));tg.add(sumbu);
const terang=(geo,m,F,warna,kuat)=>{// pencahayaan nyala lilin dipanggang ke warna titik
 geo.applyMatrix4(m);const p=geo.attributes.position,n=geo.attributes.normal,c=new Float32Array(p.count*3),v=new V3(),k=new V3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);k.fromBufferAttribute(n,i);const l=F.clone().sub(v),d=l.length();l.divideScalar(d);const a=Math.min(1.5,(Math.max(0,k.dot(l))*.9+Math.max(0,k.dot(l)+.75)*.14)*kuat/(d*d+.004)+.075);c[i*3]=warna[0]*a;c[i*3+1]=warna[1]*a;c[i*3+2]=warna[2]*a}geo.setAttribute('color',new THREE.BufferAttribute(c,3));return geo};
const tanganM=B('#fff',{vertexColors:true,fog:false}),F0=new V3(0,.12,0),mat=(x,y,z,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new V3(1,1,1));
tg.add(new THREE.Mesh(terang(new THREE.LatheGeometry([[.001,-.012],[.05,-.012],[.062,.004],[.058,.004],[.045,-.004],[.021,-.004],[.021,.018],[.018,.018]].map(a=>new THREE.Vector2(...a)),28),mat(0,0,0),F0,[.8,.5,.17],.012),tanganM));
tg.add(new THREE.Mesh(terang(new THREE.TorusGeometry(.02,.005,8,18),mat(.078,-.004,0,Math.PI/2),F0,[.8,.5,.17],.012),tanganM));
const jari=(t,r,p,m,_,f=F0)=>t.add(new THREE.Mesh(terang(new THREE.CapsuleGeometry(r,p,5,12),m,f,[.86,.47,.27],.011),tanganM));
jari(tg,.0125,.05,mat(.085,.006,.02,.5,0,1.2));jari(tg,.014,.07,mat(.1,-.03,.012,.2,0,.9));jari(tg,.03,.12,mat(.13,-.085,.05,.5,0,.5));
const tk=new THREE.Group();tg.add(tk);
// telapak di kiri nyala, empat jari melengkung ke belakang nyala, ibu jari tegak
const F1=new V3(0,.13,0);for(let i=0;i<4;i++){const y=.078+i*.0225,u=[.004,0,.002,.01][i];jari(tk,.0115,.04,mat(-.062+u,y,-.022,Math.PI/2,0,-.25),0,F1);jari(tk,.0105,.034,mat(-.04+u,y+.002,-.062,Math.PI/2,0,-.95),0,F1)}
{const g=new THREE.SphereGeometry(1,18,14);g.scale(.02,.052,.045);tk.add(new THREE.Mesh(terang(g,mat(-.074,.108,.022,0,.12,.06),F1,[.86,.47,.27],.011),tanganM))}
jari(tk,.0125,.034,mat(-.058,.158,.024,-.35,0,-.3),0,F1);jari(tk,.0235,.17,mat(-.112,.01,.085,.62,0,-.34),0,F1);
tk.position.set(-.16,-.22,.05);
const fl=api3(tg,.075),halo=spr(cahaya,.42,.5,tg);
const km=new THREE.Group();cam.add(km);km.position.set(-.03,-.17,-.42);{const s=new THREE.Mesh(new THREE.CylinderGeometry(.0022,.0022,.07,6),B('#8a6238'));s.rotation.z=-.7;s.position.set(-.0225,-.027,0);km.add(s)}const kmF=api3(km,.05),kmH=spr(cahaya,.3,.5,km);km.visible=false;

// ---------- lampu ----------
const hemi=new THREE.HemisphereLight('#6f86b8','#20140c',.1);sc.add(hemi);
const pl=(c,i,d,x=0,y=2,z=0)=>{const l=new THREE.PointLight(c,i,d,1.7);l.position.set(x,y,z);sc.add(l);return l};
const bulan=pl('#6d8cc9',.5,9,0,2.2,3.5),lm=[0,1,2].map(()=>pl('#ffab4e',0,9.5)),li=pl('#ffa04a',0,11);li.castShadow=true;li.shadow.mapSize.setScalar(hp?256:512);li.shadow.camera.near=.08;li.shadow.camera.far=11;li.shadow.bias=-.004;li.shadow.normalBias=.03;li.shadow.radius=3;
const kilau=spr(cahaya,.36,0);
const debuN=70,debu=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(debuN*3).map(()=>rnd(-2.4,2.4)),3)),new THREE.PointsMaterial({color:'#cdb98f',size:.018,transparent:true,opacity:0,depthWrite:false}));debu.frustumCulled=false;sc.add(debu);

// ---------- keadaan ----------
let px=0,pz=5,yaw=0,pit=-.03,play=false,T=0,waktu=0,walk=0,phase=0,capT=0,santai=false,nk=0,lilin=1,cad=1,korek=8,nyala=false,kuat=1,kr=0,lind=false,lindT=0,punya={minyak:0,sumbu:0},ang={f:'tenang',t:14,x:0,z:0,mb:false},gelapT=0,selimut=0,padamN=0,tidur=0,tamatS=false,gongT=0,unK=0,mbT=0,near=null,miring=0,lagu=0,pudar=0,bolaS=0;
const say=(t,s=4.5)=>{$('cap').firstChild.textContent=t;$('cap').style.opacity=1;capT=s};
const awas=t=>{if($('awas').textContent!==t)$('awas').textContent=t};
const aman=()=>{const a=lampuR(di(px,pz));return!!a&&a.on||nk>7};
let hudS='';const hud=()=>{const a=nk>7?'Buka senthong tengah':`Pelita ${nk} dari 8`,q=`<span>Lilin <span id="bar" class="${nyala?'nyala':''}"><i style="width:${Math.round(lilin*100)}%"></i></span> <b>+${cad}</b></span><span>Korek <b>${korek}</b></span>`;if(hudS!==a+q){hudS=a+q;$('obj').textContent=a;$('bekal').innerHTML=q;$('korek').textContent=nyala?'Tiup lilin':'Korek'}};
const save=()=>{try{localStorage.setItem('jangan_padam_s1',JSON.stringify({l:L.map(a=>[a.on?1:0,a.b]),brg:brg.map(b=>[b.j,b.s,b.st]),lilin,cad,korek,punya,waktu,selimut,padamN,santai}))}catch{}};
const lepas=()=>{if(document.pointerLockElement)document.exitPointerLock()},kunci=()=>{if(hp)return;try{const p=$('c').requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch{}};
const doc=(html,btns)=>{play=false;keys.clear();stick=look=null;$('stik').style.display='none';lepas();$('ov').innerHTML='<div>'+html+btns.map((b,i)=>`<button class="${i?'':'go'}" id="b${i}">${b[0]}</button> `).join('')+'</div>';$('ov').hidden=false;btns.forEach((b,i)=>$('b'+i).onclick=()=>{$('ov').hidden=true;play=true;$('c').focus({preventScroll:true});kunci();b[1]()});$('b0').focus({preventScroll:true})};
const los=(x,z)=>{const dx=x-px,dz=z-pz;for(const s of[...walls,...doors.filter(d=>d.a<.25).map(d=>d.s)]){let a=0,b=.97;for(const[p,d,l,h]of[[px,dx,s.x0,s.x1],[pz,dz,s.z0,s.z1]]){if(Math.abs(d)<1e-6){if(p<l||p>h){a=2;break}}else{let m=(l-p)/d,n=(h-p)/d;if(m>n)[m,n]=[n,m];a=Math.max(a,m);b=Math.min(b,n)}}if(a<=b)return false}return true};
const dot=(x,z)=>{const d=Math.hypot(x-px,z-pz)||1;return((x-px)*-Math.sin(yaw)+(z-pz)*-Math.cos(yaw))/d};
const lihat=(x,z)=>(Math.hypot(x-px,z-pz)<1.3||dot(x,z)>.3)&&los(x,z);
const arah=p=>{const dx=p[0]-px,dz=p[2]-pz,d=Math.hypot(dx,dz)||1,f=(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/d,k=(Math.cos(yaw)*dx-Math.sin(yaw)*dz)/d;return[Math.abs(k)>Math.abs(f)?(k>0?'kanan':'kiri'):f>0?'depan':'belakang',Math.max(1,Math.round(d/.6))]};

// ---------- cerita ----------
const KEN=['Pelita pertama menyala. Dari jauh, gamelan mulai terdengar.','Jarik di tikar terlipat rapi. Tadi berantakan.','','Ada yang bersenandung pelan, lalu berhenti waktu Anda menoleh.','Gongnya berbunyi sendiri, pelan sekali.','','Semua kursi makan sudah dirapikan. Bukan oleh Anda.',''];
const SURAT={3:'<b>Dari Simbah, untuk Ratri</b><br><br>Dulu di rumah ini ada Mbok Nah. Setiap malam ia berkeliling dan meniup semua api sebelum anak-anak tidur.<br><br>Katanya, api yang tidak ditunggui itu seperti anak kecil yang ditinggal sendirian.',6:'<b>Lembar kedua</b><br><br>Suatu malam ada satu lilin yang lupa ditiup di ruang batik. Mbok Nah menggendong Bapakmu keluar, lalu masuk lagi, memastikan tidak ada anak yang tertinggal.<br><br>Semua anak selamat. Sejak malam itu Mbok Nah tidak pernah kelihatan lagi, dan api di rumah ini <b>selalu ada yang meniup.</b>',8:'Delapan pelita menyala. Angin berhenti.<br><br>Dari senthong tengah, kamar yang selalu terkunci, terdengar palang kayu digeser pelan.<br><br><b>Kalau bertemu, bilang permisi dulu.</b> Begitu pesan Simbah.'};
const bakar=a=>{if(a.b){punya[a.b]--;a.b=''}a.on=true;a.f.visible=a.h.visible=true;nk++;gelapT=0;ang={f:'tenang',t:12,x:0,z:0,mb:false};awas('');pudar=0;denting(294,.16,3.5);setTimeout(()=>denting(440,.12,3),260);if(nk===5){setTimeout(()=>bunyiGong(.12),1800)}hud();save();if(SURAT[nk]){doc(`<div class="surat">${SURAT[nk]}</div>`,[['Lanjut',()=>say(nk>7?'Senthong tengah ada di ujung dalem, pintu yang di tengah.':'Ruangan ini aman sekarang.',5)]])}else say(KEN[nk-1]+(nk===1?' Ruangan yang terang aman dari angin.':''),6)};
const syarat=a=>a.b&&!punya[a.b];
const cari=a=>{const b=brg.find(b=>b.j===a.b&&!b.st);return b?`${R[SP[b.s].r].l}, ${SP[b.s].l}`:''};
const catatan=()=>{if(!play)return;doc(`<div class="surat"><b>${nk>7?'Semua pelita menyala':'Pelita yang harus dinyalakan'}</b><ul style="margin-top:12px">${L.map(a=>`<li>${a.on?'✓':'○'} <b>${R[a.r].l}</b>, ${a.l}.${!a.on&&a.b?(syarat(a)?` Butuh ${a.b}: ${cari(a)}.`:` ${a.b[0].toUpperCase()+a.b.slice(1)} sudah Anda bawa.`):''}</li>`).join('')}</ul>${nk>7?'Senthong tengah terbuka, di ujung dalem.':'Lilin dan korek selalu ada di meja persediaan, dalem.'}</div>`,[['Tutup',()=>{}]])};
const tuju=()=>{if(nk>7)return{p:[0,0,-10],r:'tengah'};const c=L.filter(a=>!a.on).map(a=>{if(syarat(a)){const b=brg.find(b=>b.j===a.b&&!b.st);if(b)return{p:SP[b.s].p,r:SP[b.s].r,t:JB[a.b]}}return{p:a.p,r:a.r,t:'pelita'}});return c.sort((a,b)=>Math.hypot(a.p[0]-px,a.p[2]-pz)-Math.hypot(b.p[0]-px,b.p[2]-pz))[0]};
const panggil=()=>{if(!play||tidur>0)return;const t=tuju(),k=R[t.r].k;if(!lihat(kc.position.x,kc.position.z)&&!lihat(...k))kc.position.set(k[0],0,k[1]);meong([t.p[0],t.p[2]]);const[a,n]=arah(t.p);say(`Si Belang mengeong dari arah ${a}, sekitar ${n} langkah. ${t.r==='tengah'?'Senthong tengah':`Ada ${t.t} di ${R[t.r].l}`}.`,6)};

// ---------- korek, lilin, angin ----------
const padam=t=>{if(!nyala)return;nyala=false;kuat=0;padamN++;desis(.5,900,.1);say(t,3.5);hud()};
const sulut=()=>{nyala=true;kuat=.6;gelapT=0;hud()};
const gesek=()=>{if(!play||tidur>0)return;if(nyala){nyala=false;desis(.35,700,.08);hud();return say('Anda meniup lilin sendiri. Lilinnya jadi hemat.',3)}if(kr>0)return;if(korek<1)return say('Korek habis. Ambil api dari pelita yang menyala, atau korek baru di meja dalem.',5);korek--;kr=4;desis(.32,3800,.22);hud();if(lilin<=0)say('Lilin habis. Korek ini hanya menyala sebentar. Lilin baru ada di meja dalem.',4)};
const bekal=()=>{korek=Math.max(korek,8);cad=Math.max(cad,2);if(lilin<.6)lilin=1;hud();save();say('Lilin dan korek terisi lagi. Persediaan di meja ini tidak pernah habis.',4)};
const TITIK=[[0,-.8],[0,-8.3],[-4.2,-4.5],[4,-3.4],[-3.4,-8.4],[3.4,-8.4],[-3.4,-9.8],[3.2,-9.8],[-5.7,-4.5],[-7.5,-8.2],[-9.2,-4.6],[-7.5,-9.9],[-6.5,-10.8],[5.8,-3.8],[7.5,-4.2],[7.5,-6],[7.4,-11.4],[5.8,-10.8],[-4,6.2],[3.8,6.2]];
const mulaiAngin=()=>{const r=di(px,pz);ang.f='datang';ang.t=santai?3:2;ang.mb=nk>1&&Math.random()<.55;[ang.x,ang.z]=R[r].w;if(ang.mb){const c=acak(TITIK.filter(([x,z])=>{const d=Math.hypot(x-px,z-pz),a=lampuR(di(x,z));return d>3.4&&d<10&&!(a&&a.on)&&los(x,z)}));if(c.length){[ang.x,ang.z]=c[0];mb.position.set(ang.x,0,ang.z);mbT=1}else ang.mb=false}desis(ang.t+2,420,.16,[ang.x,ang.z]);if(ang.mb)senandung(3)};
const angin=dt=>{
 if(ang.f==='tenang'){if(aman()||nk<1)return;if((ang.t-=dt)<=0)mulaiAngin();return}
 const[a]=arah([ang.x,0,ang.z]),balik=dot(ang.x,ang.z)<-.35,jaga=lindT>.6||balik;
 if(aman()){ang={f:'tenang',t:8,x:0,z:0,mb:false};awas('');return}
 awas(ang.f==='datang'?`${ang.mb?'Ada yang menarik napas':'Angin datang'} dari ${a}`:nyala?(jaga?'Apinya terlindung':'Lindungi api!'):'');
 if((ang.t-=dt)<=0){if(ang.f==='datang'){ang.f='tiup';ang.t=2;desis(1.7,ang.mb?1100:650,.3,[ang.x,ang.z])}else{const h=nk>4?[9,15]:[14,22];if(nyala&&ang.mb&&Math.random()<.4)say('“Kok masih menyala…” Suaranya lembut sekali.',3);ang={f:'tenang',t:rnd(...h)*(santai?1.7:1),x:0,z:0,mb:false};awas('')}return}
 if(ang.f==='tiup'&&!jaga){if(kr>0){kr=0;desis(.2,900,.06)}kuat-=dt*(santai?.45:1.05);if(kuat<=0)padam(ang.mb?'“Fuuuh.” Lilinnya padam. Gesek korek lagi.':'Lilinnya padam tertiup angin. Gesek korek lagi.')}};
const selimuti=()=>{selimut++;tidur=4.6;$('tirai').style.opacity=1;nyala=false;kr=0;ang={f:'tenang',t:16,x:0,z:0,mb:false};awas('');say('“Sudah malam. Tidur dulu, Nduk.”',3.5);senandung(5)};

// ---------- akhir ----------
const jamT=s=>`${s/60|0} menit ${Math.round(s%60)} detik`;
const tamat=t=>{tamatS=true;let r=0;const kunciR=santai?'jangan_padam_rekor_santai':'jangan_padam_rekor';try{localStorage.removeItem('jangan_padam_s1');r=+localStorage.getItem(kunciR)||0;if(!r||waktu<r)localStorage.setItem(kunciR,waktu)}catch{}doc(`<div class="surat">${t}</div><p>${jamT(waktu)}. Lilin padam ${padamN} kali, diselimuti ${selimut} kali${r?(waktu<r?'. Rekor baru':'. Rekor '+jamT(r)):''}.</p>`,[['Main lagi',()=>mulai({santai})]])};
const akhir=()=>doc('<div class="surat">Di balik kain putih ada bayangan seorang perempuan. Ia tidak mendekat. Di depannya ada pelita kecil yang belum menyala, dan selendang yang terlipat.<br><br>“Permisi, Mbok,” kata Ratri.<br><br>Bayangan itu menunggu.</div>',[['“Apinya saya jaga, Mbok”',()=>tamat('Ratri menyalakan pelita kecil itu. Nyalanya miring sebentar, seperti ada yang hendak meniup. Lalu tegak lagi.<br><br>Bayangan itu mengangguk, dan kainnya kembali putih.<br><br>Dari jalan desa, Bapak dan Ibu melihat rumah mereka terang sampai ke belakang. Ratri tertidur di samping pelita, masih menjaganya. <b>Bahunya diselimuti selendang yang tidak dikenal siapa pun, kecuali Simbah.</b>')],['Tiup lilin sendiri',()=>tamat('Ratri meniup lilinnya sendiri, pelan, seperti yang selalu dilakukan Mbok Nah.<br><br>Gelap. Lalu ada tangan yang merapikan rambutnya, hangat dan ringan.<br><br>Satu per satu pelita di rumah itu padam dengan rapi, dari belakang ke depan. Waktu Bapak dan Ibu pulang, Ratri sudah tidur nyenyak. <b>Di meja, sembilan sumbu masih berasap tipis, dan tidak satu pun lupa ditiup.</b>')]]);

const mulai=o=>{o=o||{};santai=!!o.santai;waktu=o.waktu||0;selimut=o.selimut||0;padamN=o.padamN||0;lilin=o.lilin??1;cad=o.cad??1;korek=o.korek??(santai?12:8);punya=o.punya||{minyak:0,sumbu:0};
 if(o.l){L.forEach((a,i)=>{a.on=!!o.l[i][0];a.b=o.l[i][1]});pasangBrg(o.brg)}else{L.forEach(a=>{a.on=false;a.b=''});const pakai=new Set(),d=[],taruh=(j,bukan)=>{const c=acak(SP.map((s,i)=>i).filter(i=>!pakai.has(i)&&SP[i].r!==bukan&&(bukan||SP[i].r!=='dalem')))[0];pakai.add(c);d.push([j,c,0])};const bl=acak(L.slice(2));['minyak','sumbu','minyak','sumbu'].forEach((j,i)=>{bl[i].b=j;taruh(j,bl[i].r)});['korek','korek','lilin','lilin','lilin'].forEach(j=>taruh(j,''));pasangBrg(d)}
 L.forEach(a=>a.f.visible=a.h.visible=a.on);nk=L.filter(a=>a.on).length;px=0;pz=o.l?-4.5:5;yaw=0;pit=-.03;nyala=false;kuat=1;kr=0;lind=false;lindT=0;$('lindung').setAttribute('aria-pressed',false);ang={f:'tenang',t:14,x:0,z:0,mb:false};gelapT=0;tidur=0;mbT=0;pudar=0;tamatS=false;doors.forEach(d=>{d.o=false;d.a=0});kc.position.set(...[R.pendopo.k[0],0,R.pendopo.k[1]]);bolaR.position.set(3.1,.11,-11.2);bolaS=0;$('tirai').style.opacity=0;awas('');$('ov').hidden=true;play=true;hud();save();audio();$('c').focus({preventScroll:true});kunci();say((hp?'Ketuk Korek':'Tekan F')+' untuk menggesek korek dan menyalakan lilin.',8)};

// ---------- interaksi ----------
const find=()=>{let b=null,m=.8;const fx=-Math.sin(yaw)*Math.cos(pit),fy=Math.sin(pit),fz=-Math.cos(yaw)*Math.cos(pit);
 const uji=(p,o,r=2.1)=>{const dx=p[0]-px,dy=p[1]-cam.position.y,dz=p[2]-pz,h=Math.hypot(dx,dz)||.01,d=Math.hypot(dx,dy,dz);if(h>r)return;const c=(dx*fx+dy*fy+dz*fz)/d+(o.b||0);if(c>m&&(o.pintu||los(p[0]-dx/h*.25,p[2]-dz/h*.25))){m=c;b=o}};
 if(tidur>0)return null;
 for(const d of doors){if(d.i===6&&nk<8){uji(d.p,{pintu:1,l:'Senthong tengah',f:()=>say('Terkunci dari dalam. Kata Simbah, jangan dibuka sebelum rumah terang.')},1.6);continue}uji(d.p,{pintu:1,l:d.o?'Tutup pintu':'Buka pintu',f:()=>{d.o=!d.o;derit()}},d.o?1:1.8)}
 for(const a of L){const p=[a.p[0],a.p[1]+.15,a.p[2]];if(!a.on)uji(p,{b:.12,l:syarat(a)?`Pelita butuh ${a.b}`:nyala||kr>0?'Nyalakan pelita':'Pelita, butuh api',f:()=>syarat(a)?say(`Pelita ini butuh ${a.b}. Ada di ${cari(a)}.`,6):nyala||kr>0?bakar(a):say((hp?'Ketuk Korek':'Tekan F')+' dulu untuk menyalakan lilin.')},2.2);else if(!nyala&&lilin>0)uji(p,{l:'Ambil api dari pelita',f:()=>{sulut();say('Lilin menyala tanpa memakai korek.',3)}},2.2)}
 for(const k of brg)if(!k.st){const p=SP[k.s].p;uji([p[0],p[1]+.06,p[2]],{l:'Ambil '+JB[k.j],b:.13,f:()=>{k.st=1;k.g.visible=false;denting(536,.1,.8);if(k.j==='korek')korek+=6;else if(k.j==='lilin')cad+=2;else punya[k.j]++;hud();save();say(k.j==='korek'?'Enam batang korek lagi.':k.j==='lilin'?'Dua lilin cadangan. Terpasang sendiri kalau yang lama habis.':`Dapat ${JB[k.j]}. Dibutuhkan pelita di ${L.filter(a=>a.b===k.j).map(a=>R[a.r].l).join(' dan ')}.`,5)}},2.2)}
 uji([-4.4,.85,-7],{l:'Ambil lilin dan korek',f:bekal,b:.02},2.1);uji([-3.4,.9,.8],{l:'Pukul gong',f:()=>{bunyiGong(.25);say('Bunyinya terasa sampai ke dada.',3)}},1.7);
 uji([kc.position.x,.25,kc.position.z],{l:'Elus Si Belang',b:.04,f:()=>{dengkur();say('Si Belang mendengkur. Rasanya sedikit lebih berani.',3);kuat=1}},1.7);
 uji([4.9,1.75,-4.4],{l:'Lihat gambar',f:()=>say('Simbah waktu muda. Matanya ramah.')},1.8);uji([-4.9,1.75,-2.9],{l:'Lihat gambar',f:()=>say(nk<6?'Seorang perempuan bersanggul. Namanya tidak ditulis.':'Mbok Nah. Sekarang Anda tahu namanya.')},1.8);
 if(nk>7)uji([0,.45,-10.95],{l:'Dekati pelita kecil',b:.1,f:akhir},2);return b};
const act=()=>{if(play&&near){const k=near;near=null;k.f()}};
const keys=new Set(),KEY={w:'u',arrowup:'u',s:'d',arrowdown:'d',a:'l',d:'r',arrowleft:'tl',arrowright:'tr',shift:'lari',' ':'jaga'};
addEventListener('keydown',e=>{if(!play||e.ctrlKey||e.metaKey||e.altKey||(e.target!==$('c')&&e.target!==document.body&&!(e.key!==' '&&$('pad').contains(e.target))))return;const k=e.key.toLowerCase(),f={e:act,f:gesek,q:panggil,c:catatan}[k];if(KEY[k])keys.add(KEY[k]);else if(f){if(!e.repeat)f()}else return;e.preventDefault()});
addEventListener('keyup',e=>keys.delete(KEY[e.key.toLowerCase()]));addEventListener('blur',()=>keys.clear());
const cv=$('c');for(const[i,f]of[['aksi',act],['korek',gesek],['kucing',panggil],['catatan',catatan],['lindung',()=>{lind=!lind;$('lindung').setAttribute('aria-pressed',lind)}]])$(i).onclick=()=>{f();if(play)cv.focus({preventScroll:true})};
// HP: sisi kiri berjalan, sisi kanan menoleh, ketuk untuk berinteraksi
let stick=null,look=null;const toleh=(dx,dy,k)=>{yaw-=dx*k;pit=Math.max(-1.2,Math.min(1.2,pit-dy*k))};
cv.addEventListener('pointerdown',e=>{if(!play)return;if(e.pointerType==='mouse'){if(document.pointerLockElement){if(e.button===2)keys.add('jaga');else act()}else{look={id:e.pointerId,x:e.clientX,y:e.clientY};kunci()}return}e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch{}const b=cv.getBoundingClientRect(),o={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,dx:0,dy:0,t:performance.now(),far:0};if(e.clientX-b.left<b.width*.45&&!stick){stick=o;const s=$('stik').style;s.display='block';s.left=e.clientX-b.left+'px';s.top=e.clientY-b.top+'px';$('stik').firstChild.style.transform=''}else if(!look)look=o});
cv.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('pointermove',e=>{if(!play)return;if(document.pointerLockElement===cv){if(Math.abs(e.movementX)<300)toleh(e.movementX,e.movementY,.0022);return}if(stick&&e.pointerId===stick.id){let x=e.clientX-stick.x0,y=e.clientY-stick.y0;const l=Math.hypot(x,y);stick.far=Math.max(stick.far,l);if(l>56){x*=56/l;y*=56/l}stick.dx=x/56;stick.dy=y/56;$('stik').firstChild.style.transform=`translate(${x}px,${y}px)`}else if(look&&e.pointerId===look.id){toleh(e.clientX-look.x,e.clientY-look.y,.0052);look.far=Math.max(look.far||0,Math.hypot(e.clientX-look.x0,e.clientY-look.y0)||0);look.x=e.clientX;look.y=e.clientY}});
const up=e=>{if(e.pointerType==='mouse'&&e.button===2)keys.delete('jaga');for(const o of[stick,look])if(o&&o.id===e.pointerId&&o.t&&e.type==='pointerup'&&performance.now()-o.t<260&&o.far<9)act();if(stick&&stick.id===e.pointerId){stick=null;$('stik').style.display='none'}if(look&&look.id===e.pointerId)look=null};document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
$('penuh').onclick=()=>{const p=$('game').classList.toggle('penuh');$('penuh').textContent=p?'Kecilkan':'Penuh';if(p)$('game').requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){$('game').classList.remove('penuh');$('penuh').textContent='Penuh'}});
let dirty=true;new ResizeObserver(()=>dirty=true).observe($('view'));const size=()=>{const w=$('view').clientWidth,h=$('view').clientHeight;if(!w||!h)return;dirty=false;rd.setPixelRatio(Math.min(devicePixelRatio||1,hp?1.25:1.5));rd.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?80:68;cam.updateProjectionMatrix();tg.position.x=w<h?.09:TX};

// ---------- suara, semuanya dibuat di tempat ----------
let ac,ms,bz;const audio=()=>{try{if(ac)return ac.resume();ac=new AudioContext();ms=ac.createGain();ms.gain.value=$('suara').getAttribute('aria-pressed')==='true'?1:0;ms.connect(ac.destination);bz=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate);const d=bz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),n=ac.createGain();s.buffer=bz;s.loop=true;f.frequency.value=260;n.gain.value=.045;s.connect(f).connect(n).connect(ms);s.start()}catch{ac=null}};
const tempat=(at,vol)=>{const p=ac.createStereoPanner();if(at){const d=Math.hypot(at[0]-px,at[1]-pz)||1;p.pan.value=Math.max(-.9,Math.min(.9,((at[0]-px)*Math.cos(yaw)-(at[1]-pz)*Math.sin(yaw))/d));vol*=Math.max(.35,1-d/18)}p.connect(ms);return[p,vol]};
const nada=(type,f0,f1,len,vol,at,serang=.02,mulaiT=0)=>{if(!ac)return;const o=ac.createOscillator(),n=ac.createGain(),t=ac.currentTime+mulaiT,[p,v]=tempat(at,vol);o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f1,t+len);n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(v,t+serang);n.gain.exponentialRampToValueAtTime(.0004,t+len);o.connect(n).connect(p);o.start(t);o.stop(t+len+.05)};
const desis=(len,fr,vol,at)=>{if(!ac)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),n=ac.createGain(),t=ac.currentTime,[p,v]=tempat(at,vol);s.buffer=bz;f.type='bandpass';f.Q.value=.9;f.frequency.setValueAtTime(fr*.7,t);f.frequency.linearRampToValueAtTime(fr*1.3,t+len*.5);f.frequency.linearRampToValueAtTime(fr*.6,t+len);n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(v,t+len*(fr>3000?.08:.45));n.gain.linearRampToValueAtTime(0,t+len);s.connect(f).connect(n).connect(p);s.start(t,Math.random()*1.5);s.stop(t+len+.05)};
const denting=(f,v,len,at)=>{nada('sine',f,f,len,v,at,.006);nada('sine',f*2.76,f*2.76,len*.4,v*.3,at,.004)};
const bunyiGong=v=>{gongT=3;for(const[a,b]of[[68,1],[69.4,.8],[137,.4],[205,.2]])nada('sine',a,a*.985,5,v*b,[-3.4,.8],.03)};
const PG=[294,318,346,408,440,475,536],LG=[4,2,1,2,4,5,4,2,1,0];
const senandung=n=>{for(let i=0;i<n;i++)nada('triangle',PG[LG[(lagu+i)%10]],PG[LG[(lagu+i)%10]]*.985,.95,.05,[ang.x,ang.z],.3,i*.75);lagu+=n};
const meong=at=>{nada('sawtooth',520,760,.22,.03,at,.05);nada('triangle',740,430,.5,.09,at,.05,.18)},dengkur=()=>{for(let i=0;i<14;i++)nada('triangle',46,40,.09,.16,null,.02,i*.1)},derit=()=>{nada('sawtooth',95,150,.7,.025,null,.2);nada('sawtooth',210,170,.5,.012,null,.2,.15)};
$('suara').onclick=e=>{const v=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',v);if(ms)ms.gain.value=v?1:0};
let gmT=1,gmI=0,jkT=0;const latar=dt=>{if(!ac)return;if(nk>0&&(gmT-=dt)<0){gmT=.62;const v=pz>0?.022:.01;if(gmI%16===0)nada('sine',98,97,3.5,v*2,[16,30],.02);if(Math.random()<.8)denting(PG[[0,2,4,2,5,4,2,1][gmI%8]]*(gmI%3?1:2),v,1.5,[16,30]);gmI++}if((jkT-=dt)<0){jkT=rnd(.5,1.6);if(ang.f==='tenang')for(let i=0;i<3;i++)nada('sine',4300,4250,.05,pz>0?.012:.004,[-8,12],.01,i*.075)}};

// ---------- langkah permainan ----------
const tabrak=(x,z)=>{const r=.24;for(const s of solids)if(x>s.x0-r&&x<s.x1+r&&z>s.z0-r&&z<s.z1+r)return true;for(const d of doors)if(!d.o&&x>d.s.x0-r&&x<d.s.x1+r&&z>d.s.z0-r&&z<d.s.z1+r)return true;return false};
const step=dt=>{T+=dt;waktu+=dt;latar(dt);if(capT>0&&(capT-=dt)<=0)$('cap').style.opacity=0;
 if(tidur>0){keys.clear();stick=null;$('stik').style.display='none';const a=tidur;tidur-=dt;if(a>1.8&&tidur<=1.8){px=0;pz=-4.2;yaw=0;pit=-.05;gelapT=0;lilin=1;korek=Math.max(korek,6);nyala=true;kuat=1;hud();save();$('tirai').style.opacity=0;say('Anda terbangun di tikar, diselimuti jarik. Di samping Anda ada lilin baru yang sudah menyala.',7)}near=null}
 const jaga=lind||keys.has('jaga');lindT=ease(lindT,jaga&&(nyala||kr>0)?1:0,dt*9);
 if(keys.has('tl'))yaw+=dt*1.9;if(keys.has('tr'))yaw-=dt*1.9;let f=(keys.has('u')?1:0)-(keys.has('d')?1:0),s=(keys.has('r')?1:0)-(keys.has('l')?1:0);if(stick){f-=stick.dy;s+=stick.dx}const l=Math.hypot(f,s),lari=keys.has('lari')&&!jaga;let m=false;
 if(l>.12){const v=(lari?3.1:lindT>.4?1.25:2)*dt/Math.max(1,l),dx=(-Math.sin(yaw)*f+Math.cos(yaw)*s)*v,dz=(-Math.cos(yaw)*f-Math.sin(yaw)*s)*v,diam=tabrak(px,pz);if(diam||!tabrak(px+dx,pz)){px+=dx;m=true}if(diam||!tabrak(px,pz+dz)){pz+=dz;m=true}}
 if(m){walk+=dt*Math.min(1,l)*(lari?8.5:lindT>.4?4.4:6);const p=Math.floor(walk/Math.PI);if(p!==phase){phase=p;desis(.12,320,.13)}}
 // nyala lilin
 if(kr>0){const a=kr;kr-=dt;if(a>3.2&&kr<=3.2&&lilin>0&&!nyala){sulut();kr=.7};if(kr<=0)hud()}
 if(nyala){if(lari&&m){kuat-=dt*.36;if(kuat<=0)padam('Lilinnya padam karena berlari. Gesek korek lagi.')}else if(ang.f!=='tiup')kuat=Math.min(1,kuat+dt*.5);const a=lilin;lilin-=dt/(santai?260:170)*(aman()?.4:1);if(a>.15&&lilin<=.15&&cad<1)say('Lilin hampir habis. Lilin baru selalu ada di meja dalem.',5);if(lilin<=0){if(cad>0){cad--;lilin=1;say('Lilin lama habis. Apinya dipindah ke lilin cadangan.',4)}else{lilin=0;padam('Lilin habis. Ambil yang baru di meja dalem, ruang tengah rumah.')}}hud()}
 angin(dt);
 // gelap terlalu lama: Mbok Nah datang menyelimuti, bukan menghukum
 if(!nyala&&kr<=0&&!aman()&&nk>0&&tidur<=0&&!santai){const a=gelapT;gelapT+=dt;if(a<9&&gelapT>=9){say('Gelap. Ada yang bersenandung di dekat sini.',4);[ang.x,ang.z]=[px+3,pz];senandung(4)}if(a<17&&gelapT>=17){say('Senandungnya makin dekat. Nyalakan api.',4);senandung(5)}if(gelapT>=25)selimuti()}else if(nyala||aman())gelapT=0;
 doors.forEach(d=>{d.a=ease(d.a,d.o?1:0,dt*3);d.g.rotation.y=d.ry+d.k*d.a*1.65});
 const r=di(px,pz);bulan.position.lerp(new V3(R[r].c[0],2.2,R[r].c[1]),Math.min(1,dt*4));
 // bayangan di kejauhan: memudar kalau didekati, tidak pernah menyergap
 if(mbT>0){mbT=ang.f==='tenang'?mbT-dt*1.2:1}const dm=Math.hypot(mb.position.x-px,mb.position.z-pz),mo=Math.max(0,mbT)*Math.min(1,Math.max(0,(dm-2.2)/1.5))*.88;mbM.opacity=ease(mbM.opacity,mo,dt*2.2);mb.visible=mbM.opacity>.01;mb.rotation.y=Math.atan2(px-mb.position.x,pz-mb.position.z);
 // benda kecil berubah hanya saat tidak dilihat
 if(nk>1&&!lihat(.5,-3.7)){jarik.scale.set(.75,1.6,.75);jarik.rotation.y=0}else if(nk<2){jarik.scale.set(1.25,.5,1.2);jarik.rotation.y=.5}
 kur.forEach((k,i)=>{if(!lihat(k.position.x,k.position.z)){k.userData.r??=k.rotation.y;k.rotation.y=k.userData.r+(nk>6?0:[.5,-.3,-.45,.7][i])}});
 if(nk>3&&!bolaS&&r==='ratri'&&lihat(bolaR.position.x,bolaR.position.z))bolaS=2.2;if(bolaS>0){bolaS=Math.max(-1,bolaS-dt);const v=Math.max(0,bolaS)*.32*dt;bolaR.position.z+=v;bolaR.rotation.x+=v/.11;if(bolaS<=0)bolaS=-1}
 if((unK+=dt)>3){unK=0;const t=tuju(),k=R[t.r].k;if(!lihat(kc.position.x,kc.position.z)&&!lihat(...k))kc.position.set(k[0],0,k[1])}kc.rotation.y=ease(kc.rotation.y,ang.mb?Math.atan2(ang.x-kc.position.x,ang.z-kc.position.z):Math.atan2(px-kc.position.x,pz-kc.position.z),dt*3);
 const b=brg.find(b=>!b.st&&Math.hypot(SP[b.s].p[0]-px,SP[b.s].p[2]-pz)<4.5&&los(SP[b.s].p[0],SP[b.s].p[2]));if(b)kilau.position.set(SP[b.s].p[0],SP[b.s].p[1]+.1,SP[b.s].p[2]);kilau.material.opacity=ease(kilau.material.opacity,b&&(nyala||kr>0||aman())?.4+(calm?0:Math.sin(T*3)*.2):0,dt*5);
 pudar=ease(pudar,nk>7&&r==='tengah'?1:0,dt*.8);
 near=find();$('aksi').disabled=!near;const t=near?near.l:'Tidak ada apa-apa';if($('aksi').textContent!==t){$('aksi').textContent=t;$('titik').textContent=near?(hp?'':'E  ')+near.l:'';$('titik').className=near?'ada':''}};

let fr=0;const vW=new V3();
const draw=dt=>{const ey=1.38,g=calm?0:1;cam.position.set(px,ey+g*Math.sin(walk*2)*.02,pz);cam.rotation.set(pit,yaw,g*Math.sin(walk)*.004);
 // arah angin terhadap pemain memiringkan nyala
 const tw=ang.f==='tenang'?0:ang.f==='datang'?.35:1,wx=ang.x-px,wz=ang.z-pz,wd=Math.hypot(wx,wz)||1,sisi=(Math.cos(yaw)*wx-Math.sin(yaw)*wz)/wd;miring=ease(miring,tw*(1-lindT*.75)*(Math.abs(sisi)<.25?.35:sisi)*1.1,dt*6);
 const kd=g*(Math.sin(T*9.7)*.05+Math.sin(T*23.1)*.035+Math.sin(T*3.1)*.04)*(1+tw*2),ku=Math.max(.25,kuat);
 const H=.018+lilin*.095,fy=H+.008;lil.scale.y=Math.max(.001,H);lil.visible=sumbu.visible=lilin>0;sumbu.position.y=H+.005;fl.position.set(0,fy,0);halo.position.set(0,fy+.03,0);fl.visible=halo.visible=nyala;fl.scale.set(.036*(.7+ku*.3),.075*ku*(1+kd),1);fl.material.rotation=miring+kd*.3;halo.material.opacity=.42*ku*(1+kd);
 const tr=nyala?ku*(1+kd*.6):kr>0?.4:.07;tanganM.color.setScalar(Math.min(1.1,tr));lilM.color.setScalar(Math.min(1,nyala?.6+ku*.4:kr>0?.35:.09));tg.position.y=TY+g*Math.sin(walk*2+.6)*.005;tk.position.set(-.16*(1-lindT),-.22*(1-lindT)+lilin*.09-.09,.05*(1-lindT));tk.visible=lindT>.03;
 km.visible=kr>0;if(kr>0){km.position.x=ease(km.position.x,kr>3.2?tg.position.x-.03:-.06,dt*7);const k=kr>3.8?1.7:Math.min(1,kr*.8+.25);kmF.scale.set(.025*k,.05*k*(1+kd),1);kmF.material.rotation=miring;kmH.material.opacity=.4*k}else km.position.x=-.12;
 const kn=nyala||kr>0,I=nyala?1.12*ku*(1-lindT*.38):kr>0?.6:0;li.intensity=ease(li.intensity,I*(1+kd),dt*14);li.distance=nyala?8.5:6;vW.set(.13+g*Math.sin(T*7.3)*.006,-.1,-.2+g*Math.sin(T*5.1)*.006).applyAxisAngle(new V3(0,1,0),yaw);li.position.set(px+vW.x,ey+vW.y+g*Math.sin(T*8.9)*.005,pz+vW.z);
 L.filter(a=>a.on).sort((a,b)=>Math.hypot(a.p[0]-px,a.p[2]-pz)-Math.hypot(b.p[0]-px,b.p[2]-pz)).concat([null,null,null]).slice(0,3).forEach((a,i)=>{const l=lm[i];if(l.userData.a!==a){l.intensity=ease(l.intensity,0,dt*9);if(l.intensity<.05||!l.userData.a){l.userData.a=a;l.intensity=0;if(a){const c=R[a.r].c,q=[c[0]-a.p[0],c[1]-a.p[2]],d=Math.hypot(...q);l.position.set(a.p[0]+q[0]/d*.4,a.p[1]+.55,a.p[2]+q[1]/d*.4)}}}else l.intensity=ease(l.intensity,a?2*(1+g*Math.sin(T*6+i*2)*.035):0,dt*2.5)});
 L.forEach((a,i)=>{if(a.on)a.f.scale.y=.13*(1+g*Math.sin(T*8+i)*.06)});
 hemi.intensity=.085+(kn?0:.05);
 const hb=.02+tw*.13;kain.forEach(k=>{if(Math.hypot(k.position.x-px,k.position.z-pz)>9)return;const p=k.geometry.attributes.position,a=k.userData.a;for(let i=0;i<p.count;i++){const y=.875-a[i*3+1];p.setZ(i,g*Math.sin(T*1.6+k.userData.f+a[i*3]*2.4+y)*hb*y*1.6)}p.needsUpdate=true;k.geometry.computeVertexNormals()});
 debu.material.opacity=ease(debu.material.opacity,ang.f==='tiup'?.55:0,dt*4);if(debu.material.opacity>.02&&g){debu.position.set(px,1.3,pz);const p=debu.geometry.attributes.position;for(let i=0;i<debuN;i++){let x=p.getX(i)-wx/wd*dt*(3+i%4),z=p.getZ(i)-wz/wd*dt*(3+i%4);if(Math.abs(x)>2.4)x=-Math.sign(x)*2.3;if(Math.abs(z)>2.4)z=-Math.sign(z)*2.3;p.setX(i,x);p.setZ(i,z)}p.needsUpdate=true}
 goyang.children[0].rotation.x=g*Math.sin(T*2)*(nk>2?.09:.015);gongT=Math.max(0,gongT-dt);gong.rotation.x=g*Math.sin(T*5)*gongT*.03;ekor.rotation.y=g*Math.sin(T*1.7)*.4;
 kelirM.opacity=pudar;mbK.material.opacity=Math.max(0,pudar*1.6-.6);mbK.position.x=.35+g*Math.sin(T*.7)*.02;
 if(fr++%(hp?3:2)===0)rd.shadowMap.needsUpdate=true;rd.render(sc,cam)};
let last=0;const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;if(dirty)size();if(play)step(dt);else T+=dt;if(cv.getBoundingClientRect().bottom>0)draw(dt);requestAnimationFrame(loop)};

// layar judul: melihat ke dalem dengan satu pelita menyala
pasangBrg([]);px=.6;pz=2.6;yaw=.12;kc.position.set(1,0,-.6);nyala=true;L[1].on=L[1].f.visible=L[1].h.visible=true;$('muat').textContent='';$('mulai').disabled=$('santai').disabled=false;$('mulai').onclick=()=>mulai();$('santai').onclick=()=>mulai({santai:true});
try{const s=JSON.parse(localStorage.getItem('jangan_padam_s1'));if(s&&Array.isArray(s.l)&&s.l.length===8&&Array.isArray(s.brg)&&s.l.some(a=>a[0])){$('lanjut').hidden=false;$('lanjut').onclick=()=>mulai(s)}}catch{}
if(location.hash==='#uji')window.U={bayang:(x,z)=>{mb.position.set(x,0,z);mbT=1;mbM.opacity=.6;ang={f:'tiup',t:2,x,z,mb:true}},L,SP,R,doors,brg:()=>brg,TITIK,tabrak,step,draw,act,find,mulai,gesek,akhir,mulaiAngin,ang:()=>ang,s:()=>({px,pz,yaw,nk,lilin,cad,korek,nyala,kuat,gelapT,selimut,padamN,play,near:near&&near.l,cap:$('cap').textContent,punya}),set:o=>{if('px'in o)px=o.px;if('pz'in o)pz=o.pz;if('yaw'in o)yaw=o.yaw;if('pit'in o)pit=o.pit;if('lilin'in o)lilin=o.lilin;if('cad'in o)cad=o.cad;if('lind'in o)lind=o.lind;if('korek'in o)korek=o.korek;if('gelapT'in o)gelapT=o.gelapT},ke:p=>{const dx=p[0]-px,dz=p[2]-pz;yaw=Math.atan2(-dx,-dz);pit=Math.atan2(p[1]-1.38,Math.hypot(dx,dz))},info:()=>rd.info.render,keys};
requestAnimationFrame(loop);
}
