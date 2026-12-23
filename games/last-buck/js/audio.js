// Everything you hear is synthesised here, no audio files.
import { S } from './state.js';
let quiet=false, dr=null;
let ac, master, mus, scr, scrGain, noiseBuf, started=false, next=0, step=0, mood=0;
function build(){
  try{ ac=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ ac=null; return; }
  master=ac.createDynamicsCompressor(); master.connect(ac.destination); next=0;
  mus=ac.createGain(); mus.gain.value=S.set.music?.16:0; mus.connect(master);
  noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  const s=ac.createBufferSource(); s.buffer=noiseBuf; s.loop=true; scr=ac.createBiquadFilter(); scr.type='bandpass'; scr.frequency.value=3200; scr.Q.value=.8;
  scrGain=ac.createGain(); scrGain.gain.value=0; s.connect(scr); scr.connect(scrGain); scrGain.connect(master); s.start();
}
// Phones cut the sound off when you leave the tab, take a call or lock the screen, and often only give it back on a touch.
// So: ask for it back when you return, ask again on the next touch, and if it is still stuck, throw it away and start fresh.
let stuck=0, seen=-1; const wake=()=>{ if(!ac||document.hidden||ac.state==='running') return; const p=ac.resume(); if(p&&p.catch) p.catch(()=>{}); };
function touch(){ if(!started||document.hidden) return; if(!ac||ac.state==='closed'||stuck>1){ const old=ac; stuck=0; seen=-1; build(); if(old&&old.state!=='closed') try{ old.close(); }catch(e){} } wake(); }
export function initAudio(){ if(started) return touch(); started=true; build(); wake();
  document.addEventListener('visibilitychange',()=>{ if(!ac) return; next=0; if(document.hidden){ scrGain.gain.value=0; const p=ac.suspend(); if(p&&p.catch) p.catch(()=>{}); } else { wake(); setTimeout(wake,250); setTimeout(wake,900); } });
  for(const e of ['pageshow','focus']) addEventListener(e,wake); for(const e of ['pointerdown','touchend','click']) addEventListener(e,touch,{capture:true,passive:true});
}
// called a few times a second: notices sound that says it is playing but is not moving, or that never came back
export function audioCheck(dt){ if(!started||!ac||document.hidden) return; const t=ac.currentTime; if(t===seen) stuck+=dt; else stuck=0; seen=t; if(stuck>.4) wake(); }
export function scratchSnd(speed){ if(!ac||ac.state!=='running') return; const v=S.set.sfx?Math.min(.28,speed*.05):0; scrGain.gain.setTargetAtTime(v,ac.currentTime,.02); scr.frequency.setTargetAtTime(2300+Math.min(2600,speed*420),ac.currentTime,.03); }
export function tone(f,d=.15,type='triangle',v=.15,when=0,slide=0,out){ if(!(f>0)) return; if(!ac||ac.state!=='running'||(!S.set.sfx&&!out)) return; const t=ac.currentTime+when,o=ac.createOscillator(),g=ac.createGain(); o.type=type;o.frequency.setValueAtTime(f,t); if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,f*slide),t+d); g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(out||master);o.start(t);o.stop(t+d+.03); }
export function hiss(d=.1,f=2000,v=.12,when=0,type='bandpass',out){ if(!ac||ac.state!=='running'||(!S.set.sfx&&!out)) return; const t=ac.currentTime+when,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(); s.buffer=noiseBuf;b.type=type;b.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(out||master);s.start(t,Math.random());s.stop(t+d+.02); }
const penta=[0,2,4,7,9]; const nt=(b,i)=>b*2**((penta[((i%5)+5)%5]+12*Math.floor(i/5))/12);
export const sfx={
  tap(){tone(520,.06,'square',.04)}, back(){tone(330,.07,'square',.04)}, no(){tone(170,.16,'square',.07,0,.7)},
  pop(i=0){tone(nt(440,i),.16,'triangle',.18);hiss(.05,5000,.06)}, coin(){tone(1180,.07,'square',.05);tone(1760,.22,'square',.05,.06)},
  can(){tone(900+Math.random()*300,.07,'square',.05,0,.6);hiss(.06,3800,.12)}, buy(){[0,2,4].forEach((n,i)=>tone(nt(523,n),.12,'triangle',.13,i*.05))},
  deal(){hiss(.13,1500,.16)}, flip(){hiss(.07,2600,.14)}, thud(){tone(110,.18,'sine',.3,0,.5);hiss(.05,500,.12)},
  win(big=0){const n=6+big*4;for(let i=0;i<n;i++)tone(nt(523,i),.22,'triangle',.14,i*.065);if(big)for(let i=0;i<8;i++)tone(nt(1046,Math.random()*8|0),.14,'square',.03,.4+i*.08);},
  jackpot(){for(let k=0;k<3;k++)for(let i=0;i<10;i++)tone(nt(440*(1+k*.12),i),.25,'square',.06,k*.6+i*.055);hiss(1.6,6000,.08);}, lose(){tone(294,.16,'triangle',.1);tone(233,.26,'triangle',.1,.13)},
  boom(){tone(120,.7,'sawtooth',.28,0,.25);hiss(.8,400,.5,0,'lowpass');}, tick(v=.08){tone(1500,.025,'square',v)}, reel(){tone(190,.07,'square',.12,0,.6);hiss(.05,900,.18)},
  peg(i){tone(nt(700,i%9),.07,'sine',.07)}, lever(){tone(140,.12,'square',.1,0,1.6);hiss(.1,800,.14,.06)}, hire(){[0,1,2,4,5].forEach((n,i)=>tone(nt(392,n),.13,'square',.06,i*.06))},
  rocket(m){tone(150+Math.min(900,m*40),.12,'sawtooth',.035)}, gold(){for(let i=0;i<9;i++)tone(nt(880,i),.3,'sine',.09,i*.045)}, shred(d=.9){tone(74,d,'sawtooth',.09,0,1.12);tone(111,d,'square',.035,0,1.1);for(let i=0;i<d*26;i++)hiss(.045,1500+Math.random()*2600,.11,i/26);}, key(){tone(210,.05,'square',.09,0,.6);hiss(.03,1800,.1);}, clack(){tone(520,.05,'square',.08,0,.4);hiss(.035,3200,.14);tone(260,.05,'square',.07,.02,.6);}, scan(i){tone(88+(i%2)*14,.06,'sawtooth',.06);hiss(.035,1400+(i%3)*300,.09);}, ok(){tone(660,.12,'triangle',.2);tone(990,.4,'triangle',.18,.1);tone(1980,.3,'sine',.05,.1);}, deny(){tone(140,.5,'sawtooth',.12,0,.9);tone(147,.5,'sawtooth',.1,0,.9);}, stamp(){tone(95,.16,'sine',.45,0,.45);hiss(.06,700,.3);}, car(big){ hiss(1.7,big?210:340,.06,0,'lowpass'); hiss(1.1,900,.018,.25); }, clink(v){tone(2100+Math.random()*900,.09,'sine',.07*v);tone(3900+Math.random()*700,.05,'sine',.035*v);}, tin(v){tone(420+Math.random()*160,.07,'square',.035*v,0,.7);hiss(.05,2600,.09*v);}, clover(){[4,6,8,9].forEach((n,i)=>tone(nt(523,n),.2,'sine',.12,i*.06))},
};
// a lazy lofi loop: four chords, soft kick and hat, wandering melody
const prog=[[[57,60,64,67],[62,65,69,72],[55,59,62,65],[60,64,67,71]],[[50,57,60,65],[55,59,65,69],[48,55,64,71],[57,61,64,67]]];
const hz=m=>440*2**((m-69)/12);
export function setMood(m){ mood=m; }
export function musicTick(){
  if(!ac||ac.state!=='running') return; mus.gain.setTargetAtTime(S.set.music&&!quiet?.16:0,ac.currentTime,quiet?.05:.3); if(!S.set.music||quiet){ next=0; return; }
  const sp=mood?.21:.27; if(next<ac.currentTime) next=ac.currentTime+.05; // after a gap, carry on from now instead of rushing through what was missed
  while(next<ac.currentTime+.6){
    const w=next-ac.currentTime,bar=(step>>3)%4,b=step%8,ch=prog[mood][bar];
    if(b===0){ ch.forEach((n,i)=>tone(hz(n),sp*8.4,'sine',.16,w+i*.012,0,mus)); tone(hz(ch[0]-24),sp*3.6,'triangle',.42,w,0,mus); }
    if(b===5) tone(hz(ch[0]-24),sp*2,'triangle',.3,w,0,mus);
    if(b===0||b===5||(mood&&b===3)) tone(92,.16,'sine',.7,w,.45,mus);
    if(b===4) hiss(.1,1800,.3,w,'bandpass',mus);
    if(b%2) hiss(.03,7500,.13,w,'highpass',mus);
    if(Math.random()<(mood?.42:.26)) tone(hz(ch[Math.random()*4|0]+12),.36,mood?'triangle':'sine',.15,w,0,mus);
    next+=sp*(b%2?.86:1.14); step++;
  }
}
export function buzz(p){ if(S.set.buzz&&navigator.vibrate) try{navigator.vibrate(p);}catch(e){} }

