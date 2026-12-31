// Senapan yang bisa dibeli. Angka di sini aman disetel sendiri.
// jeda: detik sesudah menembak sebelum bolt bergerak. bolt: pengali laju bolt. isi: pengali laju isi peluru. betah: tembakan dari satu pos sebelum mereka memutar.
export const SENAPAN=[
 {id:'tua',nama:'Senapan tua',ket:'Bawaan kapal. Pelan, tetapi selalu bisa diandalkan.',harga:0,kg:4,magasin:5,jeda:.55,bolt:1,isi:1.25,betah:6,warna:0xffffff},
 {id:'penjelajah',nama:'Penjelajah',ket:'Bolt ringan dan magasin lebih besar.',harga:900,kg:4,magasin:7,jeda:.4,bolt:1.35,isi:1.5,betah:6,warna:0xa9b98a},
 {id:'penyusup',nama:'Penyusup',ket:'Berperedam: mereka lebih lama menghafal posmu.',harga:2200,kg:4.6,magasin:10,jeda:.35,bolt:1.5,isi:1.5,betah:10,warna:0x6d747c,peredam:true},
 {id:'badai',nama:'Badai',ket:'Semi-otomatis: klik terus tanpa menunggu bolt. Berat.',harga:4600,kg:5.2,magasin:10,jeda:.06,bolt:4,isi:1.6,betah:6,warna:0xd0704a,otomatis:true}];
export const cariSenapan=id=>SENAPAN.find(s=>s.id===id)||SENAPAN[0];
// detik antara dua tembakan
export const selang=s=>s.jeda+1.05/s.bolt;
