// JALUR A (laptop utama): bidik, tembak, serbuan, menang dan kalah. Angka ada di inti/aturan.js.
import{T,V,buatPenggambar,terangi}from'./model/dasar.js';import{buatGedung,pasangLangit,tanah,POS,MOBIL}from'./model/gedung.js';import{buatModel}from'./model/index.js';import{buatMenu}from'./menu/index.js';import{muat,simpan}from'./simpanan.js';import{potret}from'./potret.js';import*as suara from'./suara/index.js';import{kata,bahasa}from'./bahasa.js';
import{MISI}from'./data/misi.js';import{SENAPAN}from'./data/barang.js';import*as A from'./inti/aturan.js';import{buatKawanan}from'./inti/kawanan.js';import{buatPeluru}from'./inti/peluru.js';import{buatHud,buatJeda,rupiah}from'./inti/layar.js';
document.documentElement.lang=bahasa;
const $=i=>document.getElementById(i),jepit=(v,a,b)=>Math.min(b,Math.max(a,v)),kanvas=$('kanvas'),gerakKurang=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cat=muat(),simpanCat=()=>simpan(cat),R=buatPenggambar(kanvas),S=new T.Scene(),K=new T.PerspectiveCamera(50,1,.1,320);S.background=new T.Color('#f6b63f');S.fog=new T.Fog('#f6b63f',70,190);terangi(S);K.rotation.order='YXZ';S.add(K);
const MATA=V(0,2.9,33),bukti=buatModel('benda-bukti'),kawanan=buatKawanan(S,MATA),peluru=buatPeluru(S),GEDUNG={};let gedung=null,medan=A.medan(1);S.add(bukti.akar);
// Gedung dibuat sekali untuk tiap langit, lalu dipakai lagi.
function pasangGedung(langit){const g=GEDUNG[langit]||=buatGedung({langit});if(g===gedung)return;if(gedung)S.remove(gedung);gedung=g;S.add(g);pasangLangit(S,g)}
function pasangBukti(){bukti.akar.visible=true;bukti.akar.position.set(...medan.bukti);bukti.akar.rotation.set(0,medan.putar,0);bukti.akar.scale.setScalar(medan.skala);bukti.gembok(A.GEMBOK);if(gedung){const v=gedung.userData.mobil;v.visible=true;v.position.set(...MOBIL);v.rotation.y=0}}
pasangGedung('sore');
const hiasan=Array.from({length:7},(_,i)=>{const m=buatModel('tikus-amplop');m.x=-9+i*3;m.z=-36+i*7;S.add(m.akar);return m}); // tikus latar di beranda
const FOV=50,BUTA=.0021,NAMA_POS={gerbang:{id:'Gerbang',en:'Gate'},kolam:{id:'Kolam',en:'Pool'},mobil:{id:'Mobil bukti',en:'Evidence van'}},URUT_POS=Object.keys(NAMA_POS);

// ---------- keadaan ----------
const g={fase:'beranda',jeda:false,t:0,yaw:0,pitch:0,yaw0:0,zoom:4,teropong:false,tahan:false,napas:1,peluru:5,pos:'gerbang',geser:null,betah:0,samping:0,bertahan:0,waktu:0,usai:false,lintah:[],lintahTotal:0,lintahSegel:[],awalBagian:[],bukti:1,koperSegel:0,koperKenal:false,aksi:null,runtun:0,gembok:A.GEMBOK,sentak:0,sinT:-99,s:A.statistik(),misi:1,ke:0,serbuan:[],antre:[],tunggu:0,akhir:null};
let titik=null,sen=A.sifatSenapan(SENAPAN[0]),bedil=null; // titik: awal serbuan terakhir, untuk mengulang sesudah kalah
const hud=buatHud($('hud')),jeda=buatJeda($('jeda'),{cat,simpan:simpanCat,suara,lanjut:()=>lanjutkan(),ulangi:()=>{separuh();mulaiMisi(g.misi,{awal:true})},berhenti:()=>{separuh();titik=null;keBeranda()}});
const menu=buatMenu({wadah:$('menu'),cat,simpan:simpanCat,mulaiMisi,gambar:potret,suara,saatBeranda:()=>{if(g.fase==='hasil')siapBeranda()}});
const main=()=>g.fase==='main'||g.fase==='akhir';

function pasangSenapan(){const id=cat.senapan.pakai,d=SENAPAN.find(s=>s.id===id)||SENAPAN[0];sen={...A.sifatSenapan(d,cat.senapan.punya[d.id]),id:d.id};if(bedil)K.remove(bedil);bedil=buatModel('senapan-'+d.id).akar;bedil.rotation.order='YXZ';bedil.scale.setScalar(.3);bedil.traverse(o=>{o.raycast=()=>{}});K.add(bedil)}
const latar=on=>hiasan.forEach(m=>m.akar.visible=on);
function bersih(){peluru.bersih();kawanan.bersih();hud.film('')}
// Dari layar hasil, menu memanggil ini lewat saatBeranda. "Main" di beranda selalu dari awal; lanjut dari serbuan terakhir hanya dari layar hasil.
function siapBeranda(){bersih();titik=null;g.fase='beranda';g.jeda=false;jeda.tutup();hud.tampil(false);latar(true);if(bedil)bedil.visible=false;medan=A.medan(1);pasangGedung('sore');pasangBukti();lepasKunci();suara.musik('beranda')}
function keBeranda(){siapBeranda();menu.buka('beranda')}

