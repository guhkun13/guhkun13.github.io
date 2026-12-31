// Aturan main dan semua angka yang bisa disetel. Tanpa three.js dan DOM supaya bisa dites sendiri.
export const GEMBOK=3,DEKAT=15,AKURASI_BINTANG=70,ISTIRAHAT=6,PEMBUKA=5;
export const KEJU={lemah:1.5,dekat:2,menang:30,bintang:10,bagianKalah:.5};
// waktuGigit: detik dari mulai menggigit sampai satu gembok lepas, selama itu pemain masih bisa menyegelnya
// uang dalam juta rupiah. tetap: hadiahnya tidak dikali titik lemah atau jarak
export const JENIS={amplop:{model:'tikus-amplop',laju:2.3,liuk:3,waktuGigit:3.5,keju:6,uang:50},
 koper:{model:'tikus-koper',laju:2,liuk:1.2,waktuGigit:5,keju:12,uang:150},
 lintah:{model:'hewan-lintah',laju:1.6,liuk:0,keju:20,uang:200,tetap:true}};
// Tikus Koper mengulang tahap ini sambil maju. d: detik, maju: bagian dari lajunya. Boleh ditembak saat intip dan buka (dan selalu saat menggigit).
export const KOPER_SIKLUS=[{n:'lari',d:2.4,maju:1},{n:'intip',d:2.6,maju:.35},{n:'lari',d:2,maju:1},{n:'buka',d:2.8,maju:0}];
// penuh: detik satu Lintah menghabiskan bukti (satu gembok lepas). Lintah pertama muncul di detik "muncul", yang terakhir di detik "akhir"; ulang: jeda sesudah mengulang
export const LINTAH={penuh:20,muncul:25,akhir:95,ulang:4};
// 6 tembakan dari pos yang sama: sebagian serbuan berikutnya (atau beberapa tikus berikutnya di misi bertahan) datang dari samping
export const BETAH={tembakan:6,bagian:.4,bertahan:3},PINDAH=.9;
export const AJAR={koper:2,lama:9}; // tanda Tunggu/Tembak tampil sampai sekian Tikus Koper disegel di misi itu
// Medan tiap misi. bukti: letak koper bukti; putar: arah gembok; tempat: titik menggigit dari koper bukti [x,z]; kamera dan arah: awal di gerbang
export const MEDAN={1:{bukti:[0,0,24.5],putar:0,skala:.62,laju:1,pindah:false,kamera:[0,2.9,33],arah:[0,-.075],tempat:[[-1.5,-.3],[1.5,-.3],[0,-1.5],[-2.6,-1.3],[2.6,-1.3],[-1.2,-2.7],[1.2,-2.7]]},
 lain:{bukti:[-4,0,2],putar:.42,skala:.85,laju:.85,pindah:true,tempat:[[-2.8,-.6],[2.6,-1.6],[-.9,-2.3],[-3.4,-2.2],[1,-2.9],[3.6,-2.9],[-1.8,-3.7]]}};
export const medan=no=>MEDAN[no]||MEDAN.lain;
export const ARAH={gerbang:[.03,-.07],kolam:[.8,-.1],mobil:[-.35,-.15]}; // [yaw, pitch] saat tiba di tiap pos
export const MARAH={kali:1.35,lama:2.5},RUNTUN={perlu:3,kali:1.18},SINEMA={jeda:14,jarak:25,aman:14};
export const didukung=k=>Object.hasOwn(JENIS,k);

const BAGIAN={1:[1],2:[.4,.6],3:[.2,.3,.5],4:[.15,.2,.3,.35]};
// {amplop:10} -> [{tikus:['amplop',...],jarak:9,laju:1}, ...]. Jenis yang belum ada modelnya dilewati.
export function bagiSerbuan(musuh={}){const L=Object.entries(musuh).filter(([k,n])=>didukung(k)&&n>0);if(!L.length)L.push(['amplop',6]);
 const total=L.reduce((a,[,n])=>a+n,0),b=BAGIAN[Math.min(total,total>24?4:3)],hasil=b.map(()=>[]);
 for(const[k,n]of L){let jatah=0,sudah=0;b.forEach((q,i)=>{jatah+=q;const sampai=i===b.length-1?n:Math.round(n*jatah+1e-9);for(;sudah<sampai;sudah++)hasil[i].push(k)})}
 return hasil.filter(t=>t.length).map((t,i)=>({tikus:selang(t),jarak:Math.max(2,[9,8,6.5,5.5][i]*Math.min(1,6/t.length)),laju:1+i*.12}))}
