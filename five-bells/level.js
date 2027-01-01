// Data level Five Bells. Menambah level cukup menambah satu entri di LEVEL.
// Tempat (tab menu) ada di TEMPAT; gaya: {dinding,lantai,kayu,plafon,tiang,tali}. Tanpa gaya = Rumah.
// Level: tempat (id TEMPAT), hadiah (kunci KUASA di index.html, didapat bila level ini tamat).
// denah tambahan: ~ air (berisik), = titian (hampir tanpa bunyi). petunjuk.air muncul saat air dekat.
// riakJauh: langkah penjaga di air memberi cincin yang terlihat tembus peti. tanda [x,y,bentuk,warna]: cap cat di peti
// (bulat, segitiga, silang, garis). besi [x0,y0,x1,y1]: ruang berdinding besi. pintu [[x,y]]: kusen pintu besi di petak lorong.
// petunjuk.riak muncul saat penjaga berkecipak di kejauhan. bentuk barang: kotak (bawaan), kunci, buku, kompas.
// denah: P tumpukan peti (penghalang penuh), # dinding, . lantai, L lampu, B barang di meja, S lubang masuk dan keluar.
// gaya (menimpa gaya tempat; terbuka:true = geladak beratap langit, tepi peta jadi pagar rendah).
// atap [x0,y0,x1,y1]: kabin beratap berdinding penuh. tiangKapal [[x,y]]: tiang layar (taruh di petak dinding). penjaga rupa:'juragan'.
// c lilin (jangkauan 90, lentera 170). Paling banyak 16 cahaya per level: lentera + lilin + penjaga berlentera (cahaya bergerak).
// jendela [[x,y,[x0,y0,x1,y1]]]: x,y petak dinding yang menempel lorong; F membuka, angin memadamkan semua lilin di petak x0..x1, y0..y1,
// menutup sendiri dan bisa dipakai lagi sesudah T.jendela detik. petunjuk.jendela muncul di dekat jendela.
// penjaga lentera:true = membawa lentera (cahaya bergerak, tidak padam oleh angin). penjaga hadap = arah jaga untuk rute satu titik (radian, 0 timur, Math.PI barat).
// altar:true = panggung dan dupa di bawah barang. bentuk mangkuk. gaya.lantai 'tikar'.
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
// sorot [{x,y,sudut,laju,lebar,jauh,besar,mati}]: berkas berputar dari titik x,y (petak; harus di petak terbuka). sudut awal dan lebar penuh dalam radian (lebar < 3),
// laju radian per detik (+ searah jarum jam di peta), jauh dalam petak (bawaan 16), besar = ukuran lensa, mati:true = mulai padam. Paling banyak 4.
// Dinding dan tiang membuat bayangan tetap, satu-satunya tempat aman. Beberapa berkas boleh dari satu titik. petunjuk.sorot muncul saat sorot pertama mendekat.
// gaya.kaca:true = menara (menara3d): dinding tepi peta jadi jendela, # yang berdiri sendiri jadi tiang, # lain tembok marmer. rupa 'menara'. bentuk 'lensa'.
// gaya.sekat:true (menara) = hanya petak tepi peta yang jadi jendela, sekat dalam tetap tembok marmer. tangga [[x0,y0,x1,y1]] tangga hiasan mengelilingi blok tembok itu.
// kaget: detik penjaga terpaku sesudah memergoki, sebelum mengejar; selama itu ia belum bisa menangkap (bawaan 0).
// nyalaUlang: detik lampu boleh padam sebelum penjaga yang melihatnya menyalakan lagi (bawaan 16).
// sorot berdiri:true = sumbernya lentera besar yang berdiri di lantai (menghalangi langkah, tidak menghalangi pandangan). Dengan barang di tangan,
// menahan F di dekatnya memadamkan semua sorot: ruang gelap, penjaga silap sebentar, lalu pandangannya lebih pendek. pulangGelap = tujuan sesudah itu.
// akhir:true = level terakhir: kartu pilihan muncul saat lonceng terambil, lalu salah satu AKHIR (bawah berkas) tampil sesudah menang.
// gaya.kubah:true (menara) = kubah kaca berusuk pengganti atap datar. surya [[x,y,jari]] = lantai bergambar matahari. rupa 'tuan' = Tuan Lentera.
// petunjuk.buta, petunjuk.obor. jawabTeks: kalimat saat decak pertama dijawab. bentuk 'boneka'.
// penjaga wilayah:[x,y,jari] (hanya buta) = ia tidak pernah keluar dari lingkaran itu; bunyi di luar hanya menariknya sampai ke tepinya. Garis kapur (lingkar) dibuat 1,05 petak lebih lebar: dari luar garis ia tidak pernah teraih. jawabLuar: kalimat saat decak dari luar dijawab.
// Semua posisi dalam satuan petak. penjaga: rute patroli; sasaran:true = pembawa barang (barang dicopet darinya).
// sadar: detik sampai korban sadar (0 = tidak ada; selalu diisi). lekas: batas detik bintang Lekas bila sadar 0.
// Opsional: lampu, mulai, keluar (kalau denah tidak cukup), hadap, intip [x,y,arah] (latar menu),
// tetes, ruang [x0,y0,x1,y1,warna], karpet [x,y,lebar,panjang,corak], kain [x,corak,tinggi],
// balok [x,y,tegak], petunjuk {awal,penjaga,lampu,ambil}.
const TEMPAT=[
 {id:'rumah',nama:'Rumah Saudagar'},
 {id:'dermaga',nama:'Dermaga Banjir',gaya:{dinding:'papan',lantai:'basah',kayu:'#4a3a2c',plafon:'#6f8a88',tiang:true,tali:true}},
 {id:'kuil',nama:'Kuil Seribu Lilin',gaya:{dinding:'kuil',lantai:'ubin',kilap:true,kayu:'#451510',plafon:'#8a5a44',soko:true}},
 {id:'gua',nama:'Gua Asal',gaya:{gua:true}},
 {id:'menara',nama:'Menara Lentera',gaya:{kaca:true}}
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
 atap:[14,3,18,7],tiangKapal:[[5,4],[13,7]],
 denah:[
 '####################',
 '####~~~~~~~~~~~~####',
 '##..........=====~##',
 '#...##......####=###',
 '#.L.##..==..###~...#',
 '#.......==..~~~~L..#',
 '#...##..==..###~~..#',
 '#...##......####~###',
 '##................##',
 '#S~~~~~~~~~~~~~~~###',
 '####################'],
 lampu:[[2.5,4.5],[16.8,5.5],[14.5,1.5]],
 penjaga:[
  {rute:[[7.5,3.5],[10.5,3.5],[10.5,7.5],[7.5,7.5]]},
  {rute:[[3.5,2.5],[14.5,2.5]]},
  {rute:[[3.5,8.5],[16.5,8.5]]},
  {rute:[[16.5,4.6],[17.6,5.6],[18.3,6.4],[18.3,4.5]],sasaran:true,rupa:'juragan'}],
 mulai:[1.6,9.4],hadap:-.3,intip:[2.6,7.8,-.55],
 tetes:[[3,9],[9,1.4],[16,9],[18,5]],
 ruang:[[14,3,18,7,[1.08,.76,.6]],[0,0,99,2,[.75,.95,1.15]],[0,8,99,99,[.75,.95,1.15]],[0,3,99,7,[1,.95,.85]]],
 karpet:[[17.5,5,2.8,1.8,'merah']],
 tujuan:'Copet Lonceng Ombak dari leher juragan di kabin timur',pulang:'Bawa loncengnya ke lubang keluar di barat daya',
 diambil:'Lonceng Ombak di tanganmu.',sadarTeks:'Juragan sadar loncengnya hilang. Seluruh kapal siaga!',
 petunjuk:{
  awal:'Juragan berjas biru ada di kabin timur. Pintu baratnya tergenang dan berisik; pintu utara bertitian kering, tetapi terang. Copet dari belakang: F.'}},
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
  {rute:[[18.5,8.5],[18.5,1.5],[2.5,2.2],[18.5,1.5]]},
  {rute:[[15,5.5],[8.5,5.5]]}],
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
{id:'kuil2',tempat:'kuil',nama:'Ruang Doa',barang:'Mangkuk emas',bentuk:'mangkuk',sadar:30,altar:true,
 gaya:{dinding:'doa',lantai:'tikar',kilap:false,plafon:'#6a4a58'},
 denah:[
 '####################',
 '#........##........#',
 '#..c.....##.....c..#',
 '#....##......##....#',
 '#....##..cc..##....#',
 '#........LB........#',
 '#....##..cc..##....#',
 '#....##......##....#',
 '#..c.....##.....c..#',
 '#S.......##........#',
 '####################'],
 penjaga:[
  {rute:[[4.5,1.5],[4.5,9.5]]},
  {rute:[[15.5,9.5],[15.5,1.5]]},
  {rute:[[7.5,3.5],[12.5,3.5],[12.5,7.5],[7.5,7.5]]}],
 hadap:-.55,intip:[7.45,7.3,-.6],
 tetes:[[1.5,5.5],[18.5,1.5],[18.5,9.5]],
 ruang:[[7,0,12,99,[.9,.72,.72]],[0,0,6,99,[.65,.68,1.05]],[13,0,99,99,[.82,.62,.95]]],
 karpet:[[6,5.5,6,.8,'doa'],[15,5.5,6,.8,'doa']],
 kain:[[3.5,'doa',1.7],[6.5,'doa',1.7],[13.5,'doa',1.7],[16.5,'doa',1.7]],
 tujuan:'Ambil mangkuk emas di altar tengah',pulang:'Bawa mangkuknya ke lubang keluar di barat daya',
 diambil:'Mangkuk emas di tanganmu.',sadarTeks:'Mangkuknya diketahui hilang. Seluruh kuil siaga!',
 petunjuk:{
  awal:'Mangkuk emas ada di altar terang di tengah. Di luar cahaya kamu tidak terlihat: amati putaran penjaga dulu. Klik kanan untuk berdecak.',
  ambil:'Mangkuk di tanganmu. Sekitar 30 detik lagi hilangnya diketahui. Kembali ke lubang, lalu tekan F.'}},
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
  ambil:'Boneka kainmu dulu. Kembali ke lubang tempatmu masuk, di barat, lalu tekan F.'}},
