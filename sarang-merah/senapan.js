import{kata}from'./bahasa.js?v=cfbfb428';
// Senapan yang bisa dibeli. Angka di sini aman disetel sendiri.
// jeda: detik sesudah menembak sebelum bolt bergerak. bolt: pengali laju bolt. isi: pengali laju isi peluru. betah: tembakan dari satu pos sebelum mereka memutar.
export const SENAPAN=[
 {id:'tua',nama:kata('Senapan tua','Old rifle'),ket:kata('Bawaan kapal. Pelan, tetapi selalu bisa diandalkan.','Ship issue. Slow, but always reliable.'),harga:0,kg:4,magasin:5,jeda:.55,bolt:1,isi:1.25,betah:6,warna:0xffffff},
 {id:'penjelajah',nama:kata('Penjelajah','Ranger'),ket:kata('Bolt ringan dan magasin lebih besar.','Lighter bolt and a bigger magazine.'),harga:900,kg:4,magasin:7,jeda:.4,bolt:1.35,isi:1.5,betah:6,warna:0xa9b98a},
 {id:'penyusup',nama:kata('Penyusup','Infiltrator'),ket:kata('Berperedam: mereka lebih lama menghafal posmu.','Suppressed: they take longer to learn your post.'),harga:2200,kg:4.6,magasin:10,jeda:.35,bolt:1.5,isi:1.5,betah:10,warna:0x6d747c,peredam:true},
 {id:'badai',nama:kata('Badai','Storm'),ket:kata('Semi-otomatis: klik terus tanpa menunggu bolt. Berat.','Semi-automatic: keep clicking, no bolt to wait for. Heavy.'),harga:4600,kg:5.2,magasin:10,jeda:.06,bolt:4,isi:1.6,betah:6,warna:0xd0704a,otomatis:true},
 // ganda: satu kena pada Ratu dihitung dua. tembus: pelat Perisai tidak menahan. sentak: kecoa dalam radius ini (m) dari yang kena terhuyung selama lamaSentak detik
 {id:'pemburu',nama:kata('Pemburu Ratu','Queen Hunter'),ket:kata('Satu kena pada Ratu dihitung dua, dan pelat Perisai tertembus.','One hit on a Queen counts as two, and it pierces Shieldback plates.'),harga:7500,kg:5.6,magasin:5,jeda:.5,bolt:1,isi:1.2,betah:6,warna:0x6a4a9a,ganda:true,tembus:true},
 {id:'penahan',nama:kata('Penahan serbuan','Rush Stopper'),ket:kata('Semi-otomatis, 20 peluru. Tiap kena menyentak kecoa di dekatnya sampai terhuyung.','Semi-automatic, 20 rounds. Every hit staggers the roaches nearby.'),harga:6800,kg:5.8,magasin:20,jeda:.08,bolt:4,isi:1.15,betah:6,warna:0x2f6f68,otomatis:true,sentak:9,lamaSentak:1.6}];
export const cariSenapan=id=>SENAPAN.find(s=>s.id===id)||SENAPAN[0];
// detik antara dua tembakan
export const selang=s=>s.jeda+1.05/s.bolt;
