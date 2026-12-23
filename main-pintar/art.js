// Gambar SVG untuk Main Pintar: ikon barang, tokoh anak, dan ilustrasi langkah.
const ART=(()=>{
const B='#2f7cf6',B2='#1f5fc4',P='#e2477d',P2='#b8305f',O='#ff8a1f',G='#14a37f',G2='#0c7a5e',V='#7a4cf0',R='#ff5a36',Y='#ffd23f',Y2='#d9a90f',K='#1d1a33',W='#fff',T='#c9833f',T2='#9c6128',E='#e3a560',S='#cfd6e6',S2='#9aa5bf';
const line=(d,c=K,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const box=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const p=(d,c)=>`<path d="${d}" fill="${c}"/>`;

// garis tepi: salinan bentuk yang sama, lebih tebal dan hitam, diletakkan di belakang
const ol=(h,w=5)=>h.replace(/<text[\s\S]*?<\/text>/g,'').replace(/<(path|rect|circle|ellipse)([^>]*?)\/>/g,(m,t,q)=>{
 if(/opacity=/.test(q))return'';
 const n=/fill="none"/.test(q),k=n?+(q.match(/stroke-width="([\d.]+)"/)||[0,1])[1]:0;
 return `<${t}${q.replace(/ (fill|stroke|stroke-width|stroke-linejoin)="[^"]*"/g,'')} fill="${n?'none':K}" stroke="${K}" stroke-width="${k+w}" stroke-linejoin="round"/>`})+h;

/* ---------- ikon barang, kanvas 48 x 48 ---------- */
const I={
gelas:p('M13 12h22l-4 30H17z',R)+p('M26 12h9l-4 30h-6z','#cc3e1f')+box(11,8,26,6,'#ffa892'),
balon:line('M24 34q-4 5 0 11',K,2)+`<ellipse cx="24" cy="19" rx="14" ry="16" fill="${P}"/><ellipse cx="19" cy="13" rx="3" ry="5" fill="#fff" opacity=".5"/>`+p('M21 37l3-4 3 4z',P2),
sedotan:`<g transform="rotate(25 24 24)">${box(14,4,7,40,S)+[8,18,28,38].map(y=>box(14,y,7,4,R,0)).join('')+box(26,4,7,40,S)+[8,18,28,38].map(y=>box(26,y,7,4,B,0)).join('')}</g>`,
kertas:p('M11 5h19l8 8v30H11z','#e6eaf4')+p('M30 5v8h8z',S2)+line('M16 20h16M16 27h16M16 34h10',S2,2.5),
warna:`<g transform="rotate(-14 24 24)">${box(8,12,22,28,P)}</g><g transform="rotate(4 24 24)">${box(13,10,22,28,Y)}</g><g transform="rotate(20 24 24)">${box(18,9,22,28,B)}</g>`,
mangkuk:p('M5 20h38c0 13-8 20-19 20S5 33 5 20z',G)+p('M24 20h19c0 13-8 20-19 20z',G2)+box(3,17,42,5,'#7fe0c4'),
keranjang:line('M12 20Q24 -4 36 20',T2,3.5)+p('M6 19h36l-5 23H11z',E)+line('M9 27h30M10 34h28M18 20l2 21M30 20l-2 21',T,2.5),
spidol:`<g transform="rotate(35 24 24)">${box(18,15,12,29,V)+box(18,15,12,6,'#5a31c4',0)+p('M20 15l2-9h4l2 9z',S2)}</g>`,
botol:box(19,4,10,7,B2)+p('M19 11h10v5q8 3 8 11v17H11V27q0-8 8-11z','#bfe3ff')+p('M11 28h26v16H11z','#6bb8ff')+dot(18,36,2,W)+dot(28,33,2,W),
manik:dot(14,16,8,P)+dot(33,13,7,Y)+dot(33,33,8,B)+dot(15,35,7,G)+[[14,16],[33,13],[33,33],[15,35]].map(a=>dot(a[0],a[1],2.5,W)).join(''),
sabun:box(20,4,8,6,G2)+box(12,14,24,30,G,7)+box(16,10,16,6,G2)+box(16,24,16,12,W)+dot(38,10,4,'#a9dcff')+dot(43,18,2.5,'#a9dcff'),
cermin:box(20,28,8,17,T,4)+`<ellipse cx="24" cy="18" rx="15" ry="16" fill="${T}"/><ellipse cx="24" cy="18" rx="11" ry="12" fill="#cdeaff"/>`+line('M19 18l6-7M22 23l7-8',W,2.5),
kardus:p('M5 17l19-7 19 7v21l-19 7-19-7z',E)+p('M24 24l19-7v21l-19 7z',T)+p('M5 17l19-7 19 7-19 7z','#f0c48b')+line('M14 13.5l19 7.2',T2,3),
boneka:dot(13,11,6,T)+dot(35,11,6,T)+dot(24,18,13,E)+`<ellipse cx="24" cy="38" rx="12" ry="9" fill="${E}"/>`+dot(19,16,2,K)+dot(29,16,2,K)+`<ellipse cx="24" cy="23" rx="5" ry="4" fill="#fff0d8"/>`+dot(24,22,2,K),
musik:line('M17 36V10l20-4v25',V,4)+dot(13,36,6,V)+dot(33,31,6,V)+line('M17 16l20-4',V,4),
lakban:dot(22,24,17,Y)+dot(22,24,8,Y2)+dot(22,24,6,'#fff6d5')+box(22,35,23,6,Y,1),
jepitan:p('M15 4h8v36l-4 5-5-8z',G)+p('M33 4h-8v36l4 5 5-8z',G2)+box(12,19,24,5,S2),
tali:`<ellipse cx="22" cy="24" rx="16" ry="17" fill="${P}"/>`+line('M9 17q13-9 26 3M7 25q14-9 30 2M10 34q12-8 25-1',P2,2.5)+line('M35 32q9 3 6 11',P,3),
koran:box(6,9,36,31,'#dfe4ef')+box(11,14,26,5,K,1)+box(11,23,11,12,S2,1)+line('M26 24h11M26 29h11M26 34h8',S2,2),
lem:p('M21 4h6l3 11H18z',R)+box(14,15,20,29,S,5)+box(14,22,20,13,B,0)+line('M19 28h10',W,3),
kauskaki:p('M16 4h15v21l9 9c5 6-3 13-9 9L18 33q-2-2-2-5z',B)+box(15,4,17,7,S,2)+line('M18 17h11',Y,3),
ember:line('M9 17Q24 -8 39 17',S2,3)+p('M8 17h32l-5 27H13z',B)+p('M27 17h13l-5 27h-9z',B2)+box(6,14,36,6,'#8bb6ff'),
nampan:`<ellipse cx="24" cy="30" rx="21" ry="10" fill="${T}"/><ellipse cx="24" cy="28" rx="17" ry="7" fill="${E}"/>`+dot(16,24,5,R)+box(21,17,8,11,B)+p('M32 28l4-9 4 9z',G),
kain:p('M7 11q17-7 34 0l-3 27q-6 6-11 1-5 6-11 0-4 4-7 0z',V)+[[16,17],[27,15],[34,24],[20,28],[29,33]].map(a=>dot(a[0],a[1],2.5,'#d3c4ff')).join(''),
balok:dot(16,9,4,R)+dot(30,9,4,R)+box(9,10,28,14,R)+box(4,26,24,16,B)+box(28,26,16,16,Y),
pensil:`<g transform="rotate(40 24 24)">${box(19,4,10,6,P)+box(19,9,10,25,Y,0)+box(24,9,5,25,Y2,0)+p('M19 34h10l-5 11z','#ffe2bd')+p('M22.3 41h3.4L24 45z',K)}</g>`,
gunting:line('M14 5l15 27M34 5L19 32',S2,5)+`<circle cx="14" cy="37" r="6" fill="none" stroke="${R}" stroke-width="4"/><circle cx="34" cy="37" r="6" fill="none" stroke="${R}" stroke-width="4"/>`,
stik:`<g transform="rotate(-20 24 24)">${box(10,4,8,40,E,4)}</g><g transform="rotate(18 24 24)">${box(29,4,8,40,T,4)}</g>`,
kelereng:dot(18,28,13,B)+p('M9 34q10-2 12-18 6 8 1 24z','#8bb6ff')+dot(37,16,8,G)+dot(34,13,2,W)+dot(12,22,2.5,W),
kancing:dot(24,24,18,O)+dot(24,24,13,'#ffa851')+[[19,19],[29,19],[19,29],[29,29]].map(a=>dot(a[0],a[1],2.7,K)).join(''),
beras:p('M12 12q12 6 24 0 9 15 6 30H6Q3 27 12 12z','#f0e3c8')+line('M12 12q12 6 24 0',T2,3)+`<g fill="${W}" stroke="${Y2}"><ellipse cx="18" cy="29" rx="2.5" ry="4.5"/><ellipse cx="26" cy="32" rx="2.5" ry="4.5"/><ellipse cx="32" cy="26" rx="2.5" ry="4.5"/></g>`,
piring:dot(24,24,20,S)+dot(24,24,18,W)+`<circle cx="24" cy="24" r="11" fill="none" stroke="${S}" stroke-width="2"/>`,
karet:`<ellipse cx="24" cy="24" rx="17" ry="13" fill="none" stroke="${R}" stroke-width="4"/><path d="M12 15q12 12 24 18" fill="none" stroke="${R}" stroke-width="4"/>`,
krayon:[[8,R],[20,G],[32,B]].map(a=>box(a[0],16,9,28,a[1],2)+p(`M${a[0]} 16l3-9h3l3 9z`,a[1])+box(a[0],23,9,3,W,0)).join(''),
ruang:line('M6 16V6h10M32 6h10v10M42 32v10H32M16 42H6V32',G,4)+line('M24 15v18M15 24h18M20 18l4-4 4 4M20 30l4 4 4-4M18 20l-4 4 4 4M30 20l4 4-4 4',G,3),
tangan:p('M14 26V13q0-3 3-3t3 3V9q0-3 3-3t3 3v3q0-3 3-3t3 3v5q0-3 3-3t3 3v14q0 13-13 13-8 0-12-7l-7-11q-1-4 3-4z','#e9ad7c')+line('M20 13v10M26 12v11M32 15v9','#c98554',2)
};
const icon=k=>`<svg viewBox="-3 -3 54 54" aria-hidden="true">${ol(I[k]||'',3.6)}</svg>`;

/* ---------- tokoh: kaki di (x,y); lengan = posisi tangan relatif ---------- */
function kid(x,y,o={}){
 const {s=1,shirt=R,pants=B2,hair='#2b1a12',L=[-19,-36],R:rh=[19,-36],legs=[-7,7],lift=0,mouth='smile',long=0,tepuk=0,sila=0,pejam=0,skin='#dd9f70'}=o;
 const m={smile:line('M-5 -72q5 6 10 0',K,2),o:dot(0,-70,3,K),flat:line('M-4 -70h8',K,2),wow:p('M-6 -73h12q-1 8-6 8t-6-8z',K)}[mouth];
 return `<g transform="translate(${x} ${y}) scale(${s})">`+
 (long?ol(p('M-17 -80q0-18 17-18t17 18v22h-34z',hair)):'')+
 (sila?ol(line('M-6 -33L-25 -19L6 -12',pants,9)+line('M6 -33L25 -19L-6 -12',pants,9)+line('M-9 -11h4M5 -11h4',K,6)):ol(line(`M-5 -34L${legs[0]} -4`,pants,9)+line(`M5 -34L${legs[1]} ${-4-lift}`,pants,9))+
 line(`M${legs[0]-2} -2h6M${legs[1]-1} ${-2-lift}h6`,K,6))+
 ol(box(-12,-60,24,29,shirt,8))+
 ol(line(`M-9 -54L${L[0]} ${L[1]}`,skin,6.5)+line(`M9 -54L${rh[0]} ${rh[1]}`,skin,6.5)+
 line(`M-9 -54L${-9+(L[0]+9)*.35} ${-54+(L[1]+54)*.35}M9 -54L${9+(rh[0]-9)*.35} ${-54+(rh[1]+54)*.35}`,shirt,8))+box(-9,-58,18,14,shirt,5)+(tepuk?ol(dot(-3,-38,4.5,skin)+dot(3,-38,4.5,skin),4)+line('M0 -42v8',K,1.5):'')+
 ol(dot(-15,-76,3,skin)+dot(15,-76,3,skin)+dot(0,-77,15,skin)+
 p('M-15.5 -78q-1-17 15.5-17t15.5 17q-5-8-12-8-9 0-19 8z',hair))+dot(-9,-72,2.6,'#f08f86')+dot(9,-72,2.6,'#f08f86')+
 (pejam?line('M-8 -77q3 3 6 0M2 -77q3 3 6 0',K,2):dot(-5,-77,1.9,K)+dot(5,-77,1.9,K))+m+`</g>`;
}
const ibu=(x,y,o={})=>kid(x,y,{s:1.22,shirt:V,pants:'#3b3560',long:1,...o});
const cup=(x,y,c=B,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${ol(p('M-11 -24h22l-3 24H-8z',c)+box(-12,-26,24,4,W,2),3.6)}<path d="M2 -22h8.5l-2.8 22h-5.7z" fill="#000" opacity=".13"/></g>`;
const CC=[B,P,O,G,V,R,Y,B,P,G];
function pyr(x,y,n,s=1,skip=0){let h='',k=0;for(let r=0;r<n;r++)for(let i=0;i<n-r;i++,k++)if(r<n-skip)h+=cup(x+(i-(n-r-1)/2)*25*s,y-r*26*s,CC[k%10],s);return h}
const bal=(x,y,c=P,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${ol(p('M-4 27l4-6 4 6z',P2)+`<ellipse rx="19" ry="22" fill="${c}"/>`)}<ellipse cx="-7" cy="-8" rx="4" ry="6" fill="#fff" opacity=".5"/></g>`;
const txt=(x,y,t,z=16,c=K)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${z}" fill="${c}">${t}</text>`;
const arr=(d,x,y,a,c=K)=>ol(line(d,c,4),4)+`<g transform="translate(${x} ${y}) rotate(${a})">${ol(line('M-8 -6L0 0L-8 6',c,4),4)+line('M-6 0h5',c,4)}</g>`;
const lamp=(x,y,c)=>ol(dot(x,y,14,c))+dot(x-5,y-5,3,W);
const say=(x,y,w,h,tx)=>ol(box(x,y,w,h,W,12)+p(`M${tx-6} ${y+h-1}h12l-6 10z`,W));
const clock=(x,y,r=17)=>box(x-3,y-r-7,6,7,K,2)+dot(x,y,r,K)+dot(x,y,r-3.5,W)+line(`M${x} ${y}V${y-r+7}M${x} ${y}l6 4`,R,3);
const bits=(x,y,n)=>ol(Array.from({length:n},(_,i)=>`<rect x="${x-24+(i%5)*10}" y="${y-(i/5|0)*7}" width="8" height="8" rx="1" fill="${CC[i%7]}" transform="rotate(${i*23%50-20} ${x-20+(i%5)*10} ${y})"/>`).join(''),3);
const bowl=(x,y,c=G)=>ol(p(`M${x-31} ${y-24}h62q-3 24-20 24h-22q-17 0-20-24z`,c)+box(x-34,y-27,68,6,W,3));
const bask=(x,y,s=1)=>`<g transform="translate(${x-24*s} ${y-43*s}) scale(${s})">${ol(I.keranjang)}</g>`;
const at=(k,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${ol(I[k])}</g>`;
const beat=(x,y,a)=>a.map((v,i)=>v?ol(dot(x+i*22,y,8,v==2?R:V)):line(`M${x+i*22-5} ${y}h10`,K,4)).join('');
const clap={L:[-3,-37],R:[3,-37],tepuk:1};
const pop=(x,y)=>line(`M${x-14} ${y-4}l-6-5M${x} ${y-10}v-8M${x+14} ${y-4}l6-5`,Y2,3);
const go={s:.84,legs:[-13,13],L:[-20,-46],R:[20,-42],lift:4};
const still={s:.84,L:[-17,-34],R:[17,-34],mouth:'flat'};
const strawKid=(x,y,h)=>kid(x,y,{s:1.15,shirt:G,mouth:'o',...h})+line(`M${x} ${y-80}L${x+(h.dx||0)} ${y-48}`,K,8)+line(`M${x} ${y-80}L${x+(h.dx||0)} ${y-48}`,W,4)+line(`M${x} ${y-80}L${x+(h.dx||0)} ${y-48}`,R,2);

const alas=(x,y,c=V)=>ol(`<ellipse cx="${x}" cy="${y}" rx="42" ry="9" fill="${c}"/>`);
const perut={L:[-5,-38],R:[5,-38],tepuk:1,sila:1};
const pita=(d,w=11)=>ol(line(d,Y,w),4);
// baki berisi 6 benda; lewat = benda yang hilang
const BD=[['gelas',-62,-44],['boneka',-17,-48],['balok',28,-44],['kancing',-62,-13],['pensil',-17,-9],['kauskaki',28,-12]];
const baki=(x,y,lewat=-1)=>ol(`<ellipse cx="${x}" cy="${y}" rx="86" ry="31" fill="${T}"/>`)+`<ellipse cx="${x}" cy="${y-3}" rx="75" ry="23" fill="${E}"/>`+BD.map((b,i)=>i==lewat?`<circle cx="${x+b[1]+17}" cy="${y+b[2]+14}" r="15" fill="#fff" stroke="${K}" stroke-width="2.5" stroke-dasharray="5 5"/>`+txt(x+b[1]+17,y+b[2]+22,'?',22,R):at(b[0],x+b[1],y+b[2]-2,.72)).join('');
// roket kertas: (0,0) = ujung belakang, mengarah ke kanan
const roket=(x,y,s=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${ol(p('M4 -8L-6 -19H8L18 -8zM4 8L-6 19H8L18 8z',B)+box(0,-9,48,18,W,2)+p('M48 -9Q66 -7 72 0Q66 7 48 9z',R),4)}${line('M12 -8v16',R,4)}${ol(dot(32,0,4.500,'#8bd3ff'),3)}</g>`.replace('4.500','4.5');
const sedot=(x,y,l,w,c)=>ol(box(x,y-w/2,l,w,W,2),4)+Array.from({length:Math.floor(l/16)},(_,i)=>box(x+5+i*16,y-w/2,6,w,c,0)).join('');

/* ---------- ilustrasi langkah, kanvas 240 x 150 ---------- */
const ST={
e1:[
 ['Anak duduk bersila dengan tangan di perut',alas(120,132)+kid(120,140,{s:1.25,shirt:P,...perut})],
 ['Tarik napas lewat hidung 4 hitungan, perut mengembang seperti balon',alas(96,132)+kid(96,140,{s:1.25,shirt:G,sila:1,pejam:1,L:[-23,-36],R:[23,-36]})+bal(96,86,P,.82)+arr('M176 26Q150 22 122 42',122,42,142,B)+arr('M184 52Q152 44 126 52',126,52,162,B)+txt(204,100,'4',56,B)],
 ['Tiup pelan lewat mulut 6 hitungan, ulangi 5 kali',alas(66,132)+kid(66,140,{s:1.25,shirt:G,...perut,mouth:'o',pejam:1})+arr('M92 50q12-9 24 0t24 0',142,50,10,B)+arr('M94 66q12-9 24 0t24 0',144,66,10,B)+txt(180,72,'6',50,B)+ol(box(154,92,58,32,Y,12))+txt(183,115,'5 kali',19)]],
g1:[
 ['Lakban lurus 2 sampai 3 meter di lantai',pita('M24 134H200')+at('lakban',188,98,.95)+line('M28 108H172M28 101v14M172 101v14',K,3)+ol(box(66,94,68,28,W,10))+txt(100,114,'2–3 m',18)+ibu(48,92,{s:.78})+kid(142,92,{s:.72,shirt:R,mouth:'wow'})],
 ['Anak berjalan di atas garis, tumit menyentuh jari kaki depan',pita('M12 138H228')+kid(78,138,{shirt:R,L:[-36,-56],R:[36,-56],legs:[-7,7]})+ol(dot(180,62,42,W))+pita('M144 78H216',9)+ol(p('M150 72v-16h10q2 7 12 8 6 2 6 8z',B))+ol(p('M181 72v-16h10q2 7 12 8 6 2 6 8z',B))],
 ['Jalan mundur, lalu jalan membawa bola kertas di sendok',pita('M10 138H108')+pita('M132 138H230')+line('M120 14V146',K,3)+arr('M88 28H34',34,28,180,R)+kid(60,138,{s:.92,shirt:R,L:[-28,-52],R:[28,-52],legs:[-10,8]})+kid(168,138,{s:.92,shirt:R,R:[26,-54],L:[-28,-52],legs:[-8,10]})+ol(line('M190 88H212',S2,5),4)+ol(`<ellipse cx="217" cy="87" rx="9" ry="5" fill="${S}"/>`,4)+ol(dot(217,78,8,W),4)+line('M212 77l5-4 4 6',S2,2)]],
i1:[
 ['Nampan berisi 6 benda, dilihat selama 20 detik',baki(92,112)+clock(204,36,20)+txt(203,80,'20 detik',16)],
 ['Nampan ditutup kain dan satu benda diambil',ol(`<ellipse cx="92" cy="116" rx="86" ry="28" fill="${T}"/>`)+ol(p('M20 112Q24 72 58 74Q92 56 126 74Q160 72 164 112Q150 126 134 114Q114 130 92 116Q70 130 50 114Q34 126 20 112z',V))+[[48,92],[76,82],[104,90],[132,86],[62,108],[90,104],[120,106],[146,104]].map(d=>dot(d[0],d[1],4,'#d3c4ff')).join('')+arr('M150 66Q168 34 190 42',190,42,18,R)+at('balok',194,24,.8)+at('tangan',192,66,.95)],
 ['Kain dibuka, satu benda hilang, anak menebak',baki(90,114,2)+kid(210,140,{s:.9,shirt:B,R:[10,-64],mouth:'o'})+ol(box(118,6,70,30,W,12)+p('M172 35h12l8 12z',W))+txt(153,27,'Apa ya?',16)]],
k1:[
 ['Kertas digulung di sedotan besar menjadi roket, ujungnya ditutup',sedot(16,82,130,13,B)+roket(98,82,1.5)+arr('M112 48Q136 22 160 46',160,46,55,V)+at('lakban',20,16,.8)],
 ['Roket dilepas dari sedotan besar, lalu sedotan kecil dimasukkan',roket(140,42,1.05)+sedot(14,42,86,13,B)+arr('M132 20H94',94,20,180,V)+line('M16 72H224',K,2.5)+sedot(14,106,104,7,R)+roket(142,106,1.05)+arr('M84 88H124',124,88,0,G)],
 ['Anak meniup sedotan kecil dan roket terbang jauh',kid(46,138,{shirt:Y,mouth:'o',R:[22,-64],L:[-18,-40]})+`<g transform="translate(50 66) rotate(-14)">${sedot(0,0,44,7,R)}</g>`+line('M104 52L118 48M128 45L142 41',K,3)+roket(152,42,.95,-12)+line('M104 136v-8M144 136v-8M184 136v-8',K,3)+txt(104,122,'1',15)+txt(144,122,'2',15)+txt(184,122,'3',15)+ol(p('M212 136V92h-3v44zM212 92l20 8-20 8z',R),3)]],
f1:[
 ['Piramida gelas 4-3-2-1 dan anak di sampingnya',pyr(82,134,4)+kid(188,136,{L:[-27,-62],mouth:'wow'})],
 ['Gelas paling atas dipindahkan ke tumpukan',pyr(66,134,4,.95,1)+arr('M78 36Q126 6 160 52',160,52,62,R)+[0,1,2].map(i=>cup(166,134-i*9,CC[i+5],.95)).join('')+kid(212,136,{shirt:G,L:[-20,-34]})],
 ['Piramida gelas, jam, dan tulisan 3 kali',pyr(66,134,3)+clock(152,74,27)+txt(207,86,'3×',38,R)]],
f2:[
 ['Lampu hijau: anak berjalan. Lampu merah: anak diam',lamp(58,24,G)+kid(58,136,go)+line('M120 16V130',K,3)+lamp(182,24,R)+kid(182,136,still)],
 ['Anak dan orang tua bertukar peran',ibu(52,138)+kid(188,136,{R:[24,-74],mouth:'wow'})+lamp(216,46,G)+arr('M88 62Q120 40 150 62',150,62,40,V)+arr('M150 92Q120 114 88 92',88,92,220,V)],
 ['Aturan dibalik: merah berjalan, hijau diam',lamp(58,24,R)+kid(58,136,go)+line('M120 16V130',K,3)+lamp(182,24,G)+kid(182,136,still)]],
f3:[
 ['Orang tua menyebut warna biru',ibu(50,138,{R:[25,-60],mouth:'wow'})+say(82,14,82,44,96)+ol(dot(104,36,11,B),4)+txt(138,42,'Biru!',17)+kid(196,136,{shirt:Y})],
 ['Anak berlari membawa keranjang berisi benda biru',line('M22 74h26M14 94h30M24 114h20',K,3)+at('kauskaki',118,56,.55)+ol(dot(150,78,9,B))+bask(136,122,1.1)+kid(90,136,{...go,s:1,R:[32,-40],shirt:Y,mouth:'wow'})+clock(206,56,24)+txt(206,106,'60 detik',16)],
 ['Lima benda biru disebut namanya satu per satu',at('kauskaki',14,92,.85)+ol(dot(76,118,15,B))+dot(71,112,4,'#8bb6ff')+cup(112,133,B,1.25)+ol(dot(142,107,4,B)+dot(156,107,4,B)+box(134,108,30,25,B))+say(24,22,84,38,82)+txt(66,48,'Bola!',19)+kid(202,136,{shirt:Y,L:[-29,-50],mouth:'wow'})]],
f4:[
 ['Anak meniup balon',kid(78,136,{shirt:G,mouth:'o',L:[-4,-60],R:[20,-68]})+`<g transform="translate(122 66) rotate(90)">${bal(0,0,P,1.25)}</g>`+arr('M160 66h22',182,66,0,K)+bal(210,64,P,1.05)+line('M210 93q-6 14 2 30',K,2)],
 ['Anak memukul balon ke atas sambil menghitung',kid(96,136,{shirt:G,R:[27,-86],L:[-22,-62],mouth:'wow'})+bal(132,28,P,.95)+pop(126,58)+txt(176,46,'1',22,V)+txt(196,66,'2',26,V)+txt(218,92,'3',32,V)],
 ['Angka naik dari 8 menjadi 12',txt(46,92,'8',38,V)+arr('M72 80h34',106,80,0,G)+txt(140,96,'12',52,R)+kid(202,136,{shirt:G,L:[-22,-86],R:[22,-86],mouth:'wow',legs:[-11,11]})]],
f5:[
 ['Orang tua menepuk pola: tepuk, tepuk, jeda, tepuk',beat(112,28,[1,1,0,1])+ibu(60,138,clap)+pop(60,76)+kid(198,136,{shirt:B,hair:'#5a3217'})],
 ['Anak mengulang pola yang sama',beat(38,24,[1,1,0,1])+ibu(54,138,{s:.95})+kid(184,136,{s:1.1,shirt:B,hair:'#5a3217',...clap,mouth:'wow'})],
 ['Pola ditambah satu tepukan',beat(66,28,[1,1,0,1,2])+txt(194,36,'+1',24,R)+ibu(84,138,{s:.92,...clap})+kid(158,136,{shirt:B,hair:'#5a3217',...clap})]],
f6:[
 ['Dua mangkuk, satu berisi 10 potongan kertas',bits(70,102,10)+bowl(70,134)+bowl(170,134,O)+txt(70,72,'10',26)],
 ['Kertas diangkat dengan sedotan ke mangkuk lain',strawKid(120,152,{dx:30,L:[-20,-30],R:[20,-30]})+ol(box(144,102,12,10,P,2),3)+bits(48,106,8)+bowl(48,136)+bowl(196,136,O)+arr('M172 98Q188 78 196 98',196,98,65,R)],
 ['Tangan tidak boleh membantu',strawKid(66,136,{dx:32,L:[-15,-32],R:[15,-32]})+bits(112,110,5)+bowl(112,134)+at('tangan',160,34,1.4)+ol(line('M166 100L224 40',R,7),4)]]
};
const step=(id,i)=>{const s=ST[id]?.[i];if(!s)return'';
 const [b,g]=[['#fff0c4','#ffdf8f'],['#dcf3e4','#aee0c4'],['#e3eafd','#bccffa']][i];
 return `<svg class="ill" viewBox="0 0 240 150" role="img" aria-label="${s[0]}"><rect width="240" height="150" fill="${b}"/><path d="M0 126q60-10 120-4t120-3v31H0z" fill="${g}"/>${s[1]}</svg>`};
const play=`<svg class="play" viewBox="0 0 230 160" aria-hidden="true"><ellipse cx="122" cy="146" rx="100" ry="11" fill="#7fdcb4" stroke="${K}" stroke-width="2.5"/>${bal(120,30,P,1.05)+pop(118,72)+kid(84,144,{shirt:R,R:[28,-86],L:[-24,-64],mouth:'wow',legs:[-12,12],lift:5})+kid(170,144,{shirt:Y,long:1,hair:'#5a3217',L:[-26,-80],R:[24,-62],mouth:'wow'})}</svg>`;
return{icon,step,play,icons:Object.keys(I),steps:ST};
})();
