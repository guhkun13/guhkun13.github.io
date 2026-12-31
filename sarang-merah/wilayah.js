// Wilayah kedua "Ngarai Angin" (3A): bentuk tanah, warna, langit, debu, dan angin bergelombang. Dataran Karat (level 1-5) tetap di main.js.
// Lantai ngarai memakai rumus yang sama dengan Dataran Karat, jadi pos, karung, genangan, dan bendera tetap menempel di kedua wilayah.
import*as T from'three';
import{MALAM}from'./misi.js?v=bd164424';
const{sin,abs,max,min,exp,floor,PI}=Math,R=Math.random,ss=(a,b,x)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const RUPA=[
 {kabut:0xcf7a50,pekat:.00125,surya:0xffe2b8,kuat:3.6,lingkungan:.75,langit:[[0,'#7d3f2c'],[.3,'#b9674a'],[.46,'#dc9468'],[.5,'#d6875c'],[1,'#c4734a']],bulan:['#f0c8a6','#e6b592','#b9674a00'],awan:'255,214,176'},
 {kabut:0xb3a3b4,pekat:.0015,surya:0xfff0cf,kuat:3.3,lingkungan:.85,langit:[[0,'#39345f'],[.28,'#6f6590'],[.44,'#b7a3b6'],[.5,'#c4b2ba'],[1,'#8d7f92']],bulan:['#efe6ee','#d9cbdc','#6f659000'],awan:'255,240,236'},
 // 2: malam Sarang Dalam (misi 11 ke atas). pekat, kuat, dan lingkungan diambil dari MALAM di misi.js
 {kabut:0x080812,pekat:MALAM.pekat,surya:0x8ea6e0,kuat:MALAM.bulan,lingkungan:MALAM.lingkungan,langit:[[0,'#03030a'],[.3,'#090a18'],[.46,'#12101f'],[.5,'#080812'],[1,'#080812']],bulan:['#cfd8f2','#8791b8','#12101f00'],awan:'60,50,90',bintang:420}];
export function buatNgarai(ns){
 const tengah=d=>18*sin(d/310)+95*ss(930,1450,d);
 // setengah lebar lantai di sisi s (-1 kiri, 1 kanan); di dekat pos selalu cukup lebar
 const lebar=(d,s)=>58+7*ns(d/120,s*7.3)*ss(30,110,d)+2.6*ns(d/24,s*3.1+20)+1.1*ns(d/8,s*5.7+40);
 const naik=(t,d,s)=>t<=0?0:(36*ss(0,10,t)+5*min(1,max(0,t-10)/7)+34*ss(17,27,t))*(1+.2*ns(d/85,s*4.4+60))+.14*max(0,t-27);
 const hs=(x,y)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)};
 return{tengah,lebar,
  tinggi(x,z){const d=-z,c=tengah(d),s=x<c?-1:1,t=max(0,abs(x-c)-lebar(d,s),-d-44-3*ns(x/16,3.3)),r=Math.hypot(x,z);
   let y=6*exp(-(d*d*(d<0?.15:1)+x*x*.35)/900)+11*ss(150,1050,d)+naik(t,d,s);const kasar=min(1,t/30);return y+ns(x/37,z/37)*(.35+1.6*kasar)+ns(x/9,z/9)*(.12+.5*kasar)*ss(2,14,r)},
  // geser titik ke dalam lantai, sisa m meter dari kaki tebing
  dalam(x,z,m=8){const d=-z,c=tengah(d);return min(c+lebar(d,1)-m,max(c-lebar(d,-1)+m,x))},
  // jaring: kolom mengikuti kaki tebing supaya lekuknya sama persis dengan tinggi()
  kisi(){const K=[];for(let i=0;i<=26;i++)K.push([i/26,0]);for(let i=1;i<=30;i++)K.push([1,i*.95]);for(let i=1;i<=9;i++)K.push([1,28.5+i*i*3.2]);const kol=[...K.slice(1).reverse().map(k=>[-1,...k]),...K.map(k=>[1,...k])],D=[];for(let d=-78;d<300;d+=1.7)D.push(d);for(let d=300,l=1.8;d<1650;d+=l,l*=1.03)D.push(d);return{kol,D,x:([s,f,t],d)=>tengah(d)+s*(f*lebar(d,s)+t)}},
  // pengali angin: hembusan sekitar 8-9 detik, lalu jeda tenang 4 detik lebih
  alun(t){const P=14,n=floor(t/P),u=t-n*P,a=7+1.4*hs(n,3.7);return 1-.86*(ss(a-.9,a,u)-ss(a+4.2,a+5.2,u))}}}
