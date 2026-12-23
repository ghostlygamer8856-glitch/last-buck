// Pip, the pixel penny who shows you around. He waits in the top corner. Tap him and he comes over to talk in a little dialogue box, and points at things.
import { h,$q } from './dom.js';
import { tone } from './audio.js';
import { S } from './state.js';
/* ---------- Pip himself, drawn one square at a time on a 30 by 30 grid ---------- */
const K='#2a1410', C='#e08a48', L='#ffc48c', D='#a9562a', W='#ffffff', G='#2fae66', E='#1c7a45', Y='#ffd21f', R='#e5202e', P='#ff9a86';
function draw(c,mood,f){ c.clearRect(0,0,30,30); const p=(x,y,w,hh,col)=>{ c.fillStyle=col; c.fillRect(x,y,w,hh); }; const up=mood==='cheer'&&f%2?-2:mood==='idle'&&f%4>1?-1:0, cx=15, cy=15+up;
  // legs and shoes
  const lift=mood==='cheer'&&f%2; for(const x of[11,17]){ p(x,23+up,2,lift?2:3-up,K); p(x-1,lift?24:26,4,2,R); p(x-1,lift?26:28,4,1,K); }
  // arms
  const arm=(s,pose)=>{ const x=s<0?4:24; if(pose==='up'){ p(x,8+cy-15,2,7,K); p(x-(s<0?1:0),6+cy-15,3,3,L); p(x-(s<0?1:0),5+cy-15,3,1,K); } else if(pose==='out'){ p(s<0?1:24,15+cy-15,5,2,K); p(s<0?0:28,14+cy-15,2,3,L); } else { p(x,15+cy-15,2,5,K); p(x-(s<0?1:0),19+cy-15,3,3,L); } };
  arm(-1,mood==='cheer'||mood==='shock'?'up':'down'); arm(1,mood==='cheer'||mood==='shock'?'up':mood==='wave'?(f%2?'up':'out'):mood==='point'?'out':'down');
  // the coin: a filled circle with a rim, a shine and a shadow
  for(let y=-9;y<=9;y++) for(let x=-9;x<=9;x++){ const r=Math.hypot(x,y); if(r>9.3) continue; p(cx+x,cy+y,1,1,r>8.2?K:r>6.9?(x+y>3?D:x+y<-5?L:C):x+y>7?D:x+y<-8?L:C); } p(cx-6,cy-1,1,3,L);
  // beanie
  for(let y=-10;y<=-4;y++){ const w=Math.floor(Math.sqrt(Math.max(0,81-(y+1)*(y+1)))); p(cx-w,cy+y,w*2+1,1,y>-6?E:G); } p(cx-8,cy-4,17,1,K); p(cx-9,cy-5,1,2,K); p(cx+9,cy-5,1,2,K); for(let i=-7;i<8;i+=2) p(cx+i,cy-5,1,1,G); p(cx-1,cy-13,3,3,Y); p(cx-1,cy-13,1,1,W); p(cx-1,cy-14,3,1,K); p(cx-2,cy-13,1,3,K); p(cx+2,cy-13,1,3,K);
  // face
  const blink=f%14===13, ey=cy-1; for(const x of[-5,3]){ if(blink||mood==='happy'&&f%2){ p(cx+x,ey+1,3,1,K); } else if(mood==='sad'){ p(cx+x,ey,3,3,W); p(cx+x+1,ey+1,2,2,K); p(cx+x,ey-1,3,1,K); } else { p(cx+x,ey-1,3,4,K); p(cx+x,ey-1,1,1,W); if(mood==='shock') p(cx+x,ey-1,3,1,W); } } p(cx-7,cy+3,2,1,P); p(cx+6,cy+3,2,1,P);
  if(mood==='sad'){ p(cx-1,cy+4,3,1,K); p(cx-2,cy+5,1,1,K); p(cx+2,cy+5,1,1,K); } else if(talking&&f%2||mood==='shock'){ p(cx-1,cy+3,3,3,K); p(cx,cy+5,1,1,R); } else { p(cx-2,cy+3,1,1,K); p(cx+2,cy+3,1,1,K); p(cx-1,cy+4,3,1,K); } }
