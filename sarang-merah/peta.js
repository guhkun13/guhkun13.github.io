import{kata}from'./bahasa.js?v=f21e91e2';
// Peta planet di beranda, pengganti daftar misi. Tombolnya tetap #daftar > button#lv-n[data-lv], jadi pilihan misi bekerja seperti semula.
// Titik dalam persen kotak peta. Wilayah 3 (misi 11-15) belum ada isinya, hanya digambar terkunci.
const TITIK=[[8,78],[18,56],[29,76],[39,54],[27,30],[46,24],[55,45],[66,23],[76,44],[88,24]],NANTI=[[92,60],[83,79],[71,68],[61,86],[50,73]];
const GAYA=`
#rumah .pangkal{align-content:center}
#rumah #daftar{position:relative;display:block;width:clamp(420px,min(54vw,(100vh - 465px) * 2),640px);max-width:100%;aspect-ratio:2/1;overflow:hidden;border-radius:14px;background:#7a331c;box-shadow:inset 0 0 40px #270e08aa}
#daftar svg{position:absolute;inset:0;width:100%;height:100%}
#daftar span{position:absolute;color:var(--tulang);pointer-events:none;font-weight:700;font-size:13px;line-height:1.2;text-shadow:0 1px 3px #000}
#daftar .nanti{width:30px;height:30px;margin:-15px;border-radius:50%;border:2px dashed #fbe9d866;display:grid;place-items:center;opacity:.75}
#rumah #daftar button{position:absolute;width:44px;height:44px;min-height:0;margin:-22px;padding:0;border-radius:50%;background:#fbe9d8;color:var(--tinta);display:grid;place-content:center;justify-items:center;gap:0;line-height:1;box-shadow:0 3px 8px #000a}
#rumah #daftar button b{font:800 22px/1 "Saira Condensed","Arial Narrow",sans-serif}
#rumah #daftar button i{display:flex;gap:1px;height:9px}#rumah #daftar button i s{width:9px;height:9px;background:#270e0833;clip-path:polygon(50% 0,63% 34%,100% 36%,71% 59%,81% 96%,50% 75%,19% 96%,29% 59%,0 36%,37% 34%)}#rumah #daftar button i s.ok{background:#8a9a10}
#rumah #daftar button:disabled{background:#4a1f12;color:#fbe9d8aa;opacity:1;box-shadow:0 0 0 2px #fbe9d855}#rumah #daftar button:disabled i{display:none}
#rumah #daftar button[aria-pressed=true]{background:var(--tinta);color:var(--tulang);box-shadow:0 0 0 3px var(--asam),0 0 16px var(--asam)}#rumah #daftar button[aria-pressed=true] i s{background:#ffffff38}#rumah #daftar button[aria-pressed=true] i s.ok{background:var(--asam)}
@media(max-height:640px){#rumah #daftar{width:400px}#rumah #daftar button{width:40px;height:40px;margin:-20px}}`;
const jalur=L=>L.map(([x,y],i)=>`${i?'L':'M'}${x*6} ${y*3}`).join(' ');
const PETA=`<svg viewBox="0 0 600 300" aria-hidden="true">
<path d="M0 0H600V300H0Z" fill="#8c3c20"/>
<path d="M0 210Q90 120 190 170T290 300H0Z" fill="#a44a26"/>
<path d="M250 0Q300 90 250 140T420 180Q520 190 600 130V0Z" fill="#6d2a1c"/>
<path d="M270 40Q340 110 400 90T600 70M255 95Q330 170 420 140T600 115" fill="none" stroke="#3c130d" stroke-width="7" stroke-linecap="round"/>
<path d="M330 300Q360 180 470 190T600 140V300Z" fill="#37101a"/>
<g fill="#5e2314" stroke="#c46a3c" stroke-width="2"><ellipse cx="62" cy="64" rx="34" ry="17"/><ellipse cx="128" cy="270" rx="20" ry="9"/><ellipse cx="236" cy="200" rx="14" ry="7"/><ellipse cx="560" cy="35" rx="18" ry="9"/></g>
<path d="${jalur(TITIK)}" fill="none" stroke="#fbe9d8" stroke-opacity=".75" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>
<path d="${jalur([TITIK[9],...NANTI])}" fill="none" stroke="#fbe9d8" stroke-opacity=".3" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/></svg>`;
export function buatPeta(){
 document.head.append(Object.assign(document.createElement('style'),{textContent:GAYA}));
 // o: level, pilih, buka (indeks tertinggi yang terbuka), bintang {n:[b,b,b]}
 return function gambar({level,pilih,buka,bintang}){const kunci=i=>i>buka;
  document.getElementById('daftar').innerHTML=PETA
   +`<span style="left:3%;top:4%">${kata('Dataran Karat','Rust Plains')}</span><span style="right:3%;top:4%">${kata('Ngarai Angin','Wind Canyon')}</span><span style="right:3%;bottom:3%">${kata('Sarang malam (segera)','Night nest (soon)')}</span>`
   +NANTI.slice(0,15-level.length).map(([x,y],i)=>`<span class="nanti" style="left:${x}%;top:${y}%">${level.length+i+1}</span>`).join('')
   +level.map((l,i)=>{const[x,y]=TITIK[i],b=bintang[i]||[],n=[0,1,2].filter(k=>b[k]).length,t=kata(`Misi ${i+1}: ${l.nama}, ${kunci(i)?'terkunci':`${n} dari 3 bintang`}`,`Mission ${i+1}: ${l.nama}, ${kunci(i)?'locked':`${n} of 3 stars`}`);
    return`<button type="button" data-lv="${i}" id="lv-${i}" style="left:${x}%;top:${y}%" title="${t}" aria-label="${t}" aria-pressed="${i===pilih}" ${kunci(i)?'disabled':''}><b>${i+1}</b><i>${[0,1,2].map(k=>`<s class="${b[k]?'ok':''}"></s>`).join('')}</i></button>`}).join('')}}