// Misi bertahan: detik dibagi rata jadi beberapa bagian yang bisa diulang. t dihitung dari awal misi, tanpa jeda di antara bagian.
const BAGIAN_BERTAHAN=[.3,.33,.37];
export function bagiBertahan(musuh,detik,buruan={}){const L=Object.entries(musuh).filter(([k])=>didukung(k)),d=detik/BAGIAN_BERTAHAN.length;let jatah=0;const sudah={};
 const S=BAGIAN_BERTAHAN.map((q,i)=>{jatah+=q;const t=[];for(const[k,n]of L){const sampai=i===BAGIAN_BERTAHAN.length-1?n:Math.round(n*jatah);for(let j=sudah[k]||0;j<sampai;j++)t.push(k);sudah[k]=sampai}
  return{mulai:i*d,laju:1+i*.1,tikus:selang(t).map((jenis,j)=>({jenis,t:i*d+1+j*(d-1)/t.length}))}});
 const n=buruan.lintah||0;return{serbuan:S,lintah:Array.from({length:n},(_,i)=>({id:i,t:n>1?LINTAH.muncul+(LINTAH.akhir-LINTAH.muncul)*i/(n-1):LINTAH.muncul}))}}
// berapa tikus dari satu serbuan yang datang dari samping
export const dariSamping=(tembakan,jumlah)=>tembakan>=BETAH.tembakan?Math.max(1,Math.round(jumlah*BETAH.bagian)):0;
export const jam=d=>{d=Math.max(0,Math.ceil(d));return Math.floor(d/60)+':'+String(d%60).padStart(2,'0')};
// jenis yang jarang disebar merata di antara yang banyak
const selang=t=>{const n={},m={};t.forEach(k=>n[k]=(n[k]||0)+1);return t.map(k=>{m[k]=(m[k]||0)+1;return[k,(m[k]-.5)/n[k]]}).sort((a,b)=>a[1]-b[1]).map(a=>a[0])};

// senapan dari data/barang.js: kecepatan 35 -> jeda 1,05 dtk, 100 -> 0,17 dtk; magasin 50 -> 5 butir
// setiap level menambah 2 angka, sama dengan batang di menu Senapan
export const sifatSenapan=(s,level=1)=>{const n=2*(Math.max(1,level||1)-1);return{jeda:Math.max(.15,1.05-(s.kecepatan+n-35)*.0135),magasin:Math.max(1,Math.round((s.magasin+n)/10)),isi:3,redam:s.senyap>=90}};

export const kejuTikus=(jenis,{lemah,jarak})=>JENIS[jenis].tetap?JENIS[jenis].keju:Math.round(JENIS[jenis].keju*(lemah?KEJU.lemah:1)*(jarak<DEKAT?KEJU.dekat:1));
export const akurasi=(kena,tembakan)=>tembakan?Math.round(kena/tembakan*100):0;
export const syaratBintang=s=>[!!s.menang,!!s.menang&&!s.lepas,!!s.menang&&akurasi(s.kena,s.tembakan)>=AKURASI_BINTANG];
// s: statistik satu percobaan. Percobaan ulang dari serbuan terakhir membawa tembakan dan gembok lepas yang lama, kejunya mulai dari nol.
export const statistik=()=>({menang:false,keju:0,uang:0,tembakan:0,kena:0,lemah:0,lepas:0,disegel:0,runtunTerbaik:0,terjauh:0});
export const lanjutan=s=>({...statistik(),tembakan:s.tembakan,kena:s.kena,lemah:s.lemah,lepas:s.lepas});
export function hitungHasil(misi,s,gembok){const bintang=syaratBintang(s).filter(Boolean).length;
 return{misi,menang:s.menang,bintang,keju:s.menang?s.keju+KEJU.menang+KEJU.bintang*bintang:Math.floor(s.keju*KEJU.bagianKalah),uangKembali:s.uang,akurasi:akurasi(s.kena,s.tembakan),gembok,tembakan:s.tembakan,kena:s.kena,titikLemah:s.lemah}}
// memasukkan hasil ke simpanan. s.*Baru: hanya yang terjadi di percobaan ini, supaya mengulang tidak menghitung dua kali.
export function catat(cat,h,s,baru=s){cat.keju+=h.keju;cat.uangKembali+=h.uangKembali;if(h.menang)cat.bintang[h.misi]=Math.max(cat.bintang[h.misi]||0,h.bintang);
 const r=cat.rekor,tambah=(k,n)=>r[k]=(+r[k]||0)+n,puncak=(k,n)=>r[k]=Math.max(+r[k]||0,n);
 tambah('segel',s.disegel);tambah('titikLemah',baru.lemah);tambah('tembakan',baru.tembakan);tambah('kena',baru.kena);puncak('beruntun',s.runtunTerbaik);puncak('jarak',Math.round(s.terjauh));
 if(h.menang){tambah('menang',1);puncak('akurasiMenang',h.akurasi);if(h.gembok===1)r.menangSatuGembok=1}return cat}
