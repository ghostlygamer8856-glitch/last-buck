// All game data, formulas and saving live here. Tweak numbers in the tables to rebalance.
// catalogs. You start each one with its first ticket. A win on a ticket unlocks the next one,
// and once they are all unlocked, this many jackpots opens the next catalog
export const LV = [
  { name:'Corner Store', jackpots:1 },
  { name:'Gas Station', jackpots:2 },
  { name:'Truck Stop', jackpots:2 },
  { name:'Bowling Alley', jackpots:3 },
  { name:'Old West', jackpots:3 },
  { name:'Boardwalk', jackpots:4 },
  { name:'Treasure Isle', jackpots:5 },
  { name:'Launch Pad', jackpots:6 },
  { name:'Deep Space', jackpots:7 },
  { name:'The Vault', jackpots:0 },
];
export const TICKETS = [
  { id:"penny", name:"Penny Pincher", lv:0, mode:"match6", bg:["#c9622f","#8f3414"], ink:"#fff3d6", pop:"#ffd21f", font:"Luckiest Guy", icon:"penny", tag:"Match 3 to win", foil:"#c9ced6" },
  { id:"tictac", name:"Tic Tac Dough", lv:0, mode:"tictac", bg:["#ff8fb1","#d43f74"], ink:"#ffffff", pop:"#fff27a", font:"Luckiest Guy", icon:"pizza", tag:"Three X in a line wins the prize", foil:"#dfe3ea" },
  { id:"fruit", name:"Fruit Salad", lv:0, mode:"rows", bg:["#7ed957","#2c8a3a"], ink:"#ffffff", pop:"#fff27a", font:"Luckiest Guy", icon:"cherry", tag:"Match a whole row to win it", foil:"#cfe0d2" },
  { id:"sevens", name:"Lucky 7s", lv:1, mode:"sevens", bg:["#e5202e","#8a0717"], ink:"#ffffff", pop:"#ffe14a", font:"Bungee", icon:"seven", tag:"Every 7 wins. 77 pays double", foil:"#d5d9e2" },
  { id:"dice", name:"Snake Eyes", lv:1, mode:"dice", bg:["#f4f0e6","#c9bfa6"], ink:"#1a1220", pop:"#e5202e", font:"Bungee", icon:"die", tag:"Roll a 7 or an 11 to win", foil:"#aeb6c4" },
  { id:"bingo", name:"Bingo Night", lv:1, mode:"bingo", bg:["#5a6bff","#2a2f9e"], ink:"#ffffff", pop:"#ffd21f", font:"Luckiest Guy", icon:"ball", tag:"Four in a line wins", foil:"#c4ccf0" },
  { id:"cherry", name:"Cherry Bomb", lv:2, mode:"bomb", bg:["#2b2b33","#0d0d12"], ink:"#ff5a6a", pop:"#ffffff", font:"Bungee", icon:"bomb", tag:"Dodge 3 bombs. Redeem any time", foil:"#b9bdc9" },
  { id:"poker", name:"Poker Face", lv:2, mode:"poker", bg:["#0f7a4a","#06402a"], ink:"#ffffff", pop:"#ffd21f", font:"Rye", icon:"spade", tag:"Make a pair or better", foil:"#a9c9b6" },
  { id:"party", name:"Pizza Party", lv:2, mode:"collect", bg:["#ff7a2f","#b8340f"], ink:"#fff6de", pop:"#ffe14a", font:"Luckiest Guy", icon:"pizza", tag:"Find 3 or more slices", foil:"#e6d2b8" },
  { id:"cow", name:"Cash Cow", lv:3, mode:"find", bg:["#4fc3f7","#1f7fc2"], ink:"#ffffff", pop:"#ffef5e", font:"Luckiest Guy", icon:"cow", tag:"Every cow pays its prize", foil:"#dfe3ea" },
  { id:"word", name:"Spell It Out", lv:3, mode:"word", bg:["#ffcf3a","#e08a00"], ink:"#5b2400", pop:"#c4161c", font:"Bungee", icon:"star", tag:"Finish a word to win it", foil:"#d9dde6" },
  { id:"beat", name:"Beat the House", lv:3, mode:"beat", bg:["#7a1630","#36060f"], ink:"#ffe9c9", pop:"#ffc62e", font:"Rye", icon:"crown", tag:"Your card beats theirs, you win", foil:"#c9a9a9" },
  { id:"gold", name:"Gold Rush", lv:4, mode:"key", bg:["#b9761b","#5f3407"], ink:"#fff0bf", pop:"#ffd447", font:"Rye", icon:"nugget", tag:"Match a winning number", foil:"#d8b560" },
  { id:"hit21", name:"Hit Me 21", lv:4, mode:"hit21", bg:["#1f3f8f","#0b1a46"], ink:"#ffffff", pop:"#ff5a6a", font:"Bungee", icon:"spade", tag:"Get close to 21. Do not bust", foil:"#aebbe0" },
  { id:"haunt", name:"Haunted Cash", lv:4, mode:"pick", bg:["#5b2f8f","#1c0a38"], ink:"#d9ffb0", pop:"#9dff2e", font:"Luckiest Guy", icon:"ghost", tag:"You only get 3 picks", foil:"#8f86a8" },
  { id:"shark", name:"Loan Shark", lv:5, mode:"mult", bg:["#0f8b8d","#063b4a"], ink:"#e9fffb", pop:"#ff6b5e", font:"Bungee", icon:"shark", tag:"Match 3, then multiply it", foil:"#b8d3d6" },
  { id:"temple", name:"Temple Climb", lv:5, mode:"climb", bg:["#d98a3d","#7a3a12"], ink:"#fff3d6", pop:"#3dffb0", font:"Rye", icon:"temple", tag:"Climb up. One trap in every row", foil:"#cbb08c" },
  { id:"neon", name:"Neon Nights", lv:5, mode:"match9", bg:["#1a1040","#05030f"], ink:"#ff4fc0", pop:"#4ff0ff", font:"Monoton", icon:"star", tag:"Match 3 of 9", foil:"#6a5a9a" },
  { id:"dragon", name:"Dragon's Hoard", lv:6, mode:"find", bg:["#c4161c","#4b0508"], ink:"#ffe9a8", pop:"#ffc62e", font:"Rye", icon:"dragon", tag:"Every dragon pays its prize", foil:"#d9a63a" },
  { id:"tide", name:"High Tide", lv:6, mode:"rows", bg:["#2fb6c9","#0b4f7a"], ink:"#ffffff", pop:"#ffe27a", font:"Luckiest Guy", icon:"fish", tag:"Match a whole row to win it", foil:"#b5dbe0" },
  { id:"royal", name:"Royal Flush", lv:6, mode:"poker", bg:["#3a1a6e","#160634"], ink:"#ffe9a8", pop:"#ffc62e", font:"Rye", icon:"crown", tag:"Make a pair or better", foil:"#b9a0d9" },
  { id:"moon", name:"Moon Money", lv:7, mode:"key", bg:["#d9dce6","#7f8799"], ink:"#1b2030", pop:"#ff4d2e", font:"Bungee", icon:"moon", tag:"Match a winning number", foil:"#8f97ab" },
  { id:"fuel", name:"Rocket Fuel", lv:7, mode:"climb", bg:["#ff5a1f","#7a1005"], ink:"#ffffff", pop:"#ffe14a", font:"Bungee", icon:"rocket", tag:"Climb up. One trap in every row", foil:"#d6b0a0" },
  { id:"vault", name:"Diamond Vault", lv:7, mode:"collect", bg:["#34414f","#10161d"], ink:"#d6faff", pop:"#35d0ff", font:"Bungee", icon:"gem", tag:"Find 3 or more diamonds", foil:"#9fb0bd" },
  { id:"hole", name:"Black Hole", lv:8, mode:"mult", bg:["#16121f","#000000"], ink:"#ffffff", pop:"#ff8a1f", font:"Monoton", icon:"planet", tag:"Match 3, then multiply it", foil:"#5a5470" },
  { id:"alien", name:"Alien 7s", lv:8, mode:"sevens", bg:["#123a1c","#020d05"], ink:"#9dff2e", pop:"#ffffff", font:"Monoton", icon:"alien", tag:"Every 7 wins. 77 pays double", foil:"#5f8f6a" },
  { id:"inf", name:"Infinity Bingo", lv:9, mode:"bingo", bg:["#ff3f8f","#6a0a5a"], ink:"#ffffff", pop:"#ffe14a", font:"Bungee", icon:"ball", tag:"Four in a line wins", foil:"#e0b0d0" },
  { id:"last", name:"The Last Ticket", lv:9, mode:"mult", bg:["#ffffff","#dcdcdc"], ink:"#111111", pop:"#e5202e", font:"Bungee", icon:"crown", tag:"There is nothing after this one", foil:"#f0c93f" },
  { id:"devil", name:"Devil's Deal", lv:2, mode:"curse", bg:["#8f0f1a","#1a0206"], ink:"#ffd9c9", pop:"#ff6a1f", font:"Rye", icon:"skull", tag:"Match 3. Red ones cost you", foil:"#8f6a6a", pay:3, risky:true },
  { id:"iou", name:"I O U", lv:4, mode:"debt", bg:["#e8e2d0","#a89c7c"], ink:"#7a1015", pop:"#7a1015", font:"Rye", icon:"cash", tag:"Red boxes subtract. Add it up", foil:"#8d93a0", pay:3, risky:true },
  { id:"pharaoh", name:"Pharaoh's Curse", lv:6, mode:"curse", bg:["#d9a63a","#3a1f05"], ink:"#1a1220", pop:"#3dffb0", font:"Rye", icon:"temple", tag:"Match 3. Red ones cost you", foil:"#a88a4a", pay:4, risky:true },
  { id:"cosmic", name:"Cosmic Debt", lv:8, mode:"debt", bg:["#5a0f6e","#0a0214"], ink:"#ffffff", pop:"#ff4f6a", font:"Bungee", icon:"planet", tag:"Red boxes subtract. Add it up", foil:"#5f4a7a", pay:5, risky:true },
];

