// Dua bahasa. kata({id,en}) atau kata('teks','text'). Mengganti bahasa memuat ulang halaman.
const KUNCI='sarang-tikus-bahasa';let v='id';
try{v=localStorage.getItem(KUNCI)||(/^(id|ms)\b/i.test(navigator.language||'')?'id':'en')}catch{}
if(typeof document==='undefined')v='id';
export const bahasa=v;
export const kata=(a,b)=>typeof a==='object'&&a?(bahasa==='en'&&a.en||a.id):bahasa==='en'&&b||a;
export function gantiBahasa(k){try{localStorage.setItem(KUNCI,k)}catch{}location.reload()}
