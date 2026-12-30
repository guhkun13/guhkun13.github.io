// Balistik luar: hambatan G7, gravitasi, angin 3D, spin drift. Satuan SI. Dipakai game dan tes yang sama. Nara-4: gravitasi 5,4 dan udara setengah Bumi (rancangan).
export const PELURU={nama:'7,62×54 mmR 7N1',massa:.0098,v0:823,bc:.206}; // Wikipedia: 9,8 g, 823 m/s, G7 ± 0,206
export const SENAPAN={massa:4,laras:.73,magasin:5,tinggiTeropong:.045,nol:100,sebar:.00011,sdV:5}; // sebar & sdV: perkiraan
export const SUARA=300,RHO=.6,G=5.4;
const T=[[0,.1198],[.7,.12],[.8,.1242],[.9,.1464],[.925,.166],[.95,.2054],[.975,.2993],[1,.3803],[1.025,.4015],[1.05,.4043],[1.1,.4014],[1.2,.3884],[1.3,.3732],[1.4,.358],[1.5,.344],[1.6,.3315],[1.8,.3117],[2,.298],[2.5,.2697],[3,.2424],[4,.196]];
export function cd(m){let i=1;while(i<T.length-1&&T[i][0]<m)i++;const a=T[i-1],b=T[i];return a[1]+(b[1]-a[1])*Math.max(0,(m-a[0])/(b[0]-a[0]))}
const SPIN=.0254*1.25*3*1.83*.83; // Litz, faktor stabilitas ± 1,8 (perkiraan)
// b={x,y,z,vx,vy,vz,t}; arah tembak -z, kanan +x. w={x,z} angin m/s
export function langkah(b,h,w,bc=PELURU.bc){
 const rx=b.vx-w.x,ry=b.vy,rz=b.vz-w.z,v=Math.hypot(rx,ry,rz),k=RHO*v*cd(v/SUARA)*Math.PI/(8*bc*703.07);
 b.vx+=(-k*rx+SPIN*Math.pow(Math.max(b.t,.02),-.17))*h;b.vy+=(-k*ry-G)*h;b.vz-=k*rz*h;
 b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;b.t+=h}
export function terbang(D,sudut,w={x:0,z:0},v0=PELURU.v0,bc=PELURU.bc){
 const b={x:0,y:-SENAPAN.tinggiTeropong,z:0,vx:0,vy:v0*Math.sin(sudut),vz:-v0*Math.cos(sudut),t:0};
 while(-b.z<D&&b.t<12){const h=Math.min(.001,Math.max(1e-6,(D+b.z)/-b.vz));langkah(b,h,w,bc)}
 return{x:b.x,y:b.y,t:b.t,v:Math.hypot(b.vx,b.vy,b.vz)}}
export function sudutNol(D=SENAPAN.nol,v0,bc){let a=0;for(let i=0;i<5;i++)a-=terbang(D,a,undefined,v0,bc).y/D;return a}
// koreksi untuk jarak D: elev & angin (per 1 m/s dari kiri) dalam mil
export function koreksi(D,nol=sudutNol()){const q=terbang(D,nol),s=terbang(D,nol,{x:1,z:0});return{D,elev:-q.y/D*1000,spin:q.x/D*1000,angin:(s.x-q.x)/D*1000,t:q.t,v:q.v}}
