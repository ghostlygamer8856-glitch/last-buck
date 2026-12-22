// Prints the ticket face and the foil on top of it.
import { icon } from './icons.js';
import { TICKETS, $s } from './state.js';
import { cv, rnd, pick } from './gfx.js';
export const TW=704, TH=968;
const grid=(cols,rows,x,y,w,h,gap=14)=>{ const o=[],cw=(w-gap*(cols-1))/cols,ch=(h-gap*(rows-1))/rows; for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)o.push({x:x+c*(cw+gap),y:y+r*(ch+gap),w:cw,h:ch}); return o; };
export const LAYOUT={
  match6:()=>grid(2,3,62,300,580,530,18), match9:()=>grid(3,3,54,300,596,540), find:()=>grid(3,3,54,300,596,540), bomb:()=>grid(3,4,54,296,596,548,12),
  key:()=>[...grid(2,1,204,312,296,118,16),...grid(4,2,48,486,608,350,12)], mult:()=>[...grid(3,3,54,292,596,408,12),{x:204,y:738,w:296,h:104}],
};
const fit=(c,t,f,size,w)=>{ c.font=`${size}px ${f}`; while(c.measureText(t).width>w&&size>14){size-=3;c.font=`${size}px ${f}`;} return size; };
export function face(def,cells,golden){ return cv(TW,TH,(c,W,H)=>{
  const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,golden?'#ffe07a':def.bg[0]); g.addColorStop(1,golden?'#b97a08':def.bg[1]); c.fillStyle=g; c.fillRect(0,0,W,H);
  c.save(); c.translate(W/2,150); c.globalAlpha=.13; c.fillStyle=golden?'#fff':def.pop; for(let i=0;i<18;i++){ c.rotate(Math.PI/9); c.beginPath(); c.moveTo(0,0); c.lineTo(-70,900); c.lineTo(70,900); c.fill(); } c.restore();
  c.globalAlpha=.16; for(let i=0;i<14;i++) icon(c,def.icon,rnd(W),rnd(H),rnd(40,90)); c.globalAlpha=1;
  icon(c,def.icon,96,132,150); c.save(); c.translate(W,0); c.scale(-1,1); icon(c,def.icon,96,132,150); c.restore();
  // title, two lines if it has two words
  c.textAlign='center'; c.textBaseline='middle'; const words=def.name.replace('The ','The~').split(' ').map(x=>x.replace('~',' ')); const f=`"${def.font}", Impact, sans-serif`; const ink=golden?'#5b2c00':def.ink;
  const lines=words.length>1?words:[def.name]; const thin=def.font==='Monoton';
  lines.forEach((t,i)=>{ const s=fit(c,t.toUpperCase(),f,lines.length>1?92:110,400), y=lines.length>1?88+i*88:132; c.lineJoin='round'; if(!thin){ c.lineWidth=16; c.strokeStyle=golden?'#fff3c4':'rgba(0,0,0,.55)'; c.strokeText(t.toUpperCase(),W/2,y+3); } c.fillStyle=i%2?(golden?'#8a1a00':def.pop):ink; c.fillText(t.toUpperCase(),W/2,y); });
  c.fillStyle=golden?'#5b2c00':def.pop; c.beginPath(); c.roundRect(92,226,W-184,46,23); c.fill(); c.fillStyle=golden?'#ffe891':def.bg[1]; fit(c,golden?'GOLDEN TICKET':def.tag,'"Barlow Semi Condensed", sans-serif',30,W-230); c.font='700 '+c.font; c.fillText(golden?'GOLDEN TICKET. EVERY PRIZE BOOSTED':def.tag,W/2,250,W-220);
  if(def.mode==='key'){ c.fillStyle=ink; c.font='700 27px "Barlow Semi Condensed", sans-serif'; c.fillText('YOUR NUMBERS',W/2,462); c.textAlign='right'; c.fillText('WINNING',190,356); c.fillText('NUMBERS',190,386); c.textAlign='center'; }
  if(def.mode==='mult'){ c.fillStyle=ink; c.font='700 30px "Barlow Semi Condensed", sans-serif'; c.textAlign='right'; c.fillText('MULTIPLIER',190,790,150); c.textAlign='left'; c.fillText('BOX',514,790); c.textAlign='center'; }
  for(const k of cells) drawCell(c,k,def);
  // footer
  c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(0,868,W,100); c.fillStyle='#fff'; c.fillRect(W-226,884,190,66); c.fillStyle='#000'; let x=W-216; while(x<W-50){ const w=pick([2,3,5]); c.fillRect(x,890,w,54); x+=w+pick([2,3,5]); }
  c.textAlign='left'; c.fillStyle=golden?'#fff':'#ffffff'; c.font='44px Bungee, Impact, sans-serif'; c.fillText($s(def.price),36,906); c.font='600 21px "Barlow Semi Condensed", sans-serif'; c.globalAlpha=.8; c.fillText('No. '+String(Math.random()*1e8|0).padStart(8,'0')+'   Void if licked',36,944); c.globalAlpha=1;
}); }
export function drawCell(c,k,def,hit){ const {x,y,w,h}=k,cx=x+w/2,cy=y+h/2; c.save(); c.fillStyle=hit?'#fff27a':'#fffdf6'; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.lineWidth=hit?9:3; c.strokeStyle=hit?'#e5202e':'rgba(0,0,0,.35)'; c.stroke(); c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#1a1220'; const F='Bungee, Impact, sans-serif';
  if(k.num!=null){ if(k.txt){ fit(c,String(k.num),F,58,w-20); c.fillText(k.num,cx,cy-h*.14); c.fillStyle='#7a2a22'; fit(c,k.txt,F,30,w-16); c.fillText(k.txt,cx,cy+h*.28); } else { fit(c,String(k.num),F,72,w-20); c.fillText(k.num,cx,cy+4); } }
  else if(k.ic){ const s=Math.min(w*.62,h*(k.txt?.6:.84)); icon(c,k.ic,cx,k.txt?cy-h*.15:cy,s); if(k.txt){ fit(c,k.txt,F,Math.min(46,h*.3),w-18); c.fillText(k.txt,cx,cy+h*.32); } }
  else { fit(c,k.txt,F,64,w-20); c.fillText(k.txt,cx,cy+4); } c.restore(); }
