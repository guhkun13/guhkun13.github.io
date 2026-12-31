import{kata}from'./bahasa.js?v=cfbfb428';
// Efek item saat bermain (2B). Posisi pemain selalu dibaca dari o.mata(), karena pemain bisa berpindah pos.
import*as T from'three';
import{punya,pakai}from'./toko.js?v=cfbfb428';
export const RANJAU={radius:6,picu:3.5,tunda:.3,siap:.6,dekat:12,jauh:28},UMPAN={lama:12,dengar:220,dekat:35,jauh:90},ZOOM={biasa:[3,12],teropong:[4,16]},BOLT=1.15;
const GAYA=`#hTas{right:24px;bottom:178px;display:grid;gap:4px;justify-items:end;font-weight:600}#hTas div{background:#270e08b0;padding:3px 10px}#hTas b{display:inline-block;min-width:20px;margin-right:6px;color:var(--asam)}#hTas .pakai{background:var(--asam);color:var(--tinta);text-shadow:none}#hTas .pakai b{color:inherit}`;
// o: scene, tinggi, batuan, cat, g, atur, S, debu, darah, simpan, pesan, H8, mata(), arah(), misi(), sinema(), akhir(), jarakTanah(), sibuk() = sedang pindah pos, pecah(r) = kantong Peludah meledak, hantamRatu(r,nama) = satu kena pada Ratu dan kalimatnya
export function buatBarang(o){const{scene,tinggi,batuan,cat,g,S,H8}=o,benda=[];let muatan=0,nyala=false,kini=null,tandaHud='';
 document.head.append(Object.assign(document.createElement('style'),{textContent:GAYA}));const hud=Object.assign(document.createElement('div'),{id:'hTas',className:'hud'});document.body.insertBefore(hud,document.getElementById('menu'));
 const k=document.createElement('canvas');k.width=k.height=64;{const c=k.getContext('2d'),q=c.createRadialGradient(32,32,1,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.25,'#fffb');q.addColorStop(1,'#fff0');c.fillStyle=q;c.fillRect(0,0,64,64)}const sinar=new T.CanvasTexture(k);
 const besi=new T.MeshStandardMaterial({color:0x3a3f38,metalness:.5,roughness:.5}),piring=new T.CylinderGeometry(.34,.4,.14,20),kotak=new T.BoxGeometry(.4,.5,.4),tiang=new T.CylinderGeometry(.02,.02,.9,6);
 function rakit(jenis){const G=new T.Group(),a=new T.Mesh(jenis==='ranjau'?piring:kotak,besi);a.position.y=jenis==='ranjau'?.07:.25;a.castShadow=true;G.add(a);if(jenis==='umpan'){const t=new T.Mesh(tiang,besi);t.position.y=.9;G.add(t)}
  const s=new T.Sprite(new T.SpriteMaterial({map:sinar,color:jenis==='ranjau'?0xff3018:0xd6f24a,transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending,fog:false}));s.position.y=jenis==='ranjau'?.35:1.4;G.add(s);scene.add(G);return{G,s}}
 const buang=i=>{const b=benda[i];scene.remove(b.G);b.s.material.dispose();benda.splice(i,1)};
 const lepasUmpan=()=>{for(const r of H8.daftar){r.umpanT=-1;r.umpanB=null}};
 // titik jatuh lemparan: tempat bidikan menyentuh tanah, dibatasi jarak lempar, tidak di dalam batu
 function titik({dekat,jauh}){const m=o.mata(),d=o.arah(),l=Math.hypot(d.x,d.z)||1,j0=Math.min(jauh,Math.max(dekat,o.jarakTanah()*l));let x,z;
  for(let j=j0;j>=dekat;j-=2){x=m.x+d.x/l*j;z=m.z+d.z/l*j;if(!batuan.some(([bx,,bz,br])=>Math.hypot(bx-x,bz-z)<br+1.5))break}return{x,z,y:tinggi(x,z)}}
 function lempar(jenis,batas){const p=titik(batas),m=o.mata(),b={jenis,...rakit(jenis),dari:new T.Vector3(m.x,m.y-.2,m.z),ke:new T.Vector3(p.x,p.y,p.z),t:0,terbang:.9,mendarat:false};b.G.position.copy(b.dari);benda.push(b);S.klik(0,900,.3);return Math.round(Math.hypot(p.x-m.x,p.z-m.z))}
 function ledak(b){const p=b.ke,m=o.mata(),D=Math.round(Math.hypot(p.x-m.x,p.z-m.z));let n=0,dapat=0,ratu='';
  // lereng pos menutupi tanah di dekatnya, jadi ledakan harus menjulang supaya terlihat
  for(let i=0;i<30;i++){const y=Math.random()**1.4*6.5,l=2.6*(1-y/9),a=Math.random()*6.3,q=Math.random()*l,x=p.x+Math.cos(a)*q,z=p.z+Math.sin(a)*q;o.debu(x,p.y+.4+y,z,1,.3+Math.random()*.45,i%3?0xff7a28:0xffd890,1.6,.9);o.debu(x,p.y+.4+y,z,1,.5+Math.random()*.5,0x4a2c22,2,.7)}S.roboh();S.desing(1.1,1500);g.goyang=Math.max(g.goyang,D<25?.35:.12);
  for(const r of H8.hidup()){if(r.udara||Math.hypot(r.pos.x-p.x,r.pos.z-p.z)>RANJAU.radius+(r.jenis==='ratu'?2:0))continue;if(r.jenis==='ratu'){ratu=o.hantamRatu(r,kata('Ranjau','Mine'));continue}const arah=r.pusat().sub(p).setY(1).normalize();if(o.atur.darah){r.akar.updateMatrixWorld(true);const q=r.mesh.find(x=>x.userData.bag==='badan')||r.mesh[0];o.darah.keluar(r,q,r.pusat(),arah,.45)}
   r.mati(arah.x>0?1:-1);if(r.kantong)o.pecah(r);n++;const v=o.nilai(r);dapat+=v;g.kitin+=v;cat.bunuh++;g.st.bunuh++}
  if(n){S.pekik(D);g.denyut=performance.now();o.pesan(kata(`Ranjau merobohkan ${n} musuh. +${dapat} kitin`,`The mine killed ${n} enemies. +${dapat} chitin`),3.5)}if(ratu)o.pesan(ratu,4);o.simpan()}
 const guna={
  tembus(){if(muatan>0){nyala=!nyala;o.pesan(nyala?kata(`Peluru tembus dipasang, sisa ${muatan}.`,`Piercing rounds loaded, ${muatan} left.`):kata('Kembali ke peluru biasa.','Back to normal rounds.'),2.5);return}if(!pakai(cat,'tembus'))return kosong(kata('Peluru tembus','Piercing rounds'));muatan=5;nyala=true;o.pesan(kata('5 peluru tembus dipasang. Pelat Perisai tidak menahannya.','5 piercing rounds loaded. Shieldback plates cannot stop them.'),3.5)},
  ranjau(){if(!pakai(cat,'ranjau'))return kosong(kata('Ranjau','Mine'));const jl=lempar('ranjau',RANJAU);o.pesan(kata(`Ranjau dilempar sejauh ${jl} m.`,`Mine thrown ${jl} m.`),3)},
  umpan(){if(o.misi().fase==='intai'){o.pesan(kata('Mereka belum memburumu. Simpan umpan untuk serbuan.','They are not hunting you yet. Save the lure for a wave.'),3);return}if(!H8.hidup().some(r=>!r.j.tuli)){o.pesan(kata('Belum ada yang bisa ditarik umpan.','Nothing to lure yet.'),2.5);return}if(benda.some(b=>b.jenis==='umpan')){o.pesan(kata('Satu umpan masih berbunyi.','A lure is still active.'),2.5);return}if(!pakai(cat,'umpan'))return kosong(kata('Umpan','Lure'));const jl=lempar('umpan',UMPAN);o.pesan(kata(`Umpan dilempar sejauh ${jl} m.`,`Lure thrown ${jl} m.`),3)},
  medis(){if(g.nyawa>=(g.nyawaMaks||3)){o.pesan(kata('Nyawamu masih penuh.','Your lives are full.'),2.5);return}if(!pakai(cat,'medis'))return kosong(kata('Kotak medis','Medkit'));g.nyawa++;S.klik(0,700,.4);S.klik(.15,1100,.3);o.pesan(kata('Satu nyawa pulih.','One life restored.'),3)}};
 const kosong=n=>o.pesan(kata(`${n} tidak ada di tas.`,`No ${n} in your bag.`),2);
 const bisa=()=>g.main&&o.misi()&&!o.sinema()&&!o.akhir()&&!o.sibuk();
 function gambarHud(){const L=[['tembus',1,muatan?kata(`Peluru tembus ${muatan} butir${punya(cat,'tembus')?` +${punya(cat,'tembus')}`:''}`,`Piercing rounds: ${muatan}${punya(cat,'tembus')?` +${punya(cat,'tembus')}`:''}`):kata('Peluru tembus','Piercing rounds'),nyala&&muatan],['ranjau',2,kata('Ranjau','Mine')],['umpan',3,kata('Umpan suara','Sound lure')],['medis',4,kata('Kotak medis','Medkit')]].filter(([id])=>punya(cat,id)||id==='tembus'&&muatan).map(([id,n,t,a])=>`<div class="${a?'pakai':''}"><b>${n}</b>${t}${id!=='tembus'&&punya(cat,id)>1?` ×${punya(cat,id)}`:''}</div>`).join('');if(L!==tandaHud)hud.innerHTML=tandaHud=L}
 addEventListener('keydown',e=>{const id={Digit1:'tembus',Digit2:'ranjau',Digit3:'umpan',Digit4:'medis'}[e.code];if(!id||e.repeat||!bisa())return;guna[id]();o.simpan();gambarHud()});
 // peluru tembus: pelat dibaca sebagai dada. Berlaku untuk ramalan dan untuk tabrakan saat terbang.
 const asli=H8.sinar;H8.sinar=(...a)=>{const h=asli(...a);if(h&&kini?.tembus&&h.zona==='pelat')h.zona='dada';return h};
 return{
  zoom:()=>ZOOM[cat.toko.pasang.teropong?'teropong':'biasa'],
  // awal setiap misi
  siap(){while(benda.length)buang(0);lepasUmpan();muatan=0;nyala=false;kini=null;const[a,b]=this.zoom();g.zoom=Math.min(b,Math.max(a,g.zoom));gambarHud()},
  tembak(b){if(nyala&&muatan>0){b.tembus=true;if(!--muatan)nyala=false;gambarHud()}kini=b},
  peluru(b){kini=b},
  maju(dt){kini=null;if(g.aksi?.n==='bolt'&&!g.aksi.licin){g.aksi.licin=true;if(cat.toko.pasang.bolt)g.aksi.k*=BOLT}
   for(const r of H8.daftar)if(!r.hidup&&r.umpanB){r.umpanT=-1;r.umpanB=null}
   for(let i=benda.length;i--;){const b=benda[i];b.t+=dt;
    if(!b.mendarat){const u=Math.min(1,b.t/b.terbang);b.G.position.lerpVectors(b.dari,b.ke,u);b.G.position.y+=Math.sin(u*Math.PI)*5;b.G.rotation.x=(1-u)*9;b.s.scale.setScalar(.6);if(u>=1){b.mendarat=true;b.t=0;S.tanah(20)}continue}
    if(b.jenis==='ranjau'){b.s.scale.setScalar(b.t<RANJAU.siap?.5:.7+.7*(Math.sin(b.t*5)>.2));
     if(b.picu!=null){if((b.picu-=dt)<=0){ledak(b);buang(i)}}else if(b.t>=RANJAU.siap&&H8.hidup().some(r=>r.keadaan==='maju'&&!r.udara&&Math.hypot(r.pos.x-b.ke.x,r.pos.z-b.ke.z)<RANJAU.picu)){b.picu=RANJAU.tunda;S.klik(0,3600,.4)}}
    else{const sisa=UMPAN.lama-b.t;b.s.scale.setScalar(1.2+1.6*((b.t*1.25)%1));if((b.bunyi=(b.bunyi||0)-dt)<=0){b.bunyi=.8;S.pekik(70)}if(sisa<=0){buang(i);lepasUmpan();continue}
     // tiap musuh menyimpan batas waktu di jamnya sendiri (r.t), jadi ramalan() tahu kapan ia kembali memburu
     for(const r of H8.hidup()){if(r.keadaan!=='maju'||r.j.tuli||r.umpanB===b||Math.hypot(r.pos.x-b.ke.x,r.pos.z-b.ke.z)>UMPAN.dengar)continue;r.umpanB=b;r.umpanT=r.t+sisa;r.umpanX=b.ke.x+Math.sin(r.f)*3.2;r.umpanZ=b.ke.z+Math.cos(r.f)*3.2}}}},
  benda,keadaan:()=>({muatan,nyala})}}
