// Enam senapan. Laras menghadap +X, sekitar 3 satuan panjang.
import{X,KR,kr,kotak,jala}from'./dasar.js';
export const bedil=(c,L,mag,o={})=>[[kr(.12,-1.1,-.1,0,kotak(.8,.24,.13,0,0,0)),c],KR(.12,.44,.15,-1.5,-.16,0,'#13211d'),KR(1,.26,.17,-.3,.02,0,'#3a4a48'),KR(.78,.2,.18,.5,-.02,0,c),[X([.8,.05,0],[.8+L,.05,0],.045),'#13211d'],[kr(-.3,-.62,-.28,0,kotak(.17,.42,.13,0,0,0)),c],[kr(.12,-.12,-.12-mag/2,0,kotak(.22,mag,.12,0,0,0)),'#13211d'],[X([-.62,.34,0],[.25,.34,0],.085),'#22302d'],[X([.2,.34,0],[.42,.34,0],.09,.13),'#22302d'],[X([.42,.34,0],[.43,.34,0],.11),'#7fd0ff'],KR(.08,.14,.08,-.42,.22,0,'#13211d'),KR(.08,.14,.08,.05,.22,0,'#13211d'),...(o.redam?[[X([.8+L-.1,.05,0],[.8+L+.5,.05,0],.095),'#5a6a66']]:[]),...(o.besar?[KR(.34,.34,.34,.8+L,.05,0,'#cf1f2e'),KR(.06,.38,.38,.98+L,.05,0,'#ffffff')]:[])];
const BEDIL=[bedil('#8a5a34',.9,.22),bedil('#2f77bd',.8,.36),bedil('#56645f',.7,.5,{redam:1}),bedil('#d08f2c',.8,.5,{besar:1}),bedil('#6b8550',.5,.2,{besar:1}),bedil('#7a1a2c',1,.24,{besar:1})];
export const URUTAN_SENAPAN=['dinas','kilat','bisik','ketukpalu','jaring','meterai'];
export const buatSenapan=id=>jala(BEDIL[URUTAN_SENAPAN.indexOf(id)]);