// high rollers: rarer wins, much bigger prizes
for(const [id,pay,odds] of [['dice',3,.42],['poker',4,.32],['neon',5,.26],['royal',8,.17],['alien',8,.17],['last',20,.08]]) Object.assign(TICKETS.find(t=>t.id===id),{pay,odds});
// how thick the coat is on each price level. 1 comes off in one pass with a new coin
export const COAT=[1,1.15,1.5,2,2.7,3.6,4.8,6.4,8.5,12];
export const PRICE={ penny:1,tictac:5,fruit:25, sevens:30,bingo:100,dice:400, cherry:300,party:1e3,poker:4e3,devil:1e4, cow:1e4,word:5e4,beat:2e5, gold:3e5,haunt:1.5e6,hit21:8e6,iou:2e7,
  shark:1e8,temple:6e8,neon:4e9, dragon:4e10,tide:3e11,royal:2e12,pharaoh:8e12, moon:3e13,fuel:3e14,vault:3e15, hole:2e16,alien:2e17,cosmic:1e18, inf:2e19,last:3e20 };
TICKETS.forEach(t=>{ t.price=PRICE[t.id]; t.coat=COAT[t.lv]*(t.risky?1.25:1)*(t.pay>4?1.3:1); });
TICKETS.sort((a,b)=>a.lv-b.lv||a.price-b.price);
export const page = lv => TICKETS.filter(t=>t.lv===lv);
export const isJackpot = (d,mult) => mult*(d.pay||1)>=10; // a jackpot is 10 times the ticket price or more
export const opened = d => { if(!S.tk[d.lv]) return false; const p=page(d.lv), i=p.indexOf(d); return i===0||(S.won[p[i-1].id]||0)>0; };
export const topLv = () => S.tk.lastIndexOf(1);
// what to do next, in the player's words
export function quest(){ const lv=topLv(), p=page(lv), i=p.findIndex(d=>!opened(d)); if(i>0) return {kind:'win',lv,a:p[i-1],b:p[i],done:0,need:1}; const need=LV[lv].jackpots, done=S.jk[lv]||0; if(LV[lv+1]) return {kind:'jack',lv,done,need,next:LV[lv+1].name}; return null; }
export function checkOpen(){ const q=quest(); if(q&&q.kind==='jack'&&q.done>=q.need){ S.tk[q.lv+1]=1; S.dry=0; return q.lv+1; } return 0; }
export const tk = id => TICKETS.find(t=>t.id===id)||TICKETS[0];
// prize multiples of the ticket price and how common each is among winners
export const TIERS = [[1,.40],[2,.30],[3,.15],[5,.09],[10,.045],[50,.012],[500,.0015]];

