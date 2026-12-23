// Special ticket looks. neon: a lit sign on a brick wall at night. lux: black tie, engraved in gold, silver or diamond.
import { icon } from './icons.js';
import { lux, luxText } from './lux.js';
const FB='"Barlow Semi Condensed", sans-serif', TAU=6.2832;
const px=c=>c.getTransform().a; // glow is measured in real pixels, so it has to follow the size of the print
export const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
// one glass tube: a wide glow, the colored gas, and a white hot core
export function tube(c,col,w,path){ c.save(); c.lineCap=c.lineJoin='round'; c.strokeStyle=col; c.shadowColor=col; c.shadowBlur=w*4.5*px(c); c.lineWidth=w; c.beginPath(); path(c); c.stroke(); c.stroke(); c.shadowBlur=0; c.strokeStyle='rgba(255,255,255,.88)'; c.lineWidth=w*.36; c.stroke(); c.restore(); }
// a frame of tube with gaps where the glass is bent back into the wall
const frame=(x,y,w,h,r,gap)=>c=>{ const cx=x+w/2; c.moveTo(cx+gap,y); c.lineTo(x+w-r,y); c.arcTo(x+w,y,x+w,y+r,r); c.lineTo(x+w,y+h-r); c.arcTo(x+w,y+h,x+w-r,y+h,r); c.lineTo(x+r,y+h); c.arcTo(x,y+h,x,y+h-r,r); c.lineTo(x,y+r); c.arcTo(x,y,x+r,y,r); c.lineTo(cx-gap,y); };
function glow(c,x,y,r,col,a){ const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,rgba(col,a)); g.addColorStop(1,rgba(col,0)); c.fillStyle=g; c.fillRect(x-r,y-r,r*2,r*2); }

