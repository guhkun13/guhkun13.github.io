import{kata}from'./bahasa.js?v=cfbfb428';
// Isi level dan pengatur serbuan. Tanpa three.js supaya bisa diuji sendiri.
// ===== ANGKA KARGO (misi 8): semua yang bisa disetel ada di sini. Isi serbuannya di baris serbuan misi 8. =====
export const KARGO={
 tahan:100,                         // ketahanan penuh
 gigit:{pelari:.9,perisai:1.8},     // ketahanan yang hilang per gigitan
 jeda:1.25,                         // detik antar gigitan satu kecoa
 bagian:{pelari:.5,perisai:.5},     // bagian tiap serbuan yang mengejar kargo (0 sampai 1, dibulatkan); sisanya memburu pemain
 bintang:.7,                        // sisa ketahanan untuk bintang ketiga
 ulang:.5,                          // ulang dari serbuan ke-n: ketahanan sama seperti saat serbuan itu datang, paling sedikit segini
 jarak:200};                        // meter dari pos tengah
// ===== ANGKA MALAM (misi 11): semua yang bisa disetel ada di sini. Isi serbuannya di baris serbuan misi 11. =====
export const MALAM={
 pekat:.0085,                       // tebal gelap; makin besar makin pendek jarak pandang
 bulan:.55,                         // kekuatan cahaya bulan
 lingkungan:.14,                    // cahaya sekitar (senapan dan yang dekat)
 tanda:80,                          // meter: lebih jauh dari ini musuh tidak diberi penanda
 suar:[[55,-.55],[115,.5],[185,-.4],[260,.45]], // [jarak m, posisi di lebar lantai: -1 kiri, 1 kanan]
 radius:20,                         // meter: jangkauan cahaya satu suar (juga untuk bintang ketiga)
 kuat:340,                          // kekuatan lampu suar
 kolam:.42,                         // terangnya kolam cahaya di tanah (0 sampai 1)
 mata:.13,                          // ukuran mata dari dekat (m)
 pxMata:3.4,                        // ukuran mata paling kecil di layar (piksel)
 warnaMata:0xffdd33,
 bintang:4};                        // robohkan sebanyak ini di dalam cahaya suar untuk bintang ketiga
// ===== ANGKA TELUR (misi 12): semua yang bisa disetel ada di sini. Isi serbuannya di baris serbuan misi 12. =====
export const TELUR={
 kelompok:[[160,-.35,1],[110,.45,2],[210,.3,0],[255,-.3,3]], // [jarak m, posisi di lebar lantai: -1 kiri 1 kanan, urutan menetas]
 isiKelompok:3,                     // telur per kelompok (4 x 3 = 12)
 awal:45,                           // detik sampai telur pertama menetas, dihitung sejak kawanan tahu posisimu
 jedaKelompok:32,                   // jeda antar kelompok (detik)
 jedaTelur:5,                       // jeda antar telur dalam satu kelompok (detik)
 genting:20,                        // sisa detik saat telur mulai memerah dan berdenyut
 pelari:2,                          // Pelari yang keluar dari satu telur
 gagal:4,                           // misi gagal saat telur sebanyak ini menetas
 nilai:15,                          // kitin per telur yang dihancurkan
 lebar:.6,tinggi:.85,               // jari-jari telur mendatar dan tegak (m); sekaligus sasaran tembak
 nyala:.55};                        // terang telur di gelap
// ===== ANGKA KEPUNG (misi 13): semua yang bisa disetel ada di sini. Isi serbuannya di baris serbuan misi 13. =====
export const KEPUNG={
 jeda:[4,11,18],                    // detik sebelum kelompok tebing ke-1, 2, 3 mulai turun (urutan arahnya diacak tiap serbuan)
 naik:[4,8],                        // seberapa dalam di tebing mereka muncul (m mendatar); 4 = sekitar 13 m tinggi, 8 = sekitar 32 m
 dinding:.7,                        // laju di tebing (bagian dari laju biasa, diukur di permukaan batu)
 sisi:[-14,34],                     // tebing kiri dan kanan: jarak muncul di depan pos (m, minus = di belakang)
 belakang:26,                       // lebar tebing belakang tempat mereka muncul (m ke kiri dan kanan)
 depan:[190,280],                   // jarak kelompok depan (m)
 suar:[[0,-72],[-46,-12],[46,-12],[0,30]], // letak empat suar [x, z]: depan, kiri, kanan, belakang
 radar:110,                         // hitungan empat arah hanya menghitung yang sedekat ini (m)
 dekat:22,                          // meter: hitungan arah memerah dan peringatan belakang muncul
 macet:45,                          // detik tanpa ada yang roboh di serbuan terakhir sebelum yang bersembunyi keluar menyerbu
 keluar:9,                          // laju mereka saat keluar (m/dtk, sebelum dikali .75)
 bintang:5};                        // tembak sebanyak ini yang datang dari tebing belakang untuk bintang ketiga