export const CREW = [
  { id:'ricky', name:'Cousin Ricky',     job:'Collects cans behind the gas station',  cost:12,     inc:.15,   look:{skin:'#e0a57a',hair:'mullet',hairColor:'#6b3f1d',hat:'cap',outfit:'tank',glasses:'none',chain:'none'} },
  { id:'dot',   name:'Grandma Dot',      job:'Scratches with a crochet hook',         cost:160,    inc:1.2,   look:{skin:'#f1c7a5',hair:'bun',hairColor:'#dfe3ea',hat:'none',outfit:'cardigan',glasses:'round',chain:'pearls'} },
  { id:'sal',   name:'Night Clerk Sal',  job:'Knows which roll is hot',               cost:4e3,  inc:9,    look:{skin:'#c98d62',hair:'buzz',hairColor:'#1c1613',hat:'none',outfit:'vest',glasses:'none',chain:'none'} },
  { id:'twins', name:'Dee and Dom',      job:'Two hands each. Four coins',            cost:7e4,  inc:75,    look:{skin:'#8a5534',hair:'afro',hairColor:'#1a1210',hat:'none',outfit:'tracksuit',glasses:'none',chain:'gold'}, pair:true },
  { id:'prof',  name:'Professor Odds',   job:'Got banned from math',                  cost:1.5e6,  inc:750,   look:{skin:'#f0bf98',hair:'wild',hairColor:'#f4f4f4',hat:'none',outfit:'labcoat',glasses:'round',chain:'none'} },
  { id:'marge', name:'Pit Boss Marge',   job:'Sees everything. Says nothing',         cost:4e7,  inc:9e3, look:{skin:'#d79b74',hair:'long',hairColor:'#a3171f',hat:'none',outfit:'suit',glasses:'shades',chain:'gold'} },
  { id:'finn',  name:'Card Shark Finn',  job:'Has five aces. Do not ask',             cost:1.2e9,    inc:1.3e5, look:{skin:'#7fa7b5',hair:'fin',hairColor:'#55818f',hat:'none',outfit:'tux',glasses:'none',chain:'none'} },
  { id:'zero',  name:'Zero Cool-ish',    job:'Hacks the scratchers. Somehow',         cost:6e10,  inc:3e6, look:{skin:'#e8b48c',hair:'spikes',hairColor:'#2ee6a8',hat:'none',outfit:'hoodie',glasses:'laser',chain:'none'} },
  { id:'bot',   name:'Scratch-O-Tron',   job:'Forty arms. No bathroom breaks',        cost:5e12, inc:1e8, look:{robot:true} },
  { id:'lady',  name:'Lady Luck',        job:'Yes, that Lady Luck',                   cost:6e14,   inc:5e9,   look:{skin:'#f2c79f',hair:'long',hairColor:'#ffcf3a',hat:'halo',outfit:'gown',glasses:'none',chain:'diamond'} },
];
export const MILES = [10,25,50,100,150,200,250,300,400,500];