export const LOOKS={
  neon:{
    back(c,d,W,H){ for(let y=0,r=0;y<H;y+=44,r++) for(let x=-(r%2)*55;x<W;x+=110){ const k=Math.random(); c.fillStyle=`rgba(${120+k*50|0},${70+k*40|0},${110+k*50|0},${.1+k*.09})`; c.fillRect(x+3,y+3,104,38); } glow(c,W/2,140,420,d.ink,.3); glow(c,40,H*.6,360,d.pop,.17); glow(c,W-40,H*.6,360,d.pop,.17); glow(c,W/2,H,380,d.ink,.16);
      tube(c,d.pop,7,frame(22,26,W-44,H-52,30,0)); tube(c,d.ink,4,frame(36,40,W-72,H-80,20,0)); for(const [x,y] of [[22,H/2],[W-22,H/2]]){ c.fillStyle='#15101c'; c.beginPath(); c.roundRect(x-9,y-17,18,34,5); c.fill(); } },
    mascot(c,d,x,y,s){ glow(c,x,y,s*.85,d.pop,.42); icon(c,d.icon,x,y,s*.92); },
    title(c,d,x,X,Y,i,size){ const col=i%2?d.pop:d.ink; c.save(); c.lineJoin='round'; if(d.font==='Monoton'){ c.shadowColor=col; c.shadowBlur=22*px(c); c.fillStyle=col; c.fillText(x,X,Y); c.fillText(x,X,Y); c.shadowBlur=0; c.globalAlpha=.55; c.fillStyle='#fff'; c.fillText(x,X,Y); } else { c.shadowColor=col; c.shadowBlur=24*px(c); c.strokeStyle=col; c.lineWidth=9; c.strokeText(x,X,Y); c.strokeText(x,X,Y); c.shadowBlur=0; c.fillStyle='#120818'; c.fillText(x,X,Y); c.fillStyle=rgba(col,.2); c.fillText(x,X,Y); c.strokeStyle='#fff'; c.globalAlpha=.9; c.lineWidth=2.6; c.strokeText(x,X,Y); } c.restore(); },
    tag(c,d,t,W){ tube(c,d.pop,3.5,q=>q.roundRect(96,228,W-192,44,22)); c.fillStyle='#fff'; c.shadowColor=d.pop; c.shadowBlur=10*px(c); c.fillText(t,W/2,251,W-224); c.shadowBlur=0; },
    cell(c,k,hit){ const {x,y,w,h}=k, col=hit===2?'#ff3b4a':hit?'#fff27a':k.neg?'#ff3b4a':k.lc[k.prize||k.good?1:0]; c.fillStyle='#0b0714'; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.save(); c.clip(); glow(c,x+w/2,y+h/2,Math.max(w,h)*.72,col,hit?.6:.27); c.restore(); tube(c,col,hit?7:3,q=>q.roundRect(x+4,y+4,w-8,h-8,11)); } },
  lux:{
    back(c,d,W,H){ const m=d.metal, G=lux(c,m,0,0,W,H); c.save(); c.strokeStyle=G; // engraved fans, like the lobby of an old hotel
      c.globalAlpha=.3; c.lineWidth=1.6; for(let r=0,y=H+20;y>-60;y-=62,r++) for(let x=(r%2)*62-62;x<W+124;x+=124) for(let q=62;q>8;q-=13){ c.beginPath(); c.arc(x,y,q,Math.PI,TAU); c.stroke(); } c.globalAlpha=1; const v=c.createRadialGradient(W/2,170,40,W/2,170,430); v.addColorStop(0,rgba(d.bg[0],.96)); v.addColorStop(1,rgba(d.bg[0],0)); c.fillStyle=v; c.fillRect(0,0,W,H);
      const step=(o,s)=>{ c.beginPath(); const a=o,b=o+s; c.moveTo(b+s,a); c.lineTo(W-b-s,a); c.lineTo(W-b-s,a+s); c.lineTo(W-b,a+s); c.lineTo(W-b,a+s*2); c.lineTo(W-a,a+s*2); c.lineTo(W-a,H-a-s*2); c.lineTo(W-b,H-a-s*2); c.lineTo(W-b,H-a-s); c.lineTo(W-b-s,H-a-s); c.lineTo(W-b-s,H-a); c.lineTo(b+s,H-a); c.lineTo(b+s,H-a-s); c.lineTo(b,H-a-s); c.lineTo(b,H-a-s*2); c.lineTo(a,H-a-s*2); c.lineTo(a,a+s*2); c.lineTo(b,a+s*2); c.lineTo(b,a+s); c.lineTo(b+s,a+s); c.closePath(); c.stroke(); };
      c.strokeStyle=G; c.lineJoin='miter'; c.lineWidth=8; step(16,17); c.lineWidth=2.5; step(29,17); for(const [x,y] of [[W/2,20],[W/2,H-20]]){ c.fillStyle=G; c.beginPath(); c.moveTo(x,y-13); c.lineTo(x+22,y); c.lineTo(x,y+13); c.lineTo(x-22,y); c.fill(); } c.restore(); },
    mascot(c,d,x,y,s){ c.save(); c.fillStyle=lux(c,d.metal,x-s/2,y-s/2,x+s/2,y+s/2); c.beginPath(); c.arc(x,y,s*.5,0,7); c.fill(); c.fillStyle=d.bg[1]; c.beginPath(); c.arc(x,y,s*.445,0,7); c.fill(); c.strokeStyle=lux(c,d.metal,x-s/2,y-s/2,x+s/2,y+s/2); c.lineWidth=2; c.beginPath(); c.arc(x,y,s*.41,0,7); c.stroke(); c.restore(); icon(c,d.icon,x,y,s*.66); },
    title(c,d,x,X,Y,i,size){ luxText(c,x,X,Y,d.metal,size); },
    tag(c,d,t,W){ c.fillStyle=lux(c,d.metal,92,226,W-92,272); c.beginPath(); c.moveTo(112,226); c.lineTo(W-112,226); c.lineTo(W-88,249); c.lineTo(W-112,272); c.lineTo(112,272); c.lineTo(88,249); c.fill(); c.fillStyle='#1a1014'; c.fillText(t,W/2,251,W-236); },
    cell(c,k,hit){ const {x,y,w,h}=k; c.fillStyle=hit===2?'#ffd0cc':hit?'#fff27a':'#fffaf0'; c.beginPath(); c.roundRect(x,y,w,h,8); c.fill(); c.strokeStyle=hit?'#e5202e':lux(c,k.metal,x,y,x+w,y+h); c.lineWidth=hit?9:7; c.stroke(); c.strokeStyle='rgba(40,20,0,.45)'; c.lineWidth=1.5; c.beginPath(); c.roundRect(x+6,y+6,w-12,h-12,4); c.stroke(); } },
};
// boxes need to know which look they belong to, since they get redrawn one at a time while you scratch
export const dress=(cells,d)=>{ if(d.look) for(const k of cells){ k.look=d.look; k.lc=[d.ink,d.pop]; k.metal=d.metal; } return cells; };
// the foil on a special ticket
export function foilLook(c,d,x,y,w,h){ if(d.look==='lux') return lux(c,d.metal,x,y,x+w,y+h); const g=c.createLinearGradient(x,y,x+w,y+h); [[0,d.ink],[.3,d.foil],[.47,d.foil],[.54,'#ffffff'],[.61,d.foil],[.74,d.foil],[1,d.pop]].forEach(q=>g.addColorStop(...q)); return g; }