// ---------- misi dan serbuan ----------
// Sesudah kalah, mulaiMisi(no) melanjutkan dari serbuan terakhir; {awal:true} selalu dari awal.
function mulaiMisi(no=1,{awal=false}={}){const m=MISI[no-1]||MISI[0],ulang=!awal&&titik?.misi===m.no?titik:null;titik=null;suara.mulai();suara.setel(cat.setelan);suara.musik('tegang');menu.tutup();jeda.tutup();bersih();latar(false);pasangSenapan();medan=A.medan(m.no);kawanan.atur(medan);pasangGedung(m.langit);pasangBukti();
 const pos=POS[m.pos]?m.pos:'gerbang',arah=medan.arah||A.ARAH[pos],tahan=m.bertahan?A.bagiBertahan(m.musuh,m.bertahan,m.buruan):null,ke=ulang?ulang.ke:0,segel=ulang?.lintah||[],mulai=tahan?tahan.serbuan[ke].mulai:0;MATA.set(...(medan.kamera||POS[pos].kamera));
 Object.assign(g,{fase:'main',jeda:false,yaw:arah[0],pitch:arah[1],yaw0:arah[0],pos,geser:null,betah:0,samping:0,bukti:1,koperSegel:0,koperKenal:false,sebab:'',bertahan:m.bertahan||0,waktu:(m.bertahan||0)-mulai,usai:false,lintahSegel:[...segel],awalBagian:[...segel],lintahTotal:tahan?.lintah.length||0,lintah:(tahan?.lintah||[]).filter(l=>!segel.includes(l.id)).map((l,i)=>({...l,t:Math.max(l.t,ulang?mulai+A.LINTAH.ulang+i*8:0)})),zoom:4,teropong:false,tahan:false,napas:1,peluru:sen.magasin,aksi:null,runtun:0,gembok:A.GEMBOK,sentak:0,sinT:-99,misi:m.no,serbuan:tahan?tahan.serbuan:A.bagiSerbuan(m.musuh),antre:[],akhir:null,s:ulang?A.lanjutan(ulang.s):A.statistik(),dasar:ulang?A.lanjutan(ulang.s):A.statistik(),ke,cobaan:(g.cobaan||0)+1});
 hud.tampil(true);hud.ajar('');hud.petunjuk(true,medan.pindah);siapkanSerbuan(ulang?A.ISTIRAHAT/2:A.PEMBUKA);mintaKunci()}
function siapkanSerbuan(tunda){g.tunggu=tunda;g.siap=true;if(g.bertahan){hud.umumkan(kata('Bertahan ','Hold for ')+A.jam(g.waktu),kata('Jaga koper bukti dan segel semua Lintah. Setelah itu mobil bukti berangkat.','Guard the evidence case and seal every Leech. Then the evidence van can leave.'),tunda-.3);return}
 if(g.ke&&g.betah>=A.BETAH.tembakan)hud.ajar(kata('Kawanan hafal posmu. Pindah pos (tekan 1, 2, atau 3) sebelum serbuan mulai, atau sebagian datang dari samping.','The pack knows your post. Move (press 1, 2 or 3) before the wave starts, or some will come from the side.'),tunda);
 const n=g.serbuan[g.ke].tikus.length,m=MISI[g.misi-1];hud.umumkan(kata('Serbuan ','Wave ')+(g.ke+1)+'/'+g.serbuan.length,(g.ke?'':kata(m.nama)+'. ')+n+kata(' tikus menuju koper bukti',n>1?' rats heading for the evidence case':' rat heading for the evidence case'),tunda-.5)}
const sisiSamping=()=>g.pos==='mobil'?1:g.pos==='kolam'?-1:g.ke%2?-1:1; // dari sisi yang jauh dari pemain
const kabarSamping=s=>hud.pesan((s<0?'◀ ':'')+kata('Awas, sebagian datang dari samping!','Watch out, some are coming from the side!')+(s>0?' ▶':''),4);
function mulaiSerbuan(){g.siap=false;suara.serbuan();if(g.bertahan){g.antre=g.serbuan.slice(g.ke).flatMap(s=>s.tikus.map(a=>({...a,laju:s.laju})));return}
 const s=g.serbuan[g.ke],n=medan.pindah?A.dariSamping(g.betah,s.tikus.length):0,sisi=sisiSamping(),tiap=n?s.tikus.length/n:0;let ambil=0;g.antre=s.tikus.map((jenis,i)=>{const dari=ambil<n&&i>=Math.floor(ambil*tiap)&&++ambil;return{jenis,t:i*s.jarak,laju:s.laju,sisi:dari?sisi:0}});if(n){g.betah=0;kabarSamping(sisi)}}