export const UPG = [
  { id:'street', name:'Street Smarts',   desc:l=>`Pickups worth ${fx(1.7**l)}. Next ${fx(1.7**(l+1))}`, base:2, g:2.6, max:40, icon:'can' },
  { id:'payout', name:'Fine Print',      desc:l=>`Ticket prizes ${fx(1.1**l)}. Next ${fx(1.1**(l+1))}`, base:8, g:2.7, max:200, icon:'cash' },
  { id:'luck',   name:'Luck',            desc:l=>`Win chance ${pct(winP(l))}. Next ${pct(winP(l+1))}, and bigger prizes`, base:25, g:3.4, max:60, icon:'clover' },
  { id:'size',   name:'Bigger Coin',     desc:l=>`Coin width ${100+l*10}%. Next ${110+l*10}%`, base:8, g:2.3, max:12, icon:'penny' },
  { id:'sharp',  name:'Sharper Edge',    desc:l=>`Scratch power ${fx(power(l))}. Next ${fx(power(l+1))}. Thick coats need it`, base:25, g:2.7, max:20, icon:'star' },
  { id:'golden', name:'Golden Touch',    desc:l=>`${pct(goldP(l))} of tickets are golden and pay 10×`, base:400, g:3.2, max:16, icon:'nugget' },
  { id:'combo',  name:'Hot Streak',      desc:l=>`Each win in a row adds ${l*4}%. Next ${(l+1)*4}%`, base:300, g:4, max:12, icon:'fire' },
  { id:'robo',   name:'Scratch-Bot',     desc:l=>l?`Scratches for you at speed ${l}`:'A robot hand that scratches for you', base:2500, g:5.5, max:12, icon:'bot' },
  { id:'crew',   name:'Crew Snacks',     desc:l=>`Crew earns ${fx(1.25**l)}. Next ${fx(1.25**(l+1))}`, base:900, g:3.4, max:100, icon:'pizza' },
  { id:'night',  name:'Night Shift',     desc:l=>`Away pay: ${20+l*10}% for up to ${2+l*2} h`, base:5e3, g:7, max:8, icon:'moon' },
  { id:'edge',   name:'House Friend',    desc:l=>`Casino wins pay ${l}% extra. Next ${l+1}%`, base:1e6, g:9, max:10, icon:'chip' },
];
export const HOMES = [
  { name:'The Curb',        cost:0,     mult:1,    desc:'You own a shoe and a dream' },
  { name:'Motel 5½',        cost:200,   mult:1.25,  desc:'The half is for the half a bathroom' },
  { name:'Studio Apartment',cost:2.5e4,   mult:1.6,    desc:'The bed is also the couch is also the kitchen' },
  { name:'Downtown Condo',  cost:5e6,   mult:2.2,    desc:'Nobody here knows your last address' },
  { name:'The Mansion',     cost:3e9,   mult:3.5,   desc:'Twelve bathrooms. You only use one' },
  { name:'Mega Yacht',      cost:8e12,  mult:6,  desc:'The yacht has a smaller yacht' },
  { name:'Moon Base',       cost:2e16,  mult:12, desc:'Tax free, technically' },
];
export const GAMES = [
  { id:'wheel',    name:'Big Wheel',  cost:0,    desc:'One free spin every 10 minutes', icon:'wheel' },
  { id:'slots',    name:'Slots',      cost:500,  desc:'Five lines. 250× jackpot', icon:'seven' },
  { id:'blackjack',name:'Blackjack',  cost:1e5,desc:'Beat Big Tony to 21', icon:'spade' },
  { id:'plinko',   name:'Plinko',     cost:4e6,  desc:'Drop balls, up to 110×', icon:'ball' },
  { id:'roulette', name:'Roulette',   cost:3e8,  desc:'Straight up pays 36×', icon:'chip' },
  { id:'crash',    name:'Moonshot',   cost:5e10,  desc:'Bail before the rocket blows', icon:'rocket' },
];
export const CASINO_COST = 1000;

