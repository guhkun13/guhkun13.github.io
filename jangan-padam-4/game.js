{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,hp=matchMedia('(pointer:coarse)').matches;
// panel bersama (jeda, pengaturan, rekaman suara) hanya ada di situs; tanpa itu game tetap jalan sendiri
const Hr=window.Horor||null;
if(!window.THREE)$('muat').textContent='Mesin 3D gagal dimuat. Periksa koneksi, lalu muat ulang halaman.';
const V3=THREE.Vector3,rd=new THREE.WebGLRenderer({canvas:$('c'),antialias:!hp,powerPreference:'high-performance'});
rd.outputEncoding=THREE.sRGBEncoding;rd.toneMapping=THREE.ACESFilmicToneMapping;rd.toneMappingExposure=1.3;rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;rd.shadowMap.autoUpdate=false;
const KABUT='#0c1b26',sc=new THREE.Scene();sc.background=new THREE.Color(KABUT);sc.fog=new THREE.Fog(KABUT,6,62);
// lapis 0 = semua, lapis 1 = hanya tampak di pantulan air, lapis 2 = tidak ikut dipantulkan (hemat)
const cam=new THREE.PerspectiveCamera(68,1.6,.05,150);cam.rotation.order='YXZ';cam.layers.enable(2);sc.add(cam);
// benih tetap: sungai selalu sama
let benih=1952;const acakT=()=>{benih=benih+0x6D2B79F5|0;let t=Math.imul(benih^benih>>>15,1|benih);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rnd=(a,b)=>a+Math.random()*(b-a),rt=(a,b)=>a+acakT()*(b-a),ease=(a,b,k)=>a+(b-a)*Math.min(1,k),jepit=(v,a,b)=>Math.max(a,Math.min(b,v)),halus=(a,b,v)=>{v=jepit((v-a)/(b-a),0,1);return v*v*(3-2*v)},putarS=a=>Math.atan2(Math.sin(a),Math.cos(a));

// ---------- sungai: satu garis panjang, permukaan air di y = 0 ----------
const TTK=[[0,96],[0,80],[-14,66],[-36,60],[-56,48],[-60,28],[-44,14],[-20,14],[4,24],[28,30],[52,20],[58,-4],[44,-22],[20,-24],[-4,-16],[-28,-22],[-48,-38],[-46,-62],[-24,-74],[4,-66],[28,-58],[52,-66],[60,-90],[48,-112],[20,-116],[-4,-112]];
const J=(()=>{const c=new THREE.CatmullRomCurve3(TTK.map(p=>new V3(p[0],0,p[1])),false,'centripetal'),n=Math.round(c.getLength()/.25);c.arcLengthDivisions=2000;c.updateArcLengths();return c.getSpacedPoints(n).map(p=>[p.x,p.z])})(),PJ=(J.length-1)*.25;
const di=s=>{const k=jepit(s/.25,0,J.length-1.001),i=k|0,f=k-i,a=J[i],b=J[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;return[a[0]+dx*f,a[1]+dz*f,dx/l,dz/l]};
const samping=(s,m)=>{const[a,b,dx,dz]=di(s);return[a-dz*m,b+dx*m]};
const dekatS=(x,z)=>{let m=1e9,k=0;for(let i=0;i<J.length;i+=2){const d=(J[i][0]-x)**2+(J[i][1]-z)**2;if(d<m){m=d;k=i}}return[Math.sqrt(m),k*.25]};
// babak di sepanjang sungai, dalam meter dari hulu
const SAWAH=[98,212],JB=236,GAPURA=286,BAMBU=[302,350],BERINGIN=392,LAUTAN=478;
const antaraS=(s,[a,b],t=8)=>halus(a-t,a+t,s)*(1-halus(b-t,b+t,s));
const lebar=s=>5.6+Math.sin(s*.07)*.9+5*antaraS(s,SAWAH,14)-1.4*antaraS(s,BAMBU)+3*antaraS(s,[BERINGIN-14,BERINGIN+14])+4*halus(LAUTAN-14,LAUTAN+12,s)-1*antaraS(s,[GAPURA-4,GAPURA+4]);
// peta jarak dan letak s, supaya pertanyaan "seberapa jauh dari sungai" murah
const GX=-86,GZ=-142,GW=173,GH=266,DG=new Float32Array(GW*GH),SG=new Float32Array(GW*GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){let m=1e9,q=0;const x=i+GX,z=j+GZ;for(let k=0;k<J.length;k+=4){const d=(J[k][0]-x)**2+(J[k][1]-z)**2;if(d<m){m=d;q=k}}DG[j*GW+i]=Math.sqrt(m);SG[j*GW+i]=q*.25}
const dJalan=(x,z)=>{const u=jepit(x-GX,0,GW-1.01),v=jepit(z-GZ,0,GH-1.01),i=u|0,j=v|0,f=u-i,g=v-j,k=j*GW+i;return(DG[k]*(1-f)+DG[k+1]*f)*(1-g)+(DG[k+GW]*(1-f)+DG[k+GW+1]*f)*g};
const sDi=(x,z)=>SG[Math.round(jepit(z-GZ,0,GH-1))*GW+Math.round(jepit(x-GX,0,GW-1))];
const tepi=(x,z)=>dJalan(x,z)-lebar(sDi(x,z));// negatif = di alur sungai, positif = di tepi
const buka=(x,z)=>antaraS(sDi(x,z),SAWAH,6);
// banjir: separuh tepi sungai ikut terendam, jadi pohon dan rumah berdiri di air
const tanah=(x,z)=>{const d=tepi(x,z),n=.42*Math.sin(x*.21+1)*Math.cos(z*.19)+.2*Math.sin(x*.53+z*.31);return -1.5+(1.42+n*.8+.3*halus(5,16,d)-.35*buka(x,z))*halus(-.8,2.4,d)};

// penumpang: [siapa, naik di s, sisi, turun di s, sisi rumah]
const PN=[['Mbok Rah',44,-1,92,1],['Pak Jaya',128,1,180,-1],['anak kecil itu',214,1,264,-1],['orang yang tidak menyebut nama',296,-1,358,1],['suami istri itu',404,1,458,-1]].map(([n,a,sa,b,sb],i)=>{const p=samping(a,sa*1.7);return{n,a,b,x:p[0],z:p[1],sb,i}});
const Bes=s=>s[0].toUpperCase()+s.slice(1);
const RM=PN.map(p=>{const w=lebar(p.b),[a,b,dx,dz]=di(p.b),nx=-dz*p.sb,nz=dx*p.sb,q=m=>[a+nx*m,b+nz*m];const c=q(w+5.4),d=q(w-1.5);return{s:p.b,x:c[0],z:c[1],ry:Math.atan2(-nx,-nz),dx:d[0],dz:d[1],pj:6.9,on:false}});
const [EX,EZ,EDX,EDZ]=di(PJ),RB={x:EX+EDX*17,z:EZ+EDZ*17,ry:Math.atan2(-EDX,-EDZ)},DB=[EX+EDX*3.4,EZ+EDZ*3.4];
const dRumah=(x,z)=>Math.min(...RM.map(r=>Math.min(Math.hypot(r.x-x,r.z-z),Math.hypot(r.dx-x,r.dz-z)+1.5)),Math.hypot(RB.x-x,RB.z-z)-6);

// ---------- tekstur kanvas ----------
const tex=(w,h,f,rep=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const bercak=(g,w,h,n,c)=>{for(let i=0;i<n;i++){const x=rnd(0,w),y=rnd(0,h),r=rnd(10,w*.2);for(const ox of[-w,0,w])for(const oy of[-h,0,h]){const q=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x+ox-r,y+oy-r,r*2,r*2)}}};
const daunJati=(g,x,y,s,r,c,u)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.fillStyle=c;g.beginPath();g.moveTo(0,-1);g.bezierCurveTo(.75,-.6,.62,.45,0,1);g.bezierCurveTo(-.62,.45,-.75,-.6,0,-1);g.fill();g.strokeStyle=u;g.lineWidth=.05;g.beginPath();g.moveTo(0,-.95);g.lineTo(0,1.15);for(let k=-.6;k<.7;k+=.26)for(const m of[-1,1]){g.moveTo(0,k+.1);g.lineTo(m*.4*(1-Math.abs(k)*.45),k-.14)}g.stroke();g.restore()};
const serasah=tex(1024,1024,(g,w,h)=>{g.fillStyle='#2b2015';g.fillRect(0,0,w,h);bercak(g,w,h,26,'rgba(12,16,8,.5)');for(let i=0;i<9000;i++){g.fillStyle=['rgba(90,66,40,.35)','rgba(14,10,6,.45)','rgba(60,62,34,.3)'][i%3];g.fillRect(rnd(0,w),rnd(0,h),rnd(1,6),2)}for(let i=0;i<620;i++){const x=rnd(0,w),y=rnd(0,h),s=rnd(15,38),r=rnd(0,7),c=['#5d4025','#4a321d','#6e4d2b','#3a2a19','#54482a','#3b2417'][i%6];for(const ox of x<40?[0,w]:x>w-40?[0,-w]:[0])for(const oy of y<40?[0,h]:y>h-40?[0,-h]:[0]){daunJati(g,x+ox+3,y+oy+4,s,r,'rgba(0,0,0,.4)','rgba(0,0,0,0)');daunJati(g,x+ox,y+oy,s,r,c,'rgba(20,12,6,.6)')}}});
const kulit=tex(256,512,(g,w,h)=>{g.fillStyle='#5b4a38';g.fillRect(0,0,w,h);for(let i=0;i<150;i++){const x=rnd(0,w),y=rnd(-60,h),l=rnd(60,210),t=rnd(2,7);const p=rnd(-8,8),q=rnd(-8,8);for(const o of[-w,0,w])for(const v of[-h,0,h]){g.strokeStyle=i%3?'rgba(20,13,8,.6)':'rgba(146,124,98,.45)';g.lineWidth=t;g.beginPath();g.moveTo(x+o,y+v);g.bezierCurveTo(x+o+p,y+v+l*.3,x+o+q,y+v+l*.6,x+o,y+v+l);g.stroke()}}bercak(g,w,h,9,'rgba(62,82,42,.42)')});
const padi=tex(128,128,g=>{for(let i=0;i<40;i++){const x=rnd(34,94),l=rnd(60,122),b=rnd(-34,34);g.fillStyle=['#6d7d38','#55692e','#87853f'][i%3];g.beginPath();g.moveTo(x-2,128);g.quadraticCurveTo(x+b*.2,128-l*.7,x+b,128-l);g.quadraticCurveTo(x+b*.2+4,128-l*.6,x+2,128);g.fill();if(i%3===0)for(let k=0;k<7;k++){g.fillStyle='#b69a4a';g.beginPath();g.ellipse(x+b+Math.sign(b)*k*1.6,128-l+k*4,1.6,3,0,0,7);g.fill()}}},false);
const rumput=tex(128,128,g=>{for(let i=0;i<34;i++){const x=rnd(12,116),l=rnd(45,120),b=rnd(-26,26);g.fillStyle=['#56692f','#3f5426','#6d7038'][i%3];g.beginPath();g.moveTo(x-2.6,128);g.quadraticCurveTo(x+b*.3,128-l*.6,x+b,128-l);g.quadraticCurveTo(x+b*.3+4,128-l*.6,x+2.6,128);g.fill()}},false);
const tajuk=tex(512,512,g=>{for(let i=0;i<150;i++){const a=rnd(0,6.28),r=Math.sqrt(Math.random())*205;daunJati(g,256+Math.cos(a)*r,256+Math.sin(a)*r,rnd(22,46),rnd(0,7),['#33451f','#27371a','#435527','#1d2a14'][i%4],'rgba(10,16,6,.7)')}},false);
const daunB=tex(256,256,g=>{for(let i=0;i<110;i++){const x=rnd(30,226),y=rnd(30,226),r=rnd(-.9,.9)+(i%2?3.14:0);g.save();g.translate(x,y);g.rotate(r);g.fillStyle=['#4c6330','#364c22','#5f733a'][i%3];g.beginPath();g.ellipse(0,0,4,rnd(18,30),0,0,7);g.fill();g.restore()}},false);
const kayuT=(a,b)=>tex(256,256,(g,w,h)=>{for(let i=0;i<4;i++){g.fillStyle=i%2?a:b;g.fillRect(0,i*64,w,64);for(let k=0;k<16;k++){g.strokeStyle=k%3?'rgba(16,9,5,.3)':'rgba(180,140,100,.18)';g.beginPath();const y=i*64+rnd(2,62);g.moveTo(0,y);g.bezierCurveTo(80,y+rnd(-5,5),170,y+rnd(-5,5),w,y);g.stroke()}g.fillStyle='#0c0705';g.fillRect(0,i*64,w,3)}});
const batuT=tex(256,256,(g,w,h)=>{g.fillStyle='#5c5d58';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=i%2?'rgba(20,22,20,.25)':'rgba(170,172,160,.16)';g.fillRect(rnd(0,w),rnd(0,h),rnd(1,4),rnd(1,4))}bercak(g,w,h,10,'rgba(60,86,40,.55)')});
const atapT=tex(256,256,(g,w,h)=>{g.fillStyle='#3d3020';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){g.strokeStyle=['#6d5636','#2a2014','#8a7048'][i%3];g.globalAlpha=.5;const x=rnd(0,w),y=rnd(0,h);g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(-5,5),y+rnd(20,50));g.stroke()}});
const bilik=tex(256,256,(g,w,h)=>{g.fillStyle='#2a1c10';g.fillRect(0,0,w,h);for(let i=0;i<16;i++)for(let j=0;j<16;j++){const v=(i+j)%2;g.fillStyle=v?'#80633a':'#6a5030';if(v)g.fillRect(i*16+1,j*16+3,17,10);else g.fillRect(i*16+3,j*16+1,10,17)}bercak(g,w,h,8,'rgba(20,12,6,.4)')});
const genting=tex(256,256,(g,w,h)=>{g.fillStyle='#3a2018';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<9;i++){g.fillStyle=['#6b3a28','#5b3022','#754434'][(i*3+j*5+9)%3];g.beginPath();g.ellipse(i*32+(j%2)*16+16,j*32+8,15,24,0,0,3.15);g.fill()}});
const jarik=tex(128,128,(g,w,h)=>{g.fillStyle='#5a3418';g.fillRect(0,0,w,h);g.strokeStyle='#d8b777';g.lineWidth=3;for(let i=-2;i<4;i++)for(let j=-2;j<4;j++){g.beginPath();g.arc(i*42+21,j*42+21,20,0,7);g.stroke()}g.fillStyle='#e6cf9a';for(let i=0;i<4;i++)for(let j=0;j<4;j++)g.fillRect(i*42-2,j*42-2,5,5)});
const lumpur=tex(1024,1024,(g,w,h)=>{g.fillStyle='#4a3826';g.fillRect(0,0,w,h);bercak(g,w,h,30,'rgba(24,18,10,.5)');bercak(g,w,h,22,'rgba(86,92,48,.4)');for(let i=0;i<14000;i++){g.fillStyle=['rgba(120,94,62,.35)','rgba(18,12,7,.4)','rgba(84,96,48,.4)'][i%3];g.fillRect(rnd(0,w),rnd(0,h),rnd(1,5),rnd(1,3))}for(let i=0;i<1500;i++){const x=rnd(0,w),y=rnd(0,h),l=rnd(8,22),a=rnd(0,7);g.strokeStyle=['#5d6b34','#46552a','#75703c'][i%3];g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}for(let i=0;i<260;i++){g.fillStyle=i%2?'#6b5a45':'#30251a';g.beginPath();g.ellipse(rnd(0,w),rnd(0,h),rnd(2,7),rnd(2,5),rnd(0,3),0,7);g.fill()}for(let i=0;i<34;i++)daunJati(g,rnd(40,w-40),rnd(40,h-40),rnd(13,24),rnd(0,7),['#5d4025','#4a321d'][i%2],'rgba(20,12,6,.6)')});
const pelepah=tex(128,512,g=>{g.strokeStyle='#5c5a2c';g.lineWidth=5;g.beginPath();g.moveTo(64,512);g.lineTo(64,6);g.stroke();for(let i=0;i<58;i++){const y=500-i*8.6,l=60*Math.sin(Math.PI*Math.min(1,.12+i/64)),t=20+i*.3;for(const s of[-1,1]){g.fillStyle=i%2?'#4c6330':'#3a5024';g.beginPath();g.moveTo(64,y+3);g.lineTo(64+s*l,y+t*.7);g.lineTo(64,y-4);g.fill()}}},false);
const M=(c,o={})=>new THREE.MeshLambertMaterial({color:c,...o}),B=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
const bump=(t,s)=>hp?{map:t}:{map:t,bumpMap:t,bumpScale:s};
const mt={kulit:M('#fff',bump(kulit,.035)),kayu:M('#fff',{map:kayuT('#5a3a22','#66432a')}),ukir:M('#fff',{map:kayuT('#6a3f22','#7a4c2a')}),bambu:M('#4a4522'),bambuT:M('#352a17'),batu:M('#fff',bump(batuT,.02)),atap:M('#fff',{map:atapT,side:2}),genting:M('#fff',{map:genting,side:2}),bilik:M('#fff',{map:bilik}),besi:M('#25221f'),tanah:M('#5a4230',bump(serasah,.04)),jerami:M('#8d7440'),kain:M('#5c6a72',{side:2}),putih:M('#b8ab8c'),caping:M('#8c6c3c',{side:2}),kuning:M('#94691f'),gelap:M('#0d0906')};