function munculkan(a){const r=kawanan.tambah(a.jenis,a.laju,a);suara.cicit(...dengar(r));if(a.jenis==='koper'&&!g.koperKenal){g.koperKenal=true;hud.ajar(kata('Tikus Koper! Peluru memantul dari kopernya. Tunggu ia mengintip atau membuka koper, baru tembak.','Briefcase Rat! Bullets bounce off its case. Wait until it peeks or opens the case, then fire.'),A.AJAR.lama,true)}
 if(a.jenis==='lintah')hud.ajar(kata('Lintah merayap ke koper bukti! Ikuti tandanya dan segel. Mobil tidak bisa berangkat selama ia bebas.','A Leech is crawling to the evidence case! Follow its marker and seal it. The van cannot leave while it is free.'),A.AJAR.lama);return r}
// Misi bertahan: satu aliran tanpa jeda. Waktu habis = tikus lari pulang; menang begitu semua Lintah disegel. Lintah yang dibiarkan terus melepas gembok, jadi tidak bisa buntu.
function aturBertahan(dt){g.waktu=Math.max(0,g.waktu-dt);const lalu=g.bertahan-g.waktu;
 while(g.ke<g.serbuan.length-1&&lalu>=g.serbuan[g.ke+1].mulai){g.ke++;g.awalBagian=[...g.lintahSegel];suara.serbuan();hud.umumkan(kata('Menit ke-','Minute ')+(g.ke+1),kata('Sisa ','Time left ')+A.jam(g.waktu),2)}
 while(g.antre.length&&g.antre[0].t<=lalu){const a=g.antre.shift();if(!g.samping&&g.betah>=A.BETAH.tembakan){g.samping=A.BETAH.bertahan;g.betah=0;kabarSamping(sisiSamping())}if(g.samping>0){g.samping--;a.sisi=sisiSamping()}munculkan(a)}
 while(g.lintah.length&&(g.lintah[0].t<=lalu||g.waktu<=0))munculkan({jenis:'lintah',...g.lintah.shift()});
 if(g.waktu<=0&&!g.usai){g.usai=true;g.antre=[];kawanan.usir();if(g.lintahSegel.length<g.lintahTotal)hud.ajar(kata('Waktu habis, tikus kabur. Segel Lintah yang tersisa supaya mobil bisa berangkat!','Time is up and the rats flee. Seal the last Leech so the van can leave!'),12)}
 if(g.usai&&g.lintahSegel.length>=g.lintahTotal)akhiri(true)}
const sisa=()=>g.antre.length+kawanan.hidup().length+(g.siap?g.serbuan[g.ke].tikus.length:0)+g.serbuan.slice(g.ke+1).reduce((a,s)=>a+s.tikus.length,0);
const tikusTerakhir=r=>g.bertahan?g.usai&&kawanan.lintah(r)&&g.lintahSegel.length===g.lintahTotal-1:g.ke===g.serbuan.length-1&&!g.siap&&!g.antre.length&&kawanan.hidup().every(x=>x===r||x.terkunci);
function aturSerbuan(dt){if(g.fase==='akhir'){if((g.akhir.t-=dt)<=0)tutupMisi();return}
 if(g.siap){if((g.tunggu-=dt)<=0)mulaiSerbuan();return}
 if(g.bertahan)return aturBertahan(dt);
 for(const a of g.antre)a.t-=dt;while(g.antre.length&&g.antre[0].t<=0){munculkan(g.antre.shift())}
 if(!g.antre.length&&!kawanan.hidup().length){if(g.ke<g.serbuan.length-1){g.ke++;siapkanSerbuan(A.ISTIRAHAT)}else akhiri(true)}}
function akhiri(menang){if(g.fase!=='main')return;g.fase='akhir';g.s.menang=menang;g.akhir={t:!menang?1.8:g.bertahan?5.4:1.6,u:0};hud.ajar('');g.antre=[];menang?suara.menang():suara.kalah();if(!menang)titik={misi:g.misi,ke:g.ke,s:g.s,lintah:g.awalBagian};hud.umumkan(menang&&g.bertahan?kata('Mobil bukti berangkat!','The evidence van is off!'):menang?kata('Semua disegel!','All sealed!'):kata('Koper terbuka!','The case is open!'),'',2)}
// Koper bukti melompat ke mobil, lalu mobil berputar dan keluar lewat gerbang.
function berangkat(dt){const a=g.akhir;if(!g.s.menang||!g.bertahan)return;a.u+=dt;const u=a.u-1.3;if(u<0)return;for(const r of kawanan.L)if(r.keadaan==='disegel'&&r.atas)r.sejak=Math.max(r.sejak,3);
 const b=bukti.akar,v=gedung.userData.mobil,k=Math.min(1,u/.8),[x,y,z]=medan.bukti;b.position.set(x+(MOBIL[0]-x)*k,y+1.4*k+Math.sin(k*Math.PI)*3,z+(MOBIL[2]-z)*k);b.scale.setScalar(medan.skala*(1-.45*k));b.visible=k<1;
 const s=Math.max(0,u-1),d=5.5*s*s,R=6.5,q=Math.min(Math.PI,d/R);v.position.set(MOBIL[0]+R-R*Math.cos(q),k<1?0:Math.max(0,.18*Math.sin((u-.8)*16)*Math.exp(-(u-.8)*4)),MOBIL[2]-R*Math.sin(q)+Math.max(0,d-Math.PI*R));v.rotation.y=-q;v.visible=v.position.z<28}
