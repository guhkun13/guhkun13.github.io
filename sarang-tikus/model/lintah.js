// Lintah. Titik asal di bawah perut, menghadap +Z. Keadaan: diam, lari (merayap), sedot (menggembung), disegel (kempis, pita oranye).
// Tambahan: lama = detik sampai kenyang penuh; kenyang 0..1 (makin lama menyedot makin besar dan makin mudah kena). Titik lemah: seluruh badan.
import{T,mat,V,gabung,bola}from'./dasar.js';
const N=8,ruas=gabung([[bola(1,.9,1,0,0,0,9),'#7c2a3c'],[bola(.55,.3,.8,0,.68,0,7),'#b9566a']]);
const muka=gabung([...[-1,1].flatMap(s=>[[bola(.17,.2,.12,s*.2,.22,.34,8),'#ffffff'],[bola(.08,.1,.07,s*.19,.21,.45,6),'#13211d']]),[bola(.2,.13,.12,0,-.1,.42,8),'#3a1420'],[bola(.11,.07,.08,0,-.1,.5,6),'#e2566a']]);
const pita=gabung([[new T.CylinderGeometry(1.08,1.08,.6,10,1,true).rotateX(Math.PI/2).scale(1,.9,1),'#ff7a1a'],[new T.CylinderGeometry(1.1,1.1,.16,10,1,true).rotateX(Math.PI/2).scale(1,.9,1),'#ffffff']]);
export function buatLintah(){const akar=new T.Group(),isi=Array.from({length:N},()=>new T.Mesh(ruas,mat)),kepala=V(0,.5,1.1),dada=V(0,.45,0),wajah=new T.Mesh(muka,mat),rompi=new T.Mesh(pita,mat),t=new T.Group(),SKALA=1.4,sumbu=V(0,1,0);
 akar.add(t);t.add(...isi,wajah,rompi);t.scale.setScalar(SKALA);let lama='',sejak=0;
 const m={akar,dada,kepala,lemah:dada,kenyang:0,lama:4,gerak(waktu,dt,keadaan='diam'){if(keadaan!==lama){lama=keadaan;sejak=0}sejak+=dt;
  const sedot=keadaan==='sedot',segel=keadaan==='disegel',lari=keadaan==='lari';
  if(sedot)m.kenyang=Math.min(1,m.kenyang+dt/m.lama);else if(segel)m.kenyang=Math.max(0,m.kenyang-dt*3);
  const g=m.kenyang,kempis=segel?Math.min(1,sejak/.3):0,ulur=lari?(Math.sin(waktu*5)+1)/2:.5,panjang=(2.2+.7*ulur)*(1+.15*g),denyut=sedot?1+.07*Math.sin(waktu*9):1;
  isi.forEach((q,i)=>{const u=i/(N-1),tebal=(.27+.17*Math.sin(Math.PI*(.12+u*.8)))*(1+1.05*g*Math.sin(Math.PI*(.1+u*.75)))*denyut*(1-.2*kempis),tinggi=tebal*.9*(1-.25*kempis),lengkung=lari?Math.sin(Math.PI*u)*(1-ulur)*1.05:0;
   q.scale.set(tebal,tebal*(1-.25*kempis),Math.max(tebal*.8,panjang/N*.85));q.position.set(lari?Math.sin(waktu*5+i*.8)*.07:0,tinggi+lengkung,(u-.5)*panjang)});
  const h=isi[N-1],r=isi[4];wajah.position.copy(h.position).add(V(0,sedot?-.04:.04,h.scale.z*.8-.26));wajah.scale.setScalar(1.15);if(sedot)wajah.rotation.x=.45;else wajah.rotation.x=0;
  rompi.visible=segel;rompi.position.copy(r.position);rompi.scale.set(r.scale.x*1.3,r.scale.y*1.3,1.1);t.rotation.y=segel?Math.PI/2*kempis:0;
  kepala.copy(wajah.position).multiplyScalar(SKALA).applyAxisAngle(sumbu,t.rotation.y);dada.set(0,r.position.y,r.position.z).multiplyScalar(SKALA).applyAxisAngle(sumbu,t.rotation.y)}};
 m.gerak(0,0,'diam');return m}
