import*as T from'three';
// Bentuk tiga senapan yang dibeli, dibuat dari kode. Senapan tua tetap model Poly Haven.
// Ruang koordinatnya sama dengan model itu: laras ke +x (y sekitar .045), popor ke -x sampai -.63, picu di x -.29.
const bahan=(color,roughness,metalness,tambah={})=>new T.MeshStandardMaterial({color,roughness,metalness,...tambah});
function rakit(){const g=new T.Group(),bolt=new T.Group(),mag=new T.Group();g.add(bolt,mag);
 const pasang=(geo,m,x,y,z=0,ke=g)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;ke.add(o);return o};
 return{g,bolt,mag,
  // sisi: daftar titik [x,y] dilihat dari samping, ditebalkan selebar w
  sisi(P,w,m,ke){const s=new T.Shape(P.map(p=>new T.Vector2(...p))),bv=Math.min(.004,w*.2),geo=new T.ExtrudeGeometry(s,{depth:w-bv*2,bevelThickness:bv,bevelSize:bv,bevelOffset:-bv,bevelSegments:2});return pasang(geo,m,0,0,-w/2+bv,ke)},
  kotak(a,b,c,m,x,y,z,ke){return pasang(new T.BoxGeometry(a,b,c),m,x,y,z,ke)},
  // tabung sepanjang sumbu x
  pipa(r,p,m,x,y,z,ke,r2=r){const o=pasang(new T.CylinderGeometry(r2,r,p,20),m,x,y,z,ke);o.rotation.z=-Math.PI/2;return o},
  // tabung melintang (sumbu z): drum dan putaran
  cakram(r,p,m,x,y,z,ke){const o=pasang(new T.CylinderGeometry(r,r,p,28),m,x,y,z,ke);o.rotation.x=Math.PI/2;return o},
  cincin(r,t,m,x,y){const o=pasang(new T.TorusGeometry(r,t,8,24),m,x,y,0);o.rotation.y=Math.PI/2;return o}}}
function teropong(k,hitam,kaca,x,y,p,r){y-=r*.45;r*=.55; // ramping dan rendah, supaya tidak menutupi pandangan dari pinggul
 k.pipa(r*.72,p,hitam,x,y,0);k.pipa(r*.75,p*.24,hitam,x+p*.5,y,0,undefined,r*1.15);k.pipa(r*1.05,p*.2,hitam,x-p*.48,y,0,undefined,r*.85);k.pipa(r,.004,kaca,x+p*.62+.002,y,0);k.cakram(r*.42,r*2.1,hitam,x,y,0);k.pipa(r*.4,.02,hitam,x,y+r,0).rotation.z=0;for(const d of[-.28,.28])k.kotak(.018,.028,.022,hitam,x+d*p,y-r*1.1,0)}
