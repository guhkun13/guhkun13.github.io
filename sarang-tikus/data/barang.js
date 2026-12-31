// Semua yang bisa dibeli atau ditingkatkan. Harga dalam keju. Tanpa three.js.
export const SENAPAN=[
 {"id":"dinas","nama":{"id":"Senapan dinas","en":""},"ket":{"id":"Pelan, tetapi selalu bisa diandalkan.","en":""},"harga":0,"musim":1,"kecepatan":35,"magasin":50,"ringan":70,"senyap":30},
 {"id":"kilat","nama":{"id":"Kilat","en":""},"ket":{"id":"Isi ulang ringan dan cepat.","en":""},"harga":900,"musim":1,"kecepatan":52,"magasin":70,"ringan":70,"senyap":30},
 {"id":"bisik","nama":{"id":"Bisik","en":""},"ket":{"id":"Berperedam. Tikus lebih lama menebak posmu.","en":""},"harga":2200,"musim":1,"kecepatan":58,"magasin":100,"ringan":55,"senyap":95},
 {"id":"ketukpalu","nama":{"id":"Ketuk Palu","en":""},"ket":{"id":"Klik terus tanpa menunggu, tetapi berat.","en":""},"harga":4600,"musim":1,"kecepatan":100,"magasin":100,"ringan":40,"senyap":15},
 {"id":"jaring","nama":{"id":"Jaring","en":""},"ket":{"id":"Musim 2. Menahan satu kawanan sekaligus.","en":""},"harga":9000,"musim":2,"kecepatan":30,"magasin":20,"ringan":45,"senyap":40},
 {"id":"meterai","nama":{"id":"Meterai","en":""},"ket":{"id":"Musim 3. Satu tembakan untuk Tikus Ketua.","en":""},"harga":16000,"musim":3,"kecepatan":18,"magasin":15,"ringan":25,"senyap":10}
];
export const LEVEL_MAKS=10,hargaLevel=level=>120*level; // dari level sekarang ke berikutnya
export const KEAHLIAN=[
 {"id":"jitu","nama":{"id":"Jitu","en":""},"tingkat":[{"nama":{"id":"Napas tenang","en":""},"harga":300},{"nama":{"id":"Titik lemah +15%","en":""},"harga":600},{"nama":{"id":"Segel ganda","en":""},"harga":1200}]},
 {"id":"cepat","nama":{"id":"Cepat","en":""},"tingkat":[{"nama":{"id":"Pelatuk ringan","en":""},"harga":300},{"nama":{"id":"Isi ulang sambil pindah","en":""},"harga":600},{"nama":{"id":"Rentetan","en":""},"harga":1200}]},
 {"id":"cerdik","nama":{"id":"Cerdik","en":""},"tingkat":[{"nama":{"id":"Segel memantul","en":""},"harga":300},{"nama":{"id":"Cap menular","en":""},"harga":600},{"nama":{"id":"Jejak keju","en":""},"harga":1200}]}
];
export const BARANG=[
 {"id":"tembus","nama":{"id":"Segel tembus koper","en":""},"ket":{"id":"5 butir untuk Tikus Koper","en":""},"harga":80,"tetap":false,"gambar":"benda-segel"},
 {"id":"perangkap","nama":{"id":"Perangkap raksasa","en":""},"ket":{"id":"Menjepit tikus yang lewat","en":""},"harga":90,"tetap":false,"gambar":"benda-perangkap"},
 {"id":"umpan","nama":{"id":"Umpan keju","en":""},"ket":{"id":"Menarik kawanan 12 detik","en":""},"harga":70,"tetap":false,"gambar":"benda-keju"},
 {"id":"perkakas","nama":{"id":"Kotak perkakas","en":""},"ket":{"id":"Memasang satu gembok","en":""},"harga":100,"tetap":false,"gambar":"benda-perkakas"},
 {"id":"teropong","nama":{"id":"Teropong 4-16×","en":""},"ket":{"id":"Permanen","en":""},"harga":520,"tetap":true,"gambar":"benda-teropong"},
 {"id":"licin","nama":{"id":"Isi ulang licin","en":""},"ket":{"id":"Permanen, 15% lebih cepat","en":""},"harga":600,"tetap":true,"gambar":"benda-peluru"}
];
export const hargaKemampuan=level=>80*(level+1);
export const KEMAMPUAN=[
 {"id":"tangan","nama":{"id":"Tangan stabil","en":""},"ket":{"id":"Bidikan tidak goyang saat lelah","en":""}},
 {"id":"gembok","nama":{"id":"Gembok kuat","en":""},"ket":{"id":"Gembok lebih lama digerogoti","en":""}},
 {"id":"kaki","nama":{"id":"Kaki ringan","en":""},"ket":{"id":"Pindah pos lebih cepat","en":""}},
 {"id":"telinga","nama":{"id":"Telinga tajam","en":""},"ket":{"id":"Arah musuh terdengar lebih jauh","en":""}},
 {"id":"tas","nama":{"id":"Tas lapang","en":""},"ket":{"id":"Batas beban bertambah","en":""}}
];
export const SERAGAM=[
 {"id":"dinas","nama":{"id":"Dinas","en":""},"harga":0},
 {"id":"hujan","nama":{"id":"Jas hujan","en":""},"harga":400},
 {"id":"malam","nama":{"id":"Regu malam","en":""},"harga":800},
 {"id":"batik","nama":{"id":"Batik Jumat","en":""},"harga":1200}
];
export const JATAH_HARIAN=[
 {"nama":{"id":"50 keju","en":""},"keju":50,"barang":null},
 {"nama":{"id":"1 Umpan keju","en":""},"keju":0,"barang":"umpan"},
 {"nama":{"id":"75 keju","en":""},"keju":75,"barang":null},
 {"nama":{"id":"1 Perangkap","en":""},"keju":0,"barang":"perangkap"},
 {"nama":{"id":"100 keju","en":""},"keju":100,"barang":null},
 {"nama":{"id":"1 Kotak perkakas","en":""},"keju":0,"barang":"perkakas"},
 {"nama":{"id":"150 keju dan lampu hias kampung","en":""},"keju":150,"barang":null}
];
export const KARTU=[
 {"id":"magasin","nama":{"id":"Magasin tambahan","en":""},"ket":{"id":"+3 peluru sampai misi selesai","en":""}},
 {"id":"elang","nama":{"id":"Mata elang","en":""},"ket":{"id":"Titik lemah menyala saat meneropong","en":""}},
 {"id":"kunci","nama":{"id":"Tukang kunci","en":""},"ket":{"id":"Pasang satu gembok sekarang","en":""}}
];
