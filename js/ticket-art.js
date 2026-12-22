// Prints the ticket face and the foil on top of it.
import { icon } from './icons.js';
import { $s } from './state.js';
import { cv, rnd, pick } from './gfx.js';
import { MODES, lab } from './modes.js';
export const TW=704, TH=968;
const FN='Bungee, Impact, sans-serif';
const fit=(c,t,f,size,w)=>{ c.font=`${size}px ${f}`; while(c.measureText(t).width>w&&size>12){size-=2;c.font=`${size}px ${f}`;} return size; };
// t only needs { cells } for a thumbnail. scale shrinks the whole print
export function face(def,t,golden,scale=1){ return cv(TW*scale,TH*scale,c=>{ c.scale(scale,scale); const W=TW,H=TH;
  const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,golden?'#ffe07a':def.bg[0]); g.addColorStop(1,golden?'#b97a08':def.bg[1]); c.fillStyle=g; c.fillRect(0,0,W,H);
  c.save(); c.translate(W/2,150); c.globalAlpha=.13; c.fillStyle=golden?'#fff':def.pop; for(let i=0;i<18;i++){ c.rotate(Math.PI/9); c.beginPath(); c.moveTo(0,0); c.lineTo(-70,900); c.lineTo(70,900); c.fill(); } c.restore();
  if(scale>.5){ c.globalAlpha=.14; for(let i=0;i<14;i++) icon(c,def.icon,rnd(W),rnd(H),rnd(40,90)); c.globalAlpha=1; }
  // inner printed frame
  c.strokeStyle=golden?'#fff3c4':def.pop; c.globalAlpha=.75; c.lineWidth=5; c.beginPath(); c.roundRect(20,24,W-40,H-48,24); c.stroke(); c.globalAlpha=.4; c.lineWidth=2; c.beginPath(); c.roundRect(30,34,W-60,H-68,18); c.stroke(); c.globalAlpha=1;
  icon(c,def.icon,104,138,138); c.save(); c.translate(W,0); c.scale(-1,1); icon(c,def.icon,104,138,138); c.restore();
  c.textAlign='center'; c.textBaseline='middle'; const words=def.name.replace('The ','The~').replace('I O U','I~O~U').split(' ').map(x=>x.replace(/~/g,' ')); const f=`"${def.font}", Impact, sans-serif`, ink=golden?'#5b2c00':def.ink, thin=def.font==='Monoton';
  const lines=words.length>2?[words.slice(0,-1).join(' '),words.at(-1)]:words;
  lines.forEach((x,i)=>{ x=x.toUpperCase(); fit(c,x,f,lines.length>1?88:108,384); const y=lines.length>1?92+i*84:134; c.lineJoin='round'; if(!thin){ c.lineWidth=16; const q=i%2?def.pop:def.ink, lum=parseInt(q.slice(1,3),16)*.3+parseInt(q.slice(3,5),16)*.59+parseInt(q.slice(5,7),16)*.11; c.strokeStyle=golden?'#fff3c4':lum<95?'rgba(255,255,255,.92)':'rgba(0,0,0,.55)'; c.strokeText(x,W/2,y+4); } c.fillStyle=i%2?(golden?'#8a1a00':def.pop):ink; c.fillText(x,W/2,y); });
  c.fillStyle=golden?'#5b2c00':def.pop; c.beginPath(); c.roundRect(92,226,W-184,46,23); c.fill(); const tag=golden?'GOLDEN TICKET. EVERY PRIZE BOOSTED':def.tag; lab(c,'',0,0,30,'#000'); c.font='800 30px "Barlow Semi Condensed", sans-serif'; c.fillStyle=golden?'#ffe891':(def.risky?'#fff':def.bg[1]); c.textAlign='center'; c.fillText(tag,W/2,250,W-220);
  const M=MODES[def.mode]; if(M.art) M.art(c,t,def); for(const k of t.cells) drawCell(c,k);
  c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.roundRect(30,866,W-60,70,14); c.fill(); c.fillStyle='#fff'; c.fillRect(W-216,874,174,54); c.fillStyle='#000'; let x=W-208; while(x<W-54){ const w=pick([2,3,5]); c.fillRect(x,879,w,44); x+=w+pick([2,3,5]); }
  c.textAlign='left'; c.fillStyle='#fff'; c.font='38px '+FN; c.fillText($s(def.price),46,891); c.font='600 19px "Barlow Semi Condensed", sans-serif'; c.globalAlpha=.8; c.fillText('No. '+String(Math.random()*1e8|0).padStart(8,'0')+'   Void if licked',46,921); c.globalAlpha=1;
}); }
const PIP={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]};
export function drawCell(c,k,hit){ const {x,y,w,h}=k,cx=x+w/2,cy=y+h/2; c.save(); c.fillStyle=hit===2?'#ffd0cc':hit?'#fff27a':k.prize?'#eafff0':'#fffdf6'; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.lineWidth=hit?9:3; c.strokeStyle=hit?'#e5202e':'rgba(0,0,0,.35)'; c.stroke(); c.textAlign='center'; c.textBaseline='middle'; const red=k.neg?'#d3122a':'#1a1220'; c.fillStyle='#1a1220';
  if(k.card){ const r=k.card.s==='♥'||k.card.s==='♦'; c.fillStyle=r?'#d3122a':'#1a1220'; const wide=w>h*1.1; if(wide){ fit(c,k.card.r,FN,Math.min(76,h*.62),w*.45); c.fillText(k.card.r,cx-w*.17,cy+3); c.font=`${Math.min(84,h*.7)}px "Barlow Semi Condensed",serif`; c.fillText(k.card.s,cx+w*.2,cy+2); } else { fit(c,k.card.r,FN,74,w-14); c.fillText(k.card.r,cx,cy-h*.2); c.font=`${Math.min(92,h*.44)}px "Barlow Semi Condensed",serif`; c.fillText(k.card.s,cx,cy+h*.22); } }
  else if(k.dice){ const s=Math.min(w*.36,h*.5); k.dice.forEach((n,i)=>{ const dx=cx+(i?1:-1)*s*.62, dy=cy-h*.13; c.fillStyle=i?'#1a1220':'#e5202e'; c.beginPath(); c.roundRect(dx-s/2,dy-s/2,s,s,s*.2); c.fill(); c.fillStyle='#fff'; for(const [a,b] of PIP[n]){ c.beginPath(); c.arc(dx+a*s*.27,dy+b*s*.27,s*.09,0,7); c.fill(); } }); c.fillStyle='#1a1220'; fit(c,k.txt,FN,36,w-20); c.fillText(k.txt,cx,cy+h*.34); }
  else if(k.mark){ c.lineWidth=17; c.lineCap='round'; const s=Math.min(w,h)*.27; c.beginPath(); if(k.mark==='X'){ c.strokeStyle='#e5202e'; c.moveTo(cx-s,cy-s); c.lineTo(cx+s,cy+s); c.moveTo(cx+s,cy-s); c.lineTo(cx-s,cy+s); } else { c.strokeStyle='#2f6fd0'; c.arc(cx,cy,s,0,7); } c.stroke(); }
  else if(k.big){ c.font='74px '+FN; c.fillText(k.big,cx,cy+4); }
  else if(k.num!=null){ if(k.hot) c.fillStyle='#e5202e'; if(k.txt){ fit(c,String(k.num),FN,k.hot?84:60,w-20); c.fillText(k.num,cx,cy-h*.14); c.fillStyle='#7a2a22'; fit(c,k.txt,FN,32,w-16); c.fillText(k.txt,cx,cy+h*.3); } else { fit(c,String(k.num),FN,66,w-20); c.fillText(k.num,cx,cy+4); } }
  else if(k.ic){ const s=Math.min(w*.62,h*(k.txt?.58:.8)); icon(c,k.ic,cx,k.txt?cy-h*.15:cy,s); if(k.txt){ c.fillStyle=red; fit(c,k.txt,FN,Math.min(46,h*.3),w-18); c.fillText(k.txt,cx,cy+h*.32); } }
  else if(k.txt){ c.fillStyle=red; fit(c,k.txt,FN,Math.min(58,h*.6),w-20); c.fillText(k.txt,cx,cy+4); } c.restore(); }
