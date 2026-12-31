// Kelakuan kecoa tanpa gambar, supaya bisa dites sendiri.
// Urutan: lari <-> diam -> senggol (di tampungan). Kena: jatuh telentang -> kabur -> pergi. Nyaris kena: melesat.
export const KECOA={laju:8,kabur:15,diamMin:.35,diamMax:.9,lesatMin:7,lesatMax:14,senggolAwal:1.4,senggolTiap:2.8,telentang:1,kagetJarak:4};
export class OtakKecoa{
 constructor(jalur,acak=Math.random,rasa=KECOA){this.J=jalur;this.acak=acak;this.r=rasa;[this.x,this.z]=jalur[0];this.i=1;this.st='lari';this.t=0;this.v=0;this.sisa=this.jarak();this.arah=this.ke(jalur[1]);this.lesat=0;this.kejadian=[]}
 jarak(){return this.r.lesatMin+this.acak()*(this.r.lesatMax-this.r.lesatMin)}
 ke(p){return Math.atan2(p[0]-this.x,p[1]-this.z)}
 ganti(s){this.st=s;this.t=0}
 aktif(){return['lari','diam','senggol'].includes(this.st)}
 kena(){if(!this.aktif())return false;this.ganti('telentang');this.v=0;this.kejadian.push('kena');return true}
 pulang(){if(this.aktif()){this.ganti('kabur');this.i=Math.max(0,this.i-1)}}
 nyaris(x,z){if(!['lari','diam'].includes(this.st)||Math.hypot(x-this.x,z-this.z)>this.r.kagetJarak)return false;this.ganti('lari');this.lesat=.5;this.sisa=this.jarak();return true}
 maju(v,dt){const p=this.J[this.i],d=Math.hypot(p[0]-this.x,p[1]-this.z),l=Math.min(v*dt,d);this.arah=this.ke(p);this.v=v;this.x+=Math.sin(this.arah)*l;this.z+=Math.cos(this.arah)*l;return d-l<.05}
 langkah(dt){this.t+=dt;const r=this.r;
  switch(this.st){
  case'lari':{const v=r.laju*(this.lesat>0?1.5:1);this.lesat-=dt;if(this.maju(v,dt)){if(this.i<this.J.length-1)this.i++;else{this.ganti('senggol');this.v=0;this.tunggu=r.senggolAwal;this.kejadian.push('sampai')}}else if((this.sisa-=v*dt)<0){this.sisa=this.jarak();this.lama=r.diamMin+this.acak()*(r.diamMax-r.diamMin);this.ganti('diam')}break}
  case'diam':this.v=0;if(this.t>this.lama)this.ganti('lari');break;
  case'senggol':if(this.t>this.tunggu){this.t=0;this.tunggu=r.senggolTiap;this.kejadian.push('senggol')}break;
  case'telentang':if(this.t>r.telentang){this.ganti('kabur');this.i=Math.max(0,this.i-1)}break;
  case'kabur':if(this.maju(r.kabur,dt)){if(this.i>0)this.i--;else{this.ganti('pergi');this.v=0;this.kejadian.push('pergi')}}break}
  const k=this.kejadian;this.kejadian=[];return k}}