// ===== ANGKA PULANG (misi 14): semua yang bisa disetel ada di sini. Isi serbuannya di baris serbuan misi 14. =====
export const PULANG={
 garis:[-48,-24,0],                 // letak tiga pos (m ke depan dari pos biasa, minus = lebih dekat ke sarang)
 tiap:2,                            // serbuan di tiap pos sebelum jalan mundur terbuka (jumlah serbuan = tiap x banyak pos)
 sisa:3,                            // jalan terbuka saat musuh tinggal sebanyak ini ...
 tahan:70,                          // ... atau sesudah sekian detik sejak serbuan terakhir di pos itu datang
 batas:10,                          // detik untuk menekan S sebelum mundur sendiri
 lari:3.5,                          // lama lari ke pos berikutnya (detik), tidak bisa menembak
 jeda:3,                            // jeda sesudah tiba, sebelum serbuan datang (detik)
 suar:[[10,-150],[-16,-96],[15,-58],[-13,-22]]}; // letak empat suar [x, z] di sepanjang jalan pulang
// ===== ANGKA RATU MERAH (misi 15): semua yang bisa disetel ada di sini. Isi serbuannya di baris serbuan misi 15. =====
export const RATU_MERAH={
 sisa:[5,5,4],                      // tembakan untuk menghancurkan telur, perut, kepala (telur paling banyak 5)
 besar:3.2,                         // ukuran badan (Ratu muda 2.6)
 laju:2.6,                          // laju awal (m/dtk, sebelum dikali .75)
 marah:1.2,                         // pengali laju tiap satu bagian hancur
 jerit:4,                           // Pelari yang keluar tiap satu bagian hancur
 ludah:14,awal:12,                  // detik antar semburan asam, semburan pertama
 kitin:700,                         // hadiah merobohkannya (sesudah menang pertama turun seperti Ratu lain)
 pantul:3};                         // paling banyak pantulan untuk bintang ketiga
