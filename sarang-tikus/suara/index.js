// JALUR D. Semua bunyi dibuat dengan WebAudio, tanpa berkas audio. Nama fungsi di sini adalah kontrak.
// jarak dalam meter, arah -1 (kiri) sampai 1 (kanan). Semua aman dipanggil sebelum mulai().
let c,efek,lagu,buf,ke=null,hidup={suara:true,musik:true},main=null,jam=0,ketuk=0,berikut=0;
const LANTANG=.85,LAGU=.32;
export function mulai(konteks){if(c&&!konteks){if(c.state==='suspended')c.resume();return}
 try{c=konteks||new(globalThis.AudioContext||globalThis.webkitAudioContext)()}catch{c=null;return}
 const batas=c.createDynamicsCompressor();batas.threshold.value=-14;batas.ratio.value=8;batas.connect(c.destination);efek=c.createGain();lagu=c.createGain();efek.connect(batas);lagu.connect(batas);
 buf=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;setel(hidup);if(main)putarLagu()}
export function setel({suara=true,musik=true}={}){hidup={suara,musik};if(!c)return;efek.gain.value=suara?LANTANG:0;lagu.gain.value=musik?LAGU:0}
const jadi=(f,q=0)=>{if(c&&(hidup.suara||ke))f(c.currentTime+q)};
function amplop(t,vol,dur,naik=.002){const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),t+naik);g.gain.exponentialRampToValueAtTime(.0001,t+naik+dur);g.connect(ke||efek);return g}
function derau(t,dur,vol,lp,hp=30,akhir=.15){const n=c.createBufferSource(),l=c.createBiquadFilter(),h=c.createBiquadFilter();n.buffer=buf;n.loop=true;l.type='lowpass';l.frequency.setValueAtTime(lp,t);l.frequency.exponentialRampToValueAtTime(Math.max(60,lp*akhir),t+dur);h.type='highpass';h.frequency.value=hp;n.connect(l).connect(h).connect(amplop(t,vol,dur));n.start(t,Math.random()*1.5);n.stop(t+dur+.1)}
function nada(t,f,dur,vol,sampai=f,jenis='sine',naik=.003){const o=c.createOscillator();o.type=jenis;o.frequency.setValueAtTime(f,t);if(sampai!==f)o.frequency.exponentialRampToValueAtTime(sampai,t+dur);o.connect(amplop(t,vol,dur,naik));o.start(t);o.stop(t+naik+dur+.05)}
// bunyi di dunia: makin jauh makin pelan, dan datang dari kiri atau kanan
function dunia(jarak,arah,f){jadi(t=>{const p=c.createStereoPanner(),g=c.createGain();p.pan.value=Math.max(-1,Math.min(1,arah));g.gain.value=Math.min(1,14/(Math.max(0,jarak)+8));g.connect(p).connect(efek);const lama=ke;ke=g;try{f(t)}finally{ke=lama}})}

// ---------- senapan ----------
export function tembak({redam=false}={}){jadi(t=>{if(redam){derau(t,.13,.7,3000,220);nada(t,170,.12,.5,60);nada(t+.02,1500,.03,.08);return}
 derau(t,.07,3.2,14000,300);derau(t,.42,2.6,3000,40);nada(t,160,.26,2.2,42);derau(t+.28,.7,.16,900);derau(t+.62,.8,.08,600);
 [[.42,1700],[.56,1250]].forEach(([d,f])=>{derau(t+d,.03,.22,f*2.4,f*.6);nada(t+d,f,.025,.06)})})}
export function isiUlang(){jadi(t=>{[[.15,900,.3],[.9,700,.32],[1.5,1500,.3],[2.35,1100,.4],[2.5,1900,.32]].forEach(([d,f,v])=>{derau(t+d,.045,v,f*3,f*.5);nada(t+d,f*.5,.04,v*.3)})})}
export function kosong(){jadi(t=>{derau(t,.025,.3,5000,1500);nada(t,2100,.03,.25)})}
export function desing(){jadi(t=>{derau(t+.55,2.4,.3,2600,160,.25);nada(t+.55,520,2.4,.09,150);nada(t+.55,95,.4,.8,38);[0,.42].forEach(d=>nada(t+d*.6,58,.14,.5,40))})}
export function cap(){jadi(t=>{derau(t,.06,2.4,4200,120);nada(t,130,.24,2.4,44);nada(t,310,.06,.35,180,'triangle');derau(t+.03,.16,.3,900,80)})}
export function uang(){jadi(t=>{for(let i=0;i<9;i++)derau(t+i*.055+Math.random()*.02,.05,.16-.012*i,7000,1800,.6);[0,.09,.21].forEach((d,i)=>nada(t+.05+d,[1568,2093,2637][i],.22,.09,undefined,'triangle'))})}
export function meleset(jarak=50){dunia(jarak*.5,0,t=>{derau(t+.05,.16,.8,1100,60);nada(t,1900,.18,.12,700)})}