// ---------- Level 11: Pemburu Buta ----------
{id:'gua2',tempat:'gua',nama:'Pemburu Buta',barang:'Daftar nama anak-anak gua',bentuk:'gulungan',sadar:35,
 denah:[
 '####################',
 '#....####....####..#',
 '#.S....#......#....#',
 '#....#....##....#..#',
 '###.####.####.###..#',
 '#....##...##.#.#...#',
 '#............#.#####',
 '##..###...#..#.#...#',
 '#....##..##........#',
 '##......###..##..B.#',
 '####################'],
 penjaga:[{rute:[[14.5,7.5]],hadap:Math.PI/2,buta:true},
  {rute:[[8.5,2.5],[17.5,5.5]],buta:true,jawab:3},
  {rute:[[8.5,6.5],[3.5,8.5],[3.5,5.5]],buta:true,jawab:3}],
 obor:[[14.5,8.78],[10.5,1.5],[5.5,6.5]],
 hadap:.2,intip:[11.4,8.5,0],
 tetes:[[1.5,1.6],[18.5,1.6],[2.5,9.4],[18.5,9.4]],
 gores:[[3.5,1.12,0],[9.4,1.12,0],[10.9,1.12,0],[17.4,10-.12,Math.PI],[15.9,10-.12,Math.PI]],
 ruang:[[15,7,99,99,[.95,.72,.8]],[0,0,6,4,[.66,.86,.96]],[0,5,8,99,[.86,.72,1.04]],[0,0,99,99,[.68,.82,.94]]],
 tujuan:'Ambil daftar nama di ruang tenggara, di balik celah sempit',pulang:'Bawa daftar namanya ke lubang keluar di barat laut',
 diambil:'Daftar nama anak-anak gua di tanganmu.',sadarTeks:'Daftarnya diketahui hilang. Para pemburu gelisah!',jawabTeks:'Seorang pemburu menjawab decakmu dari jauh.',
 petunjuk:{
  awal:'Sekarang ada tiga pemburu. Lepas WASD dan diam, yang berjalan akan lewat. Di sini diam saja tidak cukup.',
  buta:'Pemburu buta. Diam total sampai ia lewat.',
  obor:'Yang berjaga di samping celah tidak akan pergi sendiri. Tatap obor, tekan F: ia mundur dari cahayanya.',
  ambil:'Daftar nama di tanganmu. Sekitar 35 detik lagi hilangnya diketahui. Kembali ke barat laut, lalu tekan F.'}},