// goyangan daun: angin terlihat dari arah rebahnya
const uT={value:0},uW={value:new THREE.Vector2()},uA={value:.03};
const goyang=(m,k)=>{m.onBeforeCompile=s=>{s.uniforms.uT=uT;s.uniforms.uW=uW;s.uniforms.uA=uA;s.vertexShader='uniform float uT,uA;uniform vec2 uW;\n'+s.vertexShader.replace('#include <project_vertex>',`vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
float gh=max(0.,position.y)*${k.toFixed(2)},gf=instanceMatrix[3].x*.9+instanceMatrix[3].z*.7;mvPosition=instanceMatrix*mvPosition;
mvPosition.x+=(sin(uT*1.6+gf)*uA+uW.x*(.75+.25*sin(uT*7.+gf)))*gh;mvPosition.z+=(cos(uT*1.3+gf)*uA+uW.y*(.75+.25*sin(uT*6.+gf)))*gh;
#endif
mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`)};m.customProgramCacheKey=()=>'g'+k;return m};

// ---------- alat bangun ----------
let P=sc;const grup={},bulat=[],kotakS=[];// bulat: [x,z,r], tabrakan lingkaran
const situs=(n,x=0,z=0,ry=0)=>{if(!grup[n]){grup[n]=new THREE.Group();sc.add(grup[n])}P=new THREE.Group();P.position.set(x,tanah(x,z),z);P.rotation.y=ry;grup[n].add(P);P.updateMatrixWorld(true);return P};
const add=(g,m,x,y,z,p=P,ry=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=o.receiveShadow=true;p.add(o);return o};
const bx=(w,h,d,m,x,y,z,p,ry)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z,p,ry);
const cyl=(a,b,h,m,x,y,z,p,s=12)=>add(new THREE.CylinderGeometry(a,b,h,s),m,x,y,z,p);
const bola=(r,m,x,y,z,p)=>add(new THREE.SphereGeometry(r,14,10),m,x,y,z,p);
const putar=(L,m,x,y,z,p)=>add(new THREE.LatheGeometry(L.map(a=>new THREE.Vector2(...a)),18),m,x,y,z,p);
const batuG=[0,1,2].map(()=>{const g=new THREE.IcosahedronGeometry(1,2),p=g.attributes.position,s=rt(0,9);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.16*Math.sin(x*3+s)+.13*Math.sin(y*4+z*3+s*2)+.07*Math.sin(z*9+x*5);p.setXYZ(i,x*k,y*k*.72,z*k)}g.computeVertexNormals();return g});
const batu=(x,y,z,s,p,ry=rt(0,6))=>{const o=add(batuG[acakT()*3|0],mt.batu,x,y,z,p,ry);o.scale.setScalar(s);return o};
const halang=(x,z,r)=>bulat.push([x,z,r]);
const atapan=(w,d,y,h,m,p=P)=>{const v=[],uv=[],q=(a,b,c,e)=>{for(const k of[a,b,c,a,c,e]){v.push(...k)}const l=Math.hypot(b[0]-a[0],b[2]-a[2]),t=Math.hypot(e[0]-a[0],e[1]-a[1],e[2]-a[2]);uv.push(0,0,l,0,l,t,0,0,l,t,0,t)},W=w/2,D=d/2,r=W*.42;q([-W,y,D],[W,y,D],[r,y+h,0],[-r,y+h,0]);q([W,y,-D],[-W,y,-D],[-r,y+h,0],[r,y+h,0]);q([W,y,D],[W,y,-D],[r,y+h,0],[r,y+h,0]);q([-W,y,-D],[-W,y,D],[-r,y+h,0],[-r,y+h,0]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return add(g,m,0,0,0,p)};
// ---------- bangunan ----------
const lokal=(r,x,z)=>[r.x+Math.cos(r.ry)*x+Math.sin(r.ry)*z,r.z-Math.sin(r.ry)*x+Math.cos(r.ry)*z];
const uvKotak=(o,k)=>{const u=o.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*k[0],u.getY(i)*k[1]);return o};
const rumah=(n,r,jenis,LT=.95)=>{situs(n,r.x,r.z,r.ry);P.position.y=LT;for(const x of[-2.4,0,2.4])for(const z of[-1.9,.2,1.9])cyl(.09,.11,3.4,mt.bambuT,x,-1.7,z);bx(5.7,.12,4.5,mt.kayu,0,-.02,0);
 uvKotak(bx(5,2.1,.1,mt.bilik,0,1.1,-1.9),[5,2]);for(const s of[-1,1]){uvKotak(bx(.1,2.1,3,mt.bilik,s*2.5,1.1,-.45),[3,2]);uvKotak(bx(2.05,2.1,.1,mt.bilik,s*1.5,1.1,1.05),[2,2]);bx(.09,2.1,.14,mt.kayu,s*.5,1.1,1.08);cyl(.06,.07,2.2,mt.bambu,s*2.5,1.1,2);bx(.86,.06,.07,mt.kayu,s*1.5,.92,1.12);bx(.86,.06,.07,mt.kayu,s*1.5,1.6,1.12);bx(1.9,.05,.05,mt.bambu,s*1.55,.62,2.1)}
 bx(.95,1.95,.06,mt.ukir,0,1.02,1.03);atapan(6.8,6,2.12,1.8,jenis?mt.atap:mt.genting)};
RM.forEach((r,i)=>{rumah('rm'+i,r,i%2);
 // dermaga bambu dari teras sampai ke alur sungai
 const L=r.pj-2.1;for(let k=0;k<L/.21;k++){const c=cyl(.05,.05,1.5,mt.bambu,0,-.18-.0*k,2.3+k*.21,P,7);c.rotation.z=1.57}for(const s of[-1,1])for(let k=0;k<3;k++)cyl(.055,.06,3,mt.bambuT,s*.68,-1.2,2.7+k*(L-.8)/2);cyl(.05,.06,2.6,mt.bambu,.62,.6,2.2+L-.3);bx(.5,.05,.05,mt.bambu,.42,1.82,2.2+L-.3);halang(r.dx,r.dz,.85)});
// rumah lain yang sudah kosong, sebagian tinggal atapnya
const KOSONG=[[26,1,4.5,.9],[34,-1,6,-.9],[66,-1,4.5,.9],[74,1,7,-1.2],[112,-1,5,.7],[222,-1,5.5,-1.1],[250,1,5,.9],[372,-1,6,-.8],[430,1,5,.9],[440,-1,6.5,-1.3],[470,1,5,.8]].map(([s,m,d,t],i)=>{const w=lebar(s)+d,[x,z]=samping(s,m*w),[a,b]=di(s),r={x,z,ry:Math.atan2(a-x,b-z)};rumah('ks'+i,r,i%3>0,t);return r});
const dKosong=(x,z)=>Math.min(...KOSONG.map(r=>Math.hypot(r.x-x,r.z-z)));
// rumah juragan batik di ujung sungai, tempat semuanya bermula
situs('batik',RB.x,RB.z,RB.ry);P.position.y=.25;{bx(16,2.4,11,mt.batu,0,-1.05,0);bx(3,.28,.6,mt.batu,0,.04,5.7);for(const x of[-6.6,-4.4,-2.2,2.2,4.4,6.6]){cyl(.1,.12,2.9,mt.ukir,x,1.6,4.3);bx(.34,.2,.34,mt.batu,x,.22,4.3)}bx(14,.16,.16,mt.ukir,0,3,4.3);uvKotak(bx(13.6,3,.14,mt.kayu,0,1.6,1.6),[4,1]);bx(.14,3,6,mt.kayu,-6.8,1.6,-1.4);bx(.14,3,6,mt.kayu,6.8,1.6,-1.4);for(const x of[-4.8,-2.6,2.6,4.8]){bx(1.3,1.9,.06,mt.ukir,x,1.4,1.7);for(let i=0;i<7;i++)bx(1.05,.05,.05,mt.kayu,x,.7+i*.22,1.75)}for(const s of[-1,1]){bx(.12,2.5,.2,mt.ukir,s*.85,1.4,1.7);const o=bx(.75,2.3,.06,mt.ukir,s*1.15,1.3,2.05);o.rotation.y=-s*1.1}bx(1.6,2.4,.05,mt.gelap,0,1.35,1.69);
 atapan(17.4,12.6,2.9,1.5,mt.genting);atapan(9.4,6.6,4.1,3.2,mt.genting);for(let i=0;i<4;i++)add(new THREE.PlaneGeometry(1.1,1.5),M('#fff',{map:jarik,side:2}),-5.5+i*1.25,2,3.2);
 for(let k=0;k<34;k++){const c=cyl(.055,.055,2.4,mt.bambu,0,.02,5.9+k*.22,P,7);c.rotation.z=1.57}for(const s of[-1,1])for(let k=0;k<4;k++)cyl(.07,.08,3.2,mt.bambuT,s*1.1,-.9,6.4+k*2.2)}
// orang-orangan sawah yang tinggal separuh badannya
const OG=[[132,-1,8.6],[158,1,8.4],[190,1,9.2]].map(([s,m,d],i)=>{const p=samping(s,m*d);situs('og'+i,p[0],p[1],i*1.3);P.position.y=-.55;cyl(.04,.05,1.9,mt.bambu,0,.9,0);cyl(.035,.035,1.3,mt.bambu,0,1.25,0).rotation.z=1.5;putar([[.2,.62],[.24,.9],[.2,1.3],[.07,1.42]],mt.kain,0,0,0);for(const q of[-1,1])cyl(.07,.12,.5,mt.kain,q*.42,1.23,0).rotation.z=q*1.5;bola(.13,mt.jerami,0,1.55,0);putar([[.36,1.62],[.02,1.86]],mt.caping,0,0,0);halang(p[0],p[1],.3);return p});
// jembatan kampung, dilewati dari bawah
{const w=lebar(JB)+3,[x,z,dx,dz]=di(JB);situs('jb',x,z,Math.atan2(dx,dz));P.position.y=0;const n=Math.ceil(w*2/.24),y=k=>2.55+.5*Math.cos((k/n-.5)*Math.PI);for(let k=0;k<=n;k++){const u=-w+k/n*2*w;bx(.2,.05,1.7,mt.kayu,u,y(k),0);if(k%6===0)for(const s of[-1,1])cyl(.035,.04,1,mt.bambuT,u,y(k)+.5,s*.8,P,6)}for(const s of[-1,1]){for(let k=0;k<n;k+=2){const o=bx(w*4/n+.05,.07,.07,mt.bambu,-w+(k+1)/n*2*w,(y(k)+y(k+2))/2+.98,s*.8);o.rotation.z=Math.atan2(y(k+2)-y(k),w*4/n)}for(const u of[-w+2.2,w-2.2]){cyl(.1,.12,4.4,mt.kayu,u,.5,s*.65)}}for(const u of[-w+2.2,w-2.2]){const q=[x+dz*u,z-dx*u];halang(q[0],q[1],.8)}}
// gapura bata terbelah, dengan dua penjaga batu di air
{const w=lebar(GAPURA)+.2,[x,z,dx,dz]=di(GAPURA);situs('gap',x,z,Math.atan2(dx,dz));P.position.y=0;const bata=M('#fff',{map:tex(256,256,(g,w,h)=>{g.fillStyle='#2b1711';g.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=-1;i<5;i++){g.fillStyle=['#7a3f2b','#6a3425','#874a34','#5c3024'][(i*3+j*5+12)%4];g.fillRect(i*64+(j%2)*32+2,j*16+2,60,12)}bercak(g,w,h,14,'rgba(50,74,36,.55)')})});
 for(const s of[-1,1]){let y=-1.5;for(const[h,l,t]of[[2.2,2.6,2.2],[.3,3,2.6],[1.7,2.1,1.8],[.26,2.5,2.1],[1.1,1.6,1.4],[.22,1.95,1.7],[.8,1.05,1],[.2,1.3,1.2],[.6,.5,.6]]){uvKotak(bx(l,h,t,bata,s*(w+l/2),y+h/2,0),[l,h*1.4]);y+=h}
  const gx=s*(w-.15),gz=-2.1;bx(1.1,1.4,1.1,mt.batu,gx,-.5,gz);bola(.42,mt.batu,gx,.55,gz).scale.set(1,1.1,.95);bola(.3,mt.batu,gx,1.15,gz-.04);bola(.13,mt.batu,gx,1.42,gz);for(const m of[-1,1]){bola(.17,mt.batu,gx+m*.36,.4,gz-.22);bola(.07,mt.batu,gx+m*.12,1.17,gz-.27)}const q=[x+dz*gx+dx*gz,z-dx*gx+dz*gz];halang(q[0],q[1],.75);const q2=[x+dz*s*(w+1),z-dx*s*(w+1)];halang(q2[0],q2[1],1.2)}}

