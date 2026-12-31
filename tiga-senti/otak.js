// Kelakuan anak tikus, tanpa gambar, supaya bisa dites sendiri.
// Urutan: jalan <-> endus -> makan. Kena: lompat -> lari -> pergi. Nyaris kena: kaget -> hindar -> jalan.
export const RASA={jalan:3.2,lari:13,endusMin:1.5,endusMax:2.8,jarakMin:7,jarakMax:15,gigitTiap:3.5,gigit:9,kagetJarak:4};
export class Otak{
 constructor(jalur,acak=Math.random,rasa=RASA){this.J=jalur;this.acak=acak;this.r=rasa;[this.x,this.z]=jalur[0];this.i=1;this.st='jalan';this.t=0;this.v=0;this.sisa=this.jeda();this.arah=Math.atan2(jalur[1][0]-this.x,jalur[1][1]-this.z);this.waspada=1;this.kejadian=[]}
 jeda(){return this.r.jarakMin+this.acak()*(this.r.jarakMax-this.r.jarakMin)}
 ganti(s){this.st=s;this.t=0}
 // maju ke titik; kembalikan true kalau sampai
 ke(p,v,dt,belok){const dx=p[0]-this.x,dz=p[1]-this.z,d=Math.hypot(dx,dz),a=Math.atan2(dx,dz);let b=((a-this.arah+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;const m=belok*dt;this.putar=Math.max(-m,Math.min(m,b))/Math.max(dt,1e-6);this.arah+=this.putar*dt;this.v+=(v*(Math.abs(b)>1?.45:1)-this.v)*Math.min(1,dt*7);const l=Math.min(this.v*dt,d);this.x+=Math.sin(this.arah)*l;this.z+=Math.cos(this.arah)*l;return d<Math.max(.7,this.v*.12)}
 kena(){if(['lompat','lari','pergi'].includes(this.st))return false;this.ganti('lompat');this.i=Math.max(0,this.i-1);this.kejadian.push('kena');return true}
 // bawangnya sudah masuk koloni: pulang
 pulang(){if(!['lompat','lari','pergi'].includes(this.st)){this.ganti('lari');this.i=Math.max(0,this.i-1)}}
 nyaris(x,z){if(!['jalan','endus','makan'].includes(this.st)||Math.hypot(x-this.x,z-this.z)>this.r.kagetJarak)return false;this.ganti('kaget');const s=this.acak()<.5?-1:1,a=this.arah+s*1.2;this.hindar=[this.x+Math.sin(a)*8,this.z+Math.cos(a)*8];this.waspada=Math.min(1.8,this.waspada+.25);this.kejadian.push('kaget');return true}
 langkah(dt){this.t+=dt;this.putar=0;const r=this.r,diam=()=>{this.v*=Math.max(0,1-dt*9)};
  switch(this.st){
  case'jalan':{const v=r.jalan*this.waspada*(this.dengar||1);if(this.ke(this.J[this.i],v,dt,2.6)){if(this.i<this.J.length-1)this.i++;else{this.ganti('makan');this.kejadian.push('sampai')}}else if((this.sisa-=this.v*dt)<0){this.sisa=this.jeda();this.lamaEndus=(r.endusMin+this.acak()*(r.endusMax-r.endusMin))/this.waspada;this.ganti('endus')}break}
  case'endus':diam();if(this.t>this.lamaEndus)this.ganti('jalan');break;
  case'makan':diam();if(this.t>r.gigitTiap){this.t=0;this.kejadian.push('gigit')}break;
  case'kaget':diam();if(this.t>.45)this.ganti('hindar');break;
  case'hindar':if(this.ke(this.hindar,r.lari*.75,dt,6)||this.t>2)this.ganti('jalan');break;
  case'lompat':this.v*=Math.max(0,1-dt*5);if(this.t>.38)this.ganti('lari');break;
  case'lari':if(this.ke(this.J[this.i],r.lari,dt,8)){if(this.i>0)this.i--;else{this.ganti('pergi');this.v=0;this.kejadian.push('pergi')}}break}
  const k=this.kejadian;this.kejadian=[];return k}}