/* ---------- the dialogue box ---------- */
let el, cvs, txt, btns, ring, talking=false, timer=0, mood='idle', frame=0, cur=null, queue=[], env={}, tour=false, corner, face, badge, hint=null;
function build(){ cvs=h('canvas',{width:30,height:30}); txt=h('p'); btns=h('div.pbt'); el=h('div.pip',{hidden:true},cvs,h('div.pbx',{onclick:tap},h('b',{textContent:'Pip'}),txt,btns)); ring=h('div.pring',{hidden:true}); $q('#app').append(ring,el); setInterval(()=>{ frame++; if(cur) draw(cvs.getContext('2d'),mood,frame); else if(corner&&!corner.hidden) draw(face.getContext('2d'),badge.hidden?'idle':'wave',frame); },170); }
function say(s){ if(!el) build(); cur=s; mood=s.m||'idle'; const t=typeof s.t==='function'?s.t():s.t; hint=null; if(corner) corner.hidden=true; el.hidden=false; el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); clearInterval(timer); let i=0; talking=true; txt.replaceChildren(h('span',{textContent:''}),h('u',{textContent:t})); btns.replaceChildren(); if(s.see){ const q=$q(s.at); q&&q.scrollIntoView({block:'center'}); } place(); draw(cvs.getContext('2d'),mood,frame);
  const done=()=>{ clearInterval(timer); talking=false; txt.replaceChildren(h('span',{textContent:t})); btns.className='pbt'+(s.menu?' menu':''); btns.replaceChildren(...(s.opts?s.opts.map(([n,f])=>h('button',{textContent:n,onclick:e=>{ e.stopPropagation(); next(); f&&f(); }})):[tour&&!s.end?h('button.sk',{textContent:'Skip tour',onclick:e=>{ e.stopPropagation(); stop(); }}):'',s.wait?'':h('button',{textContent:s.end?'Got it':tour?'Next':'OK',onclick:e=>{ e.stopPropagation(); next(); }})])); }; say.done=done;
  timer=setInterval(()=>{ i+=2; txt.firstChild.textContent=t.slice(0,i); txt.lastChild.textContent=t.slice(i); if(i%6===0) tone(520+Math.random()*180,.035,'square',.022); if(i>=t.length) done(); },30); }