export const PERKS = [
  { id:'start',  name:'Rainy Day Fund', desc:l=>`Start each run with $${fmtN([0,500,2e4,1e6,1e8,1e10][l]||0)}`, max:5, cost:l=>2*3**l },
  { id:'magnet', name:'Clover Magnet',  desc:l=>`Lucky clovers show up ${l*25}% more often`, max:4, cost:l=>3*2**l },
  { id:'gild',   name:'Gilded',         desc:l=>`Golden tickets pay ${10+l*5}×`, max:6, cost:l=>4*2.4**l|0 },
  { id:'loyal',  name:'Loyal Crew',     desc:l=>`Keep ${l*10} of each hire when you reset`, max:3, cost:l=>10*5**l },
  { id:'bot',    name:'Bot Buddy',      desc:l=>`Start with Scratch-Bot level ${l}`, max:5, cost:l=>5*2.5**l|0 },
  { id:'nerve',  name:'Nerves of Steel',desc:l=>`Double or Nothing wins ${50+l*2}% of the time`, max:5, cost:l=>6*2**l },
];

export const COSMETICS = {
  coin:{ label:'Coin', items:[['penny','Penny',0],['nickel','Nickel',0],['quarter','Quarter',5],['chip','Poker chip',12],['pick','Guitar pick',15],['doubloon','Doubloon',25],['card','Credit card',30],['pizza','Pizza slice',35],['vinyl','Vinyl',40],['saw','Saw blade',50],['diamond','Diamond',90]] },
  flakes:{ label:'Scratch dust', items:[['foil','Foil shavings',0],['confetti','Confetti',8],['ember','Embers',18],['cash','Tiny cash',24],['hearts','Pink fluff',18],['toxic','Toxic',26],['gold','Gold leaf',45]] },
  foil:{ label:'Foil', items:[['stock','Ticket stock',0],['rose','Rose gold',12],['holo','Holographic',30],['carbon','Carbon',22],['galaxy','Galaxy',40],['camo','Camo',16]] },
  back:{ label:'Card backs', items:[['red','Classic red',0],['blue','Classic blue',0],['clover','Clover club',12],['skull','Bad beat',20],['gold','Solid gold',40]] },
  felt:{ label:'Table felt', items:[['green','Green',0],['red','Red',8],['blue','Blue',8],['black','Black',15],['pink','Hot pink',20]] },
};
export const AVATAR = {
  skin:{ label:'Skin', color:true, items:[['#f6d2b3','Porcelain',0],['#e8b48c','Peach',0],['#c98d62','Honey',0],['#8a5534','Umber',0],['#5a3420','Espresso',0],['#7fc97a','Alien',20],['#7fa7d8','Frostbite',20],['#e8c24a','Solid gold',80]] },
  hair:{ label:'Hair', items:[['none','Bald',0],['buzz','Buzz',0],['bowl','Bowl cut',0],['long','Long',0],['bun','Bun',0],['afro','Afro',0],['spikes','Spikes',6],['mohawk','Mohawk',10],['mullet','Mullet',10],['wild','Mad scientist',14]] },
  hairColor:{ label:'Hair color', color:true, items:[['#2a1a12','Black coffee',0],['#6b3f1d','Brown',0],['#d9a441','Blonde',0],['#a3341f','Red',0],['#dfe3ea','Silver',0],['#ff4f9a','Pink',6],['#2ee6a8','Mint',6],['#3f7bff','Blue',6]] },
  hat:{ label:'Hat', items:[['none','None',0],['beanie','Beanie',0],['cap','Cap',4],['cowboy','Cowboy',14],['top','Top hat',25],['party','Party hat',10],['crown','Crown',70],['halo','Halo',90]] },
  glasses:{ label:'Glasses', items:[['none','None',0],['round','Round',4],['shades','Shades',12],['monocle','Monocle',22],['laser','Laser visor',45]] },
  outfit:{ label:'Outfit', items:[['rags','Old coat',0],['tank','Tank top',0],['hoodie','Hoodie',5],['tracksuit','Tracksuit',12],['suit','Suit',25],['tux','Tuxedo',35],['robe','Silk robe',40],['goldsuit','Gold suit',90],['space','Space suit',120]] },
  chain:{ label:'Bling', items:[['none','None',0],['silver','Silver chain',10],['gold','Gold chain',25],['pearls','Pearls',25],['diamond','Diamond chain',80]] },
};