export const LEVEL=[
 {nama:kata('Pendaratan','Landing'),ajar:kata('Kawanan Pelari belum tahu kamu di sini. Pilih tembakan pertamamu.','The Runner swarm does not know you are here. Choose your first shot.'),baru:kata('Musuh: Pelari, cepat dan zig-zag.','Enemy: Runner, fast and zigzagging.'),serbuan:[{p:4,d:[290,370]},{p:6,d:[300,420]}],bintang:[kata('Tiga headshot','Three headshots'),s=>s.hs>=3]},
 {nama:kata('Punggung baja','Steel backs'),ajar:kata('Pelat punggungnya memantulkan peluru. Tembak kepala, atau perut saat ia berdiri.','Its back plate deflects bullets. Shoot the head, or the belly when it stands up.'),baru:kata('Musuh baru: Perisai.','New enemy: Shieldback.'),serbuan:[{p:5,d:[300,400]},{p:6,s:1,d:[300,420]},{p:7,s:2,d:[300,440]}],bintang:[kata('Robohkan Perisai lewat perut','Kill a Shieldback through the belly'),s=>s.perut>=1]},
 {nama:kata('Jaga suar','Hold the beacon'),ajar:kata('Kapal jemputan datang dalam tiga menit. Bertahan sampai saat itu.','The pickup ship arrives in three minutes. Hold out until then.'),baru:kata('Bertahan 3 menit.','Survive for 3 minutes.'),waktu:180,serbuan:[{p:5,d:[300,400]},{p:6,s:1,d:[300,420]},{p:7,s:1,d:[300,420]},{p:7,s:2,d:[300,440]}],bintang:[kata('Akurasi 70% atau lebih','Accuracy of 70% or more'),s=>s.tembak>=8&&s.kena/s.tembak>=.7]},
 {nama:kata('Hujan asam','Acid rain'),ajar:kata('Jangan betah di satu pos. Saat Peludah menyembur, tekan Q atau T untuk pindah pos.','Do not settle in one post. When a Spitter spits, press Q or T to change post.'),baru:kata('Musuh baru: Peludah. Kantong asam di punggungnya bisa meledak.','New enemy: Spitter. The acid sac on its back can explode.'),pos:true,serbuan:[{p:4,l:1,d:[320,400]},{p:6,s:1,l:2,d:[320,430]},{p:6,s:2,l:3,d:[330,440]}],bintang:[kata('Robohkan kecoa lain dengan ledakan kantong asam','Kill another roach with an acid sac blast'),s=>s.ledak>=1]},
 {nama:kata('Ratu muda','Young Queen'),ajar:kata('Kecoa pucat berduri merah itu Pemanggil. Ia bersembunyi jauh dan memanggil kawanan. Robohkan sebelum durinya menyala.','The pale roach with red spines is a Caller. It hides far away and calls the swarm. Kill it before its spines glow.'),baru:kata('Musuh baru: Pemanggil. Bos: Ratu muda.','New enemy: Caller. Boss: Young Queen.'),pos:true,serbuan:[{p:3,m:1,d:[320,400]},{p:4,s:1,l:1,m:1,d:[320,420]},{p:4,l:1,r:1,d:[320,400]}],bintang:[kata('Robohkan semua Pemanggil sebelum ia memanggil','Kill every Caller before it calls'),s=>s.pemanggil>=2&&!s.panggil],tutup:kata('Ratu muda tumbang. Wilayah kedua terbuka: Ngarai Angin.','The Young Queen is down. Second region unlocked: Wind Canyon.')},
 {nama:kata('Sayap di tebing','Wings on the cliff'),ajar:kata('Lihat ke atas. Penerbang bertengger di tebing, meluncur, lalu menukik ke posmu. Tekan Q atau T begitu peringatan merah muncul.','Look up. Flyers perch on the cliffs, glide, then dive on your post. Press Q or T as soon as the red warning appears.'),baru:kata('Wilayah baru: Ngarai Angin. Musuh baru: Penerbang.','New region: Wind Canyon. New enemy: Flyer.'),pos:true,wilayah:1,alun:true,serbuan:[{p:4,t:1,d:[300,380]},{p:7,s:2,t:2,d:[300,400]},{p:7,s:2,t:3,d:[300,420]}],bintang:[kata('Jatuhkan Penerbang lewat pangkal sayapnya','Bring down a Flyer by its wing base'),s=>s.jatuh>=1],tutup:kata('Ini baru mulut ngarai. Lebih dalam, ada yang memanggil.','This is only the mouth of the canyon. Deeper in, something is calling.')},
 {nama:kata('Yang memanggil','The one who calls'),ajar:kata('Setiap selesai memanggil, Pemanggil lari ke persembunyian baru. Dengarkan dari sisi mana suaranya, lalu cari lagi.','After every call, the Caller runs to a new hiding place. Listen for which side the sound comes from, then find it again.'),baru:kata('Pemanggil kini berpindah tempat.','Callers now change hiding places.'),pos:true,wilayah:1,alun:true,pindah:{maks:3,laju:8,d:[270,372]},serbuan:[{p:4,m:1,d:[300,380]},{p:5,s:1,m:1,d:[300,400]},{p:4,s:2,m:1,t:2,d:[300,420]}],bintang:[kata('Robohkan Pemanggil saat ia lari ke persembunyian baru','Kill a Caller while it runs to a new hiding place'),s=>s.lariP>=1],tutup:kata('Ngarai kembali sunyi. Kapal kargo sudah di atas sana.','The canyon is quiet again. A cargo ship is on its way.')},
 {nama:kata('Kargo jatuh','Fallen cargo'),ajar:kata('Kargo bantuan jatuh 200 m di depan posmu. Sebagian kecoa menggerogotinya, sisanya memburumu. Yang bertanda biru mengincar kargo.','A supply crate fell 200 m in front of your post. Some roaches gnaw at it, the rest hunt you. The ones marked blue are after the cargo.'),baru:kata('Kargo hancur berarti misi gagal.','If the cargo is destroyed, the mission fails.'),pos:true,wilayah:1,alun:true,kargo:true,serbuan:[{p:5,s:1,d:[300,380]},{p:6,s:1,l:1,t:1,d:[300,400]},{p:6,s:2,l:1,t:2,d:[300,420]}],bintang:[kata(`Kargo tersisa ${KARGO.bintang*100}% atau lebih`,`Cargo at ${KARGO.bintang*100}% or more`),s=>s.kargo>=KARGO.bintang*100],tutup:kata('Kargo aman. Tetapi langit di barat menghitam.','The cargo is safe. But the western sky is turning black.')},
 {nama:kata('Badai buta','Blind storm'),ajar:kata('Debu menutup pandangan. Dengarkan deriknya dari kiri atau kanan, dan tunggu angin jeda untuk melihat lebih jauh.','Dust hides everything. Listen for their clicking on the left or right, and wait for the wind to drop to see farther.'),baru:kata('Jarak pandang pendek. Yang di balik debu tidak diberi penanda.','Short visibility. Whatever is behind the dust gets no marker.'),pos:true,wilayah:1,alun:true,badai:true,sembunyi:[125,170],serbuan:[{p:5,d:[150,200]},{p:6,s:2,t:2,d:[180,240]},{p:7,s:2,t:2,m:1,d:[180,250]}],bintang:[kata('Robohkan 3 kecoa dari 150 m atau lebih','Shoot down 3 roaches from 150 m or farther'),s=>s.jauhB>=3],tutup:kata('Badai reda. Ada yang besar menempel di dinding ngarai.','The storm passes. Something huge is clinging to the canyon wall.')},
 {nama:kata('Ratu tebing','Cliff Queen'),ajar:kata('Ratu menempel di dinding ngarai dan menyembur asam. Pindah pos saat peringatan hijau muncul, lalu tembak bagian yang menyala.','The Queen clings to the canyon wall and spits acid. Change post when the green warning appears, then shoot the glowing part.'),baru:kata('Bos: Ratu tebing. Ia melompat tiap satu bagian tubuhnya hancur.','Boss: Cliff Queen. She leaps each time part of her body is destroyed.'),pos:true,wilayah:1,alun:true,tebing:true,serbuan:[{p:5,s:2,d:[300,390]},{p:5,s:1,l:2,t:2,d:[300,400]},{p:5,s:1,l:1,t:2,r:1,d:[300,400]}],bintang:[kata('Paling banyak 2 tembakan memantul dari Ratu','At most 2 shots bounce off the Queen'),s=>s.salah<=2],tutup:kata('Ngarai Angin bersih. Di ujungnya, sebuah mulut gua berdenyut dalam gelap.','Wind Canyon is clear. At its far end, a cave mouth pulses in the dark.')},
 {nama:kata('Mulut sarang','Mouth of the nest'),ajar:kata('Malam. Dari jauh hanya matanya yang tampak, dan kepalanya ada di antara dua titik itu. Di dalam cahaya suar, badannya terlihat.','Night. From far away you only see their eyes, and the head is between those two dots. Inside the flare light, their bodies show.'),baru:kata('Wilayah baru: Sarang Dalam. Yang jauh di gelap tidak diberi penanda.','New region: Deep Nest. Nothing far off in the dark gets a marker.'),pos:true,wilayah:1,malam:true,serbuan:[{p:6,d:[280,370]},{p:8,s:2,l:1,d:[280,390]},{p:6,s:3,l:2,m:1,d:[280,390]}],bintang:[kata(`Robohkan ${MALAM.bintang} kecoa di dalam cahaya suar`,`Kill ${MALAM.bintang} roaches inside the flare light`),s=>s.suar>=MALAM.bintang],tutup:kata('Mulut sarang sunyi. Di dalamnya, ribuan telur.','The mouth of the nest is quiet. Inside, thousands of eggs.')},
 {nama:kata('Ladang telur','Egg field'),ajar:kata(`Dua belas telur menyala di gelap. Tembak sebelum menetas: yang berdenyut merah paling dulu. ${TELUR.gagal} telur menetas berarti gagal.`,`Twelve eggs glow in the dark. Shoot them before they hatch, the ones pulsing red first. If ${TELUR.gagal} eggs hatch, you fail.`),baru:kata('Hancurkan 12 telur sebelum menetas.','Destroy 12 eggs before they hatch.'),pos:true,wilayah:1,malam:true,telur:true,serbuan:[{p:6,l:1,d:[280,380]},{p:8,s:2,l:1,m:1,d:[280,390]},{p:8,s:3,l:2,m:1,d:[280,390]}],bintang:[kata('Tidak ada telur yang menetas','No egg hatches'),s=>s.menetas===0],tutup:kata('Ladang telur hancur. Dari terowongan, derap kaki datang dari segala arah.','The egg field is destroyed. From the tunnels, footsteps come from every direction.')},
 {nama:kata('Dikepung','Surrounded'),ajar:kata('Mereka turun dari tebing kiri, kanan, dan belakang. Tekan S untuk balik badan, dan lihat hitungan empat arah di kiri atas.','They climb down the left, right and rear cliffs. Press S to turn around, and watch the four-way count at the top left.'),baru:kata('Serbuan dari empat arah. Kamu bisa berputar penuh.','Waves from four directions. You can turn all the way around.'),pos:true,wilayah:1,malam:true,kepung:true,serbuan:[{p:6,s:1},{p:6,s:2,l:1,t:1},{p:6,s:2,l:1,t:2,m:1},{p:6,s:2,l:2,t:2,m:1}].map(s=>({...s,kepung:true,d:KEPUNG.depan})),bintang:[kata(`Tembak ${KEPUNG.bintang} kecoa yang datang dari belakang`,`Shoot ${KEPUNG.bintang} roaches that came from behind`),s=>s.belakang>=KEPUNG.bintang],tutup:kata('Kepungan pecah. Saatnya mencari jalan pulang.','The siege is broken. Time to find a way home.')},
 {nama:kata('Jalan pulang','The way home'),ajar:kata('Kapal jemputan ada di belakang. Tahan tiap pos dua serbuan, lalu tekan S untuk lari mundur ke pos berikutnya. Yang kamu tinggalkan akan mengejar.','The pickup ship is behind you. Hold each post for two waves, then press S to run back to the next one. Whatever you leave alive will follow.'),baru:kata('Mundur lewat tiga pos.','Fall back through three posts.'),pos:true,wilayah:1,malam:true,pulang:true,serbuan:[{p:5,s:1},{p:4,s:1,l:1,t:1},{p:5,s:1,l:1,t:1,m:1},{p:4,s:2,l:1,t:1},{p:4,s:1,l:1,t:1,m:1},{p:4,s:2,l:1,t:2}].map(s=>({...s,d:[260,360]})),bintang:[kata('Tidak meninggalkan kecoa hidup saat mundur (Pemanggil tidak dihitung)','Leave no roach alive when you fall back (Callers do not count)'),s=>s.mundur>=PULANG.garis.length-1&&!s.tinggal],tutup:kata('Kamu sampai di titik jemput. Lalu tanah bergetar: sesuatu yang sangat besar menyusul.','You reach the pickup point. Then the ground shakes: something huge is coming after you.')},
 {nama:kata('Ratu Merah','Red Queen'),ajar:kata('Semua penghuni sarang keluar. Ratu Merah datang di serbuan terakhir: ia menyembur asam, dan tiap bagiannya yang hancur membuatnya menjerit memanggil bala lalu berjalan lebih cepat.','The whole nest is coming out. The Red Queen arrives with the last wave: she spits acid, and every part you destroy makes her shriek for help and walk faster.'),baru:kata('Bos akhir: Ratu Merah. Robohkan dia dan seluruh sarang runtuh.','Final boss: the Red Queen. Kill her and the whole nest collapses.'),pos:true,wilayah:1,malam:true,merah:true,serbuan:[{p:6,s:2},{p:6,s:2,l:2,t:2},{p:7,s:2,l:1,t:2,m:2},{p:7,s:2,l:2,t:2,m:1,r:1}].map(s=>({...s,d:[260,370]})),bintang:[kata(`Paling banyak ${RATU_MERAH.pantul} tembakan memantul dari Ratu`,`At most ${RATU_MERAH.pantul} shots bounce off the Queen`),s=>s.salah<=RATU_MERAH.pantul],tutup:kata('Ratu Merah tumbang. Nara-4 akhirnya sunyi.','The Red Queen is dead. Nara-4 is finally quiet.')}];
