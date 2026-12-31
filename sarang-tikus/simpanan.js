// Simpanan pemain ("cat"). Bentuknya kontrak bersama: jangan mengubah nama kolom yang sudah ada.
const KUNCI='sarang-tikus-v1';
export const kosong=()=>({
 keju:0,uangKembali:0,            // uangKembali tidak bisa dibelanjakan, hanya memulihkan kampung
 bintang:{},                      // {nomorMisi: 0..3}
 senapan:{pakai:'dinas',punya:{dinas:1},keahlian:{}}, // punya: {id: level}, keahlian: {'dinas-jitu': 0..3}
 kemampuan:{},seragam:{pakai:'dinas',punya:{dinas:true}},
 stok:{},                         // {idBarang: jumlah}; barang tetap = 1
 prestasi:{},rekor:{},            // rekor: angka bebas untuk syarat prestasi
 harian:{urut:0,terakhir:''},kiriman:'', // tanggal lokal 'YYYY-MM-DD'
 album:{},setelan:{suara:true,musik:true,kameraPeluru:true,teksBesar:false,butaWarna:false},versiDibaca:''});
const angka=v=>Number.isFinite(+v)&&+v>0?Math.floor(+v):0,obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
export function rapikan(s){const k=kosong();s=obj(s);for(const n in k){if(typeof k[n]==='number')k[n]=angka(s[n]);else if(typeof k[n]==='string')k[n]=typeof s[n]==='string'?s[n]:'';else k[n]={...k[n],...obj(s[n])}}
 k.senapan.punya={dinas:1,...obj(k.senapan.punya)};k.senapan.keahlian=obj(k.senapan.keahlian);if(!k.senapan.punya[k.senapan.pakai])k.senapan.pakai='dinas';k.seragam.punya={dinas:true,...obj(k.seragam.punya)};if(!k.seragam.punya[k.seragam.pakai])k.seragam.pakai='dinas';return k}
export function muat(){try{return rapikan(JSON.parse(localStorage.getItem(KUNCI)))}catch{return kosong()}}
export function simpan(cat){try{localStorage.setItem(KUNCI,JSON.stringify(cat));return true}catch{return false}}
