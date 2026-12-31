// Gaya semua layar menu, dipindah dari konsep (.hp). Tanpa huruf atau berkas luar.
const H='"Barlow Condensed","Roboto Condensed","Arial Narrow",system-ui,sans-serif';
export const CSS=`
.hp{--k:#f6b63f;color:#fff;font:16px/1.4 Barlow,"Segoe UI",Arial,sans-serif;background:linear-gradient(118deg,#1b463b 0 34%,#173f35 34% 67%,#133830 67%) fixed}
.hp.tembus{background:none}.hp.lapis{background:#0b231ee0}.hp:focus{outline:0}.hp *{box-sizing:border-box}.hp[hidden]{display:none}
.hp .isi{padding:20px 24px 24px;display:grid;gap:16px;align-content:start;min-height:100%;max-width:1200px;margin:auto}
.hp .isi.beranda{grid-template-rows:auto 1fr auto;max-width:none}
.hp h2,.hp .kt b,.hp .jd2{font:800 23px/1.1 ${H}}.hp h2{font-size:38px;margin:0}.hp p{margin:0}
.hp button{--w:#2a6a58;background:linear-gradient(112deg,#ffffff2b 0 38%,#0000 38% 72%,#00000026 72%),var(--w);clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);color:#fff;border:0;padding:8px 18px;min-height:48px;cursor:pointer;font:800 21px/1.1 ${H}}
.hp button:hover:not(:disabled){filter:brightness(1.12)}.hp button:focus-visible{outline:0;box-shadow:inset 0 0 0 4px #fff}.hp button:disabled{--w:#4c5b56;color:#d5dedb;cursor:default}.hp button.ku:not(:disabled){--w:var(--k);color:#13211d}
.hp .atas,.hp .kan{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.hp .atas{justify-content:space-between;align-self:start}
.hp .pil{display:flex;gap:8px;align-items:center;background:#0f2f28;clip-path:polygon(9px 0,100% 0,calc(100% - 9px) 100%,0 100%);padding:4px 20px 4px 16px;min-height:42px;font:800 21px/1 ${H};font-variant-numeric:tabular-nums}
.hp .logo{font:800 clamp(58px,9vw,118px)/.82 ${H};width:max-content;max-width:100%;padding:18px 40px 20px 22px;background:linear-gradient(112deg,#1b463b 0 45%,#0f2f28 45%);clip-path:polygon(18px 0,100% 0,calc(100% - 26px) 100%,0 100%,0 18px);margin:0}.hp .logo span{display:block;color:var(--k)}
.hp button.main{--w:#cf1f2e;color:#fff;display:block;font-size:40px;padding:14px 34px 16px;margin-top:20px;text-align:left}.hp .main small{display:block;font:700 17px/1.3 Barlow,sans-serif}
.hp .tuju{display:table;background:#fff;color:#13211d;padding:7px 14px;margin-top:10px;font-weight:700}
.hp .menu{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-self:end}.hp .menu>div{position:relative;width:118px}
.hp .menu button{width:100%;display:grid;justify-items:center;align-content:end;gap:4px;padding:6px 4px 10px;min-height:118px;font-size:19px;--w:#0f2f28}.hp .menu img{width:72px;height:72px}
.hp .merah{position:absolute;right:-3px;top:-5px;width:22px;height:22px;background:#ff3b45;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);z-index:1}
.hp .kol{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.hp .kt{background:linear-gradient(118deg,#ffffff24 0 45%,#ffffff17 45%);padding:14px;display:flex;flex-direction:column;gap:6px;min-width:0;clip-path:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px)}
.hp .kt.ok{background:linear-gradient(118deg,#ffd07a 0 45%,#f6b63f 45%);color:#13211d}.hp .kt.ungu{background:linear-gradient(118deg,#c9424d 0 45%,#b52c39 45%)}
.hp .kt img{display:block;width:100%;max-width:170px;aspect-ratio:1;margin:auto}.hp .kt button{margin-top:auto}.hp .kt.ok button{--w:#0f2f28;color:#fff}.hp .gelap img{filter:brightness(0)}
.hp .atur{flex-direction:row;flex-wrap:wrap;justify-content:space-between;align-items:center;max-width:760px;width:100%;margin:auto;padding:10px 16px}
.hp .pesan{position:sticky;top:0;z-index:2;background:#0b231e;padding:8px 14px;color:var(--k);font-weight:700}.hp .lajur{max-width:820px;width:100%;margin:auto}
.hp.besar{font-size:20px}.hp.besar button{font-size:25px}.hp.besar .main small{font-size:21px}
.hp .peta{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px 4px}.hp .peta button{--w:#0000;background:none;clip-path:none;display:grid;justify-items:center;align-content:start;width:100%;height:100%;padding:4px;font-size:19px}.hp .peta img{width:min(120px,100%);aspect-ratio:1}.hp .peta .tutup img{filter:grayscale(1) brightness(.55)}.hp .peta [aria-pressed=true]{background:#ffffff1f}.hp .peta small{color:var(--k);font:700 15px/1.2 Barlow,sans-serif}
.hp .lima{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.hp .lima button{min-height:74px;font-size:19px;padding:8px 6px}.hp .lima button.bs{--w:#b52c39}.hp .lima button:disabled{--w:#4c5b56}.hp .lima small{display:block;font:600 14px/1.25 Barlow,sans-serif}
.hp .koran{background:#fff;color:#13211d;padding:24px;display:grid;gap:10px}.hp .koran h3{font:800 clamp(30px,5vw,52px)/1.05 ${H};border-block:3px solid;padding:10px 0;margin:0}.hp .bintang{font-size:36px;color:#b7791f}
.hp .rak{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}.hp .rak button{padding:4px;min-width:0}.hp .rak button[aria-pressed=true]{--w:var(--k)}.hp .rak img{display:block;width:100%;aspect-ratio:1;max-height:110px;object-fit:contain}
.hp .dl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:14px;align-items:start}.hp .st{display:grid;grid-template-columns:86px minmax(0,1fr);gap:4px 10px;align-items:center;font-size:15px}.hp .bar{background:#0b231e;height:10px}.hp .bar i{display:block;height:100%;background:#8fe0b4}.hp .bar.kn i{background:var(--k)}.hp .ok .bar i{background:#fff}
.hp .skil{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.hp .skil b{font-size:20px}.hp .skil button{min-width:0;min-height:62px;font-size:18px;width:100%;padding:8px 6px;overflow-wrap:anywhere}.hp .skil button.aktif{--w:#1f9a78;color:#fff}.hp .skil small{display:block;font:600 14px/1.25 Barlow,sans-serif}
.hp .tab2 button[aria-pressed=true]{--w:var(--k);color:#13211d}.hp .naik{display:grid;grid-template-columns:minmax(0,1fr) 130px;gap:4px 14px;align-items:center;padding:8px 0;border-top:1px solid #ffffff30}
.hp .tengah{text-align:center;justify-self:center}.hp .hari{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;max-width:860px;width:100%;margin:auto}.hp .hari .kt{align-items:center;text-align:center}.hp .hari .kt:last-child{grid-column:span 2}.hp .hari .kt.sdh{background:#1f7a61}.hp .hari img{width:84px}
.hp .kosong{width:100%;max-width:170px;aspect-ratio:1;margin:auto;display:grid;place-items:center;background:#0b231e;font:800 72px/1 ${H}}
@media(max-width:860px){.hp .dl{grid-template-columns:minmax(0,1fr)}}
@media(max-width:600px){.hp .rak{grid-template-columns:repeat(3,minmax(0,1fr))}.hp .skil button{font-size:16px}.hp .peta,.hp .lima,.hp .hari{grid-template-columns:repeat(2,minmax(0,1fr))}.hp .koran{padding:16px}.hp .isi{padding:12px}.hp button.main{font-size:32px;padding:10px 20px 12px}.hp .menu>div{width:calc((100% - 16px)/3)}.hp .menu button{min-height:88px;font-size:17px}.hp .menu img{width:50px;height:50px}.hp h2{font-size:30px}}
`;