function tap(){ if(!cur) return; if(talking) say.done(); else if(!cur.wait&&!cur.opts) next(); }
function next(){ const s=cur; cur=null; if(s&&s.after) s.after(); while(queue.length){ const n=queue.shift(); if(n.skip&&n.skip()) continue; say(n); return; } hide(); }
function hide(){ cur=null; tour=false; clearInterval(timer); talking=false; if(el){ el.hidden=true; ring.hidden=true; } if(corner) corner.hidden=false; }
function stop(){ queue=[]; if(tour) finish(); hide(); }
// the ring follows whatever he is talking about
function place(){ if(!cur&&!hint) return; const top=$q('#hud').getBoundingClientRect().bottom-$q('#app').getBoundingClientRect().top+8; el.style.top=top+'px'; let r=null; const w=cur||hint, a=typeof w.at==='function'?w.at():w.at; if(a){ const q=$q(a); if(q&&!document.querySelector('.modal')){ const b=q.getBoundingClientRect(); if(b.width) r={x:b.left,y:b.top,w:b.width,h:b.height}; } else if(!q&&env.spot) r=env.spot(a); } ring.hidden=!r; if(r){ const o=$q('#app').getBoundingClientRect(); ring.style.cssText=`left:${r.x-o.left-7}px;top:${r.y-o.top-7}px;width:${r.w+14}px;height:${r.h+14}px`; } el.classList.toggle('mod',!!document.querySelector('.modal,.catalog')); }
const has=()=>env.ticket&&env.ticket(), here=()=>env.tab()==='scratch', won=()=>{ const t=has(); return t&&(t.done?t.pend>0:t.found>0); };
function finish(){ if(S.tut<2){ S.tut=2; } }
export const pip={
  init(e){ env=e; if(!el) build(); face=h('canvas',{width:30,height:30}); badge=h('i',{textContent:'!',hidden:true}); corner=h('button.pipc',{ariaLabel:'Ask Pip',onclick:()=>{ if(!cur){ tone(880,.06,'square',.03); tone(1170,.08,'square',.03,.07); env.ask(); } }},face,badge); $q('#hud .chips').prepend(corner); draw(face.getContext('2d'),'idle',0); },
  // say something with buttons, or circle something for a few seconds after he has gone back to his corner
  say(s){ queue=[]; tour=false; say(s); }, point(at){ hint={at,till:performance.now()+4200}; const q=$q(at); q&&q.scrollIntoView({block:'center'}); place(); }, get busy(){ return !!cur; },
  // called a few times a second
  tick(){ if(badge) badge.hidden=!env.urgent(); if(hint&&!cur){ if(performance.now()>hint.till||document.querySelector('.modal,.catalog')){ hint=null; ring.hidden=true; } else place(); } if(!cur) return; place(); if(cur.wait&&!talking&&cur.wait()) next(); },
  tip(id,s){ if(cur||hint||S.tips[id]||S.set.tips===false&&id!=='hello') return false; S.tips[id]=1; tour=false; say(s); return true; },
  tour(){ if(!here()) env.go('scratch'); tour=true; queue=[
    { m:'wave', t:"Psst! Over here. I'm Pip. You look about as broke as I am." },
    { m:'happy', t:'People keep dropping change and lottery tickets around here. Let\'s get rich off it.' },
    { m:'point', t:"See the junk on the bench? Tap it. Every piece is worth a few cents.", at:'junk', skip:()=>S.money>=1||has(), wait:()=>S.money>=1||has() },
    { m:'cheer', t:"That's enough for a ticket! Hit the BUY TICKET key on Chomper.", at:'.term .key', skip:has, wait:has },
    { m:'point', t:'Now drag your coin over the silver. Rub a box until it pops open.', at:'ticket', skip:()=>has()&&(has().opened>0||has().done), wait:()=>!has()||has().opened>0||has().done },
    { m:'idle', t:"Nice! Keep going. Every box has to be scratched before the ticket is finished.", at:'ticket', skip:()=>!has()||has().done, wait:()=>!has()||has().done||has().found>0 },
    { m:'idle', t:()=>{ mood=won()?'cheer':'sad'; return won()?"That's a match! The green key cashes it in. Or keep rubbing, there might be more.":'No luck. Happens a lot. The red SHRED button gets rid of it.'; }, at:()=>won()?'.term .key':'.shredb', skip:()=>!has(), wait:()=>!has() },
    { m:'point', t:'This strip shows what every symbol pays. Tap it any time to see your odds.', at:'slip' },
    { m:'happy', t:'Win on a ticket and you unlock the next one. Jackpots open whole new catalogs.' },
    { m:'point', t:"One more thing. Tap Upgrades and I'll show you your coin.", at:'#nav [data-t=shop]', skip:()=>env.tab()==='shop', wait:()=>env.tab()==='shop' },
    { m:'happy', t:'Later tickets have way tougher coats, so keep your Edge up. Max out Edge and Size and you can trade for a better coin.', at:'.coinc' },
    { m:'shock', t:'And buy Luck. A lot of it! Every new card has worse odds than the last, and old cards turn into easy money.', at:'.row.u-luck', see:1 },
    { m:'wave', t:"I'll be up in the corner. Tap me any time you're stuck and ask me stuff." },
    { m:'cheer', end:1, t:()=>S.tut<2?"And that's the whole business. Here, 10 clovers to get you going!":"And that's the whole business. Go get 'em!", after:()=>{ if(S.tut<2){ S.clovers+=10; env.gift&&env.gift(); } finish(); } },
  ]; cur=null; next(); },
};