// lemah, tembakan, dan kena yang dibawa dari percobaan sebelumnya sudah dicatat waktu itu
const baru=()=>({lemah:g.s.lemah-g.dasar.lemah,tembakan:g.s.tembakan-g.dasar.tembakan,kena:g.s.kena-g.dasar.kena});
function tutupMisi(){const h=A.hitungHasil(g.misi,g.s,g.gembok);A.catat(cat,h,g.s,baru());simpanCat();h.utuh=!g.s.lepas;h.serbuan=g.ke+1;h.bertahan=g.bertahan;h.sebab=g.sebab;g.fase='hasil';hud.tampil(false);g.teropong=false;lepasKunci();suara.musik(null);menu.buka('hasil',h)}
function separuh(){if(!main())return;if(g.fase==='akhir'&&g.s.menang)return tutupMisiDiam();const h=A.hitungHasil(g.misi,{...g.s,menang:false},g.gembok);A.catat(cat,h,g.s,baru());simpanCat();g.fase='hasil'}
const tutupMisiDiam=()=>{A.catat(cat,A.hitungHasil(g.misi,g.s,g.gembok),g.s,baru());simpanCat();g.fase='hasil'};

// ---------- menembak ----------
const sudut=p=>{const a=Math.atan2(p.x-MATA.x,MATA.z-p.z)+g.yaw;return Math.atan2(Math.sin(a),Math.cos(a))}; // arah dari tengah layar, kanan positif
const sinar=new T.Raycaster(),arah=V(),kanan=V();
function dengar(r){const p=r.m.akar.position,d=p.distanceTo(MATA),a=sudut(p);return[d,jepit(Math.sin(a),-1,1)]}
// Yang terlihat di titik merah pada bingkai terakhir pasti kena: sinar tengah dulu, lalu tepi titiknya (3 piksel).
function yangDibidik(){const halang=[gedung,bukti.akar],L=kawanan.sasaran(),badan=L.map(r=>r.m.akar);const uji=(x,y)=>{sinar.setFromCamera({x,y},K);const p=sinar.intersectObjects(badan,true)[0],h=sinar.intersectObjects(halang,true)[0];return p&&(!h||p.distance<h.distance)?{p}:{h}};
 const awal=uji(0,0),satu=awal.p&&kenaApa(awal.p);if(satu&&!satu.pantul)return satu;const rx=6/innerWidth,ry=6/innerHeight;for(let i=0;i<8;i++){const a=i*Math.PI/4,u=uji(Math.cos(a)*rx,Math.sin(a)*ry);if(u.p){const k=kenaApa(u.p);if(!satu)return k;if(k.r===satu.r&&!k.pantul)return k}}return satu||{titik:awal.h?.point||null}}