// ---------- tanaman ----------
const petaP=new Map(),kunciP=(x,z)=>(Math.floor(x/3)+200)*1000+Math.floor(z/3)+200,masukP=c=>{const k=kunciP(c[0],c[1]);petaP.has(k)?petaP.get(k).push(c):petaP.set(k,[c])};bulat.forEach(masukP);
const dekat=(x,z,f)=>{const a=Math.floor(x/3),b=Math.floor(z/3);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const l=petaP.get((a+i+200)*1000+b+j+200);if(l)for(const c of l)if(f(c))return c}};
const BR=samping(BERINGIN,-(lebar(BERINGIN)+1.2)),dGap=(()=>{const g=di(GAPURA),j=di(JB);return(x,z)=>Math.min(Math.hypot(x-g[0],z-g[1])-3,Math.hypot(x-j[0],z-j[1]))})();
const kosong=(x,z,r)=>tepi(x,z)>r+.5&&dJalan(x,z)<34&&dRumah(x,z)>4.6&&dKosong(x,z)>4.6&&Math.hypot(x-RB.x,z-RB.z)>14&&Math.hypot(x-BR[0],z-BR[1])>6&&dGap(x,z)>8;
const pohon=[];for(let i=0;i<12000&&pohon.length<(hp?320:430);i++){const x=rt(-84,84),z=rt(-140,120),r=rt(.17,.36);if(!kosong(x,z,r)||buka(x,z)>.2&&tepi(x,z)<16||antaraS(sDi(x,z),BAMBU)>.3&&tepi(x,z)<6||dekat(x,z,c=>Math.hypot(c[0]-x,c[1]-z)<3))continue;const c=[x,z,r];pohon.push(c);masukP(c)}
const kelapa=[];for(let i=0;i<6000&&kelapa.length<80;i++){const x=rt(-80,80),z=rt(-136,116),d=tepi(x,z);if(d<.7||d>15||dRumah(x,z)<4.2||dKosong(x,z)<4||Math.hypot(x-RB.x,z-RB.z)<13||Math.hypot(x-BR[0],z-BR[1])<6||dGap(x,z)<7||antaraS(sDi(x,z),BAMBU)>.3||dekat(x,z,c=>Math.hypot(c[0]-x,c[1]-z)<2.4)||kelapa.some(c=>Math.hypot(c[0]-x,c[1]-z)<4.5))continue;const c=[x,z,.2];kelapa.push(c);masukP(c)}
const O=new THREE.Object3D(),warna=new THREE.Color();
const inst=(g,m,a,f,bay)=>{const o=new THREE.InstancedMesh(g,m,a.length);a.forEach((p,i)=>{O.position.set(0,0,0);O.rotation.set(0,0,0);O.scale.set(1,1,1);f(p,i);O.updateMatrix();o.setMatrixAt(i,O.matrix)});o.frustumCulled=false;o.receiveShadow=true;o.castShadow=!!bay;sc.add(o);return o};
const pembayang=(asal,titik,n,rad)=>{const m=asal.material.clone();m.onBeforeCompile=()=>{};m.colorWrite=m.depthWrite=false;const o=new THREE.InstancedMesh(asal.geometry,m,n);o.castShadow=true;o.frustumCulled=false;o.count=0;sc.add(o);const X=new THREE.Matrix4();return(x,z)=>{let k=0;for(let i=0;i<titik.length&&k<n;i++)if(Math.abs(titik[i][0]-x)<rad&&Math.abs(titik[i][1]-z)<rad){asal.getMatrixAt(i,X);o.setMatrixAt(k++,X)}o.count=k;o.instanceMatrix.needsUpdate=true}};
const batangG=new THREE.LatheGeometry([[1.75,-.03],[1.3,.012],[1.08,.05],[1,.12],[.92,.4],[.74,.75],[.5,1]].map(a=>new THREE.Vector2(...a)),hp?8:11);{const u=batangG.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*2,batangG.attributes.position.getY(i)*6);const p=batangG.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.13*Math.sin(a*5)*Math.max(0,1-p.getY(i)*7);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}batangG.computeVertexNormals()}
const bat=inst(batangG,mt.kulit,pohon,p=>{O.position.set(p[0],tanah(p[0],p[1]),p[1]);O.rotation.set(rt(-.035,.035),rt(0,6),rt(-.035,.035));O.scale.set(p[2],rt(6.5,10.5),p[2])});
const byg=[pembayang(bat,pohon,30,10)];
{const a=[];for(const p of pohon){const n=hp?5:9;for(let i=0;i<n;i++)a.push([p[0]+rt(-2,2),p[1]+rt(-2,2),rt(4,9)])}const g=new THREE.PlaneGeometry(1,1);g.rotateX(-1.57);inst(g,goyang(M('#5d6a58',{map:tajuk,alphaTest:.5,side:2}),1),a,p=>{O.position.set(p[0],p[2],p[1]);O.rotation.set(rt(-.8,.8),rt(0,6),rt(-.8,.8));O.scale.setScalar(rt(2.4,4))})}
// kelapa: batang melengkung dan pelepah menjuntai
{const c=new THREE.CatmullRomCurve3([[0,-.2],[.25,2.5],[.8,5.5],[1.7,9]].map(([x,y])=>new V3(x,y,0))),bg=new THREE.TubeGeometry(c,10,.15,7),ar=[];inst(bg,mt.kulit,kelapa,p=>{const a=rt(0,6.28);ar.push(a);O.position.set(p[0],tanah(p[0],p[1]),p[1]);O.rotation.y=a});
 const ps=[],uv=[],ix=[];for(let k=0;k<6;k++){const t=k/5;for(const m of[-1,0,1]){ps.push(m*.55*(1-t*.3),Math.sin(t*2.5)*.75-t*t*1.5-Math.abs(m)*.22,t*3.1);uv.push(m*.5+.5,t)}if(k<5)for(const o of[0,1]){const n=k*3+o;ix.push(n,n+1,n+3,n+1,n+4,n+3)}}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));q.setIndex(ix);q.computeVertexNormals();const l=[];kelapa.forEach((p,i)=>{for(let k=0;k<13;k++)l.push([p[0]+Math.cos(ar[i])*1.7,p[1]-Math.sin(ar[i])*1.7,k/13*6.28+rt(-.2,.2),tanah(p[0],p[1])+8.9])});inst(q,M('#8d9a7a',{map:pelepah,alphaTest:.4,side:2}),l,p=>{O.position.set(p[0],p[3],p[1]);O.rotation.set(rt(-.35,.35),p[2],0,'YXZ');O.scale.setScalar(rt(.85,1.15))})}
// beringin tua di tikungan: akar gantungnya menyentuh air
{const g=new THREE.Group();sc.add(g);g.position.set(BR[0],-.6,BR[1]);const u=batangG,b=(x,z,r,h,a=0,c=0)=>{const o=new THREE.Mesh(u,mt.kulit);o.position.set(x,0,z);o.scale.set(r,h,r);o.rotation.set(a,x*3,c);g.add(o)};b(0,0,1.5,9);for(let i=0;i<9;i++){const a=i/9*6.28,r=rt(1,2);b(Math.cos(a)*r,Math.sin(a)*r,rt(.25,.5),rt(6,9),Math.sin(a)*.08,-Math.cos(a)*.08)}for(let i=0;i<8;i++){const a=i/8*6.28+.3;const o=new THREE.Mesh(u,mt.kulit);o.position.set(0,rt(4.6,6.4),0);o.scale.set(.4,rt(6,8.5),.4);o.rotation.set(0,a,-1.25,'YXZ');g.add(o)}
 const ak=[];for(let i=0;i<(hp?130:230);i++){const a=rt(0,6.28),r=Math.sqrt(rt(.04,1))*8.4;ak.push([BR[0]+Math.cos(a)*r,BR[1]+Math.sin(a)*r,rt(.5,5)*(r<3.5?1:.75)])}const c=new THREE.CylinderGeometry(.012,.03,1,5);c.translate(0,-.5,0);inst(c,M('#4b3d2d'),ak.filter(p=>dJalan(p[0],p[1])>1.6||p[2]<2.6),p=>{O.position.set(p[0],6.9,p[1]);O.scale.set(rt(.7,1.8),p[2],rt(.7,1.8));O.rotation.set(rt(-.04,.04),0,rt(-.04,.04))});
 const q=new THREE.PlaneGeometry(1,1);q.rotateX(-1.57);const dn=[];for(let i=0;i<(hp?90:170);i++){const a=rt(0,6.28),r=Math.sqrt(acakT())*9;dn.push([BR[0]+Math.cos(a)*r,BR[1]+Math.sin(a)*r,6.6+(1-r/9)*3.6+rt(-.4,.9)])}inst(q,goyang(M('#5d6a58',{map:tajuk,alphaTest:.5,side:2}),1),dn,p=>{O.position.set(p[0],p[2],p[1]);O.rotation.set(rt(-.6,.6),rt(0,6),rt(-.6,.6));O.scale.setScalar(rt(2.8,4.4))});const h=[BR[0],BR[1],2.4];bulat.push(h);masukP(h)}
const silang=(()=>{const g=new THREE.PlaneGeometry(1,1);g.translate(0,.5,0);const h=g.clone().rotateY(1.57),q=new THREE.BufferGeometry();for(const[k,s]of[['position',3],['uv',2]])q.setAttribute(k,new THREE.Float32BufferAttribute([...g.attributes[k].array,...h.attributes[k].array],s));q.setAttribute('normal',new THREE.Float32BufferAttribute(Array(8).fill([0,1,0]).flat(),3));q.setIndex([...g.index.array,...[...h.index.array].map(i=>i+4)]);return q})();
// gelagah di tepi air, padi yang masih menyembul di sawah
{const a=[];for(let i=0;i<60000&&a.length<(hp?1700:4600);i++){const s=rt(0,PJ),m=(acakT()<.5?-1:1)*(lebar(s)+rt(.3,9)),[x,z]=samping(s,m),d=tepi(x,z);if(d<.25||dRumah(x,z)<3.2||dKosong(x,z)<3||tanah(x,z)<-.55)continue;a.push([x,z,buka(x,z)])}
 inst(silang,goyang(M('#9aa287',{map:rumput,alphaTest:.4,side:2}),.5),a.filter(p=>p[2]<.5),p=>{O.position.set(p[0],tanah(p[0],p[1])-.05,p[1]);O.rotation.y=rt(0,6);const s=rt(.5,1.25);O.scale.set(s,s*rt(.8,1.3),s)});
 inst(silang,goyang(M('#aab286',{map:padi,alphaTest:.4,side:2}),.6),a.filter(p=>p[2]>=.5),p=>{O.position.set(p[0],Math.max(-.42,tanah(p[0],p[1])),p[1]);O.rotation.y=rt(0,6);const s=rt(.7,1);O.scale.set(s,s,s)})}
// teratai: daun bulat di air tenang, sebagian berbunga
{const a=[];for(let i=0;i<7000&&a.length<(hp?420:900);i++){const s=acakT()<.72?rt(104,206):rt(8,PJ-14),w=lebar(s),m=(acakT()<.5?-1:1)*rt(w*.5,w+3),[x,z]=samping(s,m);if(tanah(x,z)>-.12||dJalan(x,z)<2.6||dRumah(x,z)<2.4||Math.sin(x*.5)*Math.cos(z*.45+1)<.12)continue;a.push([x,z])}
 const dt=tex(128,128,g=>{g.translate(64,64);const q=g.createRadialGradient(0,0,4,0,0,62);q.addColorStop(0,'#7f9a55');q.addColorStop(.75,'#486a38');q.addColorStop(1,'#5c4a30');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.arc(0,0,62,.16,6.12);g.closePath();g.fill();g.strokeStyle='rgba(190,206,130,.4)';for(let i=0;i<13;i++){const t=.3+i*.47;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(t)*56,Math.sin(t)*56);g.stroke()}},false),g=new THREE.PlaneGeometry(1,1);g.rotateX(-1.57);inst(g,M('#b9c4a4',{map:dt,alphaTest:.4,side:2}),a,(p,i)=>{O.position.set(p[0],.018+i%7*.002,p[1]);O.rotation.y=rt(0,6);O.scale.setScalar(rt(.35,.85))}).layers.set(2);
 const k=[];for(let i=0;i<7;i++){const w=i/7*6.28;for(const[r,t,l]of[[.02,.75,.17],[.03,.35,.2]]){const c=Math.cos(w+t),s=Math.sin(w+t),u=[-s*.045,0,c*.045];k.push([c*r,.02,s*r],[c*(r+l*Math.cos(t+.35)*.55)+u[0],.05+l*.45,s*(r+l*.5)+u[2]],[c*(r+l*Math.cos(t+.35)),.06+l*Math.sin(t+.6),s*(r+l*Math.cos(t+.35))],[c*r,.02,s*r],[c*(r+l*Math.cos(t+.35)),.06+l*Math.sin(t+.6),s*(r+l*Math.cos(t+.35))],[c*(r+l*.5)-u[0],.05+l*.45,s*(r+l*.5)-u[2]])}}const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(k.flat(),3));b.computeVertexNormals();inst(b,M('#e3b9c4',{side:2,emissive:'#2a1a20'}),a.filter((p,i)=>i%6===0),p=>{O.position.set(p[0]+.1,.02,p[1]);O.rotation.y=rt(0,6);O.scale.setScalar(rt(.9,1.4))})}
// terowongan bambu
{const r=[];for(let s=BAMBU[0];s<BAMBU[1];s+=2.3)for(const m of[-1,1]){const[u,v]=samping(s+rt(-.5,.5),m*(lebar(s)+rt(.7,1.6))),[,,dx,dz]=di(s);if(dRumah(u,v)<4.5||dGap(u,v)<4)continue;for(let i=0;i<(hp?10:18);i++)r.push([u+rt(-.6,.6),v+rt(-.6,.6),dz*m,-dx*m])}
 const g=new THREE.CylinderGeometry(.03,.05,1,6,8);g.translate(0,.5,0);const p0=g.attributes.position;for(let i=0;i<p0.count;i++){const y=p0.getY(i);p0.setX(i,p0.getX(i)/7+y*y*.3)}const ka=[];inst(g,goyang(M('#2c3219',{map:tex(8,256,g=>{g.fillStyle='#cfd0a0';g.fillRect(0,0,8,256);for(let i=0;i<14;i++){g.fillStyle='#4c4a28';g.fillRect(0,i*18.3,8,2)}})}),1.2),r,p=>{const h=rt(6.5,9.5);O.position.set(p[0],-.7,p[1]);const a=Math.atan2(-p[3],p[2])+rt(-.5,.5);O.rotation.set(0,a,rt(-.08,.05));O.scale.set(h,h,1);for(let k=0;k<4;k++){const t=rt(.5,1);ka.push([p[0]+Math.cos(a)*h*t*t*.3,p[1]-Math.sin(a)*h*t*t*.3,h*t-.7])}});
 inst(new THREE.PlaneGeometry(1,1),goyang(M('#8d9a76',{map:daunB,alphaTest:.4,side:2}),1),ka,p=>{O.position.set(p[0],p[2],p[1]);O.rotation.set(rt(-1,1),rt(0,6),rt(-1,1));O.scale.setScalar(rt(1.1,2.1))})}
// tanah
{const g=new THREE.PlaneGeometry(172,264,hp?172:260,hp?264:400);g.rotateX(-1.57);g.translate(0,0,-10);const p=g.attributes.position,u=g.attributes.uv,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=tanah(x,z);p.setY(i,y);u.setXY(i,x/3.6,z/3.6);const b=.45+.55*halus(-.05,.3,y),v=(.85+.2*Math.sin(x*.7)*Math.cos(z*.6))*b;c[i*3]=v;c[i*3+1]=v;c[i*3+2]=v*.92}g.setAttribute('color',new THREE.BufferAttribute(c,3));g.computeVertexNormals();const o=new THREE.Mesh(g,M('#fff',{...bump(lumpur,.04),vertexColors:true}));o.receiveShadow=true;sc.add(o)}

