// Satu pintu untuk semua model. Jalur B menambah model baru HANYA lewat daftar DAFTAR ini.
import{JENIS_TIKUS,buatTikus}from'./tikus.js';import{buatPetugas,SERAGAM_3D}from'./petugas.js';import{buatSenapan,URUTAN_SENAPAN}from'./senapan.js';import{buatBenda,buatMiniatur,JENIS_BENDA}from'./benda.js';import{V}from'./dasar.js';import{buatLintah}from'./lintah.js';import{buatBukti}from'./bukti.js';import{buatPanitia}from'./bos.js';
const diam=akar=>({akar,dada:V(0,.5,0),gerak(){}});
export const DAFTAR={
 ...Object.fromEntries(JENIS_TIKUS.map(j=>['tikus-'+j,()=>buatTikus(j)])),
 ...Object.fromEntries(Object.keys(SERAGAM_3D).map(j=>['petugas-'+j,()=>diam(buatPetugas(j))])),
 ...Object.fromEntries(URUTAN_SENAPAN.map(j=>['senapan-'+j,()=>diam(buatSenapan(j))])),
 ...Object.fromEntries(JENIS_BENDA.map(j=>['benda-'+j,()=>diam(buatBenda(j))])),
 ...Object.fromEntries(Array.from({length:10},(_,i)=>['miniatur-'+(i+1),()=>diam(buatMiniatur(i+1))])),
 // JALUR B: tambahkan model baru di bawah baris ini
 'hewan-lintah':buatLintah,
 'benda-bukti':buatBukti,
 'tikus-panitia':buatPanitia,
};
export function buatModel(id){const f=DAFTAR[id];if(!f)throw new Error('Model tidak ada: '+id);return f()}