export function stamp(c,text,col){ c.save(); c.translate(TW/2,560); c.rotate(-.24); c.globalAlpha=.92; c.strokeStyle=c.fillStyle=col; c.lineWidth=13; c.font='104px '+FN; const w=c.measureText(text).width+76; c.beginPath(); c.roundRect(-w/2,-84,w,168,24); c.stroke(); c.lineWidth=4; c.beginPath(); c.roundRect(-w/2+15,-69,w-30,138,15); c.stroke(); c.textAlign='center'; c.textBaseline='middle'; c.fillText(text,0,8); c.restore(); }
// the foil is drawn at 3/4 size
export const FS=.75;
export function foilCell(c,def,k,golden,style,dim){ const {x,y,w,h}=k; c.save(); c.beginPath(); c.roundRect(x-3,y-3,w+6,h+6,15); c.clip(); const g=c.createLinearGradient(x,y,x+w,y+h), base=golden?'#ffc62e':def.foil;
  if(style==='holo'){ ['#ff9ad0','#ffe27a','#9dffb8','#8ad0ff','#c9a0ff','#ff9ad0'].forEach((q,i)=>g.addColorStop(i/5,q)); } else if(style==='galaxy'){ g.addColorStop(0,'#2a1a5e'); g.addColorStop(.5,'#7a2f8f'); g.addColorStop(1,'#12123a'); } else { const b=golden?base:style==='rose'?'#e8a596':style==='carbon'?'#3a3d46':style==='camo'?'#6f7a4e':base; g.addColorStop(0,b); g.addColorStop(.42,b); g.addColorStop(.5,'#ffffff'); g.addColorStop(.58,b); g.addColorStop(1,b); }
  c.fillStyle=g; c.fillRect(x-4,y-4,w+8,h+8);
  if(style==='carbon') for(let j=0;j<h;j+=8)for(let i=0;i<w;i+=8){ c.fillStyle=(i+j)/8%2?'rgba(0,0,0,.35)':'rgba(255,255,255,.08)'; c.fillRect(x+i,y+j,8,8);} if(style==='camo') for(let i=0;i<9;i++){ c.fillStyle=pick(['#4a5534','#8f8a5c','#33391f']); c.beginPath(); c.ellipse(x+rnd(w),y+rnd(h),rnd(14,40),rnd(10,24),rnd(3),0,7); c.fill(); } if(style==='galaxy') for(let i=0;i<40;i++){ c.fillStyle='#fff'; c.globalAlpha=rnd(.2,1); c.fillRect(x+rnd(w),y+rnd(h),2,2);} c.globalAlpha=1;
  // guilloche lines, like real security print, with more of them on thicker coats
  c.strokeStyle='rgba(30,30,50,.17)'; c.lineWidth=1.6; const n=4+Math.min(12,def.coat*1.3|0); for(let i=0;i<n;i++){ c.beginPath(); for(let q=0;q<=w+8;q+=8){ const yy=y+h*(i+.5)/n+Math.sin(q*.055+i*.8)*h*.07; c[q?'lineTo':'moveTo'](x-4+q,yy); } c.stroke(); }
  c.globalAlpha=.2; icon(c,def.icon,x+w/2,y+h/2,Math.min(w,h)*.62); c.globalAlpha=1; c.strokeStyle='rgba(255,255,255,.65)'; c.lineWidth=4; c.beginPath(); c.roundRect(x+3,y+3,w-6,h-6,11); c.stroke(); for(let i=0;i<60;i++){ c.globalAlpha=rnd(.2); c.fillStyle=pick(['#000','#fff']); c.fillRect(x+rnd(w),y+rnd(h),rnd(1,3),rnd(1,3)); } if(dim){ c.globalAlpha=.6; c.fillStyle='#14101c'; c.fillRect(x-4,y-4,w+8,h+8); c.globalAlpha=.85; c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.arc(x+w/2,y+h/2-8,13,Math.PI,0); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(x+w/2-20,y+h/2-8,40,30,6); c.fill(); } c.restore(); }
export function foil(def,t,golden,style){ const M=MODES[def.mode]; return cv(TW*FS,TH*FS,c=>{ c.scale(FS,FS); for(const k of t.cells) foilCell(c,def,k,golden,style,M.dim&&M.dim(t,k)); }); }
const th={}; export function thumb(def,w=150){ const id=def.id+w; if(th[id]) return th[id]; const cells=MODES[def.mode].cells().map(q=>({...q})), t={d:def,cells,n:0,unit:def.price,ev:0}; const s=w/TW, a=face(def,t,false,s); const c=a.getContext('2d'); for(const k of cells) foilCell(c,def,k,false,'stock'); return th[id]=a; }