function kenaApa(p){let o=p.object;while(o.parent!==S)o=o.parent;const r=kawanan.cari(o),l=(r.m.lemah?o:p.object.parent).worldToLocal(p.point.clone()),k=r.m.lemah||r.m.kepala;return{r,jarak:p.distance,titik:p.point,pantul:memantul(r,p.object),lemah:!!k&&l.y>k.y-.3&&l.distanceTo(k)<.72}}
// Tikus Koper: hanya sah saat rentan. Saat mengintip, yang kena kopernya tetap memantul; yang terbuka lebar atau sedang menggigit selalu kena.
function memantul(r,o){if(r.jenis!=='koper'||r.keadaan==='kabur')return'';if(r.m.rentan!==true)return'tutup';return r.keadaan==='lari'&&A.KOPER_SIKLUS[r.tahap].n!=='buka'&&r.m.daun.includes(o)?'intip':''}
function tembak(){if(g.fase!=='main'||g.jeda||g.geser)return;if(peluru.sinema){peluru.tutup();return}if(g.aksi)return;if(g.peluru<=0){suara.kosong();return}
 const b=yangDibidik(),s=g.s;sinar.setFromCamera({x:0,y:0},K);arah.copy(sinar.ray.direction);kanan.set(1,0,0).applyQuaternion(K.quaternion);g.peluru--;s.tembakan++;if(medan.pindah)g.betah++;g.sentak=1;hud.petunjuk(false);suara.tembak({redam:sen.redam});
 g.aksi=g.peluru>0?{n:'kokang',t:0,d:sen.jeda}:{n:'isi',t:0,d:sen.isi};if(g.peluru<=0)suara.isiUlang();
 const asal=K.position.clone().addScaledVector(arah,.8).addScaledVector(kanan,.35).add(V(0,-.32,0));
 if(!b.r){g.runtun=0;kawanan.marahi();const t=b.titik||K.position.clone().addScaledVector(arah,90);suara.meleset(t.distanceTo(MATA));hud.pesan(kata('Meleset. Kawanan berlari lebih cepat!','Missed. The pack speeds up!'));peluru.tembak({asal,titik:()=>t,tiba:()=>peluru.hambur(t,false)});return}
 if(b.pantul){g.runtun=0;const r=b.r,l=b.titik.clone().sub(r.m.akar.position),ke=g.cobaan;peluru.tembak({asal,titik:()=>r.m.akar.position.clone().add(l),tiba(){if(ke!==g.cobaan)return;peluru.hambur(r.m.akar.position.clone().add(l),'percik');suara.pantul(...dengar(r));hud.tanda('pantul');hud.pesan(b.pantul==='intip'?kata('Kena kopernya. Bidik kepala yang mengintip di atas koper!','You hit the case. Aim at the head peeking over it!'):kata('Memantul! Tunggu ia mengintip atau membuka koper.','It bounced! Wait until it peeks or opens the case.'),3)}});return}
 const r=b.r,ingat=b.titik.clone().sub(r.m.akar.position),n=A.kejuTikus(r.jenis,b),uang=A.JENIS[r.jenis].uang,ke=g.cobaan,istimewa=bolehFilm(r,b.jarak);r.terkunci=true;s.kena++;s.disegel++;s.keju+=n;s.uang+=uang;if(b.lemah)s.lemah++;g.runtun++;s.runtunTerbaik=Math.max(s.runtunTerbaik,g.runtun);s.terjauh=Math.max(s.terjauh,b.jarak);
 const kabar=kawanan.lintah(r)?kata('Lintah disegel, bukti kembali! ','Leech sealed, evidence restored! ')+`+${n} `+kata('keju','cheese'):(b.lemah?kata('Titik lemah! ','Weak spot! '):'')+(b.jarak<A.DEKAT?kata('Berani! ','Brave! '):'')+`+${n} `+kata('keju','cheese')+', '+kata('uang kembali ','returned ')+rupiah(uang);
 const kiriman={asal,titik:()=>r.m.akar.position.clone().add(ingat),tikus:r.m.akar,senapan:sen.id,latar:kawanan.L.filter(x=>x!==r).map(x=>x.m.akar),tiba(){if(ke!==g.cobaan||r.keadaan==='disegel')return;r.kabar=kabar;kawanan.segel(r);if(r.jenis==='koper')g.koperSegel++;if(kawanan.lintah(r)){g.lintahSegel.push(r.id);g.bukti=Math.min(1,g.bukti+r.hisap)}peluru.hambur(r.m.akar.position.clone().add(V(0,1.05,.3)),true);suara.uang();hud.tanda(b.lemah);hud.pesan(kabar)}};
 if(istimewa){g.sinT=g.t;g.sentak=0;suara.desing();peluru.filmkan(kiriman)}else peluru.tembak(kiriman)}
// Kamera peluru hanya untuk tembakan istimewa, dan tidak pernah saat ada tikus lain di dekat koper.
function bolehFilm(r,jarak){if(!cat.setelan.kameraPeluru||gerakKurang)return false;if(tikusTerakhir(r))return true;const aman=kawanan.tikus().every(x=>x===r||x.terkunci||x.keadaan==='lari'&&kawanan.sisaJalan(x)>A.SINEMA.aman);return aman&&g.t-g.sinT>A.SINEMA.jeda&&jarak>A.SINEMA.jarak}
function isiUlang(){if(g.fase!=='main'||g.jeda||peluru.sinema||g.aksi?.n==='isi'||g.peluru>=sen.magasin)return;g.aksi={n:'isi',t:0,d:sen.isi};suara.isiUlang()}
function aturSenapan(dt){const a=g.aksi;if(!a)return;a.t+=dt*(g.runtun>=A.RUNTUN.perlu?A.RUNTUN.kali:1);if(a.t>=a.d){if(a.n==='isi')g.peluru=sen.magasin;g.aksi=null}}

// ---------- pindah pos ----------
function pindah(nama){if(g.fase!=='main'||g.jeda||g.geser||peluru.sinema||!medan.pindah||nama===g.pos||!POS[nama])return;const[y,p]=A.ARAH[nama];g.pos=nama;g.betah=0;g.teropong=false;g.geser={t:0,a:MATA.clone(),b:V(...POS[nama].kamera),y0:g.yaw,y1:y,p0:g.pitch,p1:p};suara.klik();hud.pesan(kata('Pindah ke: ','Moving to: ')+kata(NAMA_POS[nama]),1.4)}
function aturGeser(dt){const s=g.geser;if(!s)return;s.t+=dt/A.PINDAH;const u=Math.min(1,s.t),k=gerakKurang?1:u*u*(3-2*u);MATA.lerpVectors(s.a,s.b,k);if(!gerakKurang)MATA.y+=Math.sin(k*Math.PI)*1.2;g.yaw=g.yaw0=s.y0+(s.y1-s.y0)*k;g.pitch=s.p0+(s.p1-s.p0)*k;if(u>=1){g.geser=null;g.yaw0=s.y1;MATA.copy(s.b);kawanan.hadapkan()}}

