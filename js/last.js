// The end of the game. The Last Ticket: the blackout, the three numbers, and what happens after them, win or lose.
// Losing (or going broke, or quitting early) brings you to the rebirth shop, where jackpots have turned into coins.
import { renderer, tween, wait } from './gfx.js';
import * as G from './state.js';
import { h, ic, $q, setT, toast, confetti2d } from './dom.js';
import { sfx, buzz, tone, hiss, hush, drone, heart, toll, dread } from './audio.js';
import { coinURL } from './lux.js';
import { face } from './ticket-art.js';
import { scratch, resetScratch } from './scratch.js';
const S=()=>G.S, app=()=>$q('#app'), BASE=renderer?renderer.toneMappingExposure:1.02;
let env={}, on=false, dark, beatT=0, pace=0;
const light=(to,d=.6)=>{ const a=renderer.toneMappingExposure; return tween(d,k=>{ renderer.toneMappingExposure=a+(to-a)*k; }); };
function shade(v){ if(!dark){ dark=h('div',{id:'dark'}); $q('#gl').after(dark); } dark.style.opacity=v; }
// a heart that will not leave you alone. gap is seconds between beats, 0 stops it
function pulse(gap){ clearTimeout(beatT); pace=gap; if(!gap) return; const go=()=>{ if(!pace||!on) return; heart(Math.min(1,.55+.25/pace)); buzz(pace<.7?[18,90,14]:12); if(dark){ dark.classList.remove('beat'); void dark.offsetWidth; dark.classList.add('beat'); } beatT=setTimeout(go,pace*1000); }; go(); }
const layer=(cls='')=>{ const e=h('div.last'+cls); app().append(e); return e; };
// lines of text, one at a time, in the dark. A tap hurries them along
async function lines(box,list,hold=2.3){ const p=h('p.ll'); box.append(p); let hurry=null; const tap=()=>hurry&&hurry(); box.addEventListener('click',tap);
  for(const t of list){ if(!box.isConnected) return; p.className='ll'; p.replaceChildren(...[...t].map((c,i)=>h('span',{textContent:c,style:`animation-delay:${i*34}ms`}))); void p.offsetWidth; p.className='ll in'; toll(.5); const d=t.length*.034+hold; await Promise.race([new Promise(r=>setTimeout(r,d*1000)),new Promise(r=>{ const t0=Date.now(); hurry=()=>{ if(Date.now()-t0>450) r(); }; })]); p.className='ll out'; await new Promise(r=>setTimeout(r,320)); }
  box.removeEventListener('click',tap); p.remove(); }
const thumb=()=>{ const c=face(G.LAST,{cells:[]},false,.5); c.className='lt'; return c; };

function begin(){ on=true; app().classList.add('final'); hush(true); scratch.quiet(true); }
function end(d=.9){ on=false; pulse(0); drone(0); hush(false); scratch.quiet(false); app().classList.remove('final'); shade(0); light(BASE,d); }

