// Darah: tetes berfisika, kabut, bercak di tanah, luka di badan, dan genangan.
import*as T from'three';
const R=Math.random,V=()=>new T.Vector3();
export function buatDarah({scene,tinggi,kabut}){
 let W={tetes:0x8a0609,pijar:0x3d0203,noda:0x5e0406,pijarNoda:0x120001,kabut:0x860207,lubang:0x2c0103};
 const N=420,M=260,mat=new T.MeshStandardMaterial({color:0x8a0609,emissive:0x3d0203,roughness:.16,metalness:0}),im=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),mat,N);im.frustumCulled=false;im.count=N;im.castShadow=true;scene.add(im);
 const kanvas=(bentuk)=>{const c=document.createElement('canvas');c.width=c.height=256;const k=c.getContext('2d');k.fillStyle='#fff';bentuk(k);const t=new T.CanvasTexture(c);return t};
 const bulat=(k,x,y,r)=>{k.beginPath();k.arc(x,y,r,0,7);k.fill()};
 const bercakT=kanvas(k=>{for(let i=0;i<9;i++)bulat(k,128+(R()-.5)*50,128+(R()-.5)*50,16+R()*22);for(let i=0;i<46;i++){const a=R()*6.3,r=45+R()*75;bulat(k,128+Math.cos(a)*r,128+Math.sin(a)*r,1.5+R()*7*(1-r/150))}});
 const genangT=kanvas(k=>{for(let i=0;i<40;i++){const a=i/40*6.3,r=60+R()*26;bulat(k,128+Math.cos(a)*r*.8,128+Math.sin(a)*r*.8,24+R()*12)}bulat(k,128,128,80)});
 const dm=map=>new T.MeshLambertMaterial({color:W.noda,emissive:W.pijarNoda,alphaMap:map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-60});
 for(const t of[bercakT,genangT])t.channel=0;
 const bidang=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),noda=new T.InstancedMesh(bidang,dm(bercakT),M);noda.frustumCulled=false;noda.receiveShadow=true;scene.add(noda);
 const o=new T.Object3D(),nol=new T.Matrix4().makeScale(0,0,0);for(let i=0;i<N;i++)im.setMatrixAt(i,nol);for(let i=0;i<M;i++)noda.setMatrixAt(i,nol);
 const tetes=Array.from({length:N},()=>({ada:false,p:V(),v:V(),r:0}));let it=0,jn=0;const genang=[],atas=new T.Vector3(0,1,0),n=V(),q=new T.Quaternion();
 const normal=(x,z)=>n.set(tinggi(x-.15,z)-tinggi(x+.15,z),.3,tinggi(x,z-.15)-tinggi(x,z+.15)).normalize();
 function bercak(x,z,s){normal(x,z);o.position.set(x,tinggi(x,z)+.03,z).addScaledVector(n,.004);o.quaternion.setFromUnitVectors(atas,n).multiply(q.setFromAxisAngle(atas,R()*6.3));o.scale.set(s,1,s*(.6+R()*.8));o.updateMatrix();noda.setMatrixAt(jn=(jn+1)%M,o.matrix);noda.instanceMatrix.needsUpdate=true}
 function semprot(p,d,jumlah,cepat,sebar){for(let i=0;i<jumlah;i++){const t=tetes[it=(it+1)%N],k=R();t.ada=true;t.p.copy(p).add(o.position.set(R()-.5,R()-.5,R()-.5).multiplyScalar(.05));t.v.copy(d).multiplyScalar(cepat*(.15+k*k)).add(o.position.set(R()-.5,R()-.35,R()-.5).multiplyScalar(cepat*sebar*(.4+R()*.6)));t.r=.0022+R()*R()*.0095*(1.2-k*.7)}}
 const lukaM=new T.MeshStandardMaterial({color:0x2c0103,roughness:.2}),basahM=dm(bercakT);basahM.side=T.DoubleSide;const bola=new T.SphereGeometry(1,12,8),datar=new T.PlaneGeometry(1,1);
 function luka(rusa,tulang,p,d,besar){const g=new T.Group(),a=new T.Mesh(bola,lukaM),b=new T.Mesh(datar,basahM);a.scale.set(besar*.2,besar*.2,besar*.07);b.scale.setScalar(besar*1.7);b.position.z=.012;g.add(a,b);g.position.copy(p);g.lookAt(o.position.copy(p).add(d));scene.add(g);g.updateMatrixWorld(true);tulang.attach(g);(rusa.luka8??=[]).push(g)}
 // masuk: percikan balik kecil. keluar: semburan utama searah peluru
 return{
  // rusa: merah. kecoa: cairan tubuh serangga pucat kekuningan, bukan merah
  jenis(kecoa){W=kecoa?{tetes:0xf2e6a8,pijar:0x7a6f38,noda:0xc4b566,pijarNoda:0x2c2810,kabut:0xefe4a4,lubang:0x3a2a12}:{tetes:0x8a0609,pijar:0x3d0203,noda:0x5e0406,pijarNoda:0x120001,kabut:0x860207,lubang:0x2c0103};mat.color.set(W.tetes);mat.emissive.set(W.pijar);for(const m of[noda.material,basahM]){m.color.set(W.noda);m.emissive.set(W.pijarNoda)}lukaM.color.set(W.lubang)},
  hapus(){for(let i=0;i<N;i++){tetes[i].ada=false;im.setMatrixAt(i,nol)}for(let i=0;i<M;i++)noda.setMatrixAt(i,nol);im.instanceMatrix.needsUpdate=noda.instanceMatrix.needsUpdate=true;for(const g of genang.splice(0)){scene.remove(g.m);g.m.material.dispose()}},
  masuk(rusa,tulang,p,d,kuat){const b=d.clone().negate();semprot(p,b,Math.round(26*kuat),3.6,.55);kabut(p.x,p.y,p.z,3,.055*kuat,W.kabut,.5);luka(rusa,tulang,p,b,.05)},
  keluar(rusa,tulang,p,d,kuat){semprot(p,d,Math.round(150*kuat),11,.24);semprot(p,d,Math.round(50*kuat),4,.6);for(let i=0;i<16;i++){const l=i*.05,s=.02+l*.12,j=()=>(R()-.5)*s*2;kabut(p.x+d.x*l+j(),p.y+d.y*l+j(),p.z+d.z*l+j(),1,(.045+l*.13)*kuat,W.kabut,.32)};luka(rusa,tulang,p,d,.12*Math.min(1.3,kuat))},
  genangan(ambil,maks){const m=new T.Mesh(bidang,dm(genangT));m.receiveShadow=true;m.scale.set(.001,1,.001);scene.add(m);genang.push({m,ambil,maks,t:0})},
  jejak(x,z){bercak(x+(R()-.5)*.3,z+(R()-.5)*.3,.08+R()*.16)},
  bersihLuka(r){r.luka8?.forEach(g=>g.removeFromParent());r.luka8=null},
  maju(dt){let ubah=false;for(let i=0;i<N;i++){const t=tetes[i];if(!t.ada)continue;ubah=true;t.v.y-=9.8*dt;t.v.multiplyScalar(Math.exp(-dt*1.1));t.p.addScaledVector(t.v,dt);if(t.p.y<tinggi(t.p.x,t.p.z)){t.ada=false;im.setMatrixAt(i,nol);if(t.r>.0045)bercak(t.p.x,t.p.z,t.r*(14+R()*22));continue}
    const l=t.v.length();o.position.copy(t.p);o.quaternion.setFromUnitVectors(atas,n.copy(t.v).divideScalar(l||1));o.scale.set(t.r,t.r*(1+Math.min(4.5,l*.42)),t.r);o.updateMatrix();im.setMatrixAt(i,o.matrix)}if(ubah)im.instanceMatrix.needsUpdate=true;
   for(let i=genang.length;i--;){const g=genang[i];g.t+=dt;if(g.t>.45&&!g.siap){g.siap=true;g.ambil(o.position);const x=o.position.x,z=o.position.z;normal(x,z);g.m.position.set(x,tinggi(x,z)+.05,z);g.m.quaternion.setFromUnitVectors(atas,n)}const s=g.siap?g.maks*(1-Math.exp(-(g.t-.45)*1.1)):.001;g.m.scale.set(s,1,s*.8);if(g.t>16){g.m.material.opacity=Math.max(0,1-(g.t-16)/3);if(g.t>19){scene.remove(g.m);g.m.material.dispose();genang.splice(i,1)}}}}}}
