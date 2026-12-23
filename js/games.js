// The games in the arcade. To add one: put it in games/NAME (or use the address of its own site), record a loop for its screen in media/, and add an entry here.
// progress() reads the save that the game itself keeps on this device. It never changes it.
const read=k=>{ try{ return JSON.parse(localStorage.getItem(k)||'null'); }catch(e){ return null; } };
const SUF=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
export const cash=n=>{ if(!(n>0)) return '$0'; if(n<1e3) return '$'+(n<10&&n%1?n.toFixed(2):Math.floor(n)); const e=Math.min(SUF.length-1,Math.floor(Math.log10(n)/3+1e-9)), v=n/10**(e*3); return '$'+(v<10?v.toFixed(2):v<100?v.toFixed(1):Math.floor(v))+SUF[e]; };
const STOPS=['Corner Store','Laundromat','Gas Station','All Night Diner','Bowling Alley','Carnival','Boardwalk','Racetrack','Old West','Neon Strip','Back Room','Lost Temple','Sunken City','High Roller Club','Launch Pad','Deep Space','The Vault'];
const ERAS=['','Brick and Flip','Y2K','Smartphone Dawn','Slab Age','Modern','Near Future','Far Future','Beyond'];
export const GAMES=[
  { id:'last-buck', name:'Last Buck', url:'games/last-buck/', line:'Start broke on a curb. Scratch tickets until you own the place.', facts:['72 scratch tickets','Six casino games','Play money only'],
    glow:'#ffb02e', ink:'#1a1004', body:'#1d1914', trim:'#2b241b',
    progress(){ const s=read('last-buck-save-1'); if(!s||!s.st||!(s.st.cans||s.st.tickets)) return null; return { at:s.last, big:cash(s.money), rows:[['Catalog',STOPS[Math.max(0,(s.tk||[1]).lastIndexOf(1))]||STOPS[0]],['Tickets scratched',(s.st.tickets||0).toLocaleString()],['Life',String((s.resets||0)+1)]] }; } },
  { id:'device-empire', name:'Device Empire', url:'../device-empire/', line:'Start in a garage with $50. Build every phone by hand and take on 17 rivals.', facts:['Eight eras of tech','Real 3D assembly','Also on Windows'], more:['Get it for Windows','../device-empire/home/#windows'],
    glow:'#ffd21f', ink:'#14171c', body:'#0f5a67', trim:'#0a3a43',
    progress(){ let n=1; try{ n=+localStorage.getItem('device_empire_slot')||1; }catch(e){} const s=read('device_empire_1'+(n===1?'':'_s'+n)); if(!s||!(s.tut||s.tot||s.life)) return null; return { at:s.t, big:cash(s.cash), rows:[['Era',ERAS[s.era]||'Brick and Flip'],...(s.brandName?[['Company',String(s.brandName).slice(0,18)]]:[]),['Devices sold',cash((s.st&&s.st.sold)||0).slice(1)]] }; } },
];
export function ago(t){ const m=(Date.now()-t)/6e4; if(!(t>0)||m<0) return ''; if(m<2) return 'just now'; if(m<60) return Math.floor(m)+' min ago'; if(m<1440){ const h=Math.floor(m/60); return h+(h===1?' hour ago':' hours ago'); } const d=Math.floor(m/1440); return d===1?'yesterday':d+' days ago'; }
