// Dua bahasa: kata(indonesia, inggris). Bahasa dipilih sekali saat halaman dimuat; menggantinya memuat ulang halaman.
const KUNCI='sarang-merah-bahasa',simpan=v=>{try{localStorage.setItem(KUNCI,v)}catch{}};
function pilih(){if(typeof document==='undefined')return'id';let v=null,lama=null;try{v=localStorage.getItem(KUNCI);lama=localStorage.getItem('sarang-merah-v1')}catch{}
 if(v==='id'||v==='en')return v;
 // pemain lama tetap berbahasa Indonesia; pengunjung baru mengikuti bahasa browser
 v=lama||/^(id|ms)\b/i.test(navigator.language||'')?'id':'en';simpan(v);return v}
export const bahasa=pilih();
export const kata=(id,en)=>bahasa==='en'?en:id;
const HALAMAN={'Nyawa':'Lives','Memuat':'Loading','Menyiapkan lembah Nara-4.':'Preparing the valley on Nara-4.','Pengaturan dan tombol':'Settings and controls','Tampilkan darah':'Show blood','Mati: diganti debu dan bintang.':'Off: replaced with dust and stars.','Kamera peluru':'Bullet camera','Hanya untuk tembakan istimewa saat pos aman.':'Only for special shots when your post is safe.',
'Mouse, roda':'Mouse, wheel','membidik, perbesaran':'aim, zoom','Klik kanan':'Right-click','teropong':'scope','Klik kiri':'Left-click','tembak, lewati kamera peluru':'shoot, skip the bullet camera','tahan napas':'hold your breath','isi peluru':'reload','kamera peluru nyala atau mati':'bullet camera on or off','pindah pos (mulai misi 4), panah juga bisa':'change post (from mission 4), arrow keys also work','balik badan (misi 13), mundur (misi 14), panah bawah juga bisa':'turn around (mission 13), fall back (mission 14), down arrow also works','jeda':'pause',
'Untuk PC dengan mouse dan keyboard. Model senapan, batu, dan tekstur: Poly Haven (CC0).':'For PC with mouse and keyboard. Rifle and rock models, textures: Poly Haven (CC0).','Mulai misi':'Start mission','Darah serangga?':'Insect blood?','Kalau dimatikan, darah, luka, dan organ diganti debu dan bintang. Bisa diubah lagi di Pengaturan.':'When off, blood, wounds and organs become dust and stars. You can change this later in Settings.','Tampilkan':'Show it','Matikan':'Turn it off','Jeda':'Paused','Lanjutkan':'Resume','Ulang misi':'Restart mission','Pulang dengan separuh kitin':'Leave with half the chitin','Beranda':'Home'};
if(typeof document!=='undefined'){document.documentElement.lang=bahasa;
 if(bahasa==='en'){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,t=n.data.trim();if(HALAMAN[t])n.data=n.data.replace(t,HALAMAN[t])}}
 for(const b of document.querySelectorAll('#bahasa button')){b.setAttribute('aria-pressed',b.lang===bahasa);b.onclick=()=>{if(b.lang===bahasa)return;simpan(b.lang);location.reload()}}}
