// Album buruan. Yang belum ditemui hanya bayangan. Jalur A boleh menandai cat.album[idModel]=true.
import{MISI}from'../data/misi.js';
import{kata}from'./alat.js';
import{menang}from'./logika.js';
// [idModel, misi pertama muncul, nama, titik lemah, pose potret]
const jenis=k=>MISI.find(m=>m.musuh[k]).no;
export const ALBUM=[
 ['tikus-amplop',jenis('amplop'),{id:'Tikus Amplop',en:'Envelope Rat'},{id:'seluruh badan, 1 segel',en:'anywhere on the body, 1 seal'}],
 ['tikus-koper',jenis('koper'),{id:'Tikus Koper',en:'Briefcase Rat'},{id:'kepala saat mengintip, atau badan saat ia membuka koper',en:'the head when it peeks, or the body when it opens the case'},'buka'],
 ['hewan-lintah',3,{id:'Lintah',en:'Leech'},{id:'badannya, sebelum kekenyangan',en:'its body, before it gorges'}],
 ['tikus-jurubicara',jenis('jurubicara'),{id:'Tikus Juru Bicara',en:'Spokesrat'},{id:'megafon, dengungnya membuat kawanan pusing',en:'the megaphone, its feedback dazes the pack'}],
 ['tikus-pelobi',jenis('pelobi'),{id:'Tikus Pelobi',en:'Lobbyist Rat'},{id:'ponsel yang menyala saat ia menelepon',en:'the glowing phone while it calls'}],
 ['tikus-panitia',5,{id:'Panitia Proyek',en:'Project Committee'},{id:'tiga sasaran, satu per satu',en:'three targets, one by one'}],
 ['tikus-studibanding',jenis('studibanding'),{id:'Tikus Studi Banding',en:'Study-Tour Rat'},{id:'payung, ia jatuh dan jalannya melambat',en:'the umbrella, it falls and slows down'}],
 ['hewan-beo',9,{id:'Beo',en:'Parrot'},{id:'paruhnya, saat menirukan suara',en:'the beak, while it mimics a sound'}],
 ['hewan-bunglon',14,{id:'Bunglon',en:'Chameleon'},{id:'matanya, satu-satunya yang tidak ikut berubah warna',en:'its eyes, the only part that keeps its colour'}],
 ['tikus-raja',15,{id:'Raja Tikus',en:'Rat King'},{id:'karung, lalu simpul ekor, lalu mahkota',en:'the sacks, then the tail knot, then the crown'}]
];
export const ditemui=(cat,[id,no])=>!!cat.album[id]||menang(cat,no);
export default{
 judul:()=>kata('Album','Album'),
 html({cat,img}){return`<div class="kol">${ALBUM.map(e=>{const[id,no,nama,lemah,pose]=e,ada=ditemui(cat,e),g=img(id,ada?kata(nama):'',pose?{keadaan:pose}:undefined)||'<div class="kosong" aria-hidden="true">?</div>';return`<div class="kt ${ada?'':'gelap'}">${g}<b>${ada?kata(nama):kata('Belum ditemui','Not met yet')}</b><p>${ada?`${kata('Titik lemah','Weak spot')}: ${kata(lemah)}.`:kata(`Muncul di misi ${no}.`,`Appears in mission ${no}.`)}</p></div>`}).join('')}</div>`}};