// ---------- masukan ----------
let seret=null,cobaKunci=0;const terkunci=()=>document.pointerLockElement===kanvas;
function mintaKunci(lagi=true){clearTimeout(cobaKunci);if(terkunci())return;const gagal=()=>{if(!lagi){if(aktif())hud.pesan(kata('Tahan klik kiri dan geser untuk membidik, klik sekali untuk menembak','Hold left click and drag to aim, click once to fire'),6);return}if(aktif())cobaKunci=setTimeout(()=>{if(main()&&!g.jeda)mintaKunci(false)},1300)};try{kanvas.requestPointerLock()?.catch(gagal)}catch{gagal()}} // ditolak: bidik dengan menyeret, lalu dicoba sekali lagi
function lepasKunci(){clearTimeout(cobaKunci);if(terkunci())document.exitPointerLock()}
const putar=(dx,dy)=>{if(g.geser)return;const k=BUTA*(g.teropong?1/g.zoom:1),L=medan.pindah?1.5:1.1;g.yaw=jepit(g.yaw-jepit(dx,-300,300)*k,g.yaw0-L,g.yaw0+L);g.pitch=jepit(g.pitch-jepit(dy,-300,300)*k,-.6,.5)};
const aktif=()=>main()&&!g.jeda;
document.addEventListener('pointerlockchange',()=>{if(!terkunci()&&aktif())jedakan()});
addEventListener('mousemove',e=>{if(!aktif()||peluru.sinema)return;if(terkunci())putar(e.movementX,e.movementY);else if(seret){const dx=e.clientX-seret.x,dy=e.clientY-seret.y;seret.jauh+=Math.abs(dx)+Math.abs(dy);seret.x=e.clientX;seret.y=e.clientY;putar(dx*1.6,dy*1.6)}});
kanvas.addEventListener('mousedown',e=>{if(!aktif())return;e.preventDefault();if(e.button===2){if(!peluru.sinema&&!g.geser)g.teropong=!g.teropong;return}if(e.button!==0)return;if(terkunci()||peluru.sinema)tembak();else seret={x:e.clientX,y:e.clientY,jauh:0}});
addEventListener('mouseup',e=>{if(e.button!==0||!seret)return;const s=seret;seret=null;if(aktif()&&s.jauh<6)tembak()});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('wheel',e=>{if(aktif()&&g.teropong)g.zoom=jepit(g.zoom*(e.deltaY<0?1.15:1/1.15),2,8)},{passive:true});
addEventListener('keydown',e=>{if(!main())return;if(e.code==='Escape'&&!e.repeat){g.jeda?lanjutkan():jedakan();return}if(g.jeda)return;if(e.code==='ShiftLeft'||e.code==='ShiftRight')g.tahan=true;else if(e.code==='KeyR')isiUlang();else if(/^(Digit|Numpad)[123]$/.test(e.code))pindah(URUT_POS[e.code.at(-1)-1]);else if(e.code==='Space'){e.preventDefault();peluru.tutup()}});
addEventListener('keyup',e=>{if(e.code==='ShiftLeft'||e.code==='ShiftRight')g.tahan=false});
addEventListener('blur',jedakan);document.addEventListener('visibilitychange',()=>document.hidden&&jedakan());
function jedakan(){if(!aktif())return;g.jeda=true;g.tahan=false;seret=null;lepasKunci();suara.musik(null);jeda.buka()}
function lanjutkan(){if(!g.jeda)return;g.jeda=false;jeda.tutup();suara.musik('tegang');mintaKunci()}

// ---------- bingkai ----------
const goyang={x:0,y:0};
function aturBidik(dt){const mau=g.tahan&&g.teropong&&!g.sesak;g.napas=jepit(g.napas+(mau?-dt/4:dt/3),0,1);if(g.napas<=0)g.sesak=true;if(g.napas>.35)g.sesak=false;const k=.0026*(gerakKurang?.5:1)*(mau?.15:g.sesak?1.8:1);goyang.x=(Math.sin(g.t*.93+2)*.7+Math.sin(g.t*2.9)*.25)*k;goyang.y=(Math.sin(g.t*1.55)*.8+Math.sin(g.t*3.7+1)*.2)*k;g.sentak*=Math.exp(-dt*9)}
function pasangKamera(){const u=window.__uji.kunci;if(u&&!peluru.sinema){const r=kawanan.L.find(r=>r.no===u.no);if(r){r.m.akar.updateMatrixWorld();const khusus=r.m.lemah,p=(u.koper?r.m.akar.localToWorld(V(.3,1.1,.8)):u.kepala?r.m.akar.localToWorld(r.m.kepala.clone()):khusus?r.m.akar.localToWorld(khusus.clone()):r.m.akar.position.clone().add(u.lemah?r.m.kepala:V(0,.95,0))).sub(MATA);g.yaw=Math.atan2(-p.x,-p.z)-goyang.x;g.pitch=Math.atan2(p.y,Math.hypot(p.x,p.z))-goyang.y}}
 const f=g.teropong?2*Math.atan(Math.tan(FOV*Math.PI/360)/g.zoom)*180/Math.PI:FOV;K.position.copy(MATA);K.rotation.set(g.pitch+goyang.y+(gerakKurang?0:g.sentak*.012),g.yaw+goyang.x,0);if(K.fov!==f){K.fov=f;K.updateProjectionMatrix()}
 if(bedil){const a=g.aksi,q=a?Math.sin(Math.min(1,a.t/a.d)*Math.PI):0;bedil.visible=!g.teropong&&main();bedil.position.set(.3,-.3-(a?.n==='isi'?q*.22:0),-.62+g.sentak*.09);bedil.rotation.set(0,Math.PI/2+.04,(a?.n==='isi'?-.5:a?-.12:0)*q+.05+g.sentak*.1)}}
