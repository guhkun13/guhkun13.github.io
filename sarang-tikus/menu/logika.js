// Aturan menu (buka kunci, beli, klaim). Hanya mengubah "cat"; tanpa DOM supaya bisa dites di Node.
import{BAB,MISI}from'../data/misi.js';
import{SENAPAN,LEVEL_MAKS,hargaLevel,KEAHLIAN,BARANG,KEMAMPUAN,hargaKemampuan,SERAGAM,JATAH_HARIAN}from'../data/barang.js';
import{SIAP}from'../data/siap.js';
import{PRESTASI,PANGKAT_PEMAIN}from'../data/prestasi.js';
export const menang=(cat,no)=>(cat.bintang[no]||0)>0;
export const terbuka=(cat,no)=>no>=1&&no<=Math.min(SIAP.misi,MISI.length)&&(no===1||menang(cat,no-1));
export const misiTerakhir=cat=>{let n=1;while(n<Math.min(SIAP.misi,MISI.length)&&menang(cat,n))n++;return n};
// Menu muncul bertahap. Peta, Setelan, Versi selalu ada; angka = misi yang harus sudah dimenangkan.
export const SYARAT_MENU={peta:0,senapan:1,petugas:2,toko:1,prestasi:1,harian:1,album:5,setelan:0,versi:0};
export const menuTampil=(cat,nama)=>SIAP[nama]!==false&&(!SYARAT_MENU[nama]||menang(cat,SYARAT_MENU[nama]));
export function setel(cat,kunci,nilai){if(!(kunci in cat.setelan))return false;cat.setelan[kunci]=!!nilai;return true}

// Belanja: keju tidak pernah minus. Semua fungsi beli mengembalikan {ok, alasan?, kurang?}.
export function bayar(cat,harga){if(!(harga>=0))return{ok:false,alasan:'harga'};if(cat.keju<harga)return{ok:false,alasan:'kurang',kurang:harga-cat.keju};cat.keju-=harga;return{ok:true}}
// Senapan musim 2 dan 3 baru dijual kalau babnya sudah terbuka.
export const musimSampai=cat=>BAB[MISI[misiTerakhir(cat)-1].bab-1].musim;
export function beliSenapan(cat,id){const s=SENAPAN.find(x=>x.id===id);if(!s)return{ok:false,alasan:'tidakada'};if(cat.senapan.punya[id])return{ok:false,alasan:'punya'};if(s.musim>musimSampai(cat))return{ok:false,alasan:'musim'};const r=bayar(cat,s.harga);if(r.ok){cat.senapan.punya[id]=1;cat.senapan.pakai=id}return r}
export function pakaiSenapan(cat,id){if(!cat.senapan.punya[id])return{ok:false,alasan:'belum'};cat.senapan.pakai=id;return{ok:true}}
export function naikSenapan(cat,id){const l=cat.senapan.punya[id];if(!l)return{ok:false,alasan:'belum'};if(l>=LEVEL_MAKS)return{ok:false,alasan:'penuh'};const r=bayar(cat,hargaLevel(l));if(r.ok)cat.senapan.punya[id]=l+1;return r}
// cat.senapan.keahlian['dinas-jitu'] = tingkat yang sudah dibuka (0..3), jadi urutannya pasti.
export function bukaKeahlian(cat,senapan,cabang){const k=KEAHLIAN.find(x=>x.id===cabang),kunci=senapan+'-'+cabang;if(!k||!cat.senapan.punya[senapan])return{ok:false,alasan:'belum'};const t=cat.senapan.keahlian[kunci]||0;if(t>=k.tingkat.length)return{ok:false,alasan:'penuh'};const r=bayar(cat,k.tingkat[t].harga);if(r.ok)cat.senapan.keahlian[kunci]=t+1;return r}