// wilayah: medan yang dipakai, 0 Dataran Karat, 1 Ngarai Angin. malam: Sarang Dalam, medan ngarai dalam gelap (malam.js). alun: angin kencang bergelombang dengan jeda tenang. serbuan: p Pelari, s Perisai, l Peludah, m Pemanggil, r Ratu, t Penerbang
// badai: debu menutup pandangan. sembunyi: jarak sembunyi Pemanggil. tebing: Ratu menempel di dinding ngarai
// kepung: serbuan darat datang dari empat arah, pemain bisa berputar penuh (angka di KEPUNG)
// pulang: pos berpindah mundur tiap beberapa serbuan (angka di PULANG)
// telur: ada ladang telur yang harus dihancurkan (telur.js)
// pindah: Pemanggil lari ke persembunyian baru sesudah tiap panggilan (maks panggilan per Pemanggil, laju lari m/dtk, d jarak sembunyi). kargo: ada kargo yang harus dijaga
export const HADIAH=n=>100+20*(n+1);
// api: lahir(serbuan,tenang,sisi), betah() = -1/1 bila pemain terlalu lama di satu pos (0 bila tidak), sisa() = musuh hidup, sembunyi() = tersisa Pemanggil saja, telur() = telur yang masih utuh, bangun(), kabar(teks), nyawa()
export function buatMisi(n,api,dari=0){const L=LEVEL[n],m={n,ke:dari,fase:'jeda',t:0,sisaWaktu:L.waktu?Math.max(60,L.waktu-dari*40):0,mulai:dari>0,total:L.serbuan.length};
 const lepas=()=>{const s=L.serbuan[Math.min(m.ke,m.total-1)],tenang=m.ke===0,sisi=L.pos&&!tenang?api.betah():0;api.lahir(s,tenang,sisi);m.fase=tenang?'intai':'serang';m.t=0;m.ke++;if(!tenang)api.kabar(m.ke,sisi)};
 m.mundur=()=>{if(m.fase==='mundur'&&api.mundur(m.ke/PULANG.tiap)){m.fase='jalan';m.t=0}};
 m.bangun=()=>{if(m.fase==='intai'){m.fase='serang';m.t=0;m.mulai=true;api.bangun();api.kabar(m.ke)}};
 m.maju=dt=>{if(m.fase==='menang')return;m.t+=dt;if(L.waktu&&m.mulai){m.sisaWaktu=Math.max(0,m.sisaWaktu-dt);if(m.sisaWaktu<=0){m.fase='menang';return}}
  if(m.fase==='jeda'){if(m.t>=(m.jeda??1))lepas()}
  else if(m.fase==='intai'){if(m.t>25)m.bangun()}
  else if(m.fase==='mundur'){if(m.t>=PULANG.batas)m.mundur()}
  else if(m.fase==='jalan'){if(api.tiba()){m.fase='jeda';m.t=0;m.jeda=PULANG.jeda}}
  else{const sisa=api.sisa(),habis=!L.waktu&&m.ke>=m.total;if(habis){if(!sisa&&!api.telur?.()){m.fase='menang'}}
   else if(L.pulang&&m.ke%PULANG.tiap===0){if(m.t>8&&sisa<=PULANG.sisa||m.t>PULANG.tahan){m.fase='mundur';m.t=0;api.ajak()}}
   // napas setelah puncak: lebih panjang kalau pemain terluka
   else if(L.waktu?(!sisa&&m.t>22||m.t>40):!sisa||(sisa===1||api.sembunyi?.())&&m.t>50){m.fase='jeda';m.t=0;m.jeda=api.nyawa()<=1?9:5.5}}};
 return m}