// ---------- air: cermin datar yang beriak ----------
const RW=hp?420:900,rtC=new THREE.WebGLRenderTarget(RW,RW,{samples:0});rtC.texture.encoding=THREE.sRGBEncoding;rtC.isXRRenderTarget=true;// warna disimpan apa adanya, sama seperti di layar
const riakN=(()=>{const N=256,d=new Uint8Array(N*N*4),w=[];for(let i=0;i<34;i++){const a=rnd(0,6.28),f=2+Math.pow(Math.random(),1.6)*15;w.push([Math.round(Math.cos(a)*f),Math.round(Math.sin(a)*f),rnd(0,6.28),1/(1+f*.35)])}for(let y=0;y<N;y++)for(let x=0;x<N;x++){let u=0,v=0;for(const[kx,ky,p,a]of w){const c=Math.cos((kx*x+ky*y)/N*6.28318+p)*a;u+=c*kx;v+=c*ky}const i=(y*N+x)*4;d[i]=jepit(127.5+u*8,0,255);d[i+1]=jepit(127.5+v*8,0,255);d[i+2]=255;d[i+3]=255}const t=new THREE.DataTexture(d,N,N);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t})();
const NR=10,NL=6,uAir={tR:{value:rtC.texture},tN:{value:riakN},uM:{value:new THREE.Matrix4()},uT,uH:{value:0},uK:{value:new THREE.Color(KABUT)},uR:{value:Array.from({length:NR},()=>new THREE.Vector4(0,0,99,0))},uL:{value:Array.from({length:NL},()=>new THREE.Vector4(0,1,0,0))},uWd:{value:0},uE:{value:1.3}};
const air=new THREE.Mesh(new THREE.PlaneGeometry(330,360).rotateX(-Math.PI/2).translate(0,0,-10),new THREE.ShaderMaterial({uniforms:uAir,vertexShader:`uniform mat4 uM;varying vec4 vR;varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vR=uM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:`uniform sampler2D tR,tN;uniform float uT,uH,uWd,uE;uniform vec3 uK;uniform vec4 uR[${NR}],uL[${NL}];varying vec4 vR;varying vec3 vW;
vec2 acak(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(vec2(p.x*p.y,p.x+p.y*3.7));}
void main(){vec3 E=cameraPosition-vW;float d=length(E);vec3 V=E/d;
 vec2 n=(texture2D(tN,vW.xz*.075+vec2(uT*.010,uT*.006)).rg-.5)*1.1+(texture2D(tN,vW.zx*.21+vec2(-uT*.013,uT*.011)).rg-.5)*.7;n*=.55+uWd*1.6;
 for(int i=0;i<${NR};i++){vec4 r=uR[i];if(r.z<4.){vec2 q=vW.xz-r.xy;float l=length(q)+.001,k=l-r.z*.95-.1;n+=q/l*sin(k*17.)*exp(-k*k*9.)*r.w*(1.-r.z/4.)/(1.+r.z*.7);}}
 if(uH>.01&&d<22.)for(int i=0;i<2;i++){vec2 g=vW.xz*(1.6+float(i)*.7)+float(i)*7.3,c=floor(g);vec2 a=acak(c+floor(uT*1.3+float(i)*.5+acak(c).x)*.37);float t=fract(uT*1.3+float(i)*.5+acak(c).x);vec2 q=fract(g)-.25-a*.5;float l=length(q)+.001,k=l-t*.42;n+=q/l*sin(k*50.)*exp(-k*k*420.)*(1.-t)*uH*1.3;}
 vec3 N=normalize(vec3(-n.x*.22,1.,-n.y*.22));
 vec2 uv=vR.xy/vR.w+n*vec2(.034,.085)*min(1.,2.2/(1.+d*.14));vec3 r=texture2D(tR,clamp(uv,.002,.998)).rgb;
 float f=.05+.95*pow(1.-max(dot(N,V),0.),3.2);vec3 dalam=vec3(.012,.032,.036)*uE;vec3 kilau=vec3(0.);
 for(int i=0;i<${NL};i++){vec4 l=uL[i];if(l.w>.001){vec3 L=l.xyz-vW;float q=dot(L,L);L/=sqrt(q);vec3 H=normalize(L+V);float a=l.w/(1.+q*.55);dalam+=vec3(.30,.17,.065)*a*max(L.y,0.)*uE*.62;kilau+=vec3(1.,.58,.2)*pow(max(dot(N,H),0.),260.)*l.w*.55/(1.+q*.05);}}
 vec3 c=mix(dalam,r,clamp(.2+f*1.05,0.,.94))+kilau;c=mix(c,uK,smoothstep(6.,62.,d));gl_FragColor=vec4(c,1.);}`}));air.frustumCulled=false;air.layers.set(2);sc.add(air);
const kC=new THREE.PerspectiveCamera();kC.layers.enable(1);const _r=new THREE.Matrix4(),_p=new THREE.Plane(),_q=new THREE.Vector4(),_c=new THREE.Vector4(),_v=new V3(),_n=new V3(0,1,0);
const cermin=()=>{cam.updateMatrixWorld();_r.extractRotation(cam.matrixWorld);const p=cam.position;kC.position.set(p.x,-p.y,p.z);_v.set(0,0,-1).applyMatrix4(_r).add(p);_v.y=-_v.y;kC.up.set(0,1,0).applyMatrix4(_r).reflect(_n);kC.lookAt(_v);kC.far=cam.far;kC.updateMatrixWorld();kC.projectionMatrix.copy(cam.projectionMatrix);
 uAir.uM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(kC.projectionMatrix).multiply(kC.matrixWorldInverse);
 // bidang potong tepat di muka air, supaya yang di bawah air tidak ikut terpantul
 _p.setComponents(0,1,0,.01).applyMatrix4(kC.matrixWorldInverse);const e=kC.projectionMatrix.elements;_c.set(_p.normal.x,_p.normal.y,_p.normal.z,_p.constant);_q.set((Math.sign(_c.x)+e[8])/e[0],(Math.sign(_c.y)+e[9])/e[5],-1,(1+e[10])/e[14]);_c.multiplyScalar(2/_c.dot(_q));e[2]=_c.x;e[6]=_c.y;e[10]=_c.z+1;e[14]=_c.w;kC.projectionMatrixInverse.copy(kC.projectionMatrix).invert();
 rd.setRenderTarget(rtC);rd.render(sc,kC);rd.setRenderTarget(null)};
let rkI=0;const riak=(x,z,k=1)=>{uAir.uR.value[rkI++%NR].set(x,z,0,k)};
// ---------- langit, kabut, cahaya kecil ----------
const kabur=(a,b)=>tex(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,a);q.addColorStop(.3,b);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,128,128)},false);
const spr=(map,s,o=1,p=sc)=>{const k=new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,opacity:o,depthWrite:false,fog:false,toneMapped:false,blending:THREE.AdditiveBlending}));k.scale.setScalar(s);p.add(k);return k};
const cahaya=kabur('rgba(255,214,140,.9)','rgba(255,160,60,.22)');
const langit=new THREE.Group();sc.add(langit);langit.add(new THREE.Mesh(new THREE.SphereGeometry(100,32,20),B('#fff',{side:1,fog:false,depthWrite:false,map:tex(2048,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h*.52);q.addColorStop(0,'#07111f');q.addColorStop(.6,'#0f2136');q.addColorStop(.93,'#1d3a4c');q.addColorStop(1,KABUT);g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<1700;i++){g.fillStyle=`rgba(220,228,255,${rnd(.15,.9)})`;const s=rnd(.5,1.25);g.beginPath();g.arc(rnd(0,w),rnd(0,h*.47),s,0,7);g.fill()}
 for(const[x,y,l,c]of[[500,150,430,'#0b1526'],[1180,95,360,'#0a1322'],[1720,170,460,'#0d182b']]){g.fillStyle=c;for(const o of[-w,0,w]){g.beginPath();g.moveTo(x-l+o,h*.51);g.quadraticCurveTo(x-l*.25+o,h*.5-y*.25,x-18+o,h*.5-y);g.lineTo(x+20+o,h*.5-y+4);g.quadraticCurveTo(x+l*.3+o,h*.5-y*.25,x+l+o,h*.51);g.fill()}}g.fillStyle=KABUT;g.fillRect(0,h*.505,w,h);const k=g.createLinearGradient(0,h*.44,0,h*.507);k.addColorStop(0,'rgba(12,27,38,0)');k.addColorStop(1,'rgba(12,27,38,1)');g.fillStyle=k;g.fillRect(0,h*.44,w,h*.068)},false)})));
const BUL=new V3(-82,33,-24);{const b=spr(kabur('rgba(255,252,235,1)','rgba(235,238,255,.95)'),9.5,1,langit);b.position.copy(BUL);spr(kabur('rgba(190,215,255,.42)','rgba(150,185,230,.14)'),62,1,langit).position.copy(BUL);
 // awan tipis di sekitar bulan
 const aw=tex(256,128,(g,w,h)=>{for(let i=0;i<26;i++){const x=rnd(50,w-50),y=rnd(46,h-46),r=rnd(18,46);const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(170,195,220,.12)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}},false);for(const[a,e,s]of[[-.25,.36,60],[.2,.5,74],[.5,.3,56],[-.7,.44,66]]){const k=spr(aw,1,.8,langit),t=Math.atan2(BUL.x,BUL.z)+a;k.scale.set(s,s*.3,1);k.position.set(Math.sin(t)*86*Math.cos(e),86*Math.sin(e),Math.cos(t)*86*Math.cos(e))}}
const kabutT=kabur('rgba(150,175,205,.5)','rgba(120,145,180,.2)'),kabutS=[];for(let i=0;i<(hp?18:38);i++){const[u,v]=di(PJ*(i+.5)/(hp?18:38)),x=u+rt(-13,13),z=v+rt(-13,13),k=spr(kabutT,1,.1);k.material.blending=THREE.NormalBlending;k.material.color.set('#7f95ad');k.scale.set(rt(10,20),rt(1.3,2.8),1);k.position.set(x,.6,z);k.userData={x,o:.12};kabutS.push(k)}
const nyalaT=tex(64,128,g=>{for(const[c,w,h]of[['rgba(255,120,20,.5)',22,58],['rgba(255,190,70,.9)',15,46],['rgba(255,246,205,1)',8,30]]){g.fillStyle=c;g.shadowColor=c;g.shadowBlur=12;g.beginPath();g.moveTo(32,118-h*1.75);g.bezierCurveTo(32+w*1.4,118-h*.7,32+w,116,32,116);g.bezierCurveTo(32-w,116,32-w*1.4,118-h*.7,32,118-h*1.75);g.fill()}g.fillStyle='rgba(70,110,255,.5)';g.beginPath();g.ellipse(32,112,8,5,0,0,7);g.fill()},false);
const api3=(p,s)=>{const f=spr(nyalaT,1,1,p);f.center.set(.5,.08);f.scale.set(s*.5,s,1);return f};
// ---------- pelita dermaga dan jendela ----------
const lampuR=(x,y,z)=>{const g=new THREE.Group();sc.add(g);g.position.set(x,y,z);putar([[.01,0],[.07,.01],[.06,.05],[.02,.09]],mt.besi,0,-.1,0,g);const f=api3(g,.28),h=spr(cahaya,2.6,.5,g);f.position.y=-.01;h.position.y=.1;f.visible=h.visible=false;return{f,h,g}};
RM.forEach(r=>{const q=lokal(r,.2,r.pj-.2);Object.assign(r,lampuR(q[0],2.62,q[1]));r.jm=B('#000',{fog:false});for(const s of[-1,1]){const p=lokal(r,s*1.5,1.13),o=new THREE.Mesh(new THREE.PlaneGeometry(.75,.62),r.jm);o.position.set(p[0],2.2,p[1]);o.rotation.y=r.ry;sc.add(o)}});
const PL=[-6.6,-4.4,-2.2,-1,1,2.2,4.4,6.6].map(x=>{const q=lokal(RB,x,Math.abs(x)<2?2.4:4.05),l=lampuR(q[0],2.4,q[1]);l.on=false;return l});

// ---------- perahu, dilihat dari bangku tengah; haluan di -z ----------
const kp=new THREE.Group();sc.add(kp);const sisiP=t=>.56*(1-Math.pow(Math.abs(t),2.7))+.035,tinggiP=t=>.36+.4*Math.pow(Math.abs(t),3.2),PP=2.55;
const badan=(luar,m)=>{const v=[],u=[],ix=[],N=24,K=8;for(let i=0;i<=N;i++){const t=i/N*2-1,w=sisiP(t)*(luar?1:.93),h=tinggiP(t),b=luar?-.2+.3*Math.pow(Math.abs(t),3):.055+.2*Math.pow(Math.abs(t),4);for(let k=0;k<=K;k++){const a=k/K*2-1,s=Math.sign(a)*Math.pow(Math.abs(a),.62);v.push(s*w,b+(h-b)*Math.pow(Math.abs(a),2.4),t*PP);u.push(t*2.5,a*1.1)}}for(let i=0;i<N;i++)for(let k=0;k<K;k++){const o=i*(K+1)+k;ix.push(o,o+1,o+K+1,o+1,o+K+2,o+K+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();const o=new THREE.Mesh(g,m);kp.add(o);return o};
const kayuP=M('#5c544b',{map:kayuT('#5a3a22','#6b4628'),side:2});badan(true,kayuP);badan(false,kayuP);
const ukirP=M('#6b5a4c',{map:mt.ukir.map}),jeramiP=M('#4a3c22'),capP=M('#33240f',{side:2});
for(const s of[-1,1]){const p=[];for(let i=0;i<=20;i++){const t=i/10-1;p.push(new V3(s*sisiP(t),tinggiP(t)+.005,t*PP))}kp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),30,.026,6),ukirP))}
for(const z of[-.95,1.25])bx(1.04,.035,.3,ukirP,0,.31,z,kp);for(const z of[-1.7,-.3,.6,1.9]){const w=sisiP(z/PP)*1.8;bx(w,.03,.05,mt.kayu,0,.085,z,kp)}
{const t=putar([[.13,0],[.012,.075]],capP,.2,.33,1.25,kp);t.rotation.z=.1;const s=[];for(let i=0;i<40;i++){const a=i*.62;s.push(new V3(Math.cos(a)*(.13-i%9*.004),.1+i*.0015,Math.sin(a)*(.13-i%9*.004)-1.95))}kp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(s),160,.011,5),jeramiP))}
// lilin Anda di tiang kecil
const FL=new V3(0,.93,-.95);cyl(.013,.016,.5,mt.bambuT,0,.56,FL.z,kp);putar([[.001,-.012],[.05,-.012],[.066,.006],[.06,.006],[.045,-.004],[.022,-.004],[.022,.02],[.018,.02]],M('#c08a3c',{emissive:'#1c1104'}),0,.815,FL.z,kp);
const lilM=B('#fff',{map:tex(8,64,g=>{const q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#ffdf9c');q.addColorStop(.25,'#d99f55');q.addColorStop(1,'#7a5836');g.fillStyle=q;g.fillRect(0,0,8,64)},false)});cyl(.015,.0165,.085,lilM,0,.86,FL.z,kp);const fl=api3(kp,.12),halo=spr(cahaya,.8,.5,kp);fl.position.copy(FL).setY(FL.y-.02);halo.position.copy(FL).setY(FL.y+.03);
// caping untuk menutup api
const cp=new THREE.Group();kp.add(cp);{const c=putar([[.3,0],[.29,.012],[.15,.1],[.012,.2]],capP,0,-.07,0,cp);for(const r of[.1,.17,.24]){const o=new THREE.Mesh(new THREE.TorusGeometry(r,.004,5,26),mt.bambuT);o.rotation.x=1.57;o.position.y=.2-r*.68-.06;cp.add(o)}}
const kulitM=M('#24140c'),lenganM=M('#05080a'),kapsul=(r,p,m,x,y,z,g)=>add(new THREE.CapsuleGeometry(r,p,5,10),m,x,y,z,g);kapsul(.03,.07,kulitM,.27,0,.02,cp).rotation.z=.5;
// satu lengan memegang caping; selama itu dayung dilepas
const lgn=kapsul(.042,.62,lenganM,0,0,0,kp),tanganD=[];lgn.quaternion.setFromUnitVectors(new V3(0,1,0),new V3(-.3,.42,-.86).normalize());
// dayung
const dy=new THREE.Group();kp.add(dy);{const c=cyl(.014,.016,1.2,ukirP,0,-.05,0,dy,8);bx(.13,.4,.018,ukirP,0,-.8,0,dy);bx(.12,.028,.028,ukirP,0,.55,0,dy);for(const[y,a]of[[.52,.1],[.02,-.2]]){const h=kapsul(.026,.05,kulitM,0,y,.012,dy);h.rotation.z=1.57+a;const l=kapsul(.036,.3,lenganM,.02,y-.07,.23,dy);l.rotation.x=1.25;tanganD.push(h,l)}}
kp.traverse(o=>{if(o.isMesh){o.castShadow=false}});cp.traverse(o=>{if(o.isMesh)o.castShadow=true});

// lilin kecil di daun pisang yang menunggu diantar
const daunG=(()=>{const g=new THREE.LatheGeometry([[.001,.012],[.1,.015],[.15,.035],[.175,.075]].map(a=>new THREE.Vector2(...a)),9);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.16*Math.sin(a*5);p.setX(i,p.getX(i)*k*1.15);p.setZ(i,p.getZ(i)*k*.9)}g.computeVertexNormals();return g})(),daunM=M('#22321a',{side:2}),lilinG=new THREE.CylinderGeometry(.02,.022,.09,9).translate(0,.06,0),lilinM=M('#e8d3a0',{emissive:'#6a4214'});
const lk=new THREE.Group();sc.add(lk);lk.add(new THREE.Mesh(daunG,daunM),new THREE.Mesh(lilinG,lilinM));const lkF=api3(lk,.13),lkH=spr(cahaya,1.3,.5,lk);lkF.position.y=.1;lkH.position.y=.15;
// lautan lilin di ujung sungai
const LN=hp?110:260,LA=[];for(let i=0;i<9000&&LA.length<LN;i++){const s=LAUTAN+(PJ-3-LAUTAN)*acakT(),w=lebar(s),m=rt(-w+.3,w-.3);if(Math.abs(m)<1.1)continue;const[x,z]=samping(s,m);if(LA.some(p=>Math.hypot(p.x-x,p.z-z)<.6))continue;LA.push({x,z,x0:x,z0:z,f:rt(0,9)})}
const laD=new THREE.InstancedMesh(daunG,daunM,LN),laL=new THREE.InstancedMesh(lilinG,lilinM,LN);for(const o of[laD,laL]){o.frustumCulled=false;sc.add(o)}
const titikA=(map,size,n)=>{const o=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({size,map,transparent:true,depthWrite:false,fog:false,toneMapped:false,vertexColors:true,blending:THREE.AdditiveBlending}));for(const k of['position','color'])o.geometry.setAttribute(k,new THREE.BufferAttribute(new Float32Array(n*3),3));o.frustumCulled=false;sc.add(o);return o};
const apiP=tex(128,128,g=>g.drawImage(nyalaT.image,32,0),false),laF=titikA(apiP,.22,LN),laH=titikA(cahaya,1.5,LN);

// ---------- sosok, selalu samar ----------
const bentuk=f=>{const s=new THREE.Shape();f(s);return s},bAnak=bentuk(s=>{s.moveTo(-.17,0);s.bezierCurveTo(-.16,.3,-.12,.5,-.13,.58);s.bezierCurveTo(-.22,.7,-.17,.82,-.05,.86);s.bezierCurveTo(-.15,.92,-.13,1.1,0,1.1);s.bezierCurveTo(.13,1.1,.15,.92,.05,.86);s.bezierCurveTo(.17,.82,.22,.7,.13,.58);s.bezierCurveTo(.12,.5,.16,.3,.17,0)}),bIbu=bentuk(s=>{s.moveTo(-.24,0);s.bezierCurveTo(-.2,.5,-.17,.8,-.19,.95);s.bezierCurveTo(-.3,1.1,-.24,1.28,-.07,1.32);s.bezierCurveTo(-.15,1.4,-.12,1.58,0,1.58);s.bezierCurveTo(.05,1.6,.17,1.62,.17,1.5);s.bezierCurveTo(.17,1.42,.1,1.4,.07,1.32);s.bezierCurveTo(.24,1.28,.32,1.05,.27,.7);s.lineTo(.24,0)}),bBapak=bentuk(s=>{s.moveTo(-.2,0);s.lineTo(-.21,.7);s.bezierCurveTo(-.32,.85,-.3,1.25,-.22,1.36);s.lineTo(-.08,1.43);s.bezierCurveTo(-.16,1.5,-.13,1.7,0,1.7);s.bezierCurveTo(.13,1.7,.16,1.5,.08,1.43);s.lineTo(.22,1.36);s.bezierCurveTo(.3,1.25,.32,.85,.21,.7);s.lineTo(.2,0)});
const sosok=(b,x,y,z,lapis,c='#7f9fae')=>{const m=Pandu.siluet(b,B(c,{transparent:true,opacity:0,side:2,depthWrite:false,fog:false}));m.position.set(x,y,z);m.layers.set(lapis);sc.add(m);return m};
// hanya ada di pantulan: berdiri di dermaga, di jembatan, dan di antara pohon
const PANT=[...RM.map((r,i)=>{const q=lokal(r,-.35,r.pj-.4);return{m:sosok([bIbu,bBapak,bIbu,bBapak,bIbu][i],q[0],.8,q[1],1),x:q[0],z:q[1],i}}),...[[66,1,bAnak],[110,-1,bIbu],[154,-1,bBapak],[236,.15,bBapak,2.6],[250,-1,bAnak],[322,1,bIbu],[338,-1,bBapak],[384,1,bAnak],[420,-1,bIbu],[446,1,bBapak]].map(([s,m,b,y])=>{const p=samping(s,m*(Math.abs(m)<1?6:lebar(s)-.1));return{m:sosok(b,p[0],y||.06,p[1],1),x:p[0],z:p[1],i:-1,y}})];for(const a of PANT)a.m.scale.setScalar(1.3);
const duduk=sosok(bIbu,0,0,0,0,'#04080c'),RAT={m:sosok(bIbu,0,0,0,0,'#0a0705'),l:null};{const p=lokal(RB,-.55,12.2);RAT.x=p[0];RAT.z=p[1];RAT.m.position.set(p[0],.32,p[1]);RAT.m.scale.setScalar(.96);const q=lokal(RB,.25,12.6);RAT.l=lampuR(q[0],.55,q[1])}

// kunang-kunang
const KP=30,KN=hp?240:420,kun=titikA(tex(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.16,'rgba(255,255,255,.95)');q.addColorStop(.3,'rgba(255,255,255,.28)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)},false),.5,KN),kunA=Array.from({length:KN},()=>[rnd(-22,22),rnd(.3,3.4),rnd(-22,22),rnd(0,9)]);
// hujan
const HN=hp?260:600,hujan=(()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(HN*6),3));const o=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#9fc0d4',transparent:true,opacity:0,depthWrite:false,fog:false}));o.frustumCulled=false;o.layers.set(2);sc.add(o);return{o,a:Array.from({length:HN},()=>[rnd(-9,9),rnd(0,8),rnd(-9,9)])}})();
for(const n in grup){const g=grup[n],per=new Map();g.updateMatrixWorld(true);const buang=[];g.traverse(o=>{if(!o.isMesh)return;const e=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld);if(!per.has(o.material))per.set(o.material,[]);per.get(o.material).push(e);buang.push(o)});g.clear();for(const[m,a]of per){const e=new THREE.BufferGeometry();for(const[k,s]of[['position',3],['normal',3],['uv',2]]){const t=new Float32Array(a.reduce((x,q)=>x+q.attributes[k].array.length,0));let i=0;for(const q of a){t.set(q.attributes[k].array,i);i+=q.attributes[k].array.length}e.setAttribute(k,new THREE.BufferAttribute(t,s))}const o=new THREE.Mesh(e,m);o.receiveShadow=true;o.castShadow=!m.transparent;g.add(o)}buang.forEach(o=>o.geometry.dispose())}

// korek di tangan
const km=new THREE.Group();cam.add(km);km.position.set(-.03,-.17,-.42);{const s=new THREE.Mesh(new THREE.CylinderGeometry(.0022,.0022,.07,6),B('#8a6238'));s.rotation.z=-.7;s.position.set(-.0225,-.027,0);km.add(s)}const kmF=api3(km,.05),kmH=spr(cahaya,.3,.5,km);km.visible=false;

// ---------- lampu ----------
const hemi=new THREE.HemisphereLight('#8fb2d8','#1a221c',.42);sc.add(hemi);
const bulan=new THREE.DirectionalLight('#93b4e0',.8);bulan.position.copy(BUL);sc.add(bulan);
const pl=(c,i,d)=>{const l=new THREE.PointLight(c,i,d,1.6);sc.add(l);return l};
const lPen=pl('#ffa348',0,10),lDer=pl('#ffa348',0,17),lLaut=(hp?[0]:[0,1]).map(()=>pl('#ffa348',0,13)),li=pl('#ffa04a',0,17);li.castShadow=true;li.shadow.mapSize.setScalar(hp?256:512);li.shadow.camera.near=.12;li.shadow.camera.far=17;li.shadow.bias=-.004;li.shadow.normalBias=.03;li.shadow.radius=3;

// ---------- keadaan ----------
let px=0,pz=80,bh=0,vx=0,vz=0,yaw=0,pit=-.08,play=false,T=0,waktu=0,walk=0,capT=0,santai=false,nk=0,bawa=false,korek=6,nyala=true,kuat=1,kr=0,pay=false,payT=0,ky=0,kayuh=0,ang={f:'tenang',t:9,ux:1,uz:0},padamN=0,bantuN=0,miring=0,near=null,gelapK=0,gelapS=0,ad=null,kenal={},bisT=6,bisI=0,tolT=0,tolC=0,turun=0,hujT=0,goy=0,arT=0,benT=0;
const say=(t,s=4.5)=>{$('cap').firstChild.textContent=t;$('cap').style.opacity=1;capT=s};
const awas=t=>{if($('awas').textContent!==t)$('awas').textContent=t};
const jauh=(x,z)=>Math.hypot(x-px,z-pz);
// tujuan sekarang: lilin kecil, dermaganya, atau dermaga terakhir
const sasaran=()=>nk>4?[...DB,PJ]:bawa?[RM[nk].dx,RM[nk].dz,RM[nk].s]:[PN[nk].x,PN[nk].z,PN[nk].a];
const aman=()=>{const q=sasaran();return jauh(q[0],q[1])<8||nk>4&&dekatS(px,pz)[1]>LAUTAN-6||RM.some(r=>r.on&&jauh(r.dx,r.dz)<7)};
let hudS='';const hud=()=>{const q=(bawa?`<span><i class="t on"></i>${Bes(PN[nk].n)}</span>`:'')+`<span>Korek <b>${korek}</b></span>`,j=nk>4?'Perjalanan terakhir':`Pelita ${nk+1} dari 5`;if(hudS!==j+q){hudS=j+q;$('obj').textContent=j;$('bekal').innerHTML=q}$('korek').textContent=nyala?'Tiup lilin':'Korek'};
const KS='jangan_padam_4_s1',save=()=>{try{localStorage.setItem(KS,JSON.stringify({nk,korek,waktu,padamN,bantuN,santai,kenal}))}catch{}};
const lepas=()=>{if(document.pointerLockElement)document.exitPointerLock()},kunci=()=>{if(hp)return;try{const p=$('c').requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch{}};
const doc=(html,btns)=>{play=false;keys.clear();stick=look=null;$('stik').style.display='none';lepas();$('ov').innerHTML='<div>'+html+btns.map((b,i)=>`<button class="${i?'':'go'}" id="b${i}">${b[0]}</button> `).join('')+'</div>';$('ov').hidden=false;$('ov').scrollTop=0;btns.forEach((b,i)=>$('b'+i).onclick=()=>{$('ov').hidden=true;play=true;$('c').focus({preventScroll:true});kunci();b[1]()});$('b0').focus({preventScroll:true})};
const dot=(x,z)=>{const d=jauh(x,z)||1;return((x-px)*-Math.sin(yaw)+(z-pz)*-Math.cos(yaw))/d};
const arah=(x,z)=>{const dx=x-px,dz=z-pz,d=Math.hypot(dx,dz)||1,f=(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/d,k=(Math.cos(yaw)*dx-Math.sin(yaw)*dz)/d;return Math.abs(k)>Math.abs(f)?(k>0?'kanan':'kiri'):f>0?'depan':'belakang'};
const samar=(x,z)=>1-.6*jepit((dot(x,z)-.93)/.06,0,1);// memudar kalau ditatap langsung
const diP=(x,z)=>lokal({x:px,z:pz,ry:bh},x,z);
const tertutup=()=>payT>.6;

// ---------- api ----------
const padam=t=>{if(!nyala)return;nyala=false;kuat=0;gelapS=0;padamN++;desis(.5,900,.1);if(t)say(t,3.5);hud()};
const nyalakan=k=>{nyala=true;kuat=k;gelapS=0;denting(440,.06,.7);hud()};
const gesek=()=>{if(!play||ad)return;if(nyala){nyala=false;kuat=0;gelapS=0;desis(.35,700,.08);hud();return say('Anda meniup lilin sendiri.',2.5)}if(kr>0)return;if(korek<1)return say('Korek habis. Ikuti kunang-kunang.',4);korek--;kr=3.4;rekam('korek',.6)||desis(.32,3800,.22);hud()};

// ---------- gangguan: angin, hujan, dan yang memegang perahu ----------
const jeda=()=>rnd(...(nk>2?[8,12]:nk>0?[10,14]:[12,16]))*(santai?1.5:1);
const mulaiAngin=()=>{if(nk>1&&Math.random()<(nk===4?.45:.33)){ang={f:'pegang',t:0,ux:ang.ux,uz:ang.uz,l:0};vx*=.2;vz*=.2;goy=1;nada('sine',62,48,1.6,.2,null,.05);desis(.8,300,.16);return}
 const a=rnd(0,6.28),h=nk>0&&Math.random()<.35?1:0;ang={f:'datang',t:santai?5:3.6,ux:Math.sin(a),uz:Math.cos(a),h};desis(ang.t+2,h?1500:420,.2,[px+ang.ux*9,pz+ang.uz*9])};
const reda=()=>{ang={f:'tenang',t:jeda(),ux:ang.ux,uz:ang.uz};awas('')};
const angin=dt=>{
 if(ang.f==='tenang'){if(aman()||nk===0&&!bawa&&dekatS(px,pz)[1]<26)return;if((ang.t-=dt)<=0)mulaiAngin();return}
 if(ang.f==='pegang'){awas('Ada yang memegang perahu');ang.t+=dt;const m=kayuh>.05;if(m){ang.l=Math.max(0,ang.l-dt*.5);if(nyala){kuat-=dt*(santai?.12:.22);if(kuat<=0){padam('Yang di bawah air tidak suka didayung. Apinya padam.');reda();return}}}else ang.l+=dt;if(Math.random()<dt*3)riak(px+rnd(-1.1,1.1),pz+rnd(-1.1,1.1),.6);if(ang.l>2.3){say(kenal.pegang?'Perahunya dilepas.':'Pelan-pelan perahunya dilepas. Di pinggir perahu ada bekas jari basah.',kenal.pegang?2.2:5);kenal.pegang=1;denting(330,.05,1);reda()}return}
 const n=ang.h?'Hujan':'Angin';awas(ang.f==='datang'?`${n} datang`:tertutup()?'Api terlindung':`${n}! Tutupi apinya`);
 if((ang.t-=dt)<=0){if(ang.f==='datang'){ang.f='tiup';ang.t=ang.h?3.6:2.1;desis(ang.t,ang.h?2600:650,ang.h?.2:.34,[px+ang.ux*9,pz+ang.uz*9])}else{kenal.angin=1;reda()}return}
 if(ang.f==='tiup'){if(!tertutup()){if(kr>0&&!nyala){kr=0;say('Koreknya padam. Tunggu reda dulu.',2.5)}kuat-=dt*(ang.h?.7:1.1)*(santai?.6:1);if(nyala&&kuat<=0)padam(ang.h?'Hujan memadamkan lilin Anda.':'Angin memadamkan lilin Anda.')}if(!ang.h){vx-=ang.ux*dt*.35;vz-=ang.uz*dt*.35}}};

// ---------- cerita ----------
const NAIK=['Perahunya turun sedikit, seperti ada yang baru duduk di bangku belakang.','“Biar saya di belakang saja,” kata sebuah suara. Bangkunya berderit.','Ada tawa kecil. Air menetes di lantai perahu.','“Antar saya. Tapi jangan menoleh.”','Perahunya turun dua kali.'];
const BISIK=[['“Kuenya basah semua, Met.”','“Rumah saya sebentar lagi. Yang gelap itu.”','“Kamu kok tidak tambah tua, Met?”'],['“Perahu ini dulu saya yang bikin.”','“Aneh. Tanganmu tidak basah, Met.”','“Lihat air itu. Yang berdiri di sana orang kampung semua.”'],['“Om, aku hitung lilinnya, ya. Satu. Dua.”','“Om, di air kok tidak ada bayangan Om?”','“Rumahku lewat bawah gapura? Bukan, sebelum itu.”'],['“Jangan menoleh.”','Sesuatu yang basah menyentuh punggung Anda, lalu pergi.','“Di tikungan ini dulu ada perahu yang terbalik.”','“Kamu ingat, tidak?”'],['“Dia belum tahu, Pak.”','“Biar Bu Ratri saja yang bilang.”','“Kasihan. Rajin sekali anak itu.”']];
const RUMAH=['<b>Dermaga Mbok Rah</b><br><br>Pelitanya menyala. Di papan bambu ada jejak kaki basah menuju pintu, padahal Slamet tidak melihat siapa pun turun.<br><br>“Matur nuwun, Met. Lama sekali saya tidak bisa pulang.”','<b>Dermaga Pak Jaya</b><br><br>“Lilin-lilin kecil di sungai ini, siapa yang menaruh?” tanya Slamet.<br><br>“Bu Ratri. Tiap malam, sejak banjir. Satu lilin untuk satu orang yang belum pulang.”','<b>Dermaga anak itu</b><br><br>Di tiang dermaga terikat seikat bunga yang sudah kering.<br><br>“Itu dari Ibu, buat Om,” kata suara kecil itu. “Kata Ibu, Om yang menolong kami duluan.”<br><br>Slamet tidak ingat pernah menolong siapa-siapa.','<b>Dermaga tanpa nama</b><br><br>Pelitanya menyala, dan di kayu dermaga terbaca sebuah nama. Orang itu membacanya keras-keras, dua kali, lalu tertawa.<br><br>“Dulu saya menoleh, jadi saya lupa. Kamu jangan sampai lupa, Slamet.”','<b>Dermaga suami istri</b><br><br>“Enam orang sudah pulang,” kata Slamet. “Selesai.”<br><br>Tidak ada yang masuk ke rumah. Air menetes pelan di papan.<br><br>“Bu Ratri menyalakan <b>tujuh</b> lilin, Met.”'];
const angkat=()=>{bawa=true;turun=1;bisT=5;bisI=0;tolT=0;goy=.8;ang={f:'tenang',t:Math.max(5,jeda()*.7),ux:1,uz:0};denting(523,.1,1.6);derit();riak(...diP(0,1.8),1);say(NAIK[nk],5);hud()};
const antar=()=>{const r=RM[nk];r.on=true;r.f.visible=r.h.visible=true;bawa=false;turun=0;nk++;korek=Math.max(korek,santai?8:6);kuat=1;nyala=true;vx=vz=0;ang={f:'tenang',t:nk>4?99:8,ux:1,uz:0};awas('');denting(294,.16,3.5);setTimeout(()=>denting(440,.12,3),260);hud();save();doc(`<div class="surat">${RUMAH[nk-1]}</div>`,[[nk>4?'Dayung ke hilir':'Dayung lagi',()=>say(nk>4?'Di hilir ada cahaya. Banyak sekali.':'Di hilir ada lilin kecil lain yang hanyut.',5)]])};

// ---------- akhir ----------
const jamT=s=>`${s/60|0} menit ${Math.round(s%60)} detik`;
const tamat=t=>{let r=null;const k='jangan_padam_4_rekor'+(santai?'_santai':'');try{localStorage.removeItem(KS);const v=localStorage.getItem(k);r=v===null?null:+v;if(r===null||padamN<r)localStorage.setItem(k,padamN)}catch{}doc(`<div class="surat">${t}</div><p>Semua diantar pulang dalam ${jamT(waktu)}. Lilin Anda padam ${padamN} kali.${r!==null?(padamN<r?' Rekor baru.':` Paling sedikit: ${r} kali.`):''}</p><p>Tamat. Ada satu akhir lain di dermaga yang sama.</p>`,[['Main lagi',()=>mulai({santai})]]);Hr&&Hr.tamat()};
const AKHIR=['Slamet naik ke dermaga. Papannya tidak berderit.<br><br>“Tujuh,” kata Bu Ratri. “Pas.”<br><br>Paginya perahu itu tertambat rapi, dengan simpul yang cuma Slamet yang bisa. Capingnya kering di bangku belakang, dan di tiang kecilnya sebatang lilin masih menyala.<br><br>Bu Ratri menungguinya sampai habis sendiri. <b>Cuma lilin itu yang boleh padam.</b>','Bu Ratri mengangguk. Ia mengambil lilin ketujuh dan menaruhnya di haluan.<br><br>“Kalau begitu, jangan padam.”<br><br>Sampai sekarang, kalau sungai naik malam-malam, orang kampung melihat satu nyala kecil berjalan melawan arus. Tidak ada yang takut. Anak-anak malah melambaikan tangan.<br><br><b>Kadang nyala itu bergoyang, seperti membalas.</b>'];
const akhir=()=>{nyala=true;kuat=1;kr=0;vx=vz=0;doc('<div class="surat">Bu Ratri duduk di ujung dermaga dengan lampu kecil. Rambutnya sudah mulai putih. Ia menghitung dengan jari. “Satu, dua, tiga, empat, lima, enam.”<br><br>Slamet melihat ke air. Ada bayangan perahu. Ada bayangan lilin. Tidak ada bayangan orang yang mendayung.<br><br>“Kamu yang paling lama pulangnya, Met,” kata Bu Ratri.</div>',[['“Saya pulang, Bu.”',()=>adegan(0)],['“Masih ada yang di hilir, Bu.”',()=>adegan(1)]])};
const adegan=k=>{ad={k,t:0};panduan.sembunyi(1);awas('');$('cap').style.opacity=0;ang={f:'tenang',t:99,ux:1,uz:0};payT=0;pay=false;nyala=true;kuat=1};

const mulai=o=>{o=o||{};santai=!!o.santai;waktu=o.waktu||0;padamN=o.padamN||0;bantuN=o.bantuN||0;nk=o.nk||0;korek=o.korek??(santai?8:6);kenal=o.kenal||{};bawa=false;turun=0;ad=null;gelapS=gelapK=0;payT=0;pay=false;$('payung').setAttribute('aria-pressed',false);kr=0;nyala=true;kuat=1;vx=vz=0;kayuh=ky=0;goy=0;hujT=0;tolC=0;
 RM.forEach((r,i)=>{r.on=i<nk;r.f.visible=r.h.visible=r.on});PL.forEach(l=>{l.on=l.f.visible=l.h.visible=false});LA.forEach(p=>{p.x=p.x0;p.z=p.z0});
 const[x,z,dx,dz]=di(nk?RM[nk-1].s+3:8);px=x;pz=z;yaw=bh=Math.atan2(-dx,-dz);pit=-.08;ang={f:'tenang',t:nk?8:5,ux:1,uz:0};$('tirai').style.opacity=0;awas('');$('ov').hidden=true;hudS='';hud();save();audio();play=true;$('c').focus({preventScroll:true});
 panduan.ulang(nk>0);if(nk){kunci();say('Arus membawa perahu Anda ke hilir.',4)}else doc('<div class="surat"><b>1952</b><br><br>Banjir besar baru surut separuh. Slamet, yang dulu diantar pulang oleh Bu Ratri, sekarang mengantar orang dengan perahu.<br><br>Malam ini ia terbangun di hulu, dengan satu lilin dan sekotak korek. Ia tidak ingat kapan ia tertidur.<br><br>Di sungai ada lilin-lilin kecil yang hanyut. <b>Setiap lilin menunggu diantar pulang.</b></div>',[['Mulai mendayung',()=>say('Di hilir ada satu nyala kecil di atas air.',6)]])};

// ---------- interaksi: cukup dekat, tidak perlu membidik ----------
const find=()=>{if(ad)return null;const q=sasaran(),d=jauh(q[0],q[1]);if(nk>4)return d<4.6?{l:'Merapat ke dermaga',f:akhir}:null;if(bawa)return d<4?(nyala?{l:'Nyalakan pelita dermaga',f:antar}:{l:'Pelita dermaga butuh api',f:()=>say((hp?'Ketuk Korek':'Tekan F')+' dulu untuk menyalakan lilin Anda.',3)}):null;return d<3.4?{l:'Angkat lilin kecil',f:angkat}:null};
const act=()=>{if(play&&near){const k=near;near=null;k.f()}};
const keys=new Set(),KEY={w:'u',arrowup:'u',s:'d',arrowdown:'d',a:'tl',d:'tr',arrowleft:'tl',arrowright:'tr',' ':'jaga'};
addEventListener('keydown',e=>{if(!play||e.ctrlKey||e.metaKey||e.altKey||(e.target!==$('c')&&e.target!==document.body&&!(e.key!==' '&&$('pad').contains(e.target))))return;const k=e.key.toLowerCase(),f={e:act,f:gesek}[k];if(KEY[k])keys.add(KEY[k]);else if(f){if(!e.repeat)f()}else return;e.preventDefault()});
addEventListener('keyup',e=>keys.delete(KEY[e.key.toLowerCase()]));addEventListener('blur',()=>keys.clear());
const cv=$('c');for(const[i,f]of[['aksi',act],['korek',gesek],['payung',()=>{pay=!pay;$('payung').setAttribute('aria-pressed',pay)}]])$(i).onclick=()=>{f();if(play)cv.focus({preventScroll:true})};
// HP: sisi kiri berjalan, sisi kanan menoleh, ketuk untuk berinteraksi
let stick=null,look=null;const toleh=(dx,dy,k)=>{if(Hr)k*=Hr.peka;yaw-=dx*k;pit=Math.max(-1.2,Math.min(1.2,pit-dy*k))};
cv.addEventListener('pointerdown',e=>{if(!play)return;if(e.pointerType==='mouse'){if(document.pointerLockElement){if(e.button===2)keys.add('jaga');else act()}else{look={id:e.pointerId,x:e.clientX,y:e.clientY};kunci()}return}e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch{}const b=cv.getBoundingClientRect(),o={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,dx:0,dy:0,t:performance.now(),far:0};if(e.clientX-b.left<b.width*.45&&!stick){stick=o;const s=$('stik').style;s.display='block';s.left=e.clientX-b.left+'px';s.top=e.clientY-b.top+'px';$('stik').firstChild.style.transform=''}else if(!look)look=o});
cv.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('pointermove',e=>{if(!play)return;if(document.pointerLockElement===cv){if(Math.abs(e.movementX)<300)toleh(e.movementX,e.movementY,.0022);return}if(stick&&e.pointerId===stick.id){let x=e.clientX-stick.x0,y=e.clientY-stick.y0;const l=Math.hypot(x,y);stick.far=Math.max(stick.far,l);if(l>56){x*=56/l;y*=56/l}stick.dx=x/56;stick.dy=y/56;$('stik').firstChild.style.transform=`translate(${x}px,${y}px)`}else if(look&&e.pointerId===look.id){toleh(e.clientX-look.x,e.clientY-look.y,.0052);look.far=Math.max(look.far||0,Math.hypot(e.clientX-look.x0,e.clientY-look.y0)||0);look.x=e.clientX;look.y=e.clientY}});
const up=e=>{if(e.pointerType==='mouse'&&e.button===2)keys.delete('jaga');for(const o of[stick,look])if(o&&o.id===e.pointerId&&o.t&&e.type==='pointerup'&&performance.now()-o.t<260&&o.far<9)act();if(stick&&stick.id===e.pointerId){stick=null;$('stik').style.display='none'}if(look&&look.id===e.pointerId)look=null};document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
$('penuh').onclick=()=>{const p=$('game').classList.toggle('penuh');$('penuh').textContent=p?'Kecilkan':'Penuh';if(p)$('game').requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){$('game').classList.remove('penuh');$('penuh').textContent='Penuh'}});
let dirty=true;new ResizeObserver(()=>dirty=true).observe($('view'));const size=()=>{const w=$('view').clientWidth,h=$('view').clientHeight;if(!w||!h)return;dirty=false;rd.setPixelRatio(Math.min(devicePixelRatio||1,hp?1.25:1.5));rd.setSize(w,h,false);rtC.setSize(Math.round(RW*Math.min(1,w/h)),Math.round(RW*Math.min(1,h/w)));cam.aspect=w/h;cam.fov=w<h?80:68;cam.updateProjectionMatrix();};

// ---------- suara, semuanya dibuat di tempat ----------
let ac,ms,bz;const audio=()=>{try{if(ac)return ac.resume();ac=new AudioContext();ms=ac.createGain();ms.gain.value=$('suara').getAttribute('aria-pressed')==='true'?1:0;ms.connect(ac.destination);bz=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate);const d=bz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),n=ac.createGain();s.buffer=bz;s.loop=true;f.frequency.value=260;n.gain.value=.045;s.connect(f).connect(n).connect(ms);s.start();n.gain.value=.05;const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=.23;lg.gain.value=.022;l.connect(lg).connect(n.gain);l.start();Hr&&Hr.suara(ac,ms)}catch{ac=null}};
const tempat=(at,vol)=>{const p=ac.createStereoPanner();if(at){const d=Math.hypot(at[0]-px,at[1]-pz)||1;p.pan.value=Math.max(-.9,Math.min(.9,((at[0]-px)*Math.cos(yaw)-(at[1]-pz)*Math.sin(yaw))/d));vol*=Math.max(.35,1-d/18)}p.connect(ms);return[p,vol]};
const rekam=(n,v,at,r)=>Hr?Hr.bunyi(n,v,at&&[at[0]-px,at[1]-pz,yaw],r):false;
const nada=(type,f0,f1,len,vol,at,serang=.02,mulaiT=0)=>{if(!ac)return;const o=ac.createOscillator(),n=ac.createGain(),t=ac.currentTime+mulaiT,[p,v]=tempat(at,vol);o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f1,t+len);n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(v,t+serang);n.gain.exponentialRampToValueAtTime(.0004,t+len);o.connect(n).connect(p);o.start(t);o.stop(t+len+.05)};
const desis=(len,fr,vol,at)=>{if(!ac)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),n=ac.createGain(),t=ac.currentTime,[p,v]=tempat(at,vol);s.buffer=bz;f.type='bandpass';f.Q.value=.9;f.frequency.setValueAtTime(fr*.7,t);f.frequency.linearRampToValueAtTime(fr*1.3,t+len*.5);f.frequency.linearRampToValueAtTime(fr*.6,t+len);n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(v,t+len*(fr>3000?.08:.45));n.gain.linearRampToValueAtTime(0,t+len);s.connect(f).connect(n).connect(p);s.start(t,Math.random()*1.5);s.stop(t+len+.05)};
const denting=(f,v,len,at)=>{nada('sine',f,f,len,v,at,.006);nada('sine',f*2.76,f*2.76,len*.4,v*.3,at,.004)};
const derit=()=>{if(rekam('derit',.4))return;nada('sawtooth',95,150,.7,.025,null,.2);nada('sawtooth',210,170,.5,.012,null,.2,.15)};
$('suara').onclick=e=>{const v=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',v);if(ms)ms.gain.value=v?(Hr?Hr.vol:1):0};
const kecipak=(at,v=.13)=>{desis(.34,rnd(700,1000),v,at);nada('sine',rnd(420,560),rnd(180,240),.11,v*.22,at,.01,.05)};
// gamelan jauh: beberapa nada pelog, makin rapat kalau ada penumpang
const PEL=[1,1.07,1.2,1.5,1.6,2,2.14],LAGU=[4,3,2,-1,3,2,0,-1,2,3,5,4,3,-1,2,-1,0,2,1,0,-1,-1];
let jkT=0,kdT=2,buT=12,lgT=3,lgI=0;const latar=dt=>{if(!ac)return;
 if((jkT-=dt)<0){jkT=rnd(.5,1.5);for(let i=0;i<3;i++)nada('sine',4300,4250,.05,.008,[px+rnd(-9,9),pz+rnd(-9,9)],.01,i*.075)}
 if((kdT-=dt)<0){kdT=rnd(.7,3);if(ang.f!=='pegang'){const a=[px+rnd(-14,14),pz+rnd(-14,14)],f=rnd(120,200);for(let i=0;i<4;i++)nada('sawtooth',f,f*.9,.06,.018,a,.01,i*.09)}}
 if((buT-=dt)<0){buT=rnd(18,34);const a=[px+rnd(-20,20),pz+rnd(-20,20)];nada('sine',390,370,.35,.045,a,.08);nada('sine',345,320,.8,.045,a,.1,.5)}
 if((lgT-=dt)<0){lgT=nk>4?.8:bawa?1.05:1.5;const n=LAGU[lgI++%LAGU.length];if(n>=0&&ang.f!=='pegang'&&nyala){const f=196*PEL[n],b=bawa&&!ad?diP(0,1.6):null;nada('sine',f,f,2.4,.032,b,.01);nada('sine',f*2.72,f*2.72,.6,.007,b,.005);if(lgI%8===1)nada('sine',98,97,4,.05,null,.05)}}};

// ---------- panduan: tugas sekarang, arah, dan tombol yang harus ditekan ----------
const tujuan=()=>{const t=tujuanL(),q=t[2];if(q){const d=jauh(q[0],q[1]),s=dekatS(px,pz)[1],e=q[2]??s;if(d>13&&Math.abs(e-s)>9){const p=di(s+Math.sign(e-s)*9);t[2]=[p[0],p[1]];t[3]=Math.abs(e-s)}}return t};
const tujuanL=()=>{const q=sasaran();
 if(ang.f==='pegang')return['Berhenti mendayung',['Lepas [W] dan diam sampai perahu dilepas','Lepas layar dan diam sampai perahu dilepas'],null];
 if(ang.f==='datang'||ang.f==='tiup')return['Tutupi api dengan caping',['Tahan [Spasi] sampai reda','Ketuk Caping, lalu tunggu reda'],null];
 if(!nyala)return kr>0?['Lindungi koreknya','Tunggu sampai lilin menyala',null]:['Nyalakan lilin Anda',korek>0?['Tekan [F]','Ketuk Korek']:'Korek habis. Tunggu sebentar',null];
 if(nk>4)return jauh(q[0],q[1])<4.6?['Merapat ke dermaga','Tekan [E]',q]:['Dayung ke cahaya di hilir',['Tahan [W], arahkan pandangan ke tujuan','Geser sisi kiri layar ke atas untuk mendayung'],q];
 if(bawa){const n=PN[nk].n;return jauh(q[0],q[1])<4?['Nyalakan pelita dermaga','Tekan [E]',q]:[`Antar ${n} pulang`,nk===3?'Cari dermaga yang gelap. Jangan menoleh ke belakang':'Cari dermaga yang pelitanya masih gelap',q]}
 return jauh(q[0],q[1])<3.4?['Angkat lilin kecil itu','Tekan [E]',q]:['Cari lilin kecil yang hanyut',['Tahan [W], perahu mengikuti arah pandangan','Geser sisi kiri layar ke atas untuk mendayung'],q]};
const darurat=()=>{if(ad)return'';
 if(ang.f==='pegang')return kayuh>.05?['Lepas [W]. Jangan mendayung dulu','Lepas layar. Jangan mendayung dulu']:'Bagus. Diam sebentar lagi';
 if(ang.f==='datang'||ang.f==='tiup'){const h=ang.h?'Hujan':'Angin';if(!nyala&&kr<=0)return`${h} belum reda. Nyalakan korek sesudahnya`;return tertutup()?['Bagus. Tahan [Spasi] sampai reda','Bagus. Tunggu sampai reda']:[`${h} datang. Tahan [Spasi] untuk menutup api`,`${h} datang. Ketuk Caping`]}
 if(hp&&pay)return'Sudah reda. Ketuk Caping lagi untuk mendayung';if(!hp&&keys.has('jaga')&&keys.has('u'))return'Sudah reda. Lepas [Spasi] untuk mendayung';
 if(!nyala&&kr<=0&&korek>0)return['Gelap. Tekan [F] untuk menyalakan lilin','Gelap. Ketuk Korek untuk menyalakan lilin'];
 if(nk===3&&bawa&&tolT>.12)return'Jangan menoleh! Lihat ke depan';
 if(near)return near.f===akhir?'Tekan [E] untuk merapat':near.f===angkat?'Tekan [E] untuk mengangkat lilin kecil':near.f===antar?'Tekan [E] untuk menyalakan pelita dermaga':'';return''};
const panduan=Pandu({hp,doc,main:()=>play,yaw:()=>yaw,walk:()=>walk,posisi:()=>[px,pz],terkunci:()=>document.pointerLockElement===cv||!!look,tujuan,darurat,satuan:'meter',per:1,pintas:{aksi:'E',korek:'F',payung:'Spasi'},
 MAJU:['Tahan [W] untuk mendayung. Perahu mengikuti arah pandangan','Tahan sisi kiri layar dan geser ke atas untuk mendayung'],
 ATURAN:'Angkat lilin kecil yang hanyut, lalu antar ke dermaga yang masih gelap. Waktu angin atau hujan datang, tutup api dengan caping. Kalau perahu dipegang, berhenti mendayung.',
 LANJUT:[],
 KENDALI:[['W','mendayung'],['Tetikus','menoleh, perahu ikut'],['E','angkat lilin, nyalakan pelita'],['Spasi','tahan: tutup api'],['F','korek, atau tiup lilin'],['A D','membelokkan perahu'],['S','mundur'],['H','bantuan'],['Esc','melepas tetikus']],
 KENDALIHP:[['Sisi kiri layar','geser ke atas untuk mendayung'],['Sisi kanan layar','geser untuk menoleh'],['Tombol kuning','angkat lilin, nyalakan pelita'],['Caping','ketuk untuk menutup dan membuka'],['Korek','menyalakan lilin']]});

// ---------- langkah permainan ----------
const gerakP=dt=>{const n=Math.hypot(vx,vz);let x=px+vx*dt,z=pz+vz*dt,kena=0;
 for(let i=0;i<2;i++)dekat(x,z,c=>{const u=x-c[0],v=z-c[1],d=Math.hypot(u,v)||.001,r=c[2]+.7;if(d<r){x=c[0]+u/d*r;z=c[1]+v/d*r;const q=(vx*u+vz*v)/d;if(q<0){vx-=q*u/d*1.2;vz-=q*v/d*1.2;kena=Math.max(kena,-q)}}});
 const t=tepi(x,z)+.95;if(t>0){const e=.5;let gx=dJalan(x+e,z)-dJalan(x-e,z),gz=dJalan(x,z+e)-dJalan(x,z-e);const l=Math.hypot(gx,gz)||1;gx/=l;gz/=l;const m=Math.min(t,.25+n*dt*2);x-=gx*m;z-=gz*m;const q=vx*gx+vz*gz;if(q>0){vx-=gx*q*1.1;vz-=gz*q*1.1;kena=Math.max(kena,q)}}
 const[s,u]=dekatS(x,z);if(u<=.6||u>=PJ-.3){const p=di(u),a=(x-p[0])*p[2]+(z-p[1])*p[3];if(u<1&&a<0||u>1&&a>1.2){const m=u<1?a:a-1.2;x-=p[2]*m;z-=p[3]*m;const q=vx*p[2]+vz*p[3];if(q*m>0){vx-=p[2]*q;vz-=p[3]*q}}}
 px=x;pz=z;if(kena>.55&&benT<=0){benT=1;goy=Math.min(1,kena*.6);nada('triangle',120,70,.22,.2,null,.005);riak(...diP(0,-1.6),.8)}};
const step=dt=>{T+=dt;if(capT>0&&(capT-=dt)<=0)$('cap').style.opacity=0;latar(dt);for(const r of uAir.uR.value)r.z+=dt;goy=Math.max(0,goy-dt*.7);benT-=dt;
 if(ad){ad.t+=dt;near=null;$('titik').className='';$('titik').textContent='';$('aksi').disabled=true;const k=ad.k,p=di(PJ+(k?0:0)),m=k?-Math.max(0,ad.t-3)*.75:.9,tx=EX+EDX*(k?m:1.1),tz=EZ+EDZ*(k?m:1.1);px=ease(px,tx,dt*.7);pz=ease(pz,tz,dt*.7);const t=Math.atan2(px-RB.x,pz-RB.z);yaw+=putarS(t-yaw)*Math.min(1,dt*1.4);bh+=putarS(t-bh)*Math.min(1,dt*1.1);pit=ease(pit,.05,dt);payT=ease(payT,0,dt*6);kayuh=0;PL.forEach((l,i)=>{if(!l.on&&ad.t>2+[4,3,5,2,6,1,7,0].indexOf(i)*.75){l.on=l.f.visible=l.h.visible=true;denting(294*PEL[i%7],.09,2.6)}});if(ad.t>11){ad=null;tamat(AKHIR[k])}return}
 waktu+=dt;
 // caping: menutup api, tangan tidak bisa mendayung
 const mau=pay||keys.has('jaga');payT=ease(payT,mau?1:0,dt*9);$('payung').style.setProperty('--p','0%');
 let f=(keys.has('u')?1:0)-(keys.has('d')?1:0),b=(keys.has('tr')?1:0)-(keys.has('tl')?1:0);if(stick){f-=stick.dy;b+=Math.abs(stick.dx)>.35?stick.dx*.8:0}f=jepit(f,-1,1);b=jepit(b,-1,1);if(Math.abs(f)<.15)f=0;if(mau)f=0;
 if(b){yaw-=b*dt*1.05;bh-=b*dt*1.05}
 kayuh=ease(kayuh,Math.abs(f),dt*7);if(!f&&kayuh<.04)kayuh=0;
 // perahu berbelok ke arah pandangan selagi mendayung
 if(f>0)bh+=jepit(putarS(yaw-bh)*1.6,-.85,.85)*dt*f;
 const fx=-Math.sin(bh),fz=-Math.cos(bh),peg=ang.f==='pegang';if(f){ky+=dt/1.35;if(ky>=1)ky-=1;const a=ky<.55?1.55:.5;const g=(f>0?1.12:-.6)*Math.abs(f)*a*(bawa?nk===4?.86:.93:1)*(peg?.12:1);vx+=fx*g*dt;vz+=fz*g*dt;if(arT>ky){const q=diP(.62,-.75);kecipak(q);riak(...q,.9)}arT=ky;walk+=dt*2.6*Math.abs(f)}
 else ky=ease(ky,.8,dt*3);
 {const v=vx*fx+vz*fz,sx=vx-fx*v,sz=vz-fz*v,a=Math.exp(-dt*(peg?3:.42)),c=Math.exp(-dt*1.9);vx=fx*v*a+sx*c;vz=fz*v*a+sz*c}
 // arus pelan ke hilir, berhenti di dekat tujuan
 const q=sasaran(),[,sP]=dekatS(px,pz),dT=jauh(q[0],q[1]);if(!peg&&dT>6&&sP<q[2]){const c=di(sP);vx+=c[2]*dt*.1;vz+=c[3]*dt*.1}else if(dT<4&&!f){vx*=1-dt*1.2;vz*=1-dt*1.2}gerakP(dt);
 if((hujT-=dt)<0){hujT=.5;const v=Math.hypot(vx,vz);if(v>.5)riak(...diP(0,-2.3),Math.min(.7,v*.25))}
 if(kr>0){const a=kr;kr-=dt;if(a>2.8&&kr<=2.8&&!nyala){nyalakan(.6);kr=.6}if(kr<=0)hud()}
 if(nyala&&ang.f!=='tiup'&&ang.f!=='pegang')kuat=Math.min(1,kuat+dt*.5);
 // tidak pernah mentok di gelap
 if(!nyala&&kr<=0){gelapS+=dt;if(gelapS>(korek<1?7:santai?14:24)){bantuN++;nyalakan(.7);say(bawa?'Nyala kecil di haluan condong sendiri, dan lilin Anda menyala lagi.':'Selembar daun dengan nyala kecil menyentuh perahu. Lilin Anda menyala lagi, bukan karena Anda.',5)}}
 if(bawa){if((bisT-=dt)<0&&ang.f==='tenang'&&capT<=0){bisT=rnd(6.5,9);const a=BISIK[nk];if(bisI<a.length){say(a[bisI++],4);desis(.7,1300,.05,diP(0,1.6))}}
  const m=Math.abs(putarS(yaw-bh));tolC-=dt;if(nk===3&&m>1.95&&tolC<0){if((tolT+=dt)>.75){tolT=0;tolC=6;if(nyala)padam('Anda menoleh. Bangku belakang kosong dan basah, dan lilinnya padam.')}}else tolT=0}
 if(!kenal.pant&&PANT.some(p=>p.ada>.5&&jauh(p.x,p.z)<16&&dot(p.x,p.z)>.75)){kenal.pant=1;if(capT<=0||!bawa)say('Di air ada bayangan orang berdiri. Di atasnya tidak ada siapa-siapa.',5)}
 if(nk>4&&!kenal.laut&&sP>LAUTAN-16){kenal.laut=1;say('Sungai penuh lilin. Malam ini satu kampung ikut menyalakan.',6)}
 if(!kenal.jb&&Math.abs(sP-JB)<5){kenal.jb=1;for(let i=0;i<5;i++)nada('triangle',150,110,.12,.13,[px+(i-2)*1.6,pz],.005,i*.5);if(capT<=0)say('Ada langkah kaki di atas jembatan. Berhenti tepat di atas Anda.',4.5)}
 gelapK=ease(gelapK,nyala||kr>0?0:1,dt*(nyala?4:.9));if(!kenal.kunang&&!ad&&!nyala&&gelapK>.6&&capT<=0){kenal.kunang=1;say('Di gelap, kunang-kunang berkumpul. Mereka terbang ke arah tujuan Anda.',5)}angin(dt);
 near=find();$('aksi').disabled=!near;const t=near?near.l:'Tidak ada apa-apa';if($('aksi').textContent!==t){$('aksi').textContent=t;$('titik').innerHTML='';$('titik').className=''}panduan.step(dt)};

// ---------- gambar ----------
const vW=new V3(),_m=new THREE.Matrix4();let fr=0,lautD=1e9;
const draw=dt=>{const g=calm?0:1,tw=ang.f==='datang'?.35:ang.f==='tiup'?1:0,wx=ang.ux,wz=ang.uz;turunD=ease(turunD,turun,dt*1.5);
 const gb=g*(Math.sin(T*1.1)*.018+Math.sin(T*2.3)*.007),rl=g*(Math.sin(T*.9)*.016+Math.sin(T*7)*.09*goy+Math.sin(ky*6.28)*.018*kayuh),ny=g*(Math.sin(T*.73+1)*.01)+turunD*.018;
 kp.position.set(px,gb-turunD*.035,pz);kp.rotation.set(ny,bh,rl,'YXZ');
 const o=diP(0,.35),ey=1.16+gb;cam.position.set(o[0],ey,o[1]);cam.rotation.set(pit+ny*.4,yaw,rl*.45);langit.position.set(px,0,pz);
 uT.value=g*T+(1-g)*4;uA.value=.03*g;uW.value.x=ease(uW.value.x,-wx*tw*.42*g,dt*2.5);uW.value.y=ease(uW.value.y,-wz*tw*.42*g,dt*2.5);uAir.uWd.value=ease(uAir.uWd.value,ang.h?tw*.3:tw,dt*1.6);uAir.uH.value=ease(uAir.uH.value,ang.h&&/datang|tiup/.test(ang.f)?(ang.f==='tiup'?1:.4):0,dt*1.5);
 // api
 const sisi=Math.cos(bh)*wx-Math.sin(bh)*wz;miring=ease(miring,tw*(tertutup()?.2:1)*(Math.abs(sisi)<.25?.35:sisi)*1.1,dt*6);const kd=g*(Math.sin(T*9.7)*.05+Math.sin(T*23.1)*.035+Math.sin(T*3.1)*.04)*(1+tw*2),ku=Math.max(.25,kuat);
 fl.visible=halo.visible=nyala;fl.scale.set(.062*(.7+ku*.3),.13*ku*(1+kd),1);fl.material.rotation=miring+kd*.3;halo.material.opacity=.4*ku*(1+kd);lilM.color.setScalar(nyala?.6+ku*.4:.12);
 // caping berpindah dari pangkuan ke sisi angin
 const p=payT,lx=-(wx*Math.cos(bh)-wz*Math.sin(bh)),lz=-(wx*Math.sin(bh)+wz*Math.cos(bh));cp.visible=p>.03;cp.position.set(.3+(lx*.1-.3)*p,.36+(FL.y+.12-.36)*p,-.1+(FL.z-.15+.1)*p);cp.rotation.set(-.95*p,0,-lx*.4*p,'YXZ');lgn.visible=p>.03;lgn.position.set(.42+lx*.1*p,.3+.44*p,-.72);tanganD.forEach(o=>o.visible=p<.4);
 // dayung
 const kk=ky*6.28,ay=kayuh;dy.position.set(.66+.05*p,.5+(.13*Math.max(0,-Math.sin(kk))*ay)+.04*(1-ay),-.5-Math.cos(kk)*.1*ay);dy.rotation.set(-Math.cos(kk)*.62*ay+.55*(1-ay),0,.2+.35*(1-ay));
 km.visible=kr>0;if(kr>0){km.position.x=ease(km.position.x,.02,dt*7);const k=kr>3.2?1.7:Math.min(1,kr*.8+.25);kmF.scale.set(.025*k,.05*k*(1+kd),1);kmH.material.opacity=.4*k}else km.position.x=-.12;
 const I=nyala?1.7*ku:kr>0?.8:0;li.intensity=ease(li.intensity,I*(1+kd),dt*14);{const q=diP(g*Math.sin(T*7.3)*.01,FL.z);li.position.set(q[0],FL.y+.12+g*Math.sin(T*8.9)*.008,q[1])}
 // lilin kecil: di air, atau di haluan
 const n=PN[nk];lk.visible=!!n&&!ad;let lx0=0;if(n){if(bawa){const q=diP(-.27,-.97);lk.position.set(q[0],kp.position.y+.34,q[1])}else lk.position.set(n.x,.0+g*Math.sin(T*1.3)*.012,n.z);lk.rotation.y=T*.1*(bawa?0:g);const v=1+g*(Math.sin(T*8.3)*.06+Math.sin(T*21)*.04)*(1+tw*2);lkF.scale.set(.062,.13*v,1);lkF.material.rotation=tw*.4*sisi;const d=jauh(lk.position.x,lk.position.z),s=1.3+Math.min(3,d*.07);lkH.scale.set(s,s,1);lkH.material.opacity=.5*v;lx0=1.05*v}
 lPen.position.set(lk.position.x,lk.position.y+.42,lk.position.z);lPen.intensity=lk.visible?lx0:0;
 // pelita dermaga: satu lampu berpindah ke pelita terdekat
 {let e=null,d=ad||nk>4&&jauh(RB.x,RB.z)<34?1e9:34;if(d<1e9)for(const r of RM)if(r.on){const q=jauh(r.dx,r.dz);if(q<d){d=q;e=r.g.position}}if(!e&&(ad||nk>4))e=RAT.l.g.position;const I=ad?1+PL.filter(l=>l.on).length*.3:e?1.9:0;if(e&&lDer.userData.x!==e.x&&lDer.intensity>.08)lDer.intensity=ease(lDer.intensity,0,dt*8);else{if(e){lDer.position.set(e.x,e.y+.12,e.z);lDer.userData.x=e.x}lDer.intensity=ease(lDer.intensity,I*(1+g*Math.sin(T*7)*.05),dt*2.5)}lDer.distance=ad?26:17}
 RAT.l.f.visible=RAT.l.h.visible=nk>4||!play&&!$('ov').hidden;for(const r of[...RM,...PL,RAT.l])if(r.f.visible){r.f.scale.y=.28*(1+g*Math.sin(T*9+r.g.position.x)*.09);const s=2.4+Math.min(4,jauh(r.g.position.x,r.g.position.z)*.07);r.h.scale.set(s,s,1)}
 RM.forEach(r=>{r.jt=ease(r.jt||0,r.on?1:0,dt*1.5);r.jm.color.setRGB(.012+r.jt*.75,.013+r.jt*.4,.02+r.jt*.1)});
 hemi.intensity=.42+gelapK*.35;bulan.intensity=.8+gelapK*.3;
 // lautan lilin, menyingkir kalau perahu lewat
 {const P=laF.geometry.attributes.position,C=laF.geometry.attributes.color,Q=laH.geometry.attributes.position,D=laH.geometry.attributes.color,s=nk>4||!play?1:0;lautK=ease(lautK,s,dt*.7);const ada=lautK>.01;laF.visible=laH.visible=ada;laD.visible=laL.visible=ada;const L=[];if(ada){LA.forEach((a,i)=>{const u=a.x-px,v=a.z-pz,c=Math.cos(bh),q=Math.sin(bh),X=u*c-v*q,Z=u*q+v*c,k=Math.hypot(X/.95,Z/2.75);if(k<1&&play){const m=(1-k)*1.6*dt*4,w=X<0?-1:1;a.x+=w*c*m;a.z-=w*q*m}else{a.x+=(a.x0-a.x)*dt*.05;a.z+=(a.z0-a.z)*dt*.05}
  const y=g*Math.sin(T*1.2+a.f)*.012,b=(.86+g*(Math.sin(T*8+a.f*3)*.09+Math.sin(T*19+a.f)*.05))*lautK;_m.makeRotationY(a.f+g*Math.sin(T*.2+a.f)*.4).setPosition(a.x,y,a.z);laD.setMatrixAt(i,_m);laL.setMatrixAt(i,_m);P.setXYZ(i,a.x,y+.165,a.z);C.setXYZ(i,b,b,b);Q.setXYZ(i,a.x,y+.17,a.z);D.setXYZ(i,b*.5,b*.5,b*.5);L.push([Math.hypot(u,v),a])});for(const k of[P,C,Q,D])k.needsUpdate=true;laD.instanceMatrix.needsUpdate=laL.instanceMatrix.needsUpdate=true}
  L.sort((a,b)=>a[0]-b[0]);dekatL=L;lLaut.forEach((l,j)=>{let x=0,z=0,w=0;if(L.length)for(let i=j*7;i<j*7+7;i++){const a=L[i];if(!a)break;const q=1/(1+a[0]);x+=a[1].x*q;z+=a[1].z*q;w+=q}if(w){const d=Math.hypot(x/w-px,z/w-pz);l.position.set(ease(l.position.x,x/w,dt*3),.75,ease(l.position.z,z/w,dt*3));l.intensity=ease(l.intensity,d<30?1.5*lautK:0,dt*2)}else l.intensity=ease(l.intensity,0,dt*3)})}
 // kilau api di muka air
 {const U=uAir.uL.value,S=(i,p,w)=>U[i].set(p.x,p.y,p.z,w);S(0,li.position,li.intensity*.62);S(1,lPen.position,lPen.intensity*.7);S(2,lDer.position,lDer.intensity*.7);for(let i=0;i<3;i++){const a=dekatL[i+(i?i*2:0)];a?U[3+i].set(a[1].x,.3,a[1].z,.75*lautK):U[3+i].w=0}}
 kabutS.forEach((k,i)=>{k.position.x=k.userData.x+g*Math.sin(T*.08+i)*2;const d=jauh(k.position.x,k.position.z);k.material.opacity=k.userData.o*1.25*jepit((d-6)/8,0,1)*jepit((52-d)/14,0,1)});
 // bayangan orang, hanya di pantulan
 for(const a of PANT){const d=jauh(a.x,a.z),v=a.i>=0?a.i===nk||a.i<nk&&d>14:1;a.ada=ease(a.ada||0,v?jepit((30-d)/10,0,1)*jepit((d-3)/4,0,1):0,dt*1.4);a.m.visible=a.ada>.02&&!ad;a.m.rotation.y=Math.atan2(px-a.x,pz-a.z);a.m.material.opacity=a.ada*.95*samar(a.x,a.z)}
 {const q=diP(0,1.35),m=Math.abs(putarS(yaw-bh));duduk.visible=turunD>.3&&m>.9&&!ad;duduk.position.set(q[0],-.02,q[1]);duduk.rotation.y=yaw;duduk.scale.setScalar(.78);duduk.material.opacity=.62*jepit((m-.9)/.5,0,1)*(1-.8*jepit((m-1.5)/.8,0,1))}
 {RAT.m.visible=nk>4;RAT.m.rotation.y=Math.atan2(px-RAT.x,pz-RAT.z);RAT.m.material.opacity=.93*jepit((46-jauh(RAT.x,RAT.z))/20,0,1)}
 // kunang-kunang: selalu ada di tepi sungai, paling ramai di terowongan bambu dan di beringin; KP yang pertama menunjuk jalan waktu api padam
 {const P=kun.geometry.attributes.position,C=kun.geometry.attributes.color,s=sDi(px,pz),ram=Math.max(antaraS(s,BAMBU,12),antaraS(s,[BERINGIN-14,BERINGIN+14],10)),r=(1.35+.35*ram-.7*lautK)*(1-.45*uAir.uH.value),G=ad?0:jepit((gelapK-.2)/.5,0,1),st=G?sasaran()[2]:0,ar=st<s?-1:1,jr=G?jepit(Math.abs(st-s),3,14):0;
  for(let i=0;i<KN;i++){const a=kunA[i],k=.5+.5*Math.sin(T*(1.6+i%5*.3)+a[3]*3);let x,y,z,v;
   if(G&&i<KP){const u=(i/KP*jr+T*.9)%jr,q=di(jepit(s+ar*(u+1.5),0,PJ));x=q[0]+Math.sin(T*.9+a[3])*.45;z=q[1]+Math.cos(T*.8+a[3]*2)*.45;y=.75+.35*Math.sin(T*.7+a[3]*4);v=G*(.9+.7*k)*jepit((jr-u)/2,0,1)*jepit(u+.3,0,1)}
   else{x=Math.round((px-a[0])/44)*44+a[0]+Math.sin(T*.4+a[3])*1.1;z=Math.round((pz-a[2])/44)*44+a[2]+Math.cos(T*.35+a[3])*1.1;y=.3+a[1]*.75;v=(i%2?ram:1)*r*k*jepit((jauh(x,z)-1.5)/2.5,0,1)*jepit((24-jauh(x,z))/6,0,1)}
   P.setXYZ(i,x,y,z);C.setXYZ(i,.8*v,v,.2*v)}P.needsUpdate=C.needsUpdate=true}
 {const h=uAir.uH.value;hujan.o.visible=h>.03&&!!g;hujan.o.material.opacity=h*.34;if(hujan.o.visible){const P=hujan.o.geometry.attributes.position;hujan.a.forEach((a,i)=>{a[1]-=dt*11;if(a[1]<0)a[1]+=8;const x=px+a[0]+wx*a[1]*.12,z=pz+a[2]+wz*a[1]*.12;P.setXYZ(i*2,x,a[1],z);P.setXYZ(i*2+1,x+wx*.05,a[1]+.4,z+wz*.05)});P.needsUpdate=true}}
 if(fr%20===0)byg.forEach(f=>f(px,pz));if(fr%(hp?3:2)===0)rd.shadowMap.needsUpdate=true;if(!hp||fr%2===0)cermin();fr++;rd.render(sc,cam)};
let turunD=0,lautK=0,dekatL=[];
const DIAM=location.hash==='#uji-diam';let last=0;const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;if(dirty)size();if(play)step(dt);else{T+=dt;for(const r of uAir.uR.value)r.z+=dt}if(!DIAM&&cv.getBoundingClientRect().bottom>0)draw(dt);requestAnimationFrame(loop)};

// layar judul: perahu di antara lilin yang hanyut
const judul=()=>{const p=di(PJ-34);px=p[0];pz=p[1];yaw=bh=Math.atan2(-p[2],-p[3]);pit=-.04;lautK=1};judul();$('muat').textContent='';$('mulai').disabled=$('santai').disabled=false;$('mulai').onclick=()=>mulai();$('santai').onclick=()=>mulai({santai:true});
try{const s=JSON.parse(localStorage.getItem(KS));if(s&&s.nk>0&&s.nk<6){$('lanjut').hidden=false;$('lanjut').onclick=()=>mulai(s)}}catch{}
if(location.hash.startsWith('#uji'))window.U={panduan,tujuan,darurat,sasaran,di,samping,lebar,PJ,PN,RM,RB,DB,PANT,LA,BR,tepi,tanah,pohon,kelapa,judul,cam,sc,rd,air,step,draw,act,find,mulai,gesek,angkat,antar,akhir,riak,keys,ang:()=>ang,setAng:o=>ang=o,info:()=>rd.info.render,s:()=>({px,pz,yaw,pit,bh,v:Math.hypot(vx,vz),s:dekatS(px,pz)[1],nk,bawa,korek,nyala,kuat,payT,padamN,bantuN,waktu,play,ad:!!ad,near:near&&near.l,cap:$('cap').textContent,awas:$('awas').textContent}),set:o=>{if('px'in o)px=o.px;if('pz'in o)pz=o.pz;if('yaw'in o)yaw=o.yaw;if('bh'in o)bh=o.bh;if('pit'in o)pit=o.pit;if('nk'in o)nk=o.nk;if('bawa'in o){bawa=o.bawa;turun=bawa?1:0;turunD=turun}if('korek'in o)korek=o.korek;if('nyala'in o)nyala=o.nyala;if('kuat'in o)kuat=o.kuat;if('payT'in o)payT=o.payT;if('lautK'in o)lautK=o.lautK},ke:(x,z)=>{yaw=Math.atan2(px-x,pz-z)}};
Hr&&Hr.siap({main:()=>play,doc,rd});
requestAnimationFrame(loop);
}