// peluru memantul dari koper tertutup: denting logam yang meninggi, tidak mirip bunyi tanah
export function pantul(jarak=50,arah=0){dunia(jarak*.35,arah,t=>{derau(t+.05,.03,.9,9000,2500);[[1,.5],[2.76,.3],[5.4,.14]].forEach(([k,v])=>nada(t+.05,920*k,.42/Math.sqrt(k),v));nada(t+.11,1500,.34,.3,3400)})}

// ---------- tikus dan koper ----------
// Lintah menyedot: pelan dan basah
export function sedot(jarak=20,arah=0){dunia(jarak*.6,arah,t=>{nada(t,150,.34,.3,330,'sine',.08);derau(t+.04,.3,.16,900,250,1.6);nada(t+.4,420,.05,.16,170)})}
export function langkahTikus(jarak=50,arah=0){dunia(jarak*.7,arah,t=>{for(let i=0;i<3;i++){const q=t+i*.095+Math.random()*.012;derau(q,.028,.55,2600,350);nada(q,240+Math.random()*60,.03,.22,120)}})}
export function cicit(jarak=50,arah=0){dunia(jarak*.6,arah,t=>{const f=1900+Math.random()*500;[0,.1,.17].slice(0,2+(Math.random()*2|0)).forEach((d,i)=>nada(t+d,f*(1+i*.12),.07,.4,f*(1.45+i*.1),'triangle',.008))})}
export function gigitGembok(){jadi(t=>{[0,.11].forEach(d=>{derau(t+d,.045,.32,5200,1400);nada(t+d,1180+Math.random()*160,.05,.13,820,'square')})})}
export function gembokLepas(){jadi(t=>{derau(t,.06,.8,8000,900);[1,2.4,3.9].forEach((k,i)=>nada(t,540*k,.5/(i+1),.32/(i+1)));[.32,.47,.56].forEach((d,i)=>{nada(t+d,880-i*90,.09,.24/(i+1),undefined,'triangle');derau(t+d,.03,.25/(i+1),4000,700)})})}

// ---------- peristiwa ----------
const kentongan=(t,f,v)=>{nada(t,f,.09,v,f*.86,'triangle');nada(t,f*2.6,.03,v*.35);derau(t,.018,v*.5,3500,700)};
export function serbuan(){jadi(t=>{[0,.13,.26,.52,.65,.78].forEach((d,i)=>kentongan(t+d,i%3===2?620:520,.4))})}
export function menang(){jadi(t=>{[[0,392],[.13,523],[.26,659],[.39,784],[.62,659],[.75,1047]].forEach(([d,f],i)=>{const l=i===5?.7:.16;nada(t+d,f,l,.2,undefined,'triangle');nada(t+d,f/2,l,.12)});kentongan(t+.75,620,.4)})}
export function kalah(){jadi(t=>{[[0,311],[.34,294],[.68,277]].forEach(([d,f])=>nada(t+d,f,.3,.13,f*.96,'sawtooth',.03));for(let i=0;i<5;i++)nada(t+1.02+i*.15,262-i*5,.17,.14-i*.02,247-i*5,'sawtooth',.03);nada(t+1.02,65,.8,.3,50)})}
export function klik(){jadi(t=>{derau(t,.02,.35,3500,700);nada(t,660,.05,.3,520,'triangle')})}
export function beli(){jadi(t=>{derau(t,.05,.35,6000,1500);[1319,1760].forEach((f,i)=>nada(t+.07+i*.09,f,.35,.17,undefined,'triangle'))})}
export function prestasi(){jadi(t=>{[784,988,1175,1568].forEach((f,i)=>nada(t+i*.085,f,i===3?.55:.18,.17,undefined,'triangle'))})}

// ---------- musik: petikan mengendap-endap, dijadwalkan sedikit di depan supaya tidak putus ----------
const LAGU2={beranda:{tempo:.27,bas:[110,0,0,165,0,0,131,0,147,0,0,123,0,0,104,0],atas:[0,440,0,0,523,0,440,0,0,415,0,494,0,0,0,330]},tegang:{tempo:.21,bas:[110,0,110,0,0,117,0,0,110,0,110,0,0,104,0,0],atas:[0,0,0,0,0,0,330,0,0,0,0,0,0,0,311,0]}};
function petik(t,f,v){const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(f*1.02,t);o.frequency.exponentialRampToValueAtTime(f,t+.03);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(g).connect(lagu);o.start(t);o.stop(t+.3)}
export function jadwalkan(sampai){const L=LAGU2[main];if(!c||!L)return;if(berikut<c.currentTime)berikut=c.currentTime+.05;while(berikut<sampai){const i=ketuk%16;if(L.bas[i])petik(berikut,L.bas[i],.34);if(L.atas[i]&&(ketuk>>4)%2)petik(berikut,L.atas[i],.13);berikut+=L.tempo;ketuk++}}
function putarLagu(){clearInterval(jam);ketuk=0;berikut=0;if(!c)return;jadwalkan(c.currentTime+.4);if(typeof window!=='undefined')jam=setInterval(()=>jadwalkan(c.currentTime+.4),120)}
export function musik(nama){if(nama===main)return;main=nama||null;clearInterval(jam);if(main)putarLagu()}