let langkahT=0,sedotT=0;function bunyiLangkah(dt){if((langkahT-=dt)>0)return;langkahT=.3;const r=kawanan.L.filter(r=>r.keadaan==='lari'&&!kawanan.lintah(r)).sort((a,b)=>kawanan.sisaJalan(a)-kawanan.sisaJalan(b))[0];if(r)suara.langkahTikus(...dengar(r));const b=kawanan.L.find(r=>r.keadaan==='gigit'&&!r.terkunci);if(b)suara.gigitGembok();const l=kawanan.L.find(r=>r.keadaan==='sedot'&&!r.terkunci);if(l&&(sedotT-=.3)<=0){sedotT=1.2;suara.sedot(...dengar(l))}}
function awas(){let r=null;for(const x of kawanan.tikus())if(!x.terkunci&&kawanan.sisaJalan(x)<13.5&&(!r||x.gigit>r.gigit||x.keadaan==='gigit'&&r.keadaan!=='gigit'))r=x;if(!r)return null;const a=sudut(r.m.akar.position),batas=Math.atan(Math.tan(K.fov*Math.PI/360)*(g.teropong?.9:K.aspect));return{gigit:r.keadaan==='gigit',maju:r.gigit/A.JENIS[r.jenis].waktuGigit,arah:Math.abs(a)<batas?0:Math.sign(a)}}
// Tanda di layar untuk yang harus diperhatikan. Yang di luar layar ditunjuk di tepinya.
const cek=V();function tandai(){const P=[],samping={'-1':0,1:0},tx=g.teropong?Math.min(.94,.8/K.aspect):.94;if(g.fase!=='main'||g.geser)return P;
 for(const r of kawanan.hidup()){if(r.terkunci)continue;const l=kawanan.lintah(r),k=r.jenis==='koper'&&g.koperSegel<A.AJAR.koper;if(!l&&!k&&!r.sisi)continue;
  cek.copy(r.m.akar.position);cek.y+=l?2.1+r.m.kenyang*.8:3;cek.applyMatrix4(K.matrixWorldInverse);const depan=cek.z<-.1,kiri=cek.x<0?-1:1;cek.applyMatrix4(K.projectionMatrix);const di=depan&&Math.abs(cek.x)<tx&&Math.abs(cek.y)<.95;
  if(!di){if(!l){if(r.sisi)samping[kiri]++;continue}cek.set(kiri*tx,jepit(depan?cek.y:0,-.2,.25),0)}
  if(l){const isap=r.keadaan==='sedot',t=isap?kata('Lintah menyedot bukti!','Leech draining evidence!'):kata('Lintah','Leech');P.push({x:cek.x,y:Math.min(.68,cek.y),teks:di?t:kiri<0?'◀ '+t:t+' ▶',kelas:isap?'sedot':'lintah',tepi:di?0:kiri})}
  else if(k)P.push({x:cek.x,y:Math.min(.68,cek.y),teks:r.m.rentan?kata('Tembak!','Fire!'):kata('Tunggu','Wait'),kelas:r.m.rentan?'boleh':'tunggu',tepi:0})}
 for(const s of[-1,1])if(samping[s])P.push({x:s*tx,y:-.32,teks:s<0?`◀ ${samping[s]} `+kata('dari samping','from the side'):`${samping[s]} `+kata('dari samping','from the side')+' ▶',kelas:'samping',tepi:s});return P}
function lepasGembok(sebab){if(g.fase!=='main')return;g.gembok--;g.s.lepas++;g.sebab=sebab;bukti.gembok(g.gembok);suara.gembokLepas();if(g.gembok<=0)akhiri(false);else hud.pesan((sebab==='lintah'?kata('Bukti habis disedot Lintah! ','The Leech drained the evidence! '):'')+kata('Satu gembok lepas! Tersisa ','A lock is gone! Left: ')+g.gembok,3)}
const kejadian={mulaiSedot(r){hud.pesan(kata('Lintah menempel di koper bukti dan mulai menyedot!','A Leech has latched on and is draining the evidence!'),3)},
 // bukti habis = satu gembok lepas, lalu lapis bukti berikutnya mulai disedot
 menyedot(r,dt){if(g.fase!=='main')return;const n=dt/A.LINTAH.penuh;r.hisap+=n;g.bukti-=n;if(g.bukti<=0){g.bukti=1;for(const x of kawanan.L)if(kawanan.lintah(x))x.hisap=0;lepasGembok('lintah')}},cap(r){suara.cap();},mulaiGigit(r){suara.cicit(...dengar(r))},
 gigitan(r){lepasGembok(r.jenis==='koper'?'koper':'gigit')}};
