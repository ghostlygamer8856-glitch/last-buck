// Small DOM helpers plus the pop-ups every screen shares.
import { iconURL } from './icons.js';
export const $q=s=>document.querySelector(s);
export function h(tag,props={},...kids){ const [t,...cl]=tag.split('.'); const e=document.createElement(t||'div'); if(cl.length)e.className=cl.join(' '); for(const k in props){ const v=props[k]; if(k.startsWith('on'))e.addEventListener(k.slice(2),v); else if(k==='html')e.innerHTML=v; else if(k==='style')e.style.cssText=v; else if(k in e&&k!=='list')e[k]=v; else e.setAttribute(k,v); } for(const c of kids.flat(9)) if(c!=null&&c!==false)e.append(c); return e; }
export const ic=(name,px=28,cls='')=>h('img',{src:iconURL(name,96),width:px,height:px,alt:'',className:'ic '+cls,draggable:false});
export const setT=(e,t)=>{ if(e&&e.textContent!==t)e.textContent=t; };
export const fxLayer=()=>$q('#fx');
let floats=0;
export function floatText(x,y,t,cls=''){ if(floats>24) return; floats++; const e=h('div.float',{textContent:t}); if(cls)e.classList.add(...cls.split(' ')); e.style.left=x+'px';e.style.top=y+'px'; fxLayer().append(e); setTimeout(()=>{e.remove();floats--;},950); }
// every message goes through one slim line under the cash, one at a time, so nothing covers the game
const notes=[]; let noteOn=false;
export function toast(title,sub='',icon='star'){ if(notes.length>3) notes.shift(); if(!notes.some(n=>n[0]===title)) notes.push([title,sub,icon]); if(!noteOn) showNote(); }
function showNote(){ const n=notes.shift(), e=$q('#note'); if(!n){ noteOn=false; e.className=''; return; } noteOn=true; e.className=''; void e.offsetWidth; e.replaceChildren(ic(n[2],20),h('b',{textContent:n[0]}),h('span',{textContent:n[1]})); e.className='on'; setTimeout(showNote,notes.length?1700:2700); }
let bt; export function banner(title,sub='',cls=''){ const b=$q('#banner'); clearTimeout(bt); b.className=''; void b.offsetWidth; b.className='on '+cls; b.replaceChildren(h('b',{textContent:title}),h('span',{textContent:sub})); bt=setTimeout(()=>b.className='',cls.includes('jack')?3400:cls.includes('big')?2200:1500); }
export const clearBanner=()=>{ $q('#banner').className=''; };
export function modal(title,body,btns){ const m=h('div.modal',{},h('div.card',{},h('h2',{textContent:title}),h('div.mbody',{},body),h('div.mbtns',{},btns.map(([t,f,c])=>h('button.btn'+(c?'.'+c:''),{textContent:t,onclick:()=>{ m.remove(); f&&f(); }}))))); $q('#app').append(m); return m; }
export function confetti2d(){ const L=fxLayer(),cols=['#e5202e','#ffd21f','#27b355','#35a0ff','#ff4f9a','#fff']; for(let i=0;i<46;i++){ const e=h('i.conf'); e.style.cssText=`left:${Math.random()*100}%;background:${cols[i%6]};--dx:${Math.random()*160-80}px;--r:${Math.random()*1400-700}deg;animation-delay:${Math.random()*.5}s;animation-duration:${1.8+Math.random()*1.4}s`; L.append(e); setTimeout(()=>e.remove(),3900); } }
