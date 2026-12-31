import*as T from'three';import{buatDapur,JALUR}from'./dapur.js';import{Tim,TIM}from'./tim.js';import{siapTikus}from'./tikus.js';import{Otak,RASA}from'./otak.js';import{misi1}from'./misi1.js';import{misi2}from'./misi2.js';import{misi3}from'./misi3.js';import{misi4}from'./misi4.js';import{misi5}from'./misi5.js';import{misi6}from'./misi6.js';import{misi7}from'./misi7.js';import{misi8}from'./misi8.js';import{misi9}from'./misi9.js';import{senapanAngin}from'./senapan.js';import*as B from'./suara.js';
const $=i=>document.getElementById(i),q=new URLSearchParams(location.search),V=(...a)=>new T.Vector3(...a),jepit=(x,a,b)=>Math.min(b,Math.max(a,x));
const SET={jalan:RASA.jalan,lari:RASA.lari,tinggi:1.2,zoom:6,peka:1,pompa:1.35,bawa:TIM.bawa};
const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;document.body.prepend(R.domElement);
T.DefaultLoadingManager.onError=()=>window.__muatUlang?.();let tajam=1;const cam=new T.PerspectiveCamera(55,1,.05,600),ukur=()=>{R.setPixelRatio(Math.min(devicePixelRatio,1.5)*tajam);R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',ukur);ukur();
const D=await buatDapur(R),{S}=D,buat=siapTikus(D.tikus),MATA=V(0,D.tinggi+1.15,1.2);cam.rotation.order='YXZ';cam.position.copy(MATA);S.add(cam);
const sn=senapanAngin(D.popor);sn.rotation.y=Math.PI/2;const tangan=new T.Group();tangan.add(sn);tangan.position.set(.15,-.16,-.42);sn.traverse(o=>{o.castShadow=false});cam.add(tangan);
const g={st:'awal',t:0,yaw:0,pitch:-.13,zoom:false,z:0,isi:0,kick:0,L:[],n:0,usir:0,tembak:0,kena:0,bawang:100,peluru:null,induk:null,tim:new Tim()};
const serpih=[];const gs=new T.SphereGeometry(.05,5,4);
function semburan(p,w,n,k=1){const m=new T.MeshStandardMaterial({color:w,roughness:1,transparent:true});for(let i=0;i<n;i++){const o=new T.Mesh(gs,m);o.position.copy(p);o.scale.setScalar((.5+Math.random())*k);serpih.push({o,v:V((Math.random()-.5)*5,Math.random()*4.5,(Math.random()-.5)*5),t:0});S.add(o)}}
let tP;function pesan(s,l=2){$('pesan').textContent=s;$('pesan').style.opacity=1;clearTimeout(tP);tP=setTimeout(()=>$('pesan').style.opacity=0,l*1000)}
const pan=p=>{const d=p.clone().sub(MATA);return jepit(Math.sin(Math.atan2(d.x,-d.z)+g.yaw),-1,1)};
TIM.perintah=q.has('perintah');
let M; // misi yang sedang dipasang
function perintah(i){if(g.st==='main')M.perintah(i)}
function ulang(){for(const r of g.L)S.remove(r.m.akar);Object.assign(g,{t:0,L:[],usir:0,tembak:0,kena:0,isi:0,peluru:null,yaw:0,pitch:-.13});M.mulai()}
const ray=new T.Raycaster();
function bidik(){cam.updateMatrixWorld();ray.setFromCamera({x:0,y:0},cam);let h=null;for(const r of g.L){if(r.o.st==='pergi')continue;for(const[c,j]of r.m.bola()){const p=ray.ray.intersectSphere(new T.Sphere(c,j),V());if(p){const d=p.distanceTo(ray.ray.origin);if(!h||d<h.d)h={d,p,r}}}}
 for(const o of M.orang())for(const[c,j]of o.bola()){const p=ray.ray.intersectSphere(new T.Sphere(c,j),V());if(p){const d=p.distanceTo(ray.ray.origin);if(!h||d<h.d)h={d,p,teman:true}}}
 const diam=ray.intersectObjects(S.children.filter(o=>o!==cam&&!o.isPoints&&!o.userData.regu&&!g.L.some(r=>r.m.akar===o)&&g.induk?.m.akar!==o),true).find(x=>x.distance>1.5);if(diam&&(!h||diam.distance<h.d))h={d:diam.distance,p:diam.point};return h}
function tembak(){if(g.st!=='main'||g.isi>0||g.peluru)return;g.tembak++;g.isi=SET.pompa;g.kick=1;B.tembak();B.pompa();const h=bidik();if(!h)return;
 if(h.r){g.kena++;if(M.kameraPeluru()&&h.d>20&&!matchMedia('(prefers-reduced-motion:reduce)').matches){g.peluru={a:cam.position.clone(),b:h.p,t:0,h};g.zoom=false;return}M.kena(h)}
 else if(h.teman){B.buk(h.d,pan(h.p));pesan('Itu orang kita!',1.8);M.teman?.()}
 else{B.ubin(h.d,pan(h.p));semburan(h.p,0xb8a890,7,.8);M.meleset(h)}}
function maju(dt){g.t+=dt;M.maju(dt)}
// misi tersambung: yang terbuka disimpan di peramban
const AKHIR=9,terbuka=()=>{try{return jepit(+localStorage.getItem('ts-misi')||1,1,AKHIR)}catch{return 1}};
let lanjut=0,susulan=[]; // nomor misi berikutnya sesudah menang; adegan penutup misi
function selesai(m){g.st='selesai';g.zoom=false;B.akhir(m);document.exitPointerLock?.();const[j,i]=M.akhir(m);if(m)try{localStorage.setItem('ts-misi',Math.max(+localStorage.getItem('ts-misi')||1,M.n+1))}catch{}lanjut=m&&M.n<AKHIR?M.n+1:0;susulan=m&&M.sesudah?[...M.sesudah]:[];
 $('judul').textContent=j;$('isi').textContent=i;$('mulai').textContent=susulan.length?'Klik untuk lanjut':lanjut?`Klik untuk lanjut ke misi ${lanjut}`:'Klik untuk main lagi';tombol();$('layar').hidden=false}
function kamera(dt){g.z+=((g.zoom?1:0)-g.z)*Math.min(1,dt*13);g.kick*=Math.max(0,1-dt*7);g.isi=Math.max(0,g.isi-dt);const P=g.peluru;
 if(P){P.t+=dt/1.15;const u=Math.min(1,P.t),e=u*u*(2.2-1.2*u),a=P.b.clone().sub(P.a),n=a.clone().normalize();cam.position.copy(P.a).addScaledVector(a,Math.min(e,1)).addScaledVector(n,-3.2-2*u).add(V(.7,.8,0));cam.lookAt(P.b);cam.fov=48;cam.updateProjectionMatrix();pel.visible=u<1;pel.position.copy(P.a).addScaledVector(a,Math.min(1,e));tangan.visible=false;$('hud').style.opacity=.0;if(u>=1&&!P.ok){P.ok=true;M.kena(P.h)}if(P.t>1.9){g.peluru=null;$('hud').style.opacity=1}}
 else{pel.visible=false;cam.position.copy(MATA);const j=performance.now()/1000,s=g.z>.5?.0011:.0006;cam.rotation.set(g.pitch+Math.sin(j*1.3)*s+g.kick*.012,g.yaw+Math.sin(j*.9+1)*s,0);cam.fov=T.MathUtils.lerp(55,55/SET.zoom,g.z);cam.updateProjectionMatrix();tangan.visible=g.z<.55;const i=g.isi/SET.pompa,pm=i>0&&i<.85?Math.sin((1-i/.85)*Math.PI):0;tangan.position.set(.17-g.z*.17,-.215-pm*.05+g.z*.115,-.5+g.kick*.05);tangan.rotation.set(pm*.22+g.kick*.03,0,pm*.12)}
 document.body.classList.toggle('zoom',g.z>.55&&!P);$('titik').style.opacity=g.isi>0?.35:1}
const pel=new T.Mesh(new T.CylinderGeometry(.05,.07,.22,12).rotateX(Math.PI/2),new T.MeshStandardMaterial({color:0xaab0b5,metalness:.9,roughness:.25}));pel.visible=false;S.add(pel);
let jarakT=0;function info(dt){if((jarakT-=dt)>0||g.st!=='main')return;jarakT=.2;const h=g.z>.5?bidik():null;$('bawah').textContent=g.isi>0?'Memompa…':h?`${Math.round(h.d)} m`:'Klik kanan untuk teropong'}
let akhir=performance.now(),fps=60;function putar(k){requestAnimationFrame(putar);const nyata=(k-akhir)/1000,dt=Math.min(.05,Math.max(0,nyata));akhir=k;if(nyata>0)fps+=(1/nyata-fps)*.05;sesuaikan(nyata);if(g.manual)return;langkah(dt)}
function langkah(dt){if(g.st==='main')maju(g.peluru?dt*(g.peluru.t<1?.12:.55):dt);if(g.st!=='jeda'){for(let i=serpih.length;i--;){const s=serpih[i];s.t+=dt;s.v.y-=13*dt;s.o.position.addScaledVector(s.v,dt);if(s.o.position.y<.05){s.o.position.y=.05;s.v.set(0,0,0)}if(s.t>1.6){S.remove(s.o);serpih.splice(i,1)}}D.debu.position.y=Math.sin(k0+=dt*.25)*1.2;D.debu.position.x=Math.sin(k0*.7)*2}kamera(dt);info(dt);if(!g.buta){if(bk++%2===0)R.shadowMap.needsUpdate=true;const z=document.body.classList.contains('zoom'),w=innerWidth,h=innerHeight,d=Math.min(w,h*.86);R.setScissorTest(z);if(z)R.setScissor((w-d)/2,h*.07,d,h*.86);R.render(S,cam)}}let bk=0;
// resolusi menyesuaikan kemampuan laptop: turun kalau di bawah 42 fps, naik lagi kalau longgar
let hN=0,hT=0;function sesuaikan(d){if(d>.3||g.manual||document.hidden){hN=hT=0;return}hN++;hT+=d;if(hT<1)return;const f=hN/hT;hN=hT=0;const b=jepit(f<42?tajam*Math.max(.8,Math.sqrt(f/46)):f>57?tajam*1.06:tajam,.55,1);if(Math.abs(b-tajam)>.02){tajam=b;ukur()}}let k0=0;
const kunci=()=>{try{R.domElement.requestPointerLock()?.catch?.(()=>{})}catch{}};
const PABRIK=[misi1,misi2,misi3,misi4,misi5,misi6,misi7,misi8,misi9],jadi=[];
function pasang(n){M?.lepas();for(const r of g.L)S.remove(r.m.akar);g.L=[];M=jadi[n-1]||=PABRIK[n-1]({T,S,D,g,SET,B,$,V,MATA,pesan,pan,semburan,selesai});M.pasang();D.suasana(M.suasana);R.shadowMap.needsUpdate=true;if(window.__u)Object.assign(__u,{M,regu:jadi[0]?.regu});ulang()}
function tombol(){const n=terbuka(),e=$('pilih');e.innerHTML=n>1?Array.from({length:n},(_,i)=>`<button data-n="${i+1}" class="${i+1===M.n?'on':''}">Misi ${i+1}</button>`).join(''):''}
// lembar pengantar misi; klik berikutnya mulai main
function pengantar(){g.st='awal';lanjut=0;susulan=[];$('judul').textContent=M.judul;$('isi').textContent=M.isi;$('mulai').textContent='Klik untuk mulai';tombol();$('layar').hidden=false}
// layar penutup sesudah misi terakhir; klik berikutnya mengulang misi itu
function tamat(){pengantar();$('judul').textContent='Tamat';$('isi').textContent=M.tamat;$('mulai').textContent='Klik untuk main lagi'}
let lembar=[],usai; // usai: dijalankan sesudah lembar adegan terakhir
function tampilLembar(){const[f,t]=lembar[0];$('adegan').querySelector('img').src=`./aset/${f}.jpg`;$('adegan').querySelector('img').alt=t;$('adegan').querySelector('p').textContent=t;$('adegan').hidden=false}
function buka(n){pasang(n);pengantar();if(M.adegan.length)cerita(M.adegan,()=>{g.st='awal';$('layar').hidden=false})}
function cerita(daftar,lalu){lembar=[...daftar];usai=lalu;g.st='adegan';$('layar').hidden=true;tampilLembar()}
$('adegan').onclick=()=>{lembar.shift();if(lembar.length)tampilLembar();else{$('adegan').hidden=true;usai?usai():(g.st='awal',$('layar').hidden=false)}};
$('pilih').onclick=e=>{e.stopPropagation();const n=+e.target.dataset.n;if(n){B.mulai();buka(n)}};
$('layar').onclick=()=>{B.mulai();if(susulan.length){const n=lanjut,d=susulan;susulan=[];return cerita(d,()=>n?buka(n):M.tamat?tamat():pengantar())}if(lanjut)return buka(lanjut);if(g.st!=='jeda')ulang();g.st='main';$('layar').hidden=true;kunci()};
// kalau peramban menolak mengunci mouse, membidik tetap bisa dengan menggerakkan mouse biasa
document.addEventListener('pointerlockerror',()=>{g.bebas=true});
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&g.st==='main'&&$('panel').hidden){g.st='jeda';$('judul').textContent='Jeda';$('isi').textContent='Semuanya ikut menunggu.';$('pilih').innerHTML='';$('mulai').textContent='Klik untuk lanjut';$('layar').hidden=false}});
addEventListener('mousemove',e=>{if(g.st!=='main'||!(document.pointerLockElement||g.bebas)||g.peluru)return;const k=.0021*SET.peka*cam.fov/55;g.yaw=jepit(g.yaw-e.movementX*k,-1.15,1.15);g.pitch=jepit(g.pitch-e.movementY*k,-.75,.5)});
R.domElement.addEventListener('mousedown',e=>{if(g.st!=='main')return;if(!document.pointerLockElement&&$('panel').hidden){kunci()}if(e.button===0)tembak();if(e.button===2)g.zoom=!g.zoom});addEventListener('contextmenu',e=>e.preventDefault());
// panel F1
const GESER=[['jalan','Kecepatan jalan tikus',1,8,.1],['lari','Kecepatan lari tikus',6,24,.5],['tinggi','Tinggi anak tikus (m)',.7,2.5,.05],['zoom','Pembesaran teropong',2,12,.5],['peka','Kepekaan mouse',.3,2.5,.05],['pompa','Lama memompa (detik)',.3,3,.05],['bawa','Kecepatan tim memikul',.3,2,.05]];
$('panel').innerHTML='<b>Setelan percobaan</b><p style="margin:4px 0 12px">Berlaku untuk tikus berikutnya. F1 untuk menutup.</p>'+GESER.map(([k,n,a,b,s])=>`<label for="s-${k}">${n}<output id="o-${k}">${SET[k]}</output><input id="s-${k}" type="range" min="${a}" max="${b}" step="${s}" value="${SET[k]}"></label>`).join('')+'<button id="salin">Salin angka</button>';
for(const[k]of GESER)$('s-'+k).oninput=e=>{SET[k]=+e.target.value;$('o-'+k).textContent=SET[k]};$('salin').onclick=()=>navigator.clipboard.writeText(JSON.stringify(SET)).then(()=>$('salin').textContent='Tersalin',()=>$('salin').textContent=JSON.stringify(SET));
addEventListener('keydown',e=>{const pi=['1','2','3','4'].indexOf(e.key);if(pi>=0&&!e.repeat)perintah(pi);if(e.code==='F1'){e.preventDefault();const p=$('panel');p.hidden=!p.hidden;if(!p.hidden)document.exitPointerLock?.();else if(g.st==='main')kunci()}});
if(q.has('uji'))window.__u={TIM,g,D,S,R,cam,T,buat,Otak,RASA,JALUR,SET,langkah,tembak,bidik,ulang,buka,selesai,fps:()=>fps,tajam:()=>tajam};
// ?misi=N langsung ke misi itu (untuk tes); tanpa itu, misi terakhir yang terbuka
{const n=+q.get('misi');pasang(n>=1&&n<=AKHIR?Math.floor(n):terbuka());pengantar()}
window.__siap=true;window.__selesaiMuat?.();requestAnimationFrame(putar);
