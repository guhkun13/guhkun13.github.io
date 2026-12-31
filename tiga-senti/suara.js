// Semua bunyi disintesis.
let c,out,buf;const kini=()=>c.currentTime;
export function mulai(){if(c){c.resume();return}c=new(window.AudioContext||window.webkitAudioContext)();out=c.createDynamicsCompressor();out.connect(c.destination);buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 // dengung kulkas di kejauhan
 for(const[f,v]of[[50,.018],[100,.012],[150,.004]]){const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.value=v;o.connect(g).connect(out);o.start()}}
const arah=p=>{const s=c.createStereoPanner();s.pan.value=Math.max(-1,Math.min(1,p));s.connect(out);return s};
function derau(t,dur,vol,lo,hi,ke=out){const n=c.createBufferSource(),a=c.createBiquadFilter(),b=c.createBiquadFilter(),g=c.createGain();n.buffer=buf;a.type='highpass';a.frequency.value=lo;b.type='lowpass';b.frequency.value=hi;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);n.connect(a).connect(b).connect(g).connect(ke);n.start(t,Math.random(),dur+.05)}
function nada(t,f,ke2,dur,vol,ke=out,jenis='sine'){const o=c.createOscillator(),g=c.createGain();o.type=jenis;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(ke2,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(ke);o.start(t);o.stop(t+dur+.05)}
const redup=d=>Math.min(1,28/(d+18));
// peluit perintah: jumlah tiupan dan nadanya beda tiap perintah
export function peluit(i){for(const[k,f]of[[[0,1700]],[[0,1300]],[[0,1700],[.16,1100]],[[0,1500],[.12,1800],[.24,2100]]][i].entries())nada(kini()+f[0],f[1],f[1]*1.06,.11,.07)}
export function tembak(){if(!c)return;const t=kini();derau(t,.07,.9,500,6500);derau(t,.22,.3,150,1800);nada(t,170,60,.1,.5)}
export function pompa(){if(!c)return;const t=kini();derau(t+.25,.04,.35,900,5000);derau(t+.3,.28,.12,300,1600);derau(t+.72,.26,.16,250,1300);derau(t+1.0,.05,.45,1100,6000);nada(t+1,320,180,.05,.12)}
export function cicit(d,p,n=3){if(!c)return;const t=kini(),v=.34*redup(d),k=arah(p);for(let i=0;i<n;i++)nada(t+i*.13,2300+Math.random()*700,3600-i*350,.1,v,k,'triangle')}
export function buk(d,p){if(!c)return;const t=kini()+d/340;derau(t,.08,.6*redup(d)+.12,120,1100,arah(p));nada(t,150,70,.09,.35*redup(d)+.1)}
export function ubin(d,p){if(!c)return;const t=kini()+d/340,k=arah(p);derau(t,.05,.5*redup(d),2200,9000,k);nada(t,2900,2300,.12,.16*redup(d),k)}
export function langkah(d,p){if(c)derau(kini(),.03,.13*redup(d),1500,5200,arah(p))}
export function endus(d,p){if(c)derau(kini(),.07,.11*redup(d),1800,4200,arah(p))}
export function gigit(d,p){if(!c)return;const k=arah(p);for(let i=0;i<3;i++)derau(kini()+i*.11,.05,.5*redup(d),700,3500,k)}
export function berat(){if(!c)return;for(let i=0;i<7;i++){nada(kini()+i*.42,62,38,.25,.5);derau(kini()+i*.42,.12,.12,60,400)}}
export function akhir(menang){if(c)(menang?[392,494,587]:[330,294,247]).forEach((f,i)=>nada(kini()+i*.16,f,f,.5,.12,out,'triangle'))}
export function tetes(d){if(c)nada(kini(),1500,620,.09,.22*redup(d))}
export function gesek(d,p){if(c)derau(kini(),.018,.3*redup(d),3500,9000,arah(p))}
export function derik(d,p){if(!c)return;const k=arah(p);for(let i=0;i<6;i++)derau(kini()+i*.045,.02,.6*redup(d),2500,8000,k)}
export function senggol(d,p){if(!c)return;const k=arah(p);derau(kini(),.1,.5,150,900,k);nada(kini(),420,180,.16,.2,k,'triangle');derau(kini()+.08,.2,.18,900,3500,k)}
// desis laba-laba sebelum melompat
export function desis(d,p){if(!c)return;const k=arah(p);derau(kini(),.75,.75*redup(d)+.1,4200,9500,k);derau(kini()+.1,.5,.3*redup(d),2500,5000,k)}
// ketukan di pintu kayu; n=2 balasannya, lebih keras
export function ketuk(n=1){if(!c)return;for(let i=0;i<3;i++){const t=kini()+i*.34;nada(t,190,95,.12,.35*n);derau(t,.05,.3*n,200,1400)}}
// tuas kayu mengeluh menahan gelas
export function krek(d){if(!c)return;const t=kini();for(let i=0;i<5;i++){nada(t+i*.06,170-i*14,120-i*10,.07,.3*redup(d),out,'sawtooth');derau(t+i*.06,.02,.25*redup(d),900,3000)}}
// Togar mengetuk dinding gelas
export function kaca(d){if(!c)return;for(let i=0;i<3;i++){const t=kini()+i*.45;nada(t,1900,1500,.14,.22*redup(d));derau(t,.02,.2*redup(d),3000,8000)}}
export function byur(d){if(!c)return;derau(kini(),.7,.8,300,4200);derau(kini()+.15,.5,.4,150,1500);nada(kini(),220,60,.3,.3)}
