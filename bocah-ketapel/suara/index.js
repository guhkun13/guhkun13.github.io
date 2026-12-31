// Semua bunyi dibuat dengan WebAudio, tanpa berkas audio. Aman dipanggil sebelum mulai().
let c, efek, latar, buf, jam = 0, ketuk = 0, berikut = 0, jangkrik = 0, kodok = 0, bisu = false, utama, karet = null;
const LATAR = 0.5;
export function mulai() {
  if (c) { if (c.state === 'suspended') c.resume(); return; }
  try { c = new (globalThis.AudioContext || globalThis.webkitAudioContext)(); } catch { c = null; return; }
  const batas = c.createDynamicsCompressor(); batas.threshold.value = -12; batas.ratio.value = 8; utama = c.createGain(); utama.gain.value = bisu ? 0 : 1; batas.connect(utama).connect(c.destination);
  efek = c.createGain(); latar = c.createGain(); efek.gain.value = 0.85; latar.gain.value = LATAR; efek.connect(batas); latar.connect(batas);
  buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  clearInterval(jam); jam = setInterval(jadwalkan, 120);
}
export function diam(ya) { if (!c) return; if (ya) { lepasKaret(); c.suspend(); } else c.resume(); }
export function gantiBisu() { bisu = !bisu; if (utama) utama.gain.value = bisu ? 0 : 1; return bisu; }
function amplop(t, v, dur, naik, ke) { const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + naik); g.gain.exponentialRampToValueAtTime(0.0001, t + naik + dur); g.connect(ke); return g; }
function derau(t, dur, v, lp, hp = 30, akhir = 0.2, ke = efek) { if (v <= 0) return; const n = c.createBufferSource(), l = c.createBiquadFilter(), h = c.createBiquadFilter(); n.buffer = buf; n.loop = true; l.type = 'lowpass'; l.frequency.setValueAtTime(lp, t); l.frequency.exponentialRampToValueAtTime(Math.max(60, lp * akhir), t + dur); h.type = 'highpass'; h.frequency.value = hp; n.connect(l).connect(h).connect(amplop(t, v, dur, 0.002, ke)); n.start(t, Math.random() * 1.5); n.stop(t + dur + 0.1); }
function nada(t, f, dur, v, sampai = f, jenis = 'sine', naik = 0.003, ke = efek) { if (v <= 0) return; const o = c.createOscillator(); o.type = jenis; o.frequency.setValueAtTime(f, t); if (sampai !== f) o.frequency.exponentialRampToValueAtTime(sampai, t + dur); o.connect(amplop(t, v, dur, naik, ke)); o.start(t); o.stop(t + naik + dur + 0.05); }
const main = f => { if (c && c.state !== 'closed') f(c.currentTime); };
function dunia(jarak, arah, f) { main(t => { const p = c.createStereoPanner(), g = c.createGain(); p.pan.value = Math.max(-1, Math.min(1, arah)); g.gain.value = Math.min(1, 14 / (Math.max(0, jarak) + 8)); g.connect(p).connect(efek); f(t, g); }); }

// karet ditarik: derit yang meninggi selama ditahan
export function tarikKaret(lama) { main(t => { lepasKaret(); const o = c.createOscillator(), g = c.createGain(), l = c.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(70, t); o.frequency.linearRampToValueAtTime(150, t + lama); l.type = 'bandpass'; l.frequency.setValueAtTime(500, t); l.frequency.linearRampToValueAtTime(1300, t + lama); l.Q.value = 5; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.13, t + 0.05); g.gain.linearRampToValueAtTime(0.0001, t + lama + 0.12); o.connect(l).connect(g).connect(efek); o.start(t); o.stop(t + lama + 0.2); karet = g; }); }
export function lepasKaret() { if (karet && c) { karet.gain.cancelScheduledValues(c.currentTime); karet.gain.setTargetAtTime(0, c.currentTime, 0.01); } karet = null; }
export function penuh() { main(t => nada(t, 1250, 0.03, 0.06)); }
export function lepas(k) { main(t => { lepasKaret(); nada(t, 250 + k * 170, 0.16, 0.5, 90, 'triangle'); derau(t, 0.05, 0.5, 6000, 900); derau(t + 0.02, 0.2 + k * 0.1, 0.2 * (0.4 + k), 3400, 700, 0.3); }); }
export function kena(R) { main(t => { // tiga lapis, lalu latar turun sebentar supaya terasa
  nada(t, 150, 0.16, 1.3 * R.bunyiRendah, 48); derau(t, 0.05, 1.1 * R.bunyiTengah, 2200, 260); nada(t, 430, 0.07, 0.5 * R.bunyiTengah, 240, 'triangle'); nada(t, 1900, 0.06, 0.28 * R.bunyiTinggi, 2500, 'triangle'); derau(t, 0.025, 0.5 * R.bunyiTinggi, 11000, 4000, 0.7);
  const g = latar.gain; g.cancelScheduledValues(t); g.setTargetAtTime(LATAR * 10 ** (-R.musikTurun / 20), t, 0.008); g.setTargetAtTime(LATAR, t + R.musikLama, 0.05); }); }
