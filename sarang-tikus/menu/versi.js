import{VERSI}from'../data/riwayat.js';
import{kata}from'./alat.js';
export default{
 judul:()=>kata('Versi','Versions'),
 buka({cat}){cat.versiDibaca=VERSI[0][0]},
 html(){return VERSI.map(([no,tgl,judul,isi],i)=>`<div class="kt lajur ${i?'':'ok'}"><b>${no} ${kata(judul)}${i?'':` (${kata('terbaru','latest')})`}</b><small>${tgl}</small>${isi.map(x=>`<p>${kata(x)}</p>`).join('')}</div>`).join('')}};