/* ---------- for the end of the game ---------- */
export const hush=v=>{ quiet=v; };
// low strings that never resolve. v from 0 to 1
export function drone(v){ if(!ac) return; if(v>0&&S.set.sfx&&(!dr||dr.ac!==ac)){ const g=ac.createGain(), f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=210; g.gain.value=0; f.connect(g); g.connect(master); const os=[55,55.6,82.1,116.9].map((q,i)=>{ const o=ac.createOscillator(), a=ac.createGain(); o.type='sawtooth'; o.frequency.value=q; a.gain.value=[.5,.5,.28,.16][i]; o.connect(a); a.connect(f); o.start(); return o; }); dr={ac,g,f,os}; } if(!dr) return; const t=dr.ac.currentTime; dr.g.gain.setTargetAtTime(v*.3,t,v?1.2:.08); dr.f.frequency.setTargetAtTime(170+v*170,t,1.5); if(!v){ const d=dr; dr=null; setTimeout(()=>d.os.forEach(o=>{ try{ o.stop(); }catch(e){} }),900); } }
export function heart(v=1){ tone(62,.2,'sine',.75*v,0,.6); tone(124,.1,'triangle',.16*v,0,.6); tone(54,.24,'sine',.6*v,.23,.6); tone(108,.1,'triangle',.1*v,.23,.6); }
export function toll(v=1){ [[147,.2],[294.6,.09],[441,.05],[349,.05]].forEach(([f,a])=>tone(f,2.6,'sine',a*v)); hiss(.05,900,.05*v); }
// a cluster of wrong notes that gets worse every time
export function dread(n=1){ [110,116.5,155.6,164.8,220,233].slice(0,2+n).forEach((f,i)=>tone(f*(n>3?.5:1),1.6+n*.3,'sawtooth',.05,i*.02,n>3?.7:1.03)); hiss(1.2,n>3?300:1800,.09,0,n>3?'lowpass':'bandpass'); }

