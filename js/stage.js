// The machine keeps running while you are on other screens. Its sounds and pop-ups go through here, so they stay quiet unless you can see it.
import * as A from './audio.js';
import * as D from './dom.js';
export const stage={ on:true, front:true }; // on: the desk is on screen. front: you are on the Scratch tab
const gate=f=>(...a)=>stage.on?f(...a):undefined;
export const sfx=new Proxy(A.sfx,{ get:(o,k)=>(...a)=>stage.on?o[k](...a):undefined });
export const buzz=(...a)=>stage.front?A.buzz(...a):undefined;
export const scratchSnd=v=>{ if(stage.on||v===0) A.scratchSnd(stage.front?v:v*.45); };
export const floatText=gate(D.floatText), confetti2d=gate(D.confetti2d), banner=(...a)=>stage.front?D.banner(...a):undefined;