/* ---------- it shows up ---------- */
async function arrive(){ if(on) return; if(scratch.ticket()){ toast('It can wait','Finish this ticket first','skull'); return; } const s=S(); s.finSeen=1; begin(); G.save();
  // the lights fail
  for(const [e,d] of [[.25,.05],[.9,.07],[.1,.05],[.65,.09],[.04,.05],[.35,.05]]){ await light(e*BASE,d); tone(60,.08,'square',.05); await new Promise(r=>setTimeout(r,60+Math.random()*130)); } sfx.boom(); buzz([80,60,200]); await light(.02,.25); shade(1);
  const box=layer(); drone(.5); await new Promise(r=>setTimeout(r,1500)); pulse(1.5); const n=s.finTries;
  await lines(box,n?[ 'The power goes out again.', n===1?'It remembers you.':`It remembers you. It has kept count. ${n} times now.`, 'You know how this works.', 'Three numbers.' ]:[ 'The power goes out.', 'Chomper stops. The street stops.', 'Something was under the last drawer in The Vault.', 'One ticket. It is in no catalog. It has no price.', 'Your name is already on it.', 'Three numbers. Match all three and you win. Not money. The whole game.', 'Miss one and it takes everything. The cash. The crew. The house.', 'You will wake up on the curb with one coin in your hand.' ]);
  if(!box.isConnected) return; drone(.8); box.classList.add('hold'); setTimeout(()=>box.classList.remove('hold'),1400); /* so a tap meant for the text cannot press a button */ const c=G.reborn(); box.append(h('div.lc',{},thumb(),h('h2',{textContent:'The Last Ticket'}),h('p',{textContent:`It wants everything you have. ${G.$(s.money)}.`}),h('div.lodds',{},h('span',{},'Your chance',h('b',{textContent:Math.round(G.finalP()*100)+'%'})),h('span',{},'If you lose',h('b',{},ic('again',22),`+${c}`))),h('button.btn.lgo',{textContent:'Scratch it',onclick:()=>{ box.classList.add('gone'); setTimeout(()=>box.remove(),900); play(); }}),h('button.lno',{textContent:'Walk away. For now.',onclick:()=>{ box.classList.add('gone'); setTimeout(()=>box.remove(),900); end(); env.stay&&env.stay(); }}))); }

/* ---------- three numbers ---------- */
async function play(){ const s=S(); if(!s.fin){ const win=Math.random()<G.finalP(), d=()=>''+(Math.random()*10|0), lucky=d()+d()+d(), r=Math.random(); s.fin={ win:win?1:0, lucky, miss:win?0:r<.12?1:r<.4?2:3, cash:s.money }; s.money=0; G.save(); }
  begin(); env.go('scratch'); drone(1); pulse(1.25); shade(.95); light(.42,1.6); hiss(2.4,180,.2,0,'lowpass'); await scratch.final(s.fin,(what,n,k)=>{ if(what==='hit'){ dread(n); buzz([60,40,60]); pulse(n===1?.85:.52); light(n===1?.34:.24,.3); shade(1); if(n<3) say(n===1?'One.':'Two.'); } if(what==='lose') lose(k); if(what==='win') win(); }); say('Match all three.'); }
function say(t){ const e=h('div.lsay',{textContent:t}); app().append(e); setTimeout(()=>e.remove(),2600); }

async function lose(k){ const s=S(), f=s.fin, box0=layer('.cut'); pulse(0); drone(0); s.finTries++; const jp=s.runJ, c=G.die(1); G.checkAch(); G.save(); await new Promise(r=>setTimeout(r,900)); sfx.boom(); dread(4); buzz([300,80,500]); box0.classList.add('red'); renderer.toneMappingExposure=.02; await new Promise(r=>setTimeout(r,1300)); box0.remove(); const box=layer(); shade(1);
  await lines(box,[ `It wanted a ${k.want}. You had a ${k.big}.`, 'It takes the rest.', `${jp?`Only your ${jp} jackpot${jp===1?'':'s'} come${jp===1?'s':''} with you.`:'Nothing comes with you.'}` ],1.9); box.remove(); shop(c,jp); }

async function win(){ const s=S(), f=s.fin; pulse(0); drone(0); s.beat=(s.beat||0)+1; s.finDone=1; s.fin=null; s.rc+=100; s.rcAll+=100; s.money=f.cash*10; G.checkAch(); G.save(); await new Promise(r=>setTimeout(r,1200)); const box=layer('.white'); sfx.jackpot(); setTimeout(()=>sfx.jackpot(),1000); buzz([100,60,100,60,600]); await new Promise(r=>setTimeout(r,1500)); await lines(box,[ 'All three.', 'Chomper prints one last receipt.', 'It says: PAID IN FULL.' ],1.8); box.classList.add('won'); resetScratch(); end(); confetti2d(); setTimeout(confetti2d,900); const st=s.st;
  box.append(h('div.rays'),h('div.lwin',{},h('small',{textContent:s.beat>1?`That makes ${s.beat} times`:'You did it'}),h('b.mt.prism',{textContent:'You beat Last Buck'}),h('div.lst',{},[['Lives it took',s.resets+1],['Tickets scratched',G.fmtN(st.tickets)],['Jackpots',st.jackpots],['Earned all time',G.$(s.life)]].flatMap(([a,b])=>[h('span',{textContent:a}),h('b',{textContent:b})])),h('p',{},ic('again',24),'+100 rebirth coins, and ten times your cash back'),h('button.btn.go',{textContent:'Keep this life',onclick:()=>{ box.remove(); env.go('scratch'); }}),h('button.lno',{textContent:'Start a new one, richer',onclick:()=>{ box.remove(); const jp=s.runJ; shop(G.die(1),jp); }}))); }

