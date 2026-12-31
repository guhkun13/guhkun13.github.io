// Alat kecil bersama untuk semua layar. Tanpa DOM dan tanpa three.js, jadi bisa dites di Node.
import{kata,bahasa}from'../bahasa.js';
export{kata,bahasa};
export const angka=n=>Math.round(n).toLocaleString(bahasa==='en'?'en-US':'id-ID');
export const rupiah=juta=>juta>=1000?`Rp${(juta/1000).toLocaleString('id-ID',{maximumFractionDigits:1})} ${kata('miliar','billion')}`:`Rp${angka(juta)} ${kata('juta','million')}`;
export const tombol=(id,isi,{a,v,buka,main,awal,kelas='',mati=false,tekan,label}={})=>`<button type="button" id="${id}"${a?` data-a="${a}"`:''}${v!==undefined?` data-v="${v}"`:''}${buka?` data-buka="${buka}"`:''}${main?` data-main="${main}"`:''}${awal?' data-awal="1"':''}${kelas?` class="${kelas}"`:''}${mati?' disabled':''}${tekan===undefined?'':` aria-pressed="${!!tekan}"`}${label?` aria-label="${label}"`:''}>${isi}</button>`;
export const tanggalHari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const bilah=(v,label,kelas='')=>`<div class="bar ${kelas}" role="meter" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(v)}"><i style="width:${Math.max(0,Math.min(100,v))}%"></i></div>`;
export const pesanBeli=(r,nama,suara)=>{if(r.ok){suara?.beli();return`${nama}: ${kata('berhasil dibeli','bought')}.`}return r.alasan==='kurang'?kata(`Kurang ${angka(r.kurang)} keju untuk ${nama}.`,`You need ${angka(r.kurang)} more cheese for ${nama}.`):''};
