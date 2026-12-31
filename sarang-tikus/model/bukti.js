// Koper bukti yang dijaga pemain. gembok(n) = sisa gembok 0-3. Yang lepas jatuh ke tanah jadi abu-abu, bekasnya merah.
import{T,mat,V,X,KR,kotak,gabung}from'./dasar.js';
const peti=gabung([KR(3.4,.2,1.5,0,.1,0,'#3a4a48'),KR(3.1,1.5,1.1,0,.95,0,'#7b4a24'),KR(3.14,.12,1.14,0,1.36,0,'#3a2413'),...[-1.45,1.45].map(x=>KR(.14,1.54,1.16,x,.95,0,'#3a2413')),KR(.9,.1,.18,0,2,0,'#13211d'),...[-.4,.4].map(x=>KR(.1,.3,.16,x,1.84,0,'#13211d')),KR(.9,.26,.03,0,.36,.57,'#ffffff'),KR(.66,.07,.02,0,.36,.59,'#cf1f2e')]);
const gelang=(c,x=.2)=>[KR(.11,.34,.12,-x,.36,0,c),KR(.11,.34,.12,x,.36,0,c),KR(x*2+.11,.11,.12,0,.57,0,c)];
const kunci=(badan,besi)=>gabung([KR(.7,.56,.22,0,0,0,badan),...gelang(besi),KR(.1,.22,.03,0,-.03,.12,'#13211d')]);
const utuh=kunci('#ffd23c','#f4f1ea'),lepas=kunci('#8a857c','#8a857c'),bekas=gabung([KR(.6,.6,.03,0,0,0,'#cf1f2e'),...[.78,-.78].map(a=>[kotak(.62,.11,.02,0,0,.03).rotateZ(a),'#ffffff'])]);
export function buatBukti(){const akar=new T.Group(),badan=new T.Mesh(peti,mat);akar.add(badan);let sisa=3,goyang=0;
 const G=[-1,0,1].map(i=>{const g=new T.Mesh(utuh,mat),b=new T.Mesh(bekas,mat);g.position.set(i*.92,1.02,.7);b.position.set(i*.92,1.02,.575);b.visible=false;akar.add(g,b);return{g,b,x:i*.92,u:1}});
 const M={akar,dada:V(0,1,.6),sisa:3,
  gembok(n){n=Math.max(0,Math.min(3,n|0));if(n<sisa)goyang=.4;G.forEach((q,i)=>{const lepasKini=i>=n;if(lepasKini&&!q.b.visible){q.u=0;q.g.geometry=lepas}else if(!lepasKini){q.u=1;q.g.geometry=utuh;q.g.position.set(q.x,1.02,.7);q.g.rotation.set(0,0,0)}q.b.visible=lepasKini});sisa=M.sisa=n},
  gerak(waktu,dt){G.forEach((q,i)=>{if(!q.b.visible)return;q.u=dt>0?Math.min(1,q.u+dt*2.5):1;const u=q.u;q.g.position.set(q.x+(i-1)*.35*u,1.02-u*u*.84+Math.sin(u*Math.PI)*.35,.7+u*.75);q.g.rotation.set(-u*1.35,0,u*(i-1||.5)*.7)});
   goyang=Math.max(0,goyang-dt);badan.position.x=goyang?Math.sin(waktu*55)*goyang*.12:0}};
 return M}