/* ---------- the rebirth shop ---------- */
const GROUPS=['How you wake up','For good','The Last Ticket'];
// one list, used here and in the You tab. Rows change in place when you buy
export function perkList(after){ const ups=[], all=()=>ups.forEach(f=>f()), out=[]; GROUPS.forEach((g,gi)=>{ out.push(h('h4',{textContent:g})); G.PERKS.filter(p=>p.g===gi).forEach(p=>{ const em=h('em'), d=h('p'), bar=[...Array(Math.min(20,p.max))].map(()=>h('u')), n=h('span'), b=h('button.buy.rcb',{onclick:()=>{ if(!G.buyPerk(p.id)){ sfx.no(); return; } sfx.gold(); buzz(15); row.classList.remove('hit'); void row.offsetWidth; row.classList.add('hit'); all(); after&&after(); }},ic('again',20),n), row=h('div.row.perk',{},ic(p.icon,46),h('div',{},h('b',{},p.name,em),d,h('div.pp',{},bar)),b);
      ups.push(()=>{ const l=G.P(p.id), max=l>=p.max; setT(em,l?`${l}/${p.max}`:''); setT(d,p.desc(max?l:l+1)); bar.forEach((u,i)=>u.classList.toggle('on',i<l)); setT(n,max?'Max':String(G.perkCost(p.id))); b.classList.toggle('own',max); b.disabled=max||S().rc<G.perkCost(p.id); }); out.push(row); }); }); all(); return out; }
export function shop(got,jp){ document.querySelectorAll('.last,.modal,.catalog').forEach(e=>e.remove()); if(!on) begin(); pulse(0); drone(0); shade(1); renderer.toneMappingExposure=.05; const s=S(), num=h('b'), upd=()=>setT(num,G.fmtN(s.rc)); const box=layer('.shop'); box.append(h('header',{},h('div',{},h('h2',{textContent:`Life ${s.resets} is over`}),h('p',{textContent:got===undefined?'You have not woken up yet. Spend what you kept.':got?`${jp} jackpot${jp===1?'':'s'} turned into ${got} rebirth coin${got===1?'':'s'}. Spend them before you wake up.`:'No jackpots, no coins. Hit some next time.'})),h('div.rcn',{},ic('again',34),num)),h('div.lbody',{},perkList(upd)),h('footer',{},h('button.btn.go',{textContent:'Wake up',onclick:wakeUp}))); upd(); }
async function wakeUp(){ const n=S().resets+1; document.querySelectorAll('.last').forEach(e=>e.remove()); G.wake(); resetScratch(); const box=layer('.white'); toll(1); renderer.toneMappingExposure=.05; end(2.2); env.go('scratch'); setTimeout(()=>{ box.classList.add('gone'); setTimeout(()=>box.remove(),1200); },200); env.woke&&env.woke(n); G.checkAch(); G.save(); }

export const finale={ init(e){ env=e; }, get on(){ return on; }, arrive, shop,
  // reopened the game in the middle of it
  resume(){ const s=S(); if(s.dead){ shop(); return true; } if(s.fin){ begin(); shade(1); renderer.toneMappingExposure=.02; const box=layer(); setTimeout(async()=>{ await lines(box,['You thought closing it would help.'],1.8); box.remove(); play(); },400); return true; } return false; } };
