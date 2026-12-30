// Isi level dan pengatur serbuan. Tanpa three.js supaya bisa diuji sendiri.
export const LEVEL=[
 {nama:'Pendaratan',ajar:'Kawanan Pelari belum tahu kamu di sini. Pilih tembakan pertamamu.',baru:'Musuh: Pelari, cepat dan zig-zag.',serbuan:[{p:4,d:[290,370]},{p:6,d:[300,420]}],bintang:['Tiga headshot',s=>s.hs>=3]},
 {nama:'Punggung baja',ajar:'Pelat punggungnya memantulkan peluru. Tembak kepala, atau perut saat ia berdiri.',baru:'Musuh baru: Perisai.',serbuan:[{p:5,d:[300,400]},{p:6,s:1,d:[300,420]},{p:7,s:2,d:[300,440]}],bintang:['Robohkan Perisai lewat perut',s=>s.perut>=1]},
 {nama:'Jaga suar',ajar:'Kapal jemputan datang dalam tiga menit. Bertahan sampai saat itu.',baru:'Bertahan 3 menit.',waktu:180,serbuan:[{p:5,d:[300,400]},{p:6,s:1,d:[300,420]},{p:7,s:1,d:[300,420]},{p:7,s:2,d:[300,440]}],bintang:['Akurasi 70% atau lebih',s=>s.tembak>=8&&s.kena/s.tembak>=.7]}];
export const HADIAH=n=>100+20*(n+1);
// api: lahir(serbuan,tenang), sisa() = musuh hidup, bangun(), kabar(teks), nyawa()
export function buatMisi(n,api,dari=0){const L=LEVEL[n],m={n,ke:dari,fase:'jeda',t:0,sisaWaktu:L.waktu?Math.max(60,L.waktu-dari*40):0,mulai:dari>0,total:L.serbuan.length};
 const lepas=()=>{const s=L.serbuan[Math.min(m.ke,m.total-1)],tenang=m.ke===0;api.lahir(s,tenang);m.fase=tenang?'intai':'serang';m.t=0;m.ke++;if(!tenang)api.kabar(m.ke)};
 m.bangun=()=>{if(m.fase==='intai'){m.fase='serang';m.t=0;m.mulai=true;api.bangun();api.kabar(m.ke)}};
 m.maju=dt=>{if(m.fase==='menang')return;m.t+=dt;if(L.waktu&&m.mulai){m.sisaWaktu=Math.max(0,m.sisaWaktu-dt);if(m.sisaWaktu<=0){m.fase='menang';return}}
  if(m.fase==='jeda'){if(m.t>=(m.jeda??1))lepas()}
  else if(m.fase==='intai'){if(m.t>25)m.bangun()}
  else{const sisa=api.sisa(),habis=!L.waktu&&m.ke>=m.total;if(habis){if(!sisa){m.fase='menang'}}
   // napas setelah puncak: lebih panjang kalau pemain terluka
   else if(L.waktu?(!sisa&&m.t>22||m.t>40):!sisa||sisa===1&&m.t>50){m.fase='jeda';m.t=0;m.jeda=api.nyawa()<=1?9:5.5}}};
 return m}
