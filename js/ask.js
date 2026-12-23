// What Pip says when you tap him: what to do next, how your ticket works, why you keep losing and so on. Every answer uses your real numbers.
import * as G from './state.js';
import { MODES } from './modes.js';
import { pip } from './pip.js';
const { $, LV, UPG, CREW, HOMES, U, upgCost }=G; const S=()=>G.S;
const pc=p=>(p*100<10?(p*100).toFixed(1):Math.round(p*100))+'%';
const sel=()=>G.tk(S().sel);
// env: { tab, go, shop(tab), scratch }
export function makeAsk(env){ const { scratch }=env;
  const shop=(at,sub='up')=>()=>{ env.shop(sub); pip.point(at); }, desk=at=>()=>{ env.go('scratch'); at&&pip.point(at); };
  /* the one most useful thing to do right now */
  function next(){ const s=S(), m=s.money, t=scratch.ticket(), d=sel(), q=G.quest(), nx=G.COINS[s.coin+1];
    if(t&&t.done&&t.pend>0) return { m:'cheer', t:`You have a winner sitting in Chomper! Cash it in for ${$(t.pend)}.`, go:desk('.term .key') };
    if(t&&t.done&&t.pend<0) return { m:'shock', t:'That ticket adds up to a minus. Shred it. Do not redeem it.', go:desk('.shredb') };
    if(scratch.full()) return { m:'point', t:"Mini's tray is full, so Mini stopped working. Tap the cards to cash them in.", go:desk() };
    if(G.coinMaxed()&&nx){ const c=G.coinCost(s.coin+1); if(m>=c) return { m:'cheer', t:`Trade your coin! The ${nx.n} is ${$(c)} and you can afford it.`, go:shop('.trade') }; }
    if(t&&!t.done) return { m:'point', t:t.found?'You already have a match, so you can sell. Or scratch the rest, there might be more.':`Finish the ${t.d.name} in Chomper first.`, go:desk('ticket') };
    const can=G.TICKETS.filter(x=>G.opened(x)&&x.price<=m), best=G.bestTicket();
    if(!can.length) return { m:'sad', t:`You are too broke for a ticket. Tap the junk on the bench. Every piece is worth something.`, go:desk('junk') };
    const goal=q&&q.kind==='win'?q.a:q?G.page(q.lv).filter(x=>!x.risky).sort((a,b)=>G.winP(U('luck'),b)-G.winP(U('luck'),a))[0]:d;
    const lc=upgCost('luck'), luckMax=UPG.find(u=>u.id==='luck').max;
    if(U('luck')<goal.luck&&U('luck')<luckMax){ if(m>=lc) return { m:'point', t:`Buy Luck. ${goal.name} wants ${goal.luck} and you have ${U('luck')}, so you only win ${pc(G.winP(U('luck'),goal))} of the time.`, go:shop('.row.u-luck') };
      const w=best||can.at(-1); return { m:'idle', t:`Save up for Luck. The next level is ${$(lc)}. ${w.name} is a good way to earn it.`, go:()=>{ env.go('scratch'); scratch.choose(w,true); }, gl:'Pick it' }; }
    if(U('sharp')<goal.need){ if(U('sharp')<G.edgeCap()&&m>=upgCost('sharp')) return { m:'point', t:`Sharpen your coin. ${goal.name} needs edge ${goal.need} and yours is ${U('sharp')}.`, go:shop('.coinc') }; if(U('sharp')>=G.edgeCap()&&nx) return { m:'idle', t:`Your ${G.COINS[s.coin].n} cannot get any sharper. Max out its size too, then trade it for a ${nx.n}.`, go:shop('.coinc') }; }
    const ci=s.crew.indexOf(0); if(ci>=0&&m>=CREW[ci].cost*1.5) return { m:'happy', t:`Hire ${CREW[ci].name} for ${$(CREW[ci].cost)}. Crew earns while you scratch, and while you are away.`, go:()=>env.go('crew') };
    const hm=HOMES[s.homeMax+1]; if(hm&&m>=hm.cost*1.3) return { m:'cheer', t:`You can move! ${hm.name} makes all your income ${hm.mult}×.`, go:shop('.sheet .buy:not(.own)','home') };
    if(!q) return { m:'cheer', t:'You beat the game! Chase the super jackpot, or start a new life in You, under Rebirth.', go:desk() };
    if(q.kind==='last') return { m:'shock', t:`The black ticket. I do not like it. Match three numbers and you win the game. Miss and you start over with ${G.reborn()} rebirth coins. Your chance is ${Math.round(G.finalP()*100)}%.`, go:()=>{ env.go('scratch'); G.emit('last'); }, gl:'Face it' };
    if(q.kind==='win'){ const p=G.winP(U('luck'),q.a); return { m:'happy', t:`Win on ${q.a.name} to unlock ${q.b.name}. You win about ${pc(p)} of the time, so give it ${Math.max(2,Math.round(1/p))} tickets or so.${m<q.a.price?` You need ${$(q.a.price)} first.`:''}`, go:()=>{ env.go('scratch'); scratch.choose(m>=q.a.price?q.a:best||can.at(-1),true); }, gl:'Pick it' }; }
    return { m:'happy', t:`Hit ${q.need-q.done} more jackpot${q.need-q.done>1?'s':''} in ${LV[q.lv].name} to open ${q.next}. That is any prize of 10 times the ticket price or more. More luck, more jackpots.`, go:()=>{ env.go('scratch'); if(goal.price<=m) scratch.choose(goal,true); }, gl:goal.price<=m?'Pick it':'Go' }; }
  const cur=()=>scratch.ticket()?.d||sel();
  const Q={
    next:()=>next(),
    how:()=>{ const d=cur(); return { m:'point', t:`${d.name}: ${MODES[d.mode].how}`, go:()=>scratch.pays(d), gl:'See prizes' }; },
    lose:()=>{ const d=cur(), l=U('luck'); if(['bomb','climb','pick','hit21','debt'].includes(d.mode)) return { m:'idle', t:`${d.name} is about nerve. You decide when to stop. Luck helps by quietly moving traps out of your way${l<d.luck?`, but not until you have ${d.luck}. You have ${l}`:''}.`, go:shop('.row.u-luck') }; return { m:l<d.luck?'shock':'idle', t:`${d.name} wants luck ${d.luck} and you have ${l}. You win ${pc(G.winP(l,d))} of the time. ${l>=40?'That is as lucky as it gets.':`One more level makes it ${pc(G.winP(l+1,d))}.`} Older tickets are always easier.`, go:shop('.row.u-luck') }; },
    best:()=>{ const b=G.bestTicket(); if(!b) return { m:'sad', t:'You need a bit more cash first. Tap some junk.', go:desk('junk') }; const v=G.profit(b); return v>0?{ m:'cheer', t:`${b.name}. On average it makes you ${$(v)} a ticket after you pay for it, with ${pc(G.winP(U('luck'),b))} winners.`, go:()=>{ env.go('scratch'); scratch.choose(b,true); }, gl:'Pick it' }:{ m:'sad', t:`Honestly? Nothing you can afford makes money on average yet. ${b.name} loses the least. Get more Luck and Fine Print.`, go:shop('.row.u-luck') }; },
    coat:()=>{ const d=cur(); return { m:'idle', t:`Thick coats need a sharp coin. ${d.name} needs edge ${d.need}, yours is ${U('sharp')}. ${U('sharp')>=d.need?'You cut right through it.':'So each rub only takes off part of it.'}`, go:shop('.coinc') }; },
    coin:()=>{ const s=S(), n=G.COINS[s.coin+1]; return { m:'happy', t:n?`Max out Edge and Size on your ${G.COINS[s.coin].n}, then trade it for a ${n.n} for ${$(G.coinCost(s.coin+1))}. You keep your edge. Size starts over.`:'You have the Star Coin. There is nothing better.', go:shop('.coinc') }; },
    bonus:()=>({ m:'shock', t:`From the Laundromat on, about 1 in 6 tickets has a lucky number. Match all three digits for the SUPER JACKPOT. It is a 1 in ${Math.round(1/G.BONUS.odds(U('luck'))).toLocaleString()} shot. Two digits pay a little.` }),
    again:()=>({ m:'happy', t:`Every ticket jackpot is worth ${2+G.P('more')} rebirth coins when this life ends. You have ${S().runJ} so far. Spend them on things that last forever, like starting with Mini.`, go:()=>env.rebirth() }),
    curse:()=>({ m:'sad', t:'Tickets with a red border can add up to a minus. Redeem a minus and you pay it. If you cannot pay, the run is over. So shred the bad ones!' }),
    mini:()=>U('robo')?{ m:'happy', t:`Drag a ticket from the strip up into Mini, or tap Mini to load it. Its teeth cut coats up to edge ${G.miniEdge()}. Harder ones jam it for ${G.jamSecs()} seconds.${U('feed')?'':' The Auto Feeder makes it buy its own.'}${U('arm')?'':' The Sorting Arm empties its tray.'}`, go:()=>{ env.go('scratch'); scratch.miniPanel(); }, gl:'Open Mini' }:{ m:'happy', t:'Mini Chomper scratches tickets for you! Look for it in Upgrades. It shows up once you have earned a little.', go:shop('.coinc') },
    zoom:()=>({ m:'point', t:'Tap Scratch at the bottom while a ticket is loaded to step back and look around. Tap Chomper to lean back in.', go:desk() }),
  };
  const say=a=>pip.say({ m:a.m, t:a.t, opts:[['Thanks'],['More',open],...(a.go?[[a.gl||'Show me',a.go]]:[])] });
  const item=(n,k)=>[n,()=>say(Q[k]())];
  function open(){ const d=cur(); pip.say({ m:'happy', menu:1, t:'What do you want to know?', opts:[ item('What should I do next?','next'), item(`How does ${d.name} work?`,'how'), item('Why do I keep losing?','lose'), item('What makes the most money?','best'), ['Something else',more], ['Replay the tour',()=>pip.tour()], ['Never mind'] ] }); }
  function more(){ const on=S().set.tips!==false; pip.say({ m:'idle', menu:1, t:'Ask away.', opts:[ item('Why is it hard to scratch?','coat'), item('How do I get a better coin?','coin'), item('What is a bonus number?','bonus'), item('What do cursed tickets do?','curse'), item('How does rebirth work?','again'), item('What does Mini do?','mini'), item('How do I zoom out?','zoom'), [on?'Stop the surprise tips':'Turn surprise tips on',()=>{ S().set.tips=!on; pip.say({ m:on?'sad':'cheer', t:on?'Okay, I will keep quiet. Tap me if you need me.':'Yay! I will speak up when something new shows up.', opts:[['OK']] }); }], ['Back',open] ] }); }
  // he waves when there is something you would not want to miss
  const urgent=()=>{ const s=S(); return scratch.full()||G.coinMaxed()&&!!G.COINS[s.coin+1]&&s.money>=G.coinCost(s.coin+1); };
  return { open, next, urgent }; }