// Toko. Tanggal 'YYYY-MM-DD'; jatah harian hanya maju kalau tanggalnya lebih baru (jam dimundurkan tidak dihitung).
export const KIRIMAN={keju:40,barang:'umpan'},PAKET={barang:['perangkap','perkakas'],harga:150};
export function tawaran(hari){const L=BARANG.filter(b=>!b.tetap),b=L[[...hari].reduce((n,c)=>n+c.charCodeAt(0),0)%L.length];return{barang:b,harga:Math.round(b.harga*2/30)*10}}
const tambah=(cat,id)=>{cat.stok[id]=(cat.stok[id]||0)+1};
export function beliBarang(cat,id,harga){const b=BARANG.find(x=>x.id===id);if(!b)return{ok:false,alasan:'tidakada'};if(b.tetap&&cat.stok[id])return{ok:false,alasan:'punya'};const r=bayar(cat,harga??b.harga);if(r.ok)tambah(cat,id);return r}
export const beliTawaran=(cat,hari)=>{const t=tawaran(hari);return beliBarang(cat,t.barang.id,t.harga)};
export function beliPaket(cat){const r=bayar(cat,PAKET.harga);if(r.ok)PAKET.barang.forEach(id=>tambah(cat,id));return r}
export const adaKiriman=(cat,hari)=>hari>cat.kiriman;
export function ambilKiriman(cat,hari){if(!adaKiriman(cat,hari))return{ok:false,alasan:'sudah'};cat.kiriman=hari;cat.keju+=KIRIMAN.keju;tambah(cat,KIRIMAN.barang);return{ok:true}}

// Petugas. Seragam hanya penampilan.
export const KEMAMPUAN_MAKS=10;
export function naikKemampuan(cat,id){if(!KEMAMPUAN.some(k=>k.id===id))return{ok:false,alasan:'tidakada'};const l=cat.kemampuan[id]||0;if(l>=KEMAMPUAN_MAKS)return{ok:false,alasan:'penuh'};const r=bayar(cat,hargaKemampuan(l));if(r.ok)cat.kemampuan[id]=l+1;return r}
export function pilihSeragam(cat,id){const s=SERAGAM.find(x=>x.id===id);if(!s)return{ok:false,alasan:'tidakada'};if(!cat.seragam.punya[id]){const r=bayar(cat,s.harga);if(!r.ok)return r;cat.seragam.punya[id]=true;cat.seragam.pakai=id;return{ok:true,baru:true}}cat.seragam.pakai=id;return{ok:true}}
export const jumlahPrestasi=cat=>PRESTASI.filter(p=>cat.prestasi[p.no]).length;
export const pangkat=cat=>{const n=jumlahPrestasi(cat);return[...PANGKAT_PEMAIN].reverse().find(p=>n>=p.butuh)};

// Jatah harian: urut = berapa kali sudah diambil. Hari terlewat tidak mengulang, jam dimundurkan tidak dihitung.
export const adaJatah=(cat,hari)=>hari>cat.harian.terakhir;
export function ambilJatah(cat,hari){if(!adaJatah(cat,hari))return{ok:false,alasan:'sudah'};const h=JATAH_HARIAN[cat.harian.urut%JATAH_HARIAN.length];cat.keju+=h.keju;if(h.barang)tambah(cat,h.barang);cat.harian={urut:cat.harian.urut+1,terakhir:hari};return{ok:true,hadiah:h}}
// Prestasi: [nilai sekarang, sasaran]. Yang dibaca dari cat.rekor harus dicatat jalur A (kecuali nyaris dan akurasi, lihat hasil.js).
const rekor=(k,n)=>c=>[c.rekor[k]||0,n],jumlahBintang=c=>Object.values(c.bintang).reduce((n,b)=>n+b,0),jumlahSenapan=c=>Object.keys(c.senapan.punya).length;
export const SYARAT={1:rekor('segel',1),2:rekor('segel',100),3:rekor('segel',500),4:rekor('titikLemah',25),5:rekor('titikLemah',150),6:rekor('jarak',350),
 7:c=>[+menang(c,5),1],8:c=>[+menang(c,10),1],9:c=>[jumlahBintang(c),9],10:c=>[jumlahBintang(c),MISI.length*3],11:c=>[jumlahSenapan(c)-1,1],12:c=>[jumlahSenapan(c),SENAPAN.length],
 13:rekor('nyaris',1),14:rekor('akurasi',90),15:rekor('beruntun',10),16:rekor('tolakAmplop',5),17:rekor('studiSatuMisi',3),18:rekor('pusing',10)};
export const kemajuan=(cat,no)=>{if(cat.prestasi[no])return 1;const[n,t]=SYARAT[no](cat);return Math.max(0,Math.min(1,n/t))};
// Membuka prestasi yang syaratnya terpenuhi dan membayar kejunya sekali. Mengembalikan yang baru terbuka.
export function cairkanPrestasi(cat){const baru=PRESTASI.filter(p=>!cat.prestasi[p.no]&&kemajuan(cat,p.no)>=1);for(const p of baru){cat.prestasi[p.no]=true;cat.keju+=p.keju}return baru}
