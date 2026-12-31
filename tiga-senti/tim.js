// Empat pengangkut, tanpa gambar, supaya bisa dites sendiri.
// Versi 1: perintah MATI (TIM.perintah=false), tim bergerak sendiri dan lari di jarak 'bahaya' tanpa cedera. Bagian perintah disimpan untuk level lanjut.
// Perintah: jalan, diam (tikus lebih lambat mendekat), sembunyi (bawang ditinggal), lari (cepat, berisik, terbatas napas).
// Tikus masuk jarak panik saat mereka memikul: semua lari dan satu orang terkilir, jadi lebih lambat.
// Urutan: datang -> angkat -> bawa -> sampai. Tikus dekat: taruh -> bubar -> (aman) -> datang.
export const TIM={perintah:false,bawa:.6,cepat:1.5,jalan:2.1,lari:5.2,bahaya:12,panik:7,buru:1.25,napas:6,pulih:14,lamaAngkat:2.4,lamaTaruh:.55,sampingPikul:1.0,ujung:2.35};
export const RUTE=[[3,-40],[7.5,-27],[6,-10]];
const halus=t=>t*t*(3-2*t),beda=(a,b)=>((a-b+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,AKTIF=['jalan','endus','makan','kaget','hindar'];
export class Tim{
 constructor(rasa=TIM,jalan=RUTE){this.r=rasa;this.J=jalan;this.p=[...jalan[0]];this.i=1;this.st='datang';this.t=0;this.u=0;this.v=0;this.aman=0;this.perintah='jalan';this.napas=1;this.luka=0;this.arah=this.tuju();this.total=this.sisa();
  this.O=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([s,q],k)=>({s,q,x:5+s*1.3+q*.3,z:-15-q*2.2,arah:Math.PI,v:0,k,st:'jalan'}))}
 tuju(){const b=this.J[Math.min(this.i,this.J.length-1)];return Math.atan2(b[0]-this.p[0],b[1]-this.p[1])}
 sisa(){let s=0,a=this.p;for(let i=this.i;i<this.J.length;i++){s+=Math.hypot(this.J[i][0]-a[0],this.J[i][1]-a[1]);a=this.J[i]}return s}
 maju(){return this.st==='sampai'?1:1-this.sisa()/this.total}
 perintahkan(k){if(!this.r.perintah||this.st==='sampai'||k===this.perintah||(k==='lari'&&this.napas<.25))return false;this.perintah=k;return true}
 // seberapa menarik tim bagi tikus: pengali kecepatan mendekat
 suara(){return this.st==='bawa'?this.perintah==='lari'?1.4:this.perintah==='diam'?.55:1:this.st==='bubar'?.8:1}
 ganti(s){this.st=s;this.t=0}
 tempat(o){const c=Math.cos(this.arah),n=Math.sin(this.arah),x=o.s*this.r.sampingPikul,z=o.q*this.r.ujung;return[this.p[0]+x*c+z*n,this.p[1]-x*n+z*c]}
 // orang berjalan ke titik; memutari bawang kalau jalurnya terhalang
 ke(o,[x,z],v,dt,putari){let dx=x-o.x,dz=z-o.z;const d=Math.hypot(dx,dz);if(putari&&d>.5){const bx=this.p[0]-o.x,bz=this.p[1]-o.z,j=(bx*dx+bz*dz)/d,s=(bx*dz-bz*dx)/d;if(j>0&&j<d&&Math.abs(s)<2.1&&Math.hypot(bx,bz)<7){const k=s>0?-1:1,h=Math.hypot(bx,bz),l=Math.min(1,2.25/h),a=Math.atan2(bx,bz)+k*Math.asin(l);dx=Math.sin(a);dz=Math.cos(a)}}
  const a=Math.atan2(dx,dz),b=beda(a,o.arah),m=7*dt;o.arah+=Math.max(-m,Math.min(m,b));const mau=d<.05?0:Math.min(v,d*3+.3);o.v+=(mau-o.v)*Math.min(1,dt*7);const l=Math.min(o.v*dt,d),h=Math.hypot(dx,dz)||1;o.x+=dx/h*l;o.z+=dz/h*l;return d<.12}
 hadap(o,a,dt){const b=beda(a,o.arah),m=5*dt;o.arah+=Math.max(-m,Math.min(m,b));o.v*=Math.max(0,1-dt*9);return Math.abs(b)<.05}
 terdekat(L){let h=null;for(const r of L){if(!AKTIF.includes(r.st))continue;const d=Math.hypot(r.x-this.p[0],r.z-this.p[1]);if(!h||d<h.d)h={d,r}}return h}
 langkah(dt,L=[],bersih=false){this.t+=dt;const r=this.r,K=[],n=this.terdekat(L),awas=n&&n.d<(r.perintah?r.panik:r.bahaya),umpet=this.perintah==='sembunyi';if(r.perintah&&n&&n.d<r.bahaya){if(!this.ingat){this.ingat=true;if(this.st!=='bubar')K.push('dekat')}}else this.ingat=false;
  const lari=this.perintah==='lari'&&this.st==='bawa';this.napas=Math.max(0,Math.min(1,this.napas+(lari?-dt/r.napas:dt/r.pulih)));if(lari&&!this.napas){this.perintah='jalan';K.push('lelah')}
  const letak=()=>{this.ganti('taruh');this.u0=this.u;K.push('taruh');if(r.perintah&&awas&&!umpet&&this.luka<2){this.O[[1,2][this.luka++]].luka=true;K.push('luka')}};
  const bubar=()=>{this.ganti('bubar');this.aman=0;const a=n?Math.atan2(this.p[0]-n.r.x,this.p[1]-n.r.z):0;for(const o of this.O){const b=a+o.s*.35+o.q*.12,j=11+o.k*1.1;o.tuju=[Math.max(-24,Math.min(26,this.p[0]+Math.sin(b)*j)),Math.max(-66,Math.min(-7.5-o.k*.5,this.p[1]+Math.cos(b)*j))];o.st='lari'}K.push('bubar')};
  switch(this.st){
  case'datang':{if(awas||umpet){bubar();break}if(this.perintah==='diam'){for(const o of this.O)o.v*=Math.max(0,1-dt*9);break}let ok=0;for(const o of this.O){o.st='jalan';if(o.di||(o.di=this.ke(o,this.tempat(o),r.jalan,dt,true))){if(this.hadap(o,this.arah,dt))ok++}}if(ok===4){this.ganti('angkat');K.push('angkat')}break}
  case'angkat':if(awas||umpet){letak();break}this.u=halus(Math.min(1,Math.max(0,this.t-.6)/(r.lamaAngkat-.6)));this.tempel(0);if(this.t>r.lamaAngkat)this.ganti('bawa');break;
  case'bawa':{if(awas||umpet){letak();break}const laju=this.perintah==='diam'?0:(bersih?r.cepat:lari?r.buru:r.bawa)*(1-.2*this.luka);this.v+=(laju-this.v)*Math.min(1,dt*2);const b=beda(this.tuju(),this.arah),m=.35*dt*Math.min(1,this.v*2);this.arah+=Math.max(-m,Math.min(m,b));const q=this.J[this.i],d=Math.hypot(q[0]-this.p[0],q[1]-this.p[1]),l=Math.min(d,this.v*dt),a=this.tuju();this.p[0]+=Math.sin(a)*l;this.p[1]+=Math.cos(a)*l;this.tempel(this.v);if(d<.15){if(this.i<this.J.length-1)this.i++;else{this.ganti('sampai');this.u0=1;K.push('sampai')}}break}
  case'taruh':this.v=0;this.u=this.u0*(1-halus(Math.min(1,this.t/r.lamaTaruh)));this.tempel(0);if(this.t>r.lamaTaruh){this.u=0;bubar()}break;
  case'bubar':for(const o of this.O){o.di=false;if(o.st==='lari'){if(this.ke(o,o.tuju,r.lari,dt,true))o.st='sembunyi'}else if(n)this.hadap(o,Math.atan2(n.r.x-o.x,n.r.z-o.z),dt);else o.v=0}
   this.aman=n&&n.d<r.bahaya+3?0:this.aman+dt;if(umpet)this.aman=Math.min(this.aman,.8);if(this.aman>1.1&&this.t>1.5){this.ganti('datang');K.push('balik')}break;
  case'sampai':this.v=0;this.u=1-halus(Math.min(1,this.t/1.6));this.tempel(0);break}
  return K}
 tempel(v){for(const o of this.O){[o.x,o.z]=this.tempat(o);o.arah=this.arah;o.v=v;o.st='pikul'}}
}
