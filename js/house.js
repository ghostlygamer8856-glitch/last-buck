// How the casino behaves behind the curtain. Early on it leans on you, so scratch tickets stay your main income.
// It eases off as you open catalogs and is completely straight from the sixth one on.
import * as G from './state.js';
const S=()=>G.S;
export const heat=()=>[.85,.85,.85,.75,.7,.55,.45,.3,.15,0,0,0,0,0,0,0][G.topLv()]??0;
// the mercy rule: your first go at each game, and any long cold streak, gets treated kindly
export const mercy=(id,after=5)=>heat()>0&&(!(S().hi||{})[id]||(S().cold||0)>=after);
export const lean=(p,id)=>(S().hi||{})[id]&&Math.random()<p*heat();
export function settle(id,won){ const s=S(); s.hi=s.hi||{}; s.hi[id]=1; s.cold=won?0:(s.cold||0)+1; }
// lines for when it was painfully close
const TEASE=['So close','One more and that was it','You felt that one','Almost','It was right there','The machine is laughing'];
export const tease=()=>TEASE[Math.random()*TEASE.length|0];