/* ---------- Mini Chomper and the arm ---------- */
// gears that catch and slip: a stuttering growl, metal teeth skipping, and a screech over the top
export function grind(d=.5,v=1){ for(let i=0;i<d*24;i++){ const w=i/24; tone(58+Math.random()*34,.055,'sawtooth',.17*v,w,.7); hiss(.035,700+Math.random()*2600,.17*v,w); if(i%3===0) tone(1500+Math.random()*1300,.07,'square',.022*v,w+Math.random()*.03,.8); } tone(560+Math.random()*160,d,'sawtooth',.026*v,0,.72); }
export function jam(){ tone(130,.5,'sawtooth',.24,0,.2); hiss(.3,500,.4,0,'lowpass'); tone(1900,.05,'square',.06,.02); tone(1300,.07,'square',.05,.13); hiss(1.3,3200,.07,.25,'highpass'); }
export function whack(){ tone(210+Math.random()*50,.12,'square',.1,0,.5); tone(1250+Math.random()*350,.16,'sine',.09); hiss(.05,1500,.22); }
export function servo(d=.4,up=1.35,v=1){ tone(205,d,'sawtooth',.011*v,0,up); tone(411,d*.95,'triangle',.02*v,.01,up); tone(1240,d*.8,'sine',.006*v,.02,up); }
