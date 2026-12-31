// Dapur menjelang fajar. 1 meter asli = 57 meter terasa. Pemain di atas kaleng, menghadap -z.
import*as T from'three';import{GLTFLoader}from'./vendor/GLTFLoader.js';
export const K=57,BAWANG=[3,-40];
// jalur tiap tempat keluar: mulai dari tempat gelap, berakhir di dekat bawang
export const JALUR={kardus:[[-47,-52],[-33,-49],[-16,-46],[.2,-41]],lemari:[[34,-104],[31,-88],[20,-66],[5.6,-42.4]],kompor:[[-2,-122],[-3,-103],[-12,-78],[1.4,-43]],kanan:[[60,-96],[46,-84],[30,-56],[6.1,-40]]};
const muatG=async i=>{const b=atob((await import(`./aset/${i}.js`)).default),a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);return(await new GLTFLoader().parseAsync(a.buffer,'./'))},muat=async i=>(await muatG(i)).scene;
export async function buatDapur(R){
 const S=new T.Scene();S.background=new T.Color(0x1b232c);S.fog=new T.FogExp2(0x3a434b,.0042);
 const[orang,tikus,kompor,kaleng,bawang,jerigen,kardus]=await Promise.all([muatG('orang'),...['street_rat','electric_stove','can_rusted','yellow_onion','plastic_bottle_gallon','cardboard_box_01'].map(muat)]);
 const tl=new T.TextureLoader(),janji=[],tx=(n,u,v,w,s={})=>{const f=(q,warna)=>{const p=tl.loadAsync(`./aset/${q}.jpg`).then(t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(u,v);t.anisotropy=8;if(warna)t.colorSpace=T.SRGBColorSpace;return t});janji.push(p);return p};const m=new T.MeshStandardMaterial({color:w,roughness:.6,...s});f(n,1).then(t=>{m.map=t;m.needsUpdate=true});f(n+'_n').then(t=>{m.normalMap=t;m.needsUpdate=true});return m};
 const ubin=tx('dirty_tiles',7,7,new T.Color(1.05,2.0,2.1),{roughness:.42}),tembok=tx('concrete_floor_02',3,2,0xd9cfb8,{roughness:.95}),kayu=tx('wood_floor_worn',2,1,0x9c8c74,{roughness:.6}),popor=tx('wood_floor_worn',1.6,1.6,0x8a6844,{roughness:.42});await Promise.all(janji);const murah=m=>new T.MeshLambertMaterial({map:m.map,color:m.color}),tembokM=murah(tembok),kayuM=murah(kayu); // bidang besar memakai bahan ringan
 // pantulan sekeliling: kotak sederhana, jendela terang di kiri
 const E=new T.Scene();E.background=new T.Color(0x39424c);for(const[w,x,y,z,a,b]of[[0xffc58a,-9,4,-3,.2,5],[0x93b4d8,8,6,4,.2,4],[0x6a5a4a,0,-5,0,14,.2]]){const o=new T.Mesh(new T.BoxGeometry(a,b,5),new T.MeshBasicMaterial({color:new T.Color(w).multiplyScalar(w===0xffc58a?5:1.3)}));o.position.set(x,y,z);E.add(o)}
 const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(E,.04).texture;S.environmentIntensity=1.15;
 const bayang=o=>{o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});return o},taruh=(a,x,z,ry=0,k=K,y=0)=>{const g=new T.Group();g.add(a.clone());g.scale.setScalar(k);g.rotation.y=ry;g.updateMatrixWorld(true);g.position.set(x,y-new T.Box3().setFromObject(g).min.y,z);S.add(bayang(g));return g};
 const kotak=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;S.add(o);return o};
 const lt=new T.Mesh(new T.PlaneGeometry(420,420).rotateX(-Math.PI/2),ubin);lt.receiveShadow=true;S.add(lt);
 const tb=new T.Mesh(new T.PlaneGeometry(420,190),tembokM);tb.position.set(0,95,-134);tb.receiveShadow=true;S.add(tb);const tk=tb.clone();tk.rotation.y=-Math.PI/2;tk.position.set(95,95,0);S.add(tk);
 const mulaiPerabot=S.children.length;taruh(kompor,-24,-112);taruh(jerigen,24,-60,.5);taruh(kardus,-54,-58,1.3);const akhirTiga=S.children.length;const kl=taruh(kaleng,0,3.2,.4);const tinggi=new T.Box3().setFromObject(kl).max.y;
 const bw=taruh(bawang,...BAWANG,.8);
 const mulaiLemari=S.children.length;
 // lemari dapur dengan kolong gelap 5 m: tempat tikus bersembunyi
 for(let i=0;i<3;i++){const x=22+i*26;kotak(25.4,44,34,x,27.5,-116,kayuM);kotak(1.2,5,1.2,x+8,30,-98.6,new T.MeshStandardMaterial({color:0x222222,metalness:.8,roughness:.35}))}kotak(80,2.6,37,48,50.8,-115,tembok);kotak(78,5.4,1,48,2.7,-128,new T.MeshBasicMaterial({color:0x030303}));
 const perabot=[...S.children.slice(mulaiPerabot,akhirTiga),...S.children.slice(mulaiLemari)];const lantaiMakan=tx('wood_floor_worn',9,9,0xc9a57c,{roughness:.55});
 // remah di lantai
 const rg=new T.DodecahedronGeometry(.3,1),rm=new T.InstancedMesh(rg,new T.MeshStandardMaterial({color:0xb79660,roughness:1}),150),d=new T.Object3D();let s=11;const ac=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<150;i++){d.position.set((ac()-.5)*110,.08,-8-ac()*105);d.scale.setScalar(.3+ac()**3*1.7);d.rotation.set(ac()*6,ac()*6,0);d.updateMatrix();rm.setMatrixAt(i,d.matrix)}rm.castShadow=rm.receiveShadow=true;S.add(rm);
 // matahari rendah lewat jendela di kiri; palang jendela ikut membuat bayangan
 const m=new T.DirectionalLight(0xffb066,5.2);m.position.set(-120,62,-6);m.target.position.set(4,0,-58);m.castShadow=true;m.shadow.mapSize.set(2048,2048);Object.assign(m.shadow.camera,{left:-66,right:66,top:44,bottom:-44,near:20,far:260});m.shadow.bias=-.0005;m.shadow.normalBias=.08;S.add(m,m.target);
 const hitam=new T.MeshBasicMaterial({color:0x151515}),jd=new T.Group();for(const z of[-62,-21,20,61])jd.add(Object.assign(new T.Mesh(new T.BoxGeometry(2,120,3.4),hitam),{castShadow:true}).translateX(0).translateZ(z));jd.add(Object.assign(new T.Mesh(new T.BoxGeometry(2,3.4,130),hitam),{castShadow:true}));jd.position.copy(m.position).lerp(m.target.position,.18);jd.lookAt(m.target.position);jd.rotateY(Math.PI/2);S.add(jd);
 const h=new T.HemisphereLight(0xa9c0de,0x5a4a40,2.6);S.add(h);
 // debu melayang di cahaya
 const dp=new Float32Array(900);for(let i=0;i<300;i++){dp[i*3]=(ac()-.5)*90;dp[i*3+1]=1+ac()*30;dp[i*3+2]=-8-ac()*90}const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(dp,3));const debu=new T.Points(dg,new T.PointsMaterial({color:0xffd9a8,size:.16,transparent:true,opacity:.5,depthWrite:false}));S.add(debu);
 // suasana: warna langit, kabut, matahari atau bulan, cahaya sekeliling
 const WAKTU={lampu:[0x04070b,0x0c141c,.0045,0xffd6a0,1.9,0x9ab4d8,0x54463a,2.3,.55,0xffd0a0,.3],saluran:[0x010204,0x03070a,.007,0x6080b0,.06,0x6486b4,0x303844,2.8,.2,0x80a0c0,.25],siang:[0x8fa4b8,0xb4bcc0,.0024,0xfff2dc,4,0xd8e4f4,0x8a7a68,2.6,1.05,0xffffff,.25],sore:[0x6a6264,0x8c8078,.0028,0xffc696,4.2,0xc8ccdc,0x6e6258,3,1.15,0xffd8b0,.35],pagi:[0x6a7f94,0x9aa6ae,.0026,0xffd9a0,4.6,0xc4d8f0,0x7a6450,2.7,1.1,0xfff0d0,.35],gelap:[0x020306,0x05070c,.003,0x7080b0,.12,0x55668a,0x201a1c,.32,.07,0xffc880,.3],fajar:[0x1b232c,0x3a434b,.0042,0xffb066,5.2,0xa9c0de,0x5a4a40,2.6,1.15,0xffd9a8,.5],malam:[0x070b14,0x111a2b,.0046,0x8fb0ff,2.3,0x7f9cd8,0x3a3238,2.1,.55,0x9db8ff,.25]};
 const suasana=n=>{const[bg,kb,kt,mw,mi,hw,hb,hi,env,dw,da]=WAKTU[n];S.background.set(bg);S.fog.color.set(kb);S.fog.density=kt;m.color.set(mw);m.intensity=mi;h.color.set(hw);h.groundColor.set(hb);h.intensity=hi;S.environmentIntensity=env;debu.material.color.set(dw);debu.material.opacity=da};
 return{S,kaleng:kl,perabot,lantai:lt,lantaiDapur:ubin,lantaiMakan,orang,tikus,bawang:bw,debu,popor,tinggi,matahari:m,suasana}}
