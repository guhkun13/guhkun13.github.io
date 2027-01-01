// Data level Five Bells. Menambah level cukup menambah satu entri di LEVEL.
// Tempat (tab menu) ada di TEMPAT; gaya: {dinding,lantai,kayu,plafon,tiang,tali}. Tanpa gaya = Rumah.
// Level: tempat (id TEMPAT), hadiah (kunci KUASA di index.html, didapat bila level ini tamat).
// denah tambahan: ~ air (berisik), = titian (hampir tanpa bunyi). petunjuk.air muncul saat air dekat.
// riakJauh: langkah penjaga di air memberi cincin yang terlihat tembus peti. tanda [x,y,bentuk,warna]: cap cat di peti
// (bulat, segitiga, silang, garis). besi [x0,y0,x1,y1]: ruang berdinding besi. pintu [[x,y]]: kusen pintu besi di petak lorong.
// petunjuk.riak muncul saat penjaga berkecipak di kejauhan. bentuk barang: kotak (bawaan), kunci, buku, kompas.
// denah: P tumpukan peti (penghalang penuh), # dinding, . lantai, L lampu, B barang di meja, S lubang masuk dan keluar.
// goyang {tiap,lama,redam,miring}: tiap `tiap` detik kayu berderit `lama` detik, bunyi buatan pemain hanya terdengar `redam` kali jaraknya,
// kamera miring paling banyak `miring` derajat. gaya (menimpa gaya tempat; terbuka:true = geladak beratap langit, tepi peta jadi pagar rendah).
// atap [x0,y0,x1,y1]: kabin beratap berdinding penuh. tiangKapal [[x,y]]: tiang layar (taruh di petak dinding). penjaga rupa:'juragan'.
// c lilin (jangkauan 90, lentera 170). Paling banyak 16 cahaya per level: lentera + lilin + penjaga berlentera (cahaya bergerak).
// jendela [[x,y,[x0,y0,x1,y1]]]: x,y petak dinding yang menempel lorong; F membuka, angin memadamkan semua lilin di petak x0..x1, y0..y1,
// menutup sendiri dan bisa dipakai lagi sesudah T.jendela detik. petunjuk.jendela muncul di dekat jendela.
// penjaga lentera:true = membawa lentera (cahaya bergerak, tidak padam oleh angin). penjaga hadap = arah jaga untuk rute satu titik (radian, 0 timur, Math.PI barat).
// pendoa [[x,y,arah]]: orang duduk yang tidak melihat, hanya mendengar bunyi di dalam lingkarannya (dengar, bawaan T.dengar 140), lalu memanggil
// penjaga. Tidak bisa dibekap. petunjuk.pendoa muncul saat dekat. altar:true = panggung dan dupa di bawah barang. bentuk mangkuk. gaya.lantai 'tikar'.
// penjaga iring:{ke,sisi} = pengiring penjaga nomor ke (mulai 0), berjalan di sisi -1 kiri atau 1 kanan. Selama semua pengiring rapat, tiap pengiring
// yang lenteranya menyala melihat ke segala arah di dalam cahayanya. Terpancing atau pingsan memecah barisan; sesudahnya ia menyusul lagi.
// penjaga abai:true = tidak pergi memeriksa bunyi. rupa 'kepala' (tongkat berlonceng) dan 'pengiring'. petunjuk.barisan muncul saat rombongan terlihat.
// gaya.langit = halaman tanpa plafon; gedung [[x0,y0,x1,y1]] atap bertingkat di atas blok dinding, untai [[x0,y0,x1,y1]] tali lampion,
// panji [[x,y]] tiang bendera (taruh di petak dinding). penutup [paragraf] = layar penutup sesudah menang. gaya.dinding 'halaman', gaya.lantai 'batu'.
// gaya.soko = tiang merah kuil, gaya.kilap = lantai mengilap (pakai dengan lantai).
// gaya.gua:true = gua batu berlekuk (gua3d), pengganti dinding, lantai, dan plafon biasa. gores [[x,y,arah]] goresan hitungan hari di dinding.
// penjaga buta:true = pemburu buta: cahaya tidak menampakkanmu, ia hanya mendengar, tidak masuk cahaya api, tidak menyalakan lampu. Pilihannya:
// telinga (pengali pendengaran, bawaan 1), dengarDecak (jarak dengar decak, bawaan 260), jawab:n (menjawab decak ke-1, n+1, ...; 1 = selalu).
// obor [[x,y,detik]]: obor yang dinyalakan pemain dengan F; detik = sisa nyala saat mulai (0 atau kosong = padam). Dihitung dalam batas 16 cahaya.
// petunjuk.buta, petunjuk.obor. jawabTeks: kalimat saat decak pertama dijawab. bentuk 'boneka'.
// Semua posisi dalam satuan petak. penjaga: rute patroli; sasaran:true = pembawa barang (barang dicopet darinya).
// sadar: detik sampai korban sadar (0 = tidak ada; selalu diisi). lekas: batas detik bintang Lekas bila sadar 0.
// Opsional: lampu, mulai, keluar (kalau denah tidak cukup), hadap, intip [x,y,arah] (latar menu),
// tetes, ruang [x0,y0,x1,y1,warna], karpet [x,y,lebar,panjang,corak], kain [x,corak,tinggi],
// balok [x,y,tegak], petunjuk {awal,penjaga,lampu,ambil}.
const TEMPAT=[
 {id:'rumah',nama:'Rumah Saudagar'},
 {id:'dermaga',nama:'Dermaga Banjir',gaya:{dinding:'papan',lantai:'basah',kayu:'#4a3a2c',plafon:'#6f8a88',tiang:true,tali:true}},
 {id:'kuil',nama:'Kuil Seribu Lilin',gaya:{dinding:'kuil',lantai:'ubin',kilap:true,kayu:'#451510',plafon:'#8a5a44',soko:true}},
 {id:'gua',nama:'Gua Asal',gaya:{gua:true}}
];
const LEVEL=[
// ---------- Level 1: Lubang Pertama ----------
{id:'rumah1',tempat:'rumah',nama:'Lubang Pertama',barang:'Kotak musik',bentuk:'kotak',sadar:0,lekas:120,
 denah:[
 '####################',
 '#......#.....#.....#',
 '#......#.....#..B..#',
 '#......#..L..#.....#',
 '#......#...........#',
 '#............#.....#',
 '#......#.....#.....#',
 '####.###.....####.##',
 '#..........#.......#',
 '#.S........#.......#',
 '####################'],
 penjaga:[{rute:[[9.5,2.5],[9.5,6.5],[17.5,5.5]]}],
 hadap:-.35,intip:[8.5,5.8,-.8],
 tetes:[[2.5,2.5],[9.5,9],[18,9]],
 ruang:[[0,7,99,99,[.8,.92,.72]],[0,0,7,99,[.5,.72,1.1]],[8,0,12,99,[1.15,.92,.5]],[13,0,99,99,[1.25,.5,.42]]],
 karpet:[[16.5,2.6,3,2.4,'biru'],[10.5,4,2.4,3,'merah']],
 kain:[[2.5,'biru',1.6],[4.5,'biru',1.6],[15.5,'merah',1.8],[17.5,'merah',1.8]],
 balok:[[7,5,1],[13,4,1],[4,7,0],[17,7,0]],
 tujuan:'Ambil kotak musik di kamar anak, di timur laut',pulang:'Bawa kotak musik ke lubang keluar',
 diambil:'Kotak musik di tanganmu.',
 petunjuk:{
  awal:'Klik kanan untuk berdecak: ruangan tampak sebentar. Jalan dengan WASD, menoleh dengan mouse.',
  penjaga:'Ada penjaga. Mengendap itu senyap, lari terdengar. Tombol Shift mengganti lari dan mengendap.',
  lampu:'Di dekat lentera kamu terlihat. Dekati, tatap lenteranya, lalu tekan F untuk memadamkan.',
  ambil:'Kotak musik di tanganmu. Kembali ke lubang tempatmu masuk, di barat daya, lalu tekan F.'}},
// ---------- Level 2: Dapur Tengah Malam ----------
{id:'rumah2',tempat:'rumah',nama:'Dapur Tengah Malam',barang:'Kunci perak',bentuk:'kunci',sadar:40,
 denah:[
 '####################',
 '#....#.......#.....#',
 '#.L..#.......#..B..#',
 '#....#..###..#.....#',
 '#.......###........#',
 '#....#..###..#..L..#',
 '#....#.......#.....#',
 '##.######.######.###',
 '#..................#',
 '#.S.....L..........#',
 '####################'],
 penjaga:[{rute:[[6.5,2.5],[11.5,2.5],[11.5,6.5],[6.5,6.5]]},{rute:[[17.5,8.5],[4.5,8.5]]}],
 hadap:-.2,intip:[7,8.8,-.5],
 tetes:[[3,6],[10.5,1.5],[18,9]],
 ruang:[[0,7,99,99,[.8,.92,.72]],[0,0,5,99,[.5,.72,1.1]],[6,0,12,99,[1.15,.92,.5]],[13,0,99,99,[1.25,.5,.42]]],
 karpet:[[16.5,2.6,3,2.4,'merah'],[9.5,8.5,5,1.2,'biru']],
 kain:[[2.5,'biru',1.6],[8.5,'merah',1.6],[10.5,'merah',1.6],[17.5,'merah',1.8]],
 balok:[[2,7,0],[9,7,0],[16,7,0],[5,4,1],[13,4,1]],
 tujuan:'Ambil kunci perak di meja juru masak, di timur laut',pulang:'Bawa kunci perak ke lubang keluar',
 diambil:'Kunci perak di tanganmu.',sadarTeks:'Kunci peraknya diketahui hilang. Seisi rumah siaga!',
 petunjuk:{
  awal:'Klik kiri untuk melempar kerikil ke titik bidik (tunduk sedikit). Penjaga akan memeriksa bunyinya.',
  ambil:'Kunci perak di tanganmu. Sekitar 40 detik lagi hilangnya diketahui. Kembali ke lubang, lalu tekan F.'}},
// ---------- Level 3: Jubah Kuning (angka persis versi purwarupa) ----------
{id:'rumah3',tempat:'rumah',hadiah:'ibu',nama:'Jubah Kuning',barang:'Lonceng Ibu',sadar:22,
 denah:[
 '########################',
 '#......#.......#.......#',
 '#......#...............#',
 '#......#..##...#.......#',
 '#......#..##...#.......#',
 '#.........##...#.......#',
 '#..............#.......#',
 '#......#.......#.......#',
 '####.###.......###..####',
 '#......................#',
 '#......................#',
 '#...##.....##.....##...#',
 '#...##.....##.....##...#',
 '#......................#',
 '#......................#',
 '########################'],
 lampu:[[8.6,9.6],[17,13.5],[12.6,2],[20.5,5]],mulai:[1.7,14],hadap:-.5,intip:[6.25,10,-.25],
 penjaga:[
  {rute:[[21.5,10],[21.5,14],[7,14],[7,10]]},
  {rute:[[13.5,6.5],[9,6.5],[3,6],[3,2],[5.5,6],[9,2],[13.5,1.8]]},
  {rute:[[17,2.5],[22,2.5],[22,7],[17,6.5]],sasaran:true}],
 tetes:[[2,3],[12.5,6.5],[9,14],[22,13]],
 ruang:[[0,8,99,99,[.8,.92,.72]],[0,0,7,99,[.5,.72,1.1]],[8,0,15,99,[1.15,.92,.5]],[16,0,99,99,[1.25,.5,.42]]],
 karpet:[[19.7,4.5,3.5,3,'merah'],[12,10,5,1.4,'merah'],[4,3.5,3,3,'biru']],
 kain:[[17.5,'merah',1.8],[19.5,'merah',1.8],[21.5,'merah',1.8],[2.5,'biru',1.6],[5.5,'biru',1.6]],
 balok:[[4,8,0],[7,5,1],[7,6,1],[15,2,1],[18,8,0],[19,8,0]],
 tujuan:'Curi lonceng dari orang berjubah kuning di ruang merah, timur laut',pulang:'Bawa loncengnya ke lubang keluar',
 diambil:'Loncengnya sudah di tanganmu.',
 petunjuk:{awal:'Klik kanan untuk berdecak dan melihat ruangan. Hindari cahaya, atau padamkan lampunya.'}},
// ---------- Level 4: Lantai Basah ----------
{id:'dermaga1',tempat:'dermaga',nama:'Lantai Basah',barang:'Buku utang nelayan',bentuk:'buku',sadar:40,
 denah:[
 '####################',
 '#....~~~~~~~~~.....#',
 '#.S..~~~~~~~~~..B..#',
 '#....~~~~~~~~~.....#',
 '##.###~~~#~~~###.###',
 '#....#~~~#~~~#.....#',
 '#....=========.....#',
 '#....#~~~#~~~#..L..#',
 '#....#~~~#~~~#.....#',
 '#.....~~~~~~~......#',
 '####################'],
 lampu:[[16.5,7.5],[9.5,6.2],[17.5,1.4],[3.5,8.5]],
 penjaga:[{rute:[[15.5,5.5],[15.5,8.5],[17.5,6.5],[16.5,5.3]]},{rute:[[3.5,5.5],[3.5,9.4],[8.5,9.4],[3.5,9.4]]}],
 hadap:0,intip:[5.6,6.5,-.12],
 tetes:[[3,9],[8,2],[11,8],[18,9]],
 ruang:[[0,0,4,99,[.75,.95,1.1]],[5,0,13,99,[.7,.95,1.15]],[14,0,99,4,[.75,1,.9]],[14,5,99,99,[1.1,.95,.75]]],
 tujuan:'Ambil buku utang nelayan di gudang timur laut',pulang:'Bawa bukunya ke lubang keluar',
 diambil:'Buku utangnya di tanganmu.',sadarTeks:'Bukunya diketahui hilang. Seluruh dermaga siaga!',
 petunjuk:{
  air:'Air berisik: kecipakmu terdengar penjaga. Titian kayu pucat hampir tanpa bunyi. Tombol Shift mengganti mengendap dan lari.',
  ambil:'Buku di tanganmu. Sekitar 40 detik lagi hilangnya diketahui. Kembali ke lubang, lalu tekan F.'}},
// ---------- Level 5: Gudang Peti ----------
{id:'dermaga2',tempat:'dermaga',nama:'Gudang Peti',barang:'Kompas',bentuk:'kompas',sadar:35,riakJauh:true,
 denah:[
 '####################',
 '#S.................#',
 '#..PP..PP..PP..PP..#',
 '#..PP..PP..PP..PP..#',
 '#~~~~~~....~~~~~~~.#',
 '#..PP..PP..PP..PP..#',
 '#..PP..PP..PP..PP..#',
 '#....L.......L.....#',
 '####.#######~~~~~###',
 '#.......B.#~~~~~~..#',
 '#.........##########',
 '####################'],
 lampu:[[5.5,7.5],[13.5,7.5],[2,10.2],[18.5,1.5]],
 penjaga:[{rute:[[2.5,4.5],[17.5,4.5]]},{rute:[[5.5,7.5],[5.5,1.5]]},{rute:[[13.5,7.5],[13.5,1.5]]}],
 pintu:[[4,8]],besi:[0,9,10,11],
 tanda:[[3,2,'bulat','#b3261a'],[8,3,'segitiga','#b3261a'],[11,2,'silang','#b3261a'],[16,3,'garis','#b3261a'],
  [3,6,'bulat','#1d5c96'],[8,5,'segitiga','#1d5c96'],[11,6,'silang','#1d5c96'],[16,5,'garis','#1d5c96']],
 hadap:.25,intip:[9.6,1.3,1.75],
 tetes:[[14,9],[2,4],[18,4],[9,7]],
 ruang:[[0,8,10,99,[.85,.95,1.2]],[0,0,99,3,[1.05,.95,.85]],[0,4,99,99,[.85,1,1.05]]],
 tujuan:'Ambil kompas di ruang besi, di barat daya',pulang:'Bawa kompas ke lubang keluar di barat laut',
 diambil:'Kompas di tanganmu.',sadarTeks:'Kompasnya diketahui hilang. Seluruh gudang siaga!',
 petunjuk:{
  awal:'Lorong peti ini mirip semua. Cap cat membedakannya: merah di utara, biru di selatan. Klik kanan untuk melihat.',
  riak:'Cincin biru itu langkah penjaga di air, tembus peti: lorong itu terisi. Pilih yang sepi, atau klik kiri melempar kerikil.',
  ambil:'Kompas di tanganmu. Sekitar 35 detik lagi hilangnya diketahui. Kembali ke lubang, lalu tekan F.'}},
// ---------- Level 6: Kapal Juragan ----------
{id:'dermaga3',tempat:'dermaga',hadiah:'ombak',nama:'Kapal Juragan',barang:'Lonceng Ombak',sadar:25,
 gaya:{dinding:'lambung',lantai:'kapal',kayu:'#5c2e1c',terbuka:true,tiang:false,tali:false},
 goyang:{tiap:8,lama:2.5,redam:.2,miring:1.2},atap:[14,3,18,7],tiangKapal:[[5,4],[13,7]],
 denah:[
 '####################',
 '####~~~~~~~~~~~~####',
 '##................##',
 '#...##......####~###',
 '#.L.##..==..###....#',
 '#.......==..~~~.L..#',
 '#...##..==..###....#',
 '#...##......####~###',
 '##................##',
 '#S~~~~~~~~~~~~~~~###',
 '####################'],
 lampu:[[2.5,4.5],[16.8,5.5],[10.5,2.3]],
 penjaga:[
  {rute:[[7.5,3.5],[10.5,3.5],[10.5,7.5],[7.5,7.5]]},
  {rute:[[3.5,2.5],[16.5,2.5]]},
  {rute:[[3.5,8.5],[16.5,8.5]]},
  {rute:[[15.5,4.5],[18.3,4.5],[18.3,6.5],[15.5,6.5]],sasaran:true,rupa:'juragan'}],
 mulai:[1.6,9.4],hadap:-.3,intip:[2.6,7.8,-.55],
 tetes:[[3,9],[9,1.4],[16,9],[18,5]],
 ruang:[[14,3,18,7,[1.08,.76,.6]],[0,0,99,2,[.75,.95,1.15]],[0,8,99,99,[.75,.95,1.15]],[0,3,99,7,[1,.95,.85]]],
 karpet:[[17,5.5,3,2,'merah']],
 tujuan:'Copet Lonceng Ombak dari leher juragan di kabin timur',pulang:'Bawa loncengnya ke lubang keluar di barat daya',
 diambil:'Lonceng Ombak di tanganmu.',sadarTeks:'Juragan sadar loncengnya hilang. Seluruh kapal siaga!',
 petunjuk:{
  awal:'Juragan berjas biru ada di kabin timur. Dekati dari belakang, lalu tekan F untuk mencopet.',
  derit:'Kayu berderit: bunyimu hampir tak terdengar! Seberangi genangan di pintu kabin sekarang, Shift untuk lari.'}},
// ---------- Level 7: Lorong Lilin ----------
{id:'kuil1',tempat:'kuil',nama:'Lorong Lilin',barang:'Kitab nyanyian',bentuk:'buku',sadar:45,
 denah:[
 '####################',
 '#..c..c..c..c..c...#',
 '#..................#',
 '#.##.###.##.######.#',
 '#.#....#.##.#....#.#',
 '###..B.#........L#.#',
 '#.#....#.##.#....#.#',
 '#.######.##.######.#',
 '#..................#',
 '#S..c..c..c..c..c..#',
 '####################'],
 penjaga:[
  {rute:[[14.5,8.5]],hadap:Math.PI},
  {rute:[[18.5,8.5],[18.5,1.5],[2.5,2.2],[18.5,1.5]],lentera:true},
  {rute:[[15,5.5],[8.5,5.5]],lentera:true}],
 jendela:[[0,8,[1,8,18,9]],[8,10,[1,8,18,9]],[8,0,[1,1,18,2]]],
 hadap:-.5,intip:[2.2,8.6,-.05],
 tetes:[[1.5,3.8],[13.5,4.5],[18.5,5.5]],
 ruang:[[0,0,99,2,[1.25,.95,.7]],[0,8,99,99,[1.25,.95,.7]],[2,3,6,7,[.95,.75,1.1]],[0,0,99,99,[1.1,.85,.7]]],
 karpet:[[10,8.5,16,.7,'kuil'],[10,2.4,16,.7,'kuil']],
 kain:[[5,'kuil',1.5],[11,'kuil',1.5],[14,'kuil',1.5],[17,'kuil',1.5]],
 tujuan:'Ambil kitab nyanyian di ruang barat, pintunya di lorong utara',pulang:'Bawa kitabnya ke lubang keluar di barat daya',
 diambil:'Kitab nyanyian di tanganmu.',sadarTeks:'Kitabnya diketahui hilang. Seluruh kuil siaga!',
 petunjuk:{
  jendela:'Lorong ini terang dan dijaga dari ujung timur. Dekati jendela di dinding, lalu tekan F: angin memadamkan semua lilinnya.',
  ambil:'Kitab di tanganmu. Sekitar 45 detik lagi hilangnya diketahui. Kembali ke lubang, lalu tekan F.'}},
// ---------- Level 8: Ruang Doa ----------
{id:'kuil2',tempat:'kuil',nama:'Ruang Doa',barang:'Mangkuk emas',bentuk:'mangkuk',sadar:45,altar:true,
 gaya:{dinding:'doa',lantai:'tikar',kilap:false,plafon:'#6a4a58'},
 denah:[
 '####################',
 '#........##........#',
 '#..c.....##.....c..#',
 '#....##......##....#',
 '#....##..cc..##....#',
 '#........cB........#',
 '#....##..cc..##....#',
 '#....##......##....#',
 '#..c.....##.....c..#',
 '#S.......##........#',
 '####################'],
 pendoa:[[10.5,3.5,Math.PI/2],[10.5,7.5,-Math.PI/2]],
 penjaga:[
  {rute:[[4.5,1.5],[4.5,9.5]]},
  {rute:[[15.5,9.5],[15.5,1.5]]},
  {rute:[[7.5,5.5],[7.5,3.5]]}],
 hadap:-.55,intip:[6.6,7.1,-.45],
 tetes:[[1.5,5.5],[18.5,1.5],[18.5,9.5]],
 ruang:[[7,0,12,99,[.9,.72,.72]],[0,0,6,99,[.65,.68,1.05]],[13,0,99,99,[.82,.62,.95]]],
 karpet:[[6,5.5,6,.8,'doa'],[15,5.5,6,.8,'doa']],
 kain:[[3.5,'doa',1.7],[6.5,'doa',1.7],[13.5,'doa',1.7],[16.5,'doa',1.7]],
 tujuan:'Ambil mangkuk emas di altar tengah',pulang:'Bawa mangkuknya ke lubang keluar di barat daya',
 diambil:'Mangkuk emas di tanganmu.',sadarTeks:'Mangkuknya diketahui hilang. Seluruh kuil siaga!',
 petunjuk:{
  awal:'Mangkuk emas ada di altar terang di tengah, diapit dua pendoa. Klik kanan untuk berdecak dan melihat ruangan.',
  pendoa:'Pendoa tidak melihat, tapi mendengar. Di dalam lingkarannya: tiga langkah, lalu diam sampai tandanya turun. Jangan lari (Shift).',
  ambil:'Mangkuk di tanganmu. Pendoa masih mendengar: keluar pelan-pelan, sekitar 45 detik sebelum hilangnya diketahui. Di lubang, tekan F.'}},
// ---------- Level 9: Arak-arakan ----------
{id:'kuil3',tempat:'kuil',hadiah:'angin',nama:'Arak-arakan',barang:'Lonceng Angin',sadar:35,
 gaya:{dinding:'halaman',lantai:'batu',kilap:false,langit:true,soko:false,kayu:'#5a1a10'},
 denah:[
 '####################',
 '#S.................#',
 '#..................#',
 '#..##..........##..#',
 '#..##...####...##..#',
 '#.......####.......#',
 '#..##...####...##..#',
 '#..##..........##..#',
 '#..................#',
 '#c.......c.......c.#',
 '####################'],
 lampu:[[7.6,5.5],[12.4,5.5],[10.5,1.4]],
 penjaga:[
  {rute:[[13.5,8.3],[6.5,8.3],[6.5,2.7],[13.5,2.7]],sasaran:true,abai:true,rupa:'kepala'},
  {rute:[[13.5,8.3]],iring:{ke:0,sisi:-1},lentera:true,rupa:'pengiring'},
  {rute:[[13.5,8.3]],iring:{ke:0,sisi:1},lentera:true,rupa:'pengiring'},
  {rute:[[18.5,1.5],[18.5,9.5]]},
  {rute:[[2.5,9.4],[9.5,9.4]]}],
 gedung:[[8,4,11,6]],
 untai:[[3,3,8,4],[12,4,17,3],[3,8,8,7],[12,7,17,8],[5,3,15,3],[5,8,15,8]],
 panji:[[3.5,3.5],[16.5,3.5],[3.5,7.5],[16.5,7.5]],
 hadap:.42,intip:[3.2,1.7,.45],
 tetes:[[1.5,9.5],[18.5,1.5],[10,9.5]],
 ruang:[[0,0,99,99,[1,.95,.9]]],
 karpet:[[10,2.7,9,.9,'kuil'],[10,8.3,9,.9,'kuil'],[6.5,5.5,.9,4.7,'kuil'],[13.5,5.5,.9,4.7,'kuil']],
 tujuan:'Copet Lonceng Angin dari tongkat kepala kuil',pulang:'Bawa loncengnya ke lubang keluar di barat laut',
 diambil:'Lonceng Angin di tanganmu.',sadarTeks:'Kepala kuil sadar loncengnya hilang. Seluruh kuil siaga!',
 petunjuk:{
  awal:'Kepala kuil berarak dengan lonceng di tongkatnya. Klik kanan untuk berdecak dan melihat halaman.',
  barisan:'Rombongan rapat melihat ke segala arah. Klik kiri melempar kerikil: pengawalnya pergi, kepala kuil tetap jalan. Copet dari belakang: F.'},
 penutup:['Lonceng Ibu, Lonceng Ombak, Lonceng Angin. Tiga bunyi yang dulu disimpan di tiga tempat terang, jauh darimu.','Orang yang mengurungmu belum menjawab. Di bawah semua ini masih ada gua tempat kamu dibesarkan.']},
// ---------- Level 10: Pulang ----------
{id:'gua1',tempat:'gua',nama:'Pulang',barang:'Boneka kain',bentuk:'boneka',sadar:0,lekas:75,
 denah:[
 '####################',
 '###....#####....####',
 '##......###......###',
 '#S...#........#...##',
 '##..###......###...#',
 '###..#..####..##...#',
 '####....####......##',
 '#####..#####......##',
 '####............B.##',
 '#####........###..##',
 '####################'],
 penjaga:[{rute:[[10,4],[13.5,6.5],[14.8,8.3],[8.8,8.8],[14.8,8.3],[13.5,6.5]],buta:true,jawab:3}],
 obor:[[6.4,6.5,40],[11.5,3.5],[15.4,6.6]],
 hadap:-.2,intip:[7.6,4.2,.1],
 tetes:[[3.5,1.6],[14.5,1.7],[9.5,9.4],[17.5,4.5]],
 gores:[[5.5,1.12,0],[14.6,9-.12,Math.PI]],
 ruang:[[0,0,5,5,[.72,.78,.98]],[12,0,99,99,[.82,.78,.86]],[0,6,11,99,[.78,.74,1]],[0,0,99,99,[.72,.78,.98]]],
 tujuan:'Ambil boneka kain di ruang tenggara gua',pulang:'Bawa bonekanya ke lubang keluar di barat',
 diambil:'Boneka kain di tanganmu.',jawabTeks:'Dari dalam gua, sesuatu menjawab decakmu.',
 petunjuk:{
  awal:'Kamu dibesarkan di sini. Klik kanan untuk berdecak dan melihat gua. Pemburunya buta seperti kamu.',
  buta:'Pemburu ini buta dan hanya mendengar. Lepas WASD dan diam total: ia lewat tanpa tahu kamu ada.',
  obor:'Tatap obor, lalu tekan F untuk menyalakannya. Pemburu tidak berani masuk cahaya api, tetapi obor cepat padam.',
  ambil:'Boneka kainmu dulu. Kembali ke lubang tempatmu masuk, di barat, lalu tekan F.'}}
];