// lapisan batu di tebing, dan pasir pucat di lantai
export const LAPIS=`
  float gb=dot(mix(b1,b2,.5),vec3(.34));float lp=wp.y+1.6*sin(wp.x*.05+wp.z*.031)+(b2.g-.35)*5.;float l1=smoothstep(.35,.5,fract(lp/13.))-smoothstep(.86,.97,fract(lp/13.)),l2=smoothstep(.55,.62,fract(lp/4.7))-smoothstep(.8,.9,fract(lp/4.7));
  vec3 lw=mix(vec3(.62,.27,.26),vec3(1.22,.80,.58),l1);lw=mix(lw,vec3(.40,.21,.28),l2*.6);diffuseColor.rgb=mix(diffuseColor.rgb,lw*(gb*1.9+.05),smoothstep(.15,.7,bb));`;
export function langit(p){const c=document.createElement('canvas');c.width=2048;c.height=1024;const k=c.getContext('2d'),d=k.createLinearGradient(0,0,0,1024);p.langit.forEach(([a,w])=>d.addColorStop(a,w));k.fillStyle=d;k.fillRect(0,0,2048,1024);
 for(const[x,y,r,w]of[[1690,330,46,p.bulan[0]],[1420,268,17,p.bulan[1]]]){const q=k.createLinearGradient(x-r,y-r,x+r,y+r);q.addColorStop(0,w);q.addColorStop(.75,p.bulan[2]);k.fillStyle=q;k.beginPath();k.arc(x,y,r,0,7);k.fill()}
 for(let i=0;i<(p.bintang||0);i++){k.fillStyle=`rgba(255,244,230,${.15+R()*.6})`;const s=R()<.08?2:1;k.fillRect(R()*2048,R()*490,s,s)}
 for(let i=0;i<26;i++){k.fillStyle=`rgba(${p.awan},${.02+R()*.035})`;const x=R()*2048,y=250+R()*210,l=160+R()*330,q=5+R()*14;for(const u of[-2048,0,2048]){k.beginPath();k.ellipse(x+u,y,l,q,0,0,7);k.fill()}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.mapping=T.EquirectangularReflectionMapping;return t}
// debu yang terseret angin: deras saat berhembus, hampir hilang saat jeda. Satu panggilan gambar.
export function buatDebuAngin(scene,tinggi){const N=380,X=95,c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d');k.scale(1,.2);const g=k.createRadialGradient(32,160,1,32,160,32);g.addColorStop(0,'#ffff');g.addColorStop(1,'#fff0');k.fillStyle=g;k.fillRect(0,0,64,320);
 const p=new Float32Array(N*3),h=new Float32Array(N);for(let i=0;i<N;i++){p[i*3]=(R()*2-1)*X;p[i*3+2]=-26-R()*R()*200;h[i]=.3+R()*R()*9;p[i*3+1]=h[i]}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(p,3));const M=new T.PointsMaterial({map:new T.CanvasTexture(c),color:0xe9d8c6,size:2.6,transparent:true,opacity:0,depthWrite:false}),o=new T.Points(G,M);o.frustumCulled=false;o.visible=false;scene.add(o);
 let ke=0;return{o,maju(dt,w){ke=(ke+1)%5;const v=Math.hypot(w.x,w.z);M.opacity+=(min(.42,max(0,v-1.6)*.05)-M.opacity)*(1-exp(-dt*3));for(let i=0;i<N;i++){const j=i*3;p[j]+=w.x*dt*1.25;p[j+2]+=w.z*dt*.5;if(p[j]>X)p[j]-=2*X;else if(p[j]<-X)p[j]+=2*X;if(p[j+2]>-26)p[j+2]-=200;else if(p[j+2]<-226)p[j+2]+=200;if(i%5===ke)p[j+1]=tinggi(p[j],p[j+2])+h[i]}G.attributes.position.needsUpdate=true}}}