// ---------- Level 12: Sang Pelatih ----------
{id:'gua3',tempat:'gua',nama:'Sang Pelatih',barang:'Lonceng Sunyi',hadiah:'sunyi',sadar:30,
 denah:[
 '####################',
 '####............####',
 '##..............####',
 '#.S.##........##...#',
 '##..###......###..##',
 '#..................#',
 '##..###......###..##',
 '#...##........##...#',
 '##................##',
 '####............####',
 '####################'],
 penjaga:[{rute:[[12.5,5.5],[10.5,2.5],[7.5,5.5],[10.5,8.5]],wilayah:[10,5.5,3.05],buta:true,sasaran:true,rupa:'pelatih',telinga:1.3,dengarDecak:700,jawab:1,dengar:3.2},
  {rute:[[16.5,7.5],[16.5,3.5]],buta:true},
  {rute:[[13.5,1.5],[5.5,1.5],[3.5,4.5],[3.5,8.5],[8.5,9.5],[3.5,8.5],[3.5,4.5],[5.5,1.5]],buta:true}],
 obor:[[6.5,2.5],[13.5,8.5],[17.5,5.5]],
 hadap:0,intip:[5.5,5.5,0],
 tetes:[[1.5,5.5],[18.5,5.5],[5.5,9.4],[15.5,1.6]],
 lingkar:[[10,5.5,4.12,.16],[10,5.5,1.6]],
 gantung:[[7.5,3.5],[12.5,3.5],[7.5,7.5],[12.5,7.5],[10,1.6],[10,9.4]],
 ruang:[[5,2,14,8,[1,.86,.62]],[0,0,99,99,[.78,.72,.9]]],
 tujuan:'Ambil Lonceng Sunyi dari ikat pinggang pelatihmu',pulang:'Bawa loncengnya ke lubang keluar di barat',
 diambil:'Lonceng Sunyi di tanganmu.',sadarTeks:'Pelatih sadar loncengnya hilang. Para pemburu gelisah!',
 jawabTeks:'Ia menjawab decakmu: cincin ungu itu tempatnya. Kini ia berjalan ke tempatmu berdecak. Geser selangkah, lalu diam.',
 jawabLuar:'Ia menjawab: cincin ungu itu tempatnya. Ia tidak keluar dari lingkaran kapur. Berdecaklah di dalamnya, geser selangkah, lalu diam.',
 petunjuk:{
  awal:'Pelatihmu membawa loncengmu dan tidak pernah keluar dari lingkaran kapurnya. Masuk ke sana, lalu klik kanan: ia mendatangi decakmu.',
  raih:'Kamu tidak perlu di belakangnya. Saat ia diam mendengarkan di dekatmu (cincin hijau), tatap dia lalu tekan F.',
  obor:'Tatap obor, lalu tekan F. Pemburu dan pelatih tidak berani masuk cahaya api.'},
 penutupJudul:'Empat lonceng',
 penutup:['Pelatihmu berhenti mencari. Ia berdecak sekali ke arah punggungmu, dan kali ini kamu tidak menjawab.','Lonceng kelima ada di menara, di tempat yang tidak pernah gelap.']},