const pelatuk=(k,hitam)=>{k.sisi([[-.335,.004],[-.33,-.052],[-.245,-.052],[-.238,.004],[-.25,.004],[-.256,-.042],[-.318,-.042],[-.322,.004]],.01,hitam);k.kotak(.008,.03,.006,hitam,-.29,-.018,0).rotation.z=-.35};
const BENTUK={
 // Penjelajah: ringan. Popor rangka berlubang, laras panjang kurus dengan peredam lompatan, magasin tipis lurus
 penjelajah(k,m){const{badan,hitam,logam,kaca}=m;
  k.sisi([[-.63,.05],[-.36,.052],[-.36,.028],[-.6,.026],[-.6,-.072],[-.36,-.012],[-.33,-.03],[-.62,-.108],[-.635,-.1]],.032,badan);k.kotak(.022,.16,.036,hitam,-.625,-.028,0);
  k.sisi([[-.4,.052],[.04,.052],[.04,.008],[-.22,0],[-.3,-.004],[-.35,-.1],[-.4,-.092],[-.365,.002],[-.4,.012]],.036,badan);k.kotak(.3,.012,.026,hitam,-.14,.058,0);pelatuk(k,hitam);
  k.sisi([[.04,.046],[.2,.042],[.2,.016],[.04,.008]],.028,badan);k.pipa(.011,.5,logam,.29,.042,0);k.pipa(.018,.07,hitam,.57,.042,0);for(const x of[.55,.575])k.kotak(.008,.038,.02,logam,x,.042,0);
  teropong(k,hitam,kaca,-.13,.115,.24,.028);
  k.sisi([[-.215,.005],[-.155,.005],[-.14,-.115],[-.2,-.122]],.024,hitam,k.mag);
  k.pipa(.008,.09,logam,-.21,.056,.022,k.bolt);k.kotak(.012,.012,.05,logam,-.25,.05,.042,k.bolt);const b=new T.Mesh(new T.SphereGeometry(.014,12,10),hitam);b.position.set(-.25,.048,.068);k.bolt.add(b)},
 // Penyusup: bullpup. Magasin di belakang pegangan, badan bersudut, peredam gemuk
 penyusup(k,m){const{badan,hitam,logam,kaca,nyala}=m;
  k.sisi([[-.62,.07],[-.05,.07],[.02,.05],[.2,.05],[.2,.005],[-.06,-.006],[-.26,-.01],[-.42,-.02],[-.46,-.075],[-.62,-.09]],.05,badan);k.kotak(.026,.17,.056,hitam,-.627,-.01,0);k.kotak(.3,.01,.054,hitam,-.42,.04,0);
  k.sisi([[-.32,-.006],[-.27,-.006],[-.31,-.108],[-.365,-.1]],.034,hitam);pelatuk(k,hitam);k.sisi([[-.08,-.006],[-.045,-.006],[-.07,-.072],[-.1,-.066]],.03,hitam);
  k.sisi([[-.53,-.075],[-.45,-.06],[-.405,-.15],[-.45,-.172],[-.49,-.165]],.03,hitam,k.mag);
  k.pipa(.014,.16,logam,.25,.038,0);k.pipa(.031,.3,hitam,.45,.038,0);for(const x of[.31,.59])k.cincin(.031,.005,logam,x,.038);
  k.kotak(.36,.016,.022,logam,-.13,.08,0);for(let i=0;i<9;i++)k.kotak(.014,.008,.028,hitam,-.29+i*.04,.091,0);
  teropong(k,hitam,kaca,-.2,.134,.2,.026);for(const z of[-.0265,.0265])k.kotak(.17,.006,.002,nyala,-.14,.022,z);
  k.kotak(.07,.016,.012,logam,-.22,.052,.032,k.bolt);k.kotak(.016,.016,.03,hitam,-.25,.052,.042,k.bolt)},
 // Badai: berat. Badan besar, magasin drum, laras berselubung cincin, moncong lebar
 badai(k,m){const{badan,hitam,logam,kaca,nyala}=m;
  k.sisi([[-.635,.062],[-.47,.062],[-.4,.078],[-.4,-.012],[-.47,-.018],[-.6,-.105],[-.635,-.105]],.048,hitam);
  k.sisi([[-.42,.088],[.08,.088],[.13,.06],[.13,-.012],[-.04,-.024],[-.42,-.012]],.066,badan);k.sisi([[-.36,-.012],[-.3,-.012],[-.33,-.11],[-.39,-.102]],.038,hitam);pelatuk(k,hitam);
  k.cakram(.07,.062,hitam,-.14,-.072,0,k.mag);k.cakram(.048,.068,badan,-.14,-.072,0,k.mag);k.cakram(.016,.074,nyala,-.14,-.072,0,k.mag);k.kotak(.05,.05,.04,hitam,-.14,-.02,0,k.mag);
  k.pipa(.017,.46,logam,.34,.04,0);k.pipa(.029,.24,hitam,.25,.04,0);for(let i=0;i<6;i++)k.cincin(.032,.006,badan,.15+i*.042,.04);k.pipa(.034,.09,logam,.59,.04,0);for(const x of[.57,.6,.625])k.kotak(.012,.074,.03,hitam,x,.04,0);
  k.kotak(.34,.018,.03,logam,-.19,.097,0);teropong(k,hitam,kaca,-.19,.16,.24,.036);
  for(const z of[-.0345,.0345]){k.kotak(.3,.01,.002,nyala,-.15,.052,z);k.kotak(.1,.026,.002,hitam,-.04,.02,z)}
  k.kotak(.09,.022,.016,logam,-.2,.04,.042,k.bolt);k.cakram(.014,.04,hitam,-.23,.04,.058,k.bolt)},
 // Pemburu Ratu: paling panjang. Popor berongga besar, laras sangat panjang dengan rem moncong pipih, teropong besar, kaki dua terlipat, garis emas
 pemburu(k,m){const{badan,hitam,logam,kaca,nyala}=m;
  k.sisi([[-.66,.072],[-.4,.056],[-.4,.02],[-.56,.012],[-.56,-.05],[-.4,-.016],[-.36,-.03],[-.6,-.12],[-.66,-.115]],.04,badan);k.kotak(.022,.195,.046,hitam,-.66,-.022,0);k.kotak(.16,.022,.042,hitam,-.53,.078,0);
  k.sisi([[-.42,.06],[.1,.06],[.22,.035],[.22,.012],[-.2,-.01],[-.3,-.008],[-.34,-.11],[-.4,-.102],[-.37,-.004],[-.42,0]],.046,badan);pelatuk(k,hitam);
  k.pipa(.016,.62,logam,.42,.044,0);k.pipa(.024,.2,hitam,.24,.044,0);for(const x of[.73,.77]){k.kotak(.026,.03,.084,logam,x,.044,0)}k.pipa(.018,.09,hitam,.74,.044,0);
  for(const z of[-.02,.02])k.pipa(.006,.3,hitam,.27,.006,z);
  teropong(k,hitam,kaca,-.13,.14,.34,.038);for(const z of[-.0235,.0235]){k.kotak(.4,.007,.002,nyala,-.1,.036,z);k.kotak(.12,.005,.002,nyala,-.5,.056,z*.9)}
  k.sisi([[-.19,-.005],[-.12,-.005],[-.11,-.085],[-.18,-.09]],.034,hitam,k.mag);
  k.pipa(.009,.1,logam,-.22,.062,.028,k.bolt);k.kotak(.014,.014,.062,logam,-.265,.055,.056,k.bolt);const b=new T.Mesh(new T.SphereGeometry(.018,12,10),nyala);b.position.set(-.265,.052,.09);k.bolt.add(b)},
 // Penahan serbuan: pendek dan tebal. Dua laras berdampingan atas-bawah, selubung bersirip, magasin kotak panjang melengkung, pegangan depan
 penahan(k,m){const{badan,hitam,logam,kaca,nyala}=m;
  k.sisi([[-.6,.066],[-.42,.074],[-.42,-.014],[-.6,-.07]],.056,hitam);
  k.sisi([[-.44,.092],[.04,.092],[.1,.07],[.1,-.03],[-.44,-.02]],.078,badan);k.sisi([[-.36,-.018],[-.3,-.018],[-.33,-.112],[-.39,-.104]],.04,hitam);pelatuk(k,hitam);
  k.sisi([[-.2,-.028],[-.09,-.028],[-.065,-.12],[-.03,-.2],[-.12,-.222],[-.17,-.13]],.052,hitam,k.mag);for(const y of[-.07,-.115,-.16])k.kotak(.07,.008,.056,nyala,-.12-(y+.07)*-.5,y,0,k.mag);
  for(const y of[.058,.008]){k.pipa(.015,.42,logam,.31,y,0);k.pipa(.022,.04,hitam,.52,y,0)}
  k.kotak(.2,.096,.064,badan,.2,.033,0);for(let i=0;i<7;i++)k.kotak(.01,.108,.072,hitam,.12+i*.027,.033,0);
  k.sisi([[.17,-.016],[.22,-.016],[.205,-.1],[.165,-.096]],.034,hitam);
  k.kotak(.3,.016,.03,logam,-.19,.1,0);teropong(k,hitam,kaca,-.2,.15,.18,.034);
  k.kotak(.08,.02,.016,logam,-.19,.045,.048,k.bolt);k.kotak(.018,.018,.04,hitam,-.22,.045,.064,k.bolt)}};
// warna badan sendiri (lebih pekat daripada tanah merah), terpisah dari angka di senapan.js
const WARNA={penjelajah:0x78864a,penyusup:0x4d5966,badai:0x9a3e24,pemburu:0x4a2c78,penahan:0x236660},NYALA={penjelajah:0x000000,penyusup:0x3fd6ff,badai:0xffa020,pemburu:0xffc62a,penahan:0x4affd0};
export function buatBentuk(id){const k=rakit(),nyala=bahan(0x222222,.5,0,{emissive:NYALA[id],emissiveIntensity:1.6});
 BENTUK[id](k,{badan:bahan(WARNA[id],.5,.35),hitam:bahan(0x1c1e21,.5,.6),logam:bahan(0x8b9096,.35,.85),kaca:bahan(0x10303c,.08,.9),nyala});
 k.g.visible=false;return k}
export const ADA_BENTUK=Object.keys(BENTUK);