const D = () => ({
  v:1, money:0, run:0, life:0, peak:0, clovers:5, karma:0, karmaAll:0, resets:0,
  tk:[1,0,0,0,0,0,0,0,0,0], tn:{}, sel:'penny',
  crew:Array(10).fill(0), upg:{}, home:0, homeMax:0, viewHome:-1, casino:false, games:{wheel:true}, perks:{},
  own:{}, eq:{coin:'penny',flakes:'foil',foil:'stock',back:'red',felt:'green'},
  av:{skin:'#e8b48c',hair:'bowl',hairColor:'#6b3f1d',hat:'beanie',glasses:'none',outfit:'rags',chain:'none'},
  ach:{}, got:{}, won:{}, jk:{}, dry:0, prog:1, cold:0, hi:{}, bin:0, pend:0, wheelAt:0, daily:0, dayN:0, vip:0, last:Date.now(), auto:false, robo:true, bet:.1,
  set:{sfx:true,music:true,shake:true,hq:true,buzz:true}, tut:0,
  st:{tickets:0,wins:0,best:0,streak:0,bestStreak:0,cans:0,golden:0,jackpots:0,spins:0,hands:0,bjs:0,balls:0,roul:0,crash:0,bestCrash:0,flips:0,flipRow:0,bestFlip:0,wheel:0,clov:0,busts:0,played:0},
});
export let S = D();
const KEY='last-buck-save-1';
export function load(raw){
  try{ const j = raw || JSON.parse(localStorage.getItem(KEY)||'null'); if(j){ const old=!j.prog; S = merge(D(), j); if(old){ const top=S.tk.lastIndexOf(1); TICKETS.forEach(t=>{ if(t.lv<top||(S.tkN||S.tn)[t.id]) S.won[t.id]=1; }); LV.forEach((l,i)=>{ if(i<top) S.jk[i]=l.jackpots; }); } } if(S.tkN){ ['penny','sevens','cherry','cow','gold','shark','dragon','moon','hole','last'].forEach((k,i)=>{ if(S.tkN[i]) S.tn[k]=Math.max(S.tn[k]||0,S.tkN[i]); }); delete S.tkN; } if(typeof S.sel!=='string') S.sel='penny'; }catch(e){}
  return S;
}
function merge(a,b){ for(const k in b){ if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]) merge(a[k],b[k]); else if(b[k]!=null) a[k]=b[k]; } return a; }
export function save(){ S.last=Date.now(); try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
export function wipe(){ S=D(); try{ localStorage.removeItem(KEY);}catch(e){} }

/* ---------- formulas ---------- */
export const U = id => S.upg[id]||0;
export const P = id => S.perks[id]||0;
export function winP(l){ return Math.min(.82, .4+.42*(1-Math.exp(-l/22))); }
export function goldP(l){ return .01+.01*l; }
export function sharpAt(l){ return Math.max(.7,.92-.011*l); }
export function power(l){ return 1.24**l; }
function pct(x){ return (x*100).toFixed(x<.1?1:0)+'%'; }
function fx(x){ return x<100? (x<10?+x.toFixed(2):Math.round(x))+'×' : fmtN(x)+'×'; }
export const achMult = () => 1+.03*Object.keys(S.ach).length;
export const vipLevel = () => Math.floor(Math.sqrt(S.vip/12));
export const vipMult = () => 1+.05*vipLevel();
export const karmaMult = () => 1+.06*S.karmaAll;
export const fren = { until:0, mult:1 };
export const frenzyOn = () => performance.now()<fren.until;
export const globalMult = () => HOMES[S.homeMax].mult*achMult()*vipMult()*karmaMult()*(frenzyOn()?fren.mult:1);
export const mileMult = n => { let m=1; for(const x of MILES) if(n>=x) m*=2; return m; };
export const crewInc = i => CREW[i].inc*S.crew[i]*mileMult(S.crew[i])*1.25**U('crew')*globalMult();
export const income = () => { let t=0; for(let i=0;i<CREW.length;i++) t+=crewInc(i); return t; };
export const crewCost = (i,n=1) => CREW[i].cost*1.15**S.crew[i]*((1.15**n-1)/.15);
export const crewMax = i => Math.max(0,Math.floor(Math.log(S.money*.15/(CREW[i].cost*1.15**S.crew[i])+1)/Math.log(1.15)));
// each ticket gets better the more of it you scratch
export const TMILES=[10,25,50,100,200,400,800,1600];
export const masteryLv = id => TMILES.filter(x=>(S.tn[id]||0)>=x).length;
export const mastery = id => 1.15**masteryLv(id);
export const collected = () => TICKETS.filter(t=>S.got[t.id]).length;
export const setMult = () => 1+.02*collected();
export const ticketMult = id => 1.1**U('payout')*mastery(id)*setMult()*globalMult()**.4*(frenzyOn()?Math.sqrt(fren.mult):1);
export const comboMult = () => 1+.04*U('combo')*Math.min(S.st.streak,25);
export const upgCost = id => { const u=UPG.find(x=>x.id===id); return u.base*u.g**U(id); };
export const pickupVal = () => 1.7**U('street')+income()*.1;
export const goldMult = () => 10+5*P('gild');
export const karmaGain = () => Math.floor((S.run/1e8)**.3);
export const casinoEdge = () => 1+.01*U('edge');
export const flipP = () => .5+.02*P('nerve');

export function rollTier(luck,odds=1){
  if(Math.random()>winP(luck)*odds) return 0;
  let tot=0; const w=TIERS.map(([m,p],i)=>{ const x=p*(1+.022*luck)**i; tot+=x; return x; });
  let r=Math.random()*tot;
  for(let i=0;i<w.length;i++){ r-=w[i]; if(r<=0) return TIERS[i][0]; }
  return 1;
}
export function evTicket(luck){ let tot=0,e=0; TIERS.forEach(([m,p],i)=>{const x=p*(1+.022*luck)**i;tot+=x;e+=x*m;}); return winP(luck)*e/tot; }

export const listeners=[];
export const emit=(e,d)=>listeners.forEach(f=>f(e,d));
export function earn(x){ S.money+=x; if(x>0){ S.run+=x; S.life+=x; } if(S.money>S.peak) S.peak=S.money; }
export function spend(x){ if(S.money+1e-9<x) return false; S.money=Math.max(0,S.money-x); return true; }

export function prestige(share=1){
  const k=Math.floor(karmaGain()*share); S.karma+=k; S.karmaAll+=k; S.resets++;
  const keep=P('loyal')*10;
  S.crew=S.crew.map(n=>Math.min(n,keep)); S.upg={}; if(P('bot')) S.upg.robo=P('bot');
  S.tk=[1,0,0,0,0,0,0,0,0,0]; S.tn={}; S.won={}; S.jk={}; S.dry=0; S.sel='penny'; S.home=0; S.homeMax=0; S.viewHome=-1;
  S.casino=false; S.games={wheel:true}; S.run=0; S.st.streak=0;
  S.pend=0; S.money=[0,500,2e4,1e6,1e8,1e10][P('start')]||0;
  save(); return k;
}

/* ---------- achievements ---------- */
export const ACH = [
  ['first','First Scratch','Scratch a ticket',()=>S.st.tickets>=1],
  ['ten','Paper Cuts','Scratch 25 tickets',()=>S.st.tickets>=25],
  ['hund','Silver Fingers','Scratch 250 tickets',()=>S.st.tickets>=250],
  ['thou','Foil Lungs','Scratch 2,000 tickets',()=>S.st.tickets>=2000],
  ['cans','Can Do Attitude','Pick up 100 things',()=>S.st.cans>=100],
  ['str5','Heating Up','Win 5 in a row',()=>S.st.bestStreak>=5],
  ['str12','On Fire','Win 12 in a row',()=>S.st.bestStreak>=12],
  ['gold','All That Glitters','Find a golden ticket',()=>S.st.golden>=1],
  ['gold50','Midas','Find 50 golden tickets',()=>S.st.golden>=50],
  ['jack','Jackpot!','Hit a jackpot',()=>S.st.jackpots>=1],
  ['hire','Delegation','Hire someone',()=>S.crew.some(n=>n)],
  ['fam','Small Business','Hire 5 different people',()=>S.crew.filter(n=>n).length>=5],
  ['all','Full House','Hire everyone',()=>S.crew.every(n=>n)],
  ['hund10','Payroll Nightmare','Have 300 crew in total',()=>S.crew.reduce((a,b)=>a+b)>=300],
  ['bed','A Real Bed','Move into the motel',()=>S.homeMax>=1],
  ['condo','City Views','Move into the condo',()=>S.homeMax>=3],
  ['moon','One Small Step','Move to the moon',()=>S.homeMax>=6],
  ['k','Four Figures','Hold $1,000',()=>S.peak>=1e3],
  ['m','Millionaire','Hold $1,000,000',()=>S.peak>=1e6],
  ['b','Three Commas','Hold a billion',()=>S.peak>=1e9],
  ['t','Trillion Dollar Baby','Hold a trillion',()=>S.peak>=1e12],
  ['cas','High Roller','Get into the casino',()=>S.casino],
  ['bj','Natural','Get dealt a blackjack',()=>S.st.bjs>=1],
  ['spin','Lever Arm','Spin the slots 100 times',()=>S.st.spins>=100],
  ['plk','Bouncy','Drop 100 plinko balls',()=>S.st.balls>=100],
  ['cr10','To The Moon','Cash out Moonshot at 10×',()=>S.st.bestCrash>=10],
  ['flip4','Double Double','Win 4 coin flips in a row',()=>S.st.bestFlip>=4],
  ['bust','Easy Come, Easy Go','Lose an all in',()=>S.st.busts>=1],
  ['pres','Broke Again','Go broke on purpose',()=>S.resets>=1],
  ['shred','Paper Trail','Shred 50 tickets',()=>(S.st.shred||0)>=50],
  ['cat10','Browser','Try 10 different tickets',()=>collected()>=10],
  ['cat28','Full Catalog','Try all 32 tickets',()=>collected()>=32],
  ['red','In the Red','Redeem a ticket that costs you money',()=>(S.st.red||0)>=1],
  ['dodge','Read the Fine Print','Shred 10 cursed tickets that would have cost you',()=>(S.st.dodged||0)>=10],
  ['drip','Drip','Own 10 cosmetics',()=>Object.keys(S.own).length>=10],
];
export function checkAch(){ for(const [id,n,d,f] of ACH) if(!S.ach[id]&&f()){ S.ach[id]=1; S.clovers+=5; emit('ach',{n,d}); } }

/* ---------- numbers ---------- */
const SUF=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc','Ud','Dd'];
export function fmtN(n){
  if(!isFinite(n)) return '∞';
  if(n<1e3) return n<100&&n%1>.004? n.toFixed(2) : String(Math.floor(n+1e-6));
  if(n<1e5) return Math.floor(n).toLocaleString('en-US');
  let e=Math.floor(Math.log10(n)/3+1e-9); if(e>=SUF.length) return n.toExponential(2).replace('+','');
  let v=n/10**(e*3); return (v<10?v.toFixed(2):v<100?v.toFixed(1):Math.floor(v))+SUF[e];
}
export const $ = n => '$'+fmtN(n);
// tight version for printing inside ticket boxes
export function $s(n){ if(n<1e3) return '$'+(n<10&&n%1>.004?n.toFixed(2):Math.round(n)); const e=Math.floor(Math.log10(n)/3+1e-9); if(e>=SUF.length) return '$'+n.toExponential(1).replace('+',''); const v=n/10**(e*3); return '$'+(v<10&&v%1>.04?v.toFixed(1):Math.round(v))+SUF[e]; }