function maju(dt){if(g.jeda)return;gedung.userData.gerak(g.t,dt);if(!main()){g.t+=dt;if(g.fase==='beranda')for(const m of hiasan){m.z+=dt*4;if(m.z>12)m.z=-36;m.akar.position.set(m.x+Math.sin(g.t*1.3+m.x)*1.2,tanah(m.z),m.z);m.gerak(g.t,dt,'lari')}else kawanan.langkah(dt,g.t,{aman:true});peluru.langkah(dt,MATA);bukti.gerak(g.t,dt);return}
 const film=!!peluru.sinema,w=dt*peluru.langkah(dt,MATA);g.t+=w;if(!film){aturSenapan(dt);aturGeser(dt)}aturBidik(dt);if(!film)aturSerbuan(w);if(!main())return;if(g.fase==='akhir')berangkat(w);
 const digigit=kawanan.L.some(r=>r.keadaan==='gigit'&&!r.terkunci);kawanan.langkah(w,g.t,{aman:film||g.fase==='akhir',tahan:film},kejadian);bukti.gerak(g.t,w);bukti.akar.rotation.z=digigit?Math.sin(g.t*30)*.025:0;if(!film)bunyiLangkah(w)}
let lalu=0;function bingkai(ms){requestAnimationFrame(bingkai);const dt=Math.min(.05,(ms-lalu)/1000);lalu=ms;const w=innerWidth,h=innerHeight,p=R.getPixelRatio();if(kanvas.width!==Math.floor(w*p)||kanvas.height!==Math.floor(h*p)){R.setSize(w,h,false);K.aspect=w/h;K.updateProjectionMatrix()}
 for(let i=0;i<window.__uji.laju;i++)maju(dt);const F=peluru.sinema;
 if(F){if(bedil)bedil.visible=false;peluru.rekam(K);hud.film(F.kena?kata('Disegel. ','Sealed. ')+(F.tikus&&kawanan.cari(F.tikus)?.kabar||''):F.t<.6?kata('Tahan napas','Hold your breath'):kata('Gerak lambat. Klik atau Spasi untuk melewati','Slow motion. Click or Space to skip'))}
 else if(g.fase==='beranda'){K.position.set(3,3.4,33);K.rotation.set(.035,.05,0);if(K.fov!==46){K.fov=46;K.updateProjectionMatrix()}}else{hud.film('');pasangKamera()}
 if(main())hud.gambar({teropong:g.teropong&&!F,zoom:g.zoom,serbuan:g.ke+1,total:g.serbuan.length,sisa:sisa(),gembok:g.gembok,gembokMaks:A.GEMBOK,keju:g.s.keju,peluru:g.peluru,magasin:sen.magasin,aksi:g.aksi?Math.min(1,g.aksi.t/g.aksi.d):null,runtun:g.runtun,napas:g.napas,awas:g.fase==='main'?awas():null,pos:medan.pindah?{kini:g.pos,daftar:URUT_POS.map(n=>[n,kata(NAMA_POS[n])]),betah:Math.min(g.betah,A.BETAH.tembakan),penuh:A.BETAH.tembakan}:null,bertahan:g.bertahan?{jam:A.jam(g.waktu),habis:g.usai,pergi:g.fase==='akhir'&&!!g.s.menang,mepet:g.waktu<=15,lintah:g.lintahSegel.length,total:g.lintahTotal,bukti:g.bukti}:null,tanda:F?[]:tandai()},g.jeda?0:dt);
 R.render(S,K);window.__uji.bingkai++;window.__siap=true}
// Kait tes: membaca keadaan, mempercepat waktu, dan membidik. Menembak tetap lewat masukan sungguhan.
window.__uji={laju:1,pindah,kawanan,sasar:()=>{const b=yangDibidik();return b.r?{no:b.r.no,pantul:b.pantul,lemah:b.lemah}:null},misi:no=>mulaiMisi(no,{awal:true}),kunci:null,bingkai:0,g,get terkunci(){return terkunci()},get sinema(){return peluru.sinema?.t??null},get statis(){return{segitiga:R.info.render.triangles,panggilan:R.info.render.calls}},tikus:()=>kawanan.L.map(r=>{const p=r.m.akar.position.clone().add(V(0,1,0)).project(K);return{no:r.no,z:r.z,x:r.x,keadaan:r.keadaan,terkunci:r.terkunci,jenis:r.jenis,sisi:r.sisi,rentan:r.m.rentan,tahap:r.jenis==='koper'?A.KOPER_SIKLUS[r.tahap].n:null,kenyang:r.m.kenyang,layar:[(p.x+1)/2*innerWidth,(1-p.y)/2*innerHeight]}})};
keBeranda();requestAnimationFrame(bingkai);