// foil is drawn at 3/4 size
export const FS=.75;
export function foil(def,cells,golden,style){ return cv(TW*FS,TH*FS,c=>{ c.scale(FS,FS); for(const k of cells){ const {x,y,w,h}=k; c.save(); c.beginPath(); c.roundRect(x-3,y-3,w+6,h+6,15); c.clip(); const g=c.createLinearGradient(x,y,x+w,y+h); const base=golden?'#ffc62e':def.foil;
    if(style==='holo'){ ['#ff9ad0','#ffe27a','#9dffb8','#8ad0ff','#c9a0ff','#ff9ad0'].forEach((q,i)=>g.addColorStop(i/5,q)); } else if(style==='galaxy'){ g.addColorStop(0,'#2a1a5e'); g.addColorStop(.5,'#7a2f8f'); g.addColorStop(1,'#12123a'); } else { const b=golden?base:style==='rose'?'#e8a596':style==='carbon'?'#3a3d46':style==='camo'?'#6f7a4e':base; g.addColorStop(0,b); g.addColorStop(.45,'#ffffff'); g.addColorStop(.55,b); g.addColorStop(1,b); }
    c.fillStyle=g; c.fillRect(x-4,y-4,w+8,h+8);
    if(style==='carbon'){ for(let j=0;j<h;j+=8)for(let i=0;i<w;i+=8){ c.fillStyle=(i+j)/8%2?'rgba(0,0,0,.35)':'rgba(255,255,255,.08)'; c.fillRect(x+i,y+j,8,8);} } if(style==='camo') for(let i=0;i<9;i++){ c.fillStyle=pick(['#4a5534','#8f8a5c','#33391f']); c.beginPath(); c.ellipse(x+rnd(w),y+rnd(h),rnd(14,40),rnd(10,24),rnd(3),0,7); c.fill(); } if(style==='galaxy') for(let i=0;i<40;i++){ c.fillStyle='#fff'; c.globalAlpha=rnd(.2,1); c.fillRect(x+rnd(w),y+rnd(h),2,2);} c.globalAlpha=1;
    c.fillStyle='rgba(40,40,60,.2)'; c.font='26px Bungee, Impact, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; for(let j=0;j*34<h+20;j++)for(let i=0;i*42<w+30;i++) c.fillText(golden?'★':'$',x+i*42+(j%2?21:0),y+j*34+12);
    for(let i=0;i<70;i++){ c.globalAlpha=rnd(.25); c.fillStyle=pick(['#000','#fff']); c.fillRect(x+rnd(w),y+rnd(h),rnd(1,3),rnd(1,3)); } c.restore(); } }); }
export function thumb(i,w=150){ const def=TICKETS[i], cells=LAYOUT[def.mode]().map(q=>({...q,txt:''})); const a=face(def,[]), b=foil(def,cells,false,'stock'); const hh=Math.round(w*TH/TW); return cv(w,hh,c=>{ c.drawImage(a,0,0,w,hh); c.drawImage(b,0,0,w,hh); }); }
