// Semua suara disintesis, tanpa berkas audio.
let c,out,buf,angin,ke,arah;
export function mulai(){if(c){c.resume();return}
 c=new (window.AudioContext||window.webkitAudioContext)();out=c.createDynamicsCompressor();out.connect(c.destination);
 buf=c.createBuffer(1,c.sampleRate*3,c.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const n=c.createBufferSource();n.buffer=buf;n.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=320;f.Q.value=.5;angin=c.createGain();angin.gain.value=.02;n.connect(f).connect(angin).connect(out);n.start()}
export function setAngin(v){if(c)angin.gain.setTargetAtTime(.012+v*.011,c.currentTime,.6)}
function derau(t,dur,vol,lp,hp=20){const n=c.createBufferSource();n.buffer=buf;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(lp,t);f.frequency.exponentialRampToValueAtTime(Math.max(80,lp*.12),t+dur);const h=c.createBiquadFilter();h.type='highpass';h.frequency.value=hp;const g=c.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);n.connect(f).connect(h).connect(g).connect(ke||out);n.start(t,Math.random()*1.5,dur+.05)}
function nada(t,fr,dur,vol,to){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(fr,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(ke||out);o.start(t);o.stop(t+dur+.05)}
// bunyi dari kiri (-1) sampai kanan (1). putar() menggeser bunyi terakhir yang masih berjalan saat pemain menoleh
export function dari(p,bunyi){if(!c)return;arah=c.createStereoPanner();arah.pan.value=p;arah.connect(out);ke=arah;try{bunyi()}finally{ke=null}}
export function putar(p){if(arah)arah.pan.setTargetAtTime(p,c.currentTime,.05)}
export function tembak(redam){if(!c)return;const t=c.currentTime;if(redam){derau(t,.14,.6,3200,250);nada(t,150,.12,.4,60);return}derau(t,.09,1.6,14000,300);derau(t,.55,1.3,2600);nada(t,130,.28,1.2,38);
 [[.35,.22,900],[.9,.3,700],[1.7,.18,500],[2.6,.09,380]].forEach(([d,v,l])=>derau(t+d,1.5,v,l))}
export function klik(d=0,f=2400,v=.25){if(!c)return;const t=c.currentTime+d;derau(t,.035,v,f*2,f*.4);nada(t,f*.6,.03,v*.25)}
export function bolt(){klik(0,1900,.35);klik(.17,1300,.4);klik(.5,1500,.45);klik(.68,2200,.4)}
export function baja(jarak){if(!c)return;const t=c.currentTime,v=Math.min(.5,45/(jarak+60));[1,2.32,3.87,5.6].forEach((k,i)=>nada(t,620*k,1.5/(i+1),v/(i+1)));derau(t,.05,v,5000,700)}
export function tanah(jarak){if(c)derau(c.currentTime,.2,Math.min(.25,20/(jarak+60)),600)}
export function daging(jarak){if(!c)return;const t=c.currentTime,v=Math.min(.6,60/(jarak+60));derau(t,.09,v,900);nada(t,95,.14,v,45)}
export function hantam(kepala){if(!c)return;const t=c.currentTime;nada(t,kepala?88:70,1.3,1.3,24);derau(t,.14,1.1,5200,160);derau(t+.03,.5,.7,700);if(kepala)derau(t,.05,1,9000,1800);derau(t+.12,.9,.22,2400,500);[.75,.98,1.75,1.98].forEach((d,i)=>nada(t+d,58,.2,i%2?.5:.8,34))}
export function roboh(){if(c){derau(c.currentTime,.35,.8,420);nada(c.currentTime,60,.3,.7,30)}}
export function desing(vol,f=700){if(c)derau(c.currentTime,1.6,vol,f,60)}
export function gigit(){if(!c)return;const t=c.currentTime;derau(t,.22,1.3,3200,200);nada(t,150,.35,1,50);derau(t+.08,.4,.5,900)}
export function pekik(jarak=100){if(!c)return;const t=c.currentTime,v=Math.min(.3,30/(jarak+60));for(let i=0;i<5;i++)derau(t+i*.055,.05,v,7000,2600)}
export function serbuan(){if(!c)return;const t=c.currentTime;nada(t,74,1.6,.5,58);nada(t+.05,111,1.4,.25,87);for(let i=0;i<9;i++)derau(t+i*.09,.06,.1+i*.012,6000,2200)}
export function prestasi(){if(c)[784,1175].forEach((f,i)=>nada(c.currentTime+i*.09,f,.35,.14))}
export function menang(){if(c)[196,247,294,392].forEach((f,i)=>nada(c.currentTime+i*.14,f,.7,.3))}
export function kalah(){if(c)[165,139,98].forEach((f,i)=>nada(c.currentTime+i*.28,f,.9,.4,f*.8))}
export function detak(){if(c){nada(c.currentTime,56,.18,.6,34);nada(c.currentTime+.22,56,.16,.4,34)}}
export function siapSembur(){if(!c)return;const t=c.currentTime;nada(t,120,1.7,.45,430);nada(t+.05,181,1.6,.25,640);for(let i=0;i<8;i++)derau(t+i*.2,.12,.1+i*.02,1500+i*250,300)}
export function sembur(){if(!c)return;const t=c.currentTime;derau(t,.5,.7,4200,300);nada(t,420,.5,.4,90);[.55,.75,.95].forEach(d=>nada(t+d,880,.12,.28,840))}
export function asamJatuh(dekat){if(!c)return;const t=c.currentTime,v=dekat?1.2:.55;derau(t,.35,v,2400,80);nada(t,110,.3,v*.7,40);derau(t+.15,2.2,v*.35,9000,2600)}
export function ledakAsam(jarak){if(!c)return;const t=c.currentTime,v=Math.min(1.1,170/(jarak+60));derau(t,.7,v,1800);nada(t,90,.6,v,28);derau(t+.1,1.4,v*.4,8000,2200)}
export function langkahLari(){if(!c)return;for(let i=0;i<7;i++)derau(c.currentTime+i*.33,.12,.35,700,60)}
// lolongan naik selama 2 detik: tanda Pemanggil akan memanggil
export function siapPanggil(){if(!c)return;const t=c.currentTime;for(let i=0;i<4;i++){nada(t+i*.48,290+i*70,.42,.42,430+i*90);nada(t+i*.48+.02,437+i*105,.36,.2,640+i*130)}for(let i=0;i<14;i++)derau(t+i*.14,.05,.1+i*.014,7000,3000)}
export function panggil(){if(!c)return;const t=c.currentTime;nada(t,620,1.3,.6,210);nada(t+.04,930,1.2,.3,310);derau(t,.9,.5,5200,900)}
export function telur(jarak){if(!c)return;const t=c.currentTime,v=Math.min(1,110/(jarak+60));nada(t,260,.16,v,70);derau(t,.12,v,3800,250);derau(t+.05,.4,v*.6,1500,200);nada(t+.03,1180,.09,v*.35,520)}
export function ratu(){if(!c)return;const t=c.currentTime;nada(t,96,1.5,.8,52);nada(t+.03,143,1.3,.45,80);derau(t,1.1,.5,2600,500);for(let i=0;i<7;i++)derau(t+.1+i*.09,.07,.22,6500,2400)}
// Penerbang: kepak saat lepas landas, dengung saat meluncur, jeritan saat menukik, sambaran saat lewat
export function kepak(jarak=100){if(!c)return;const t=c.currentTime,v=Math.min(1,130/(jarak+60));for(let i=0;i<30;i++)derau(t+i*.045,.035,v*(.12+i*.014),1500+i*40,180);nada(t,88,1.4,v*.45,132);nada(t+.02,178,1.3,v*.2,266)}
export function dengung(jarak){if(!c)return;const t=c.currentTime,v=Math.min(.3,26/(jarak+50));for(let i=0;i<14;i++)derau(t+i*.055,.04,v,1300,200);nada(t,118,.8,v*.5,112)}
export function tukik(){if(!c)return;const t=c.currentTime;for(let i=0;i<3;i++){nada(t+i*.3,980,.26,.4,620);nada(t+i*.3+.01,1310,.24,.2,830)}derau(t+.7,4,.45,2600,500);nada(t+1.2,240,3.4,.28,760)}
export function sambar(){if(!c)return;const t=c.currentTime;derau(t,.6,1,3600,150);nada(t,300,.5,.4,90)}
export function tetas(){if(!c)return;const t=c.currentTime;for(let i=0;i<6;i++){derau(t+i*.07,.06,.2,5200,1600);nada(t+i*.07,520-i*40,.06,.14,260)}}
// gigitan pada kargo: logam digerogoti
export function kunyah(){if(!c)return;const t=c.currentTime;for(let i=0;i<3;i++)derau(t+i*.07,.05,.16,3400,700);nada(t,190,.1,.12,120)}
export function kargoHancur(){if(!c)return;const t=c.currentTime;derau(t,1.1,1.1,2400);nada(t,110,.9,.9,26);[1,2.3,3.9].forEach((k,i)=>nada(t+.05,310*k,1.2/(i+1),.22))}
// badai: derik kaki kecoa yang tidak terlihat
export function derik(jarak=150){if(!c)return;const t=c.currentTime,v=Math.min(.6,70/(jarak+60));for(let i=0;i<8;i++){derau(t+i*.07+(i%2)*.02,.028,v,4600,1500);nada(t+i*.07,240,.03,v*.3,150)}}