export const cicit = (j, a) => dunia(j * 0.5, a, (t, g) => { const f = 1900 + Math.random() * 500; [0, 0.1, 0.17].forEach((d, i) => nada(t + d, f * (1 + i * 0.12), 0.07, 0.35, f * (1.45 + i * 0.1), 'triangle', 0.008, g)); });
export const tanah = (j, a) => dunia(j * 0.6, a, (t, g) => { derau(t, 0.14, 0.9, 900, 60, 0.2, g); nada(t, 120, 0.08, 0.3, 60, 'sine', 0.003, g); });
export const gali = (j, a) => dunia(j * 0.5, a, (t, g) => { for (let i = 0; i < 5; i++) derau(t + i * 0.09, 0.07, 0.5, 1300, 150, 0.3, g); });
export const kresek = (j, a) => dunia(j * 0.5, a, (t, g) => { for (let i = 0; i < 4; i++) derau(t + i * 0.06 + Math.random() * 0.03, 0.05, 0.4, 7000, 2200, 0.6, g); });
export const padiHilang = () => main(t => { nada(t, 330, 0.2, 0.25, 300, 'triangle'); nada(t + 0.18, 247, 0.35, 0.25, 220, 'triangle'); });
const tok = (t, f, v) => { nada(t, f, 0.1, v, f * 0.86, 'triangle'); nada(t, f * 2.6, 0.03, v * 0.35); derau(t, 0.018, v * 0.5, 3500, 700); };
export function kentongan(n) { main(t => { for (let k = 0; k < n; k++) [0, 0.14, 0.28].forEach((d, i) => tok(t + k * 0.62 + d, i === 2 ? 600 : 500, 0.55)); }); }
export function menang() { main(t => { [392, 440, 523, 587, 784].forEach((f, i) => { nada(t + i * 0.13, f, i === 4 ? 0.8 : 0.2, 0.22, f, 'triangle'); nada(t + i * 0.13, f / 2, 0.25, 0.12); }); tok(t + 0.65, 600, 0.5); }); }
export function kalah() { main(t => { [392, 330, 294, 220].forEach((f, i) => nada(t + i * 0.26, f, i === 3 ? 0.9 : 0.28, 0.2, f * 0.97, 'triangle')); }); }

// Latar: petikan jarang bernada pentatonik, jangkrik, dan kodok. Dijadwalkan sedikit di depan.
const BAS = [147, 0, 0, 0, 196, 0, 0, 0, 165, 0, 0, 0, 220, 0, 196, 0], ATAS = [0, 0, 587, 0, 0, 494, 0, 440, 0, 0, 392, 0, 494, 0, 0, 0];
function jadwalkan() {
  if (c.state !== 'running') return; const kini = c.currentTime, sampai = kini + 0.4;
  if (berikut < kini) berikut = kini + 0.05; if (jangkrik < kini) jangkrik = kini + 0.05; if (kodok < kini - 5) kodok = kini + 1.5;
  while (berikut < sampai) { const i = ketuk % 16; if (BAS[i]) nada(berikut, BAS[i], 0.5, 0.2, BAS[i], 'triangle', 0.005, latar); if (ATAS[i] && (ketuk >> 4) % 3) nada(berikut, ATAS[i], 0.3, 0.085, ATAS[i], 'triangle', 0.004, latar); berikut += 0.29; ketuk++; }
  while (jangkrik < sampai) { for (let i = 0; i < 3; i++) nada(jangkrik + i * 0.045, 4300, 0.025, 0.035, 4300, 'sine', 0.006, latar); jangkrik += 0.42 + Math.random() * 0.1; }
  while (kodok < sampai) { const f = 105 + Math.random() * 45; for (let i = 0; i < 2; i++) for (let k = 0; k < 5; k++) nada(kodok + i * 0.34 + k * 0.03, f, 0.03, 0.16, f * 1.15, 'sawtooth', 0.004, latar); kodok += 2.2 + Math.random() * 3.5; }
}