// ---------- Level 13: Taman Kaca ----------
{id:'menara1',tempat:'menara',nama:'Taman Kaca',barang:'Lensa cadangan',bentuk:'lensa',sadar:30,kaget:.9,
 denah:[
 '####################',
 '#S.................#',
 '#..#....#..#....#..#',
 '#..................#',
 '#.....#......#.....#',
 '#..#............#..#',
 '#.....#......#.....#',
 '#..................#',
 '#..#....#..#....#..#',
 '#...............B..#',
 '####################'],
 sorot:[{x:10,y:5.5,sudut:.45,laju:.4,lebar:.4},{x:10,y:5.5,sudut:.45+Math.PI,laju:.4,lebar:.4}],
 penjaga:[{rute:[[5.5,3.5],[14.5,3.5]],rupa:'menara'},{rute:[[14.5,7.5],[5.5,7.5]],rupa:'menara'},{rute:[[10.5,1.5],[9.5,9.5]],rupa:'menara'}],
 hadap:.35,intip:[3.2,7.6,-.3],
 tujuan:'Ambil lensa cadangan menara di tenggara',pulang:'Bawa lensanya ke lubang keluar di barat laut',
 diambil:'Lensa cadangan di tanganmu.',sadarTeks:'Lensanya diketahui hilang. Seluruh menara siaga!',
 petunjuk:{
  awal:'Di menara tidak ada gelap, hanya bayangan tiang. Sorot tidak pernah sampai ke sana. Klik kanan berdecak: bayangan menyala biru.',
  sorot:'Sorot berputar. Tersorot berarti terlihat dari mana pun. Tunggu ia lewat, lalu jalan (WASD) ke bayangan tiang berikutnya.',
  ambil:'Lensa di tanganmu. Sekitar 30 detik lagi hilangnya diketahui. Kembali lewat bayangan, lalu tekan F di lubang.'}},
