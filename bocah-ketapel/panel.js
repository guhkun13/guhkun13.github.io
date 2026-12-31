// Panel F1: penggeser rasa, salin JSON, kembali ke awal. Setelan diingat di browser ini saja.
import { SETELAN } from './data/setelan.js';
const KUNCI = 'bocah-ketapel-rasa';
export async function muatRasa() {
  const awal = await (await fetch('./data/rasa.json', { cache: 'no-store' })).json(), R = { ...awal };
  try { const s = JSON.parse(localStorage.getItem(KUNCI)) || {}; for (const [k, , a, b] of SETELAN) if (Number.isFinite(s[k])) R[k] = Math.min(b, Math.max(a, s[k])); } catch { /* setelan rusak: pakai awal */ }
  return { awal, R };
}
export function buatPanel(el, awal, R, tutup) {
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(R)); } catch { /* penyimpanan ditolak */ } };
  const tulis = v => String(+(+v).toFixed(2)).replace('.', ',');
  el.innerHTML = '<h2>Setelan rasa</h2><p>Geser, lalu coba. Permainan berhenti selama panel terbuka.</p>' + SETELAN.map(([k, n, a, b, l, s]) => `<label>${n}<output id="o-${k}"></output><input type="range" id="r-${k}" min="${a}" max="${b}" step="${l}" data-satuan="${s}"></label>`).join('') + '<textarea id="r-json" readonly hidden aria-label="JSON setelan"></textarea><div class="deret"><button id="r-salin">Salin JSON</button><button id="r-awal">Kembali ke awal</button><button id="r-tutup">Tutup (F1)</button></div>';
  const $ = i => el.querySelector('#' + i);
  const tampil = () => { for (const [k, , , , , s] of SETELAN) { $('r-' + k).value = R[k]; $('o-' + k).textContent = tulis(R[k]) + ' ' + s; } };
  for (const [k] of SETELAN) $('r-' + k).oninput = e => {
    R[k] = +e.target.value;
    if (k === 'vMin' && R.vMaks < R.vMin) R.vMaks = R.vMin; if (k === 'vMaks' && R.vMin > R.vMaks) R.vMin = R.vMaks;
    tampil(); simpan();
  };
  $('r-awal').onclick = () => { Object.assign(R, awal); try { localStorage.removeItem(KUNCI); } catch { /* biarkan */ } tampil(); };
  $('r-salin').onclick = async () => {
    const teks = JSON.stringify(R, null, 2), kotak = $('r-json'); let ok = true;
    try { await navigator.clipboard.writeText(teks); } catch { kotak.hidden = false; kotak.value = teks; kotak.select(); ok = document.execCommand('copy'); }
    $('r-salin').textContent = ok ? 'Tersalin' : 'Salin dari kotak'; setTimeout(() => { $('r-salin').textContent = 'Salin JSON'; }, 1600);
  };
  $('r-tutup').onclick = tutup; tampil();
}