// ---------- Level 14: Tangga Cahaya ----------
// Barat: lubang masuk. Tengah: balairung tangga; utara disapu sorot, selatan terlindung tangga tetapi berlentera. Timur: ruang kunci.
{id:'menara2',tempat:'menara',nama:'Tangga Cahaya',barang:'Kunci ruang lentera',bentuk:'kunci',sadar:30,nyalaUlang:5,kaget:.9,
 gaya:{sekat:true},tangga:[[8,4,10,6]],
 denah:[
 '####################',
 '#S...#.......#.....#',
 '#.##.#.##.#..#..B..#',
 '#....#.......#.##..#',
 '#....#..###..#.....#',
 '#.......###........#',
 '#....#..###..#..##.#',
 '#.##.#.......#.....#',
 '#.L..#.#.L.#.#...L.#',
 '#..................#',
 '####################'],
 sorot:[{x:9.5,y:2.5,sudut:1.6,laju:.55,lebar:.4}],
 penjaga:[{rute:[[3.5,6.5],[3.5,3.5]],rupa:'menara'},{rute:[[6.5,7.5],[12.5,7.5],[12.5,9.5]],rupa:'menara'},{rute:[[12.5,1.5],[6.5,3.5]],rupa:'menara'},{rute:[[14.5,3.5],[18.5,6.5],[15.5,7.5]],rupa:'menara'}],
 hadap:.25,intip:[6.4,7.4,-.6],
 tujuan:'Ambil kunci ruang lentera di timur laut',pulang:'Bawa kuncinya ke lubang keluar di barat laut',
 diambil:'Kunci ruang lentera di tanganmu.',sadarTeks:'Kuncinya diketahui hilang. Seluruh menara siaga!',
 petunjuk:{
  awal:'Dua jalan ke kunci: balairung utara yang disapu sorot, atau memutar ke selatan yang berlentera. Klik kanan berdecak.',
  sorot:'Sorot berputar. Tunggu ia lewat, lalu jalan (WASD). Tembok dan tangga memberi bayangan.',
  lampu:'Lentera menara cepat dinyalakan lagi. Tatap, tekan F, lalu langsung lewat.',
  penjaga:'Di sini penjaga terpaku sebentar saat memergokimu. Lari (Shift) ke balik tembok, lalu diam.',
  ambil:'Kunci di tanganmu. Sekitar 30 detik lagi hilangnya diketahui. Pulang ke lubang, lalu tekan F.'}},
// ---------- Level 15: Lentera Besar ----------
// Ruang bundar. Tengah: lentera besar, Tuan Lentera mengitarinya. Gelang tiang dalam dan luar memberi bayangan; di dalam gelang dalam tidak ada bayangan sama sekali.
{id:'menara3',tempat:'menara',hadiah:'fajar',nama:'Lentera Besar',barang:'Lonceng Fajar',sadar:20,kaget:.9,akhir:true,
 gaya:{kubah:true},surya:[[8.5,8.5,3.3]],
 denah:[
 '#################',
 '######.....######',
 '####.........####',
 '###.....#.....###',
 '##..#.......#..##',
 '##.....#.#.....##',
 '#...............#',
 '#....#.....#....#',
 '#..#.........#..#',
 '#....#.....#....#',
 '#...............#',
 '##.....#.#.....##',
 '##..#.......#..##',
 '###.....#.....###',
 '####.........####',
 '######..S..######',
 '#################'],
 sorot:[{x:8.5,y:8.5,sudut:-1.2,laju:-.5,lebar:1,berdiri:true,besar:2}],
 penjaga:[
  {rute:[[10.5,8.5],[8.5,10.5],[6.5,8.5],[8.5,6.5]],sasaran:true,rupa:'tuan'},
  {rute:[[4.5,6.5],[4.5,10.5],[2.5,10.5],[2.5,6.5]],rupa:'menara'},
  {rute:[[12.5,10.5],[12.5,6.5],[14.5,6.5],[14.5,10.5]],rupa:'menara'},
  {rute:[[6.5,4.5],[10.5,4.5],[10.5,2.5],[6.5,2.5]],rupa:'menara'},
  {rute:[[10.5,12.5],[6.5,12.5]],rupa:'menara'}],
 hadap:-Math.PI/2,intip:[8.5,12,-1.98],
 tujuan:'Copet Lonceng Fajar dari Tuan Lentera, di tengah ruang',pulang:'Pilih: tahan F di lentera besar, atau pergi ke lubang keluar di selatan',
 pulangGelap:'Menara padam. Pulang lewat lubang keluar di selatan',
 diambil:'Lonceng Fajar di tanganmu.',sadarTeks:'Tuan Lentera sadar loncengnya hilang. Seluruh menara siaga!',
 petunjuk:{
  awal:'Tuan Lentera berjubah jingga mengitari lentera besar, loncengnya di punggung. Mendekatlah dari bayangan tiang ke bayangan tiang.',
  sorot:'Satu sorot raksasa. Di dekat lentera tidak ada bayangan: tunggu sorot lewat, copet dari belakang (F), lalu kembali ke balik tiang.'}}
];
// Tiga akhir (level dengan akhir:true). k: kunci simpanan. petunjuk tampil di menu selama belum dilihat; {n} dan {semua} = bintang Tangan bersih.
// petunjukBersih menggantikannya bila bintang itu sudah lengkap.
const AKHIR=[
 {k:'nyala',judul:'Pulang Sendirian',petunjuk:'Bawa Lonceng Fajar ke lubang keluar dan biarkan lentera besar menyala.',petunjukBersih:'Semua tanganmu bersih, jadi bekap dulu seorang penjaga di level 15 (bintangmu tidak hilang), lalu keluar dan biarkan lentera menyala.',teks:[
  'Kamu pergi, dan di belakangmu cahaya itu terus berputar. Kota tidur dengan tenang. Tidak ada yang tahu kamu pernah datang.',
  'Di bawah sana, anak-anak di gua mendengar langkahmu lewat. Mereka menunggu langkah itu berhenti. Langkah itu tidak berhenti.',
  'Di rumah kamu menggantung kelima lonceng di jendela. Lagu ibumu hampir utuh. Nada terakhirnya tidak pernah datang.']},
 {k:'padam',judul:'Kota Tanpa Lampu',petunjuk:'Dengan Lonceng Fajar di tangan, tahan F di lentera besar di tengah ruang, lalu keluar.',teks:[
  'Lentera besar padam, lalu lampu-lampu di bawahnya, jalan demi jalan. Orang dewasa memanggil nama satu sama lain dan takut melangkah.',
  'Dari mulut gua terdengar satu decak. Lalu sepuluh. Lalu semuanya. Anak-anak berjalan keluar, dan malam ini tidak ada yang lebih pandai berjalan dari mereka.',
  'Kamu membunyikan lima lonceng supaya mereka tahu harus ke mana. Kota akan marah besok pagi. Malam ini kalian pulang.']},
 {k:'tangan',judul:'Tangan Mereka Sendiri',petunjuk:'Bintang Tangan bersih di semua level (kini {n} dari {semua}). Lalu keluar dari level 15 tanpa membekap siapa pun dan biarkan lentera menyala.',teks:[
  'Para penjaga menemukan jejakmu di semua tempat. Lima belas malam, dan tidak seorang pun dari mereka terluka. Padahal kamu bisa.',
  'Yang paling tua melepas kacamata hitamnya. Dulu ia juga anak gua. Ia menaruh tangannya di lentera besar, dan satu per satu yang lain ikut.',
  'Gelap turun pelan, seperti selimut. Kota tidak takut, karena para penjaga berjalan di depan sambil menyanyikan lagu yang kamu kira hanya milik ibumu.']}
];
