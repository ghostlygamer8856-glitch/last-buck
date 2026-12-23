// All game data, formulas and saving live here. Tweak numbers in the tables to rebalance.
// catalogs. You start each one with its first ticket. A win on a ticket unlocks the next one,
// and once they are all unlocked, this many jackpots opens the next catalog
export const LV = [
  { name:'Corner Store', jackpots:1 },
  { name:'Laundromat', jackpots:1 },
  { name:'Gas Station', jackpots:2 },
  { name:'All Night Diner', jackpots:2 },
  { name:'Truck Stop', jackpots:2 },
  { name:'Bowling Alley', jackpots:2 },
  { name:'Racetrack', jackpots:3 },
  { name:'Old West', jackpots:3 },
  { name:'Carnival', jackpots:3 },
  { name:'Boardwalk', jackpots:3 },
  { name:'Back Room', jackpots:4 },
  { name:'Treasure Isle', jackpots:4 },
  { name:'Sunken City', jackpots:4 },
  { name:'Launch Pad', jackpots:5 },
  { name:'Deep Space', jackpots:5 },
  { name:'The Vault', jackpots:0 },
];
export const TICKETS = [
  { id:"penny", name:"Penny Pincher", lv:0, mode:"match6", bg:["#c9622f","#8f3414"], ink:"#fff3d6", pop:"#ffd21f", font:"Luckiest Guy", icon:"penny", tag:"Match 3 to win", foil:"#c9ced6" },
  { id:"tictac", name:"Tic Tac Dough", lv:0, mode:"tictac", bg:["#ff8fb1","#d43f74"], ink:"#ffffff", pop:"#fff27a", font:"Luckiest Guy", icon:"pizza", tag:"Three X in a line wins the prize", foil:"#dfe3ea" },
  { id:"fruit", name:"Fruit Salad", lv:0, mode:"rows", bg:["#7ed957","#2c8a3a"], ink:"#ffffff", pop:"#fff27a", font:"Luckiest Guy", icon:"cherry", tag:"Match a whole row to win it", foil:"#cfe0d2" },
  { id:"sevens", name:"Lucky 7s", lv:2, mode:"sevens", bg:["#e5202e","#8a0717"], ink:"#ffffff", pop:"#ffe14a", font:"Bungee", icon:"seven", tag:"Every 7 wins. 77 pays double", foil:"#d5d9e2" },
  { id:"dice", name:"Snake Eyes", lv:2, mode:"dice", bg:["#f4f0e6","#c9bfa6"], ink:"#1a1220", pop:"#e5202e", font:"Bungee", icon:"die", tag:"Roll a 7 or an 11 to win", foil:"#aeb6c4" },
  { id:"bingo", name:"Bingo Night", lv:2, mode:"bingo", bg:["#5a6bff","#2a2f9e"], ink:"#ffffff", pop:"#ffd21f", font:"Luckiest Guy", icon:"ball", tag:"Four in a line wins", foil:"#c4ccf0" },
  { id:"cherry", name:"Cherry Bomb", lv:4, mode:"bomb", bg:["#2b2b33","#0d0d12"], ink:"#ff5a6a", pop:"#ffffff", font:"Bungee", icon:"bomb", tag:"Dodge 3 bombs. Sell after 3", foil:"#b9bdc9" },
  { id:"poker", name:"Poker Face", lv:4, mode:"poker", bg:["#0f7a4a","#06402a"], ink:"#ffffff", pop:"#ffd21f", font:"Rye", icon:"spade", tag:"Make a pair or better", foil:"#a9c9b6" },
  { id:"party", name:"Pizza Party", lv:4, mode:"collect", bg:["#ff7a2f","#b8340f"], ink:"#fff6de", pop:"#ffe14a", font:"Luckiest Guy", icon:"pizza", tag:"Find 3 or more slices", foil:"#e6d2b8" },
  { id:"cow", name:"Cash Cow", lv:5, mode:"find", bg:["#4fc3f7","#1f7fc2"], ink:"#ffffff", pop:"#ffef5e", font:"Luckiest Guy", icon:"cow", tag:"Every cow pays its prize", foil:"#dfe3ea" },
  { id:"word", name:"Spell It Out", lv:5, mode:"word", bg:["#ffcf3a","#e08a00"], ink:"#5b2400", pop:"#c4161c", font:"Bungee", icon:"star", tag:"Finish a word to win it", foil:"#d9dde6" },
  { id:"beat", name:"Beat the House", lv:5, mode:"beat", bg:["#7a1630","#36060f"], ink:"#ffe9c9", pop:"#ffc62e", font:"Rye", icon:"crown", tag:"Your card beats theirs, you win", foil:"#c9a9a9" },
  { id:"gold", name:"Gold Rush", lv:7, mode:"key", bg:["#b9761b","#5f3407"], ink:"#fff0bf", pop:"#ffd447", font:"Rye", icon:"nugget", tag:"Match a winning number", foil:"#d8b560" },
  { id:"hit21", name:"Hit Me 21", lv:7, mode:"hit21", bg:["#1f3f8f","#0b1a46"], ink:"#ffffff", pop:"#ff5a6a", font:"Bungee", icon:"spade", tag:"Get close to 21. Do not bust", foil:"#aebbe0" },
  { id:"haunt", name:"Haunted Cash", lv:7, mode:"pick", bg:["#5b2f8f","#1c0a38"], ink:"#d9ffb0", pop:"#9dff2e", font:"Luckiest Guy", icon:"ghost", tag:"3 picks to find the cash", foil:"#8f86a8" },
  { id:"shark", name:"Loan Shark", lv:9, mode:"mult", bg:["#0f8b8d","#063b4a"], ink:"#e9fffb", pop:"#ff6b5e", font:"Bungee", icon:"shark", tag:"Match 3, then multiply it", foil:"#b8d3d6" },
  { id:"temple", name:"Temple Climb", lv:9, mode:"climb", bg:["#d98a3d","#7a3a12"], ink:"#fff3d6", pop:"#3dffb0", font:"Rye", icon:"temple", tag:"Climb up. One trap in every row", foil:"#cbb08c" },
  { id:"neon", name:"Neon Nights", lv:9, mode:"match9", bg:["#1a1040","#05030f"], ink:"#ff4fc0", pop:"#4ff0ff", font:"Monoton", icon:"star", tag:"Match 3 of 9", foil:"#6a5a9a" },
  { id:"dragon", name:"Dragon's Hoard", lv:11, mode:"find", bg:["#c4161c","#4b0508"], ink:"#ffe9a8", pop:"#ffc62e", font:"Rye", icon:"dragon", tag:"Every dragon pays its prize", foil:"#d9a63a" },
  { id:"tide", name:"High Tide", lv:11, mode:"rows", bg:["#2fb6c9","#0b4f7a"], ink:"#ffffff", pop:"#ffe27a", font:"Luckiest Guy", icon:"fish", tag:"Match a whole row to win it", foil:"#b5dbe0" },
  { id:"royal", name:"Royal Flush", lv:11, mode:"poker", bg:["#3a1a6e","#160634"], ink:"#ffe9a8", pop:"#ffc62e", font:"Rye", icon:"crown", tag:"Make a pair or better", foil:"#b9a0d9" },
  { id:"moon", name:"Moon Money", lv:13, mode:"key", bg:["#d9dce6","#7f8799"], ink:"#1b2030", pop:"#ff4d2e", font:"Bungee", icon:"moon", tag:"Match a winning number", foil:"#8f97ab" },
  { id:"fuel", name:"Rocket Fuel", lv:13, mode:"climb", bg:["#ff5a1f","#7a1005"], ink:"#ffffff", pop:"#ffe14a", font:"Bungee", icon:"rocket", tag:"Climb up. One trap in every row", foil:"#d6b0a0" },
  { id:"vault", name:"Diamond Vault", lv:13, mode:"collect", bg:["#34414f","#10161d"], ink:"#d6faff", pop:"#35d0ff", font:"Bungee", icon:"gem", tag:"Find 3 or more diamonds", foil:"#9fb0bd" },
  { id:"hole", name:"Black Hole", lv:14, mode:"mult", bg:["#16121f","#000000"], ink:"#ffffff", pop:"#ff8a1f", font:"Monoton", icon:"planet", tag:"Match 3, then multiply it", foil:"#5a5470" },
  { id:"alien", name:"Alien 7s", lv:14, mode:"sevens", bg:["#123a1c","#020d05"], ink:"#9dff2e", pop:"#ffffff", font:"Monoton", icon:"alien", tag:"Every 7 wins. 77 pays double", foil:"#5f8f6a" },
  { id:"inf", name:"Infinity Bingo", lv:15, mode:"bingo", bg:["#ff3f8f","#6a0a5a"], ink:"#ffffff", pop:"#ffe14a", font:"Bungee", icon:"ball", tag:"Four in a line wins", foil:"#e0b0d0" },
  { id:"last", name:"The Last Ticket", lv:15, mode:"mult", bg:["#ffffff","#dcdcdc"], ink:"#111111", pop:"#e5202e", font:"Bungee", icon:"crown", tag:"There is nothing after this one", foil:"#f0c93f" },
  { id:"devil", name:"Devil's Deal", lv:4, mode:"curse", bg:["#8f0f1a","#1a0206"], ink:"#ffd9c9", pop:"#ff6a1f", font:"Rye", icon:"skull", tag:"Match 3. Red ones cost you", foil:"#8f6a6a", pay:3, risky:true },
  { id:"iou", name:"I O U", lv:7, mode:"debt", bg:["#e8e2d0","#a89c7c"], ink:"#7a1015", pop:"#7a1015", font:"Rye", icon:"cash", tag:"Red boxes subtract. Add it up", foil:"#8d93a0", pay:3, risky:true },
  { id:"pharaoh", name:"Pharaoh's Curse", lv:11, mode:"curse", bg:["#d9a63a","#3a1f05"], ink:"#1a1220", pop:"#3dffb0", font:"Rye", icon:"temple", tag:"Match 3. Red ones cost you", foil:"#a88a4a", pay:4, risky:true },
  { id:"cosmic", name:"Cosmic Debt", lv:14, mode:"debt", bg:["#5a0f6e","#0a0214"], ink:"#ffffff", pop:"#ff4f6a", font:"Bungee", icon:"planet", tag:"Red boxes subtract. Add it up", foil:"#5f4a7a", pay:5, risky:true },
  { id:"gum", name:"Gumball Drop", lv:0, mode:"collect", bg:["#ff5aa0","#b3125f"], ink:"#ffffff", pop:"#fff27a", font:"Luckiest Guy", icon:"ball", tag:"Find 3 or more gumballs", foil:"#e6c6d8" },
  { id:"socks", name:"Lost Socks", lv:1, mode:"find", bg:["#8fd3ff","#3f7fc9"], ink:"#ffffff", pop:"#fff27a", font:"Luckiest Guy", icon:"sock", tag:"Every sock pays its prize", foil:"#d8e4ee" },
  { id:"quarters", name:"Quarter Load", lv:1, mode:"sum", bg:["#e9edf3","#8a95a8"], ink:"#1a2430", pop:"#1f63c9", font:"Bungee", icon:"penny", tag:"Your total beats theirs, you win", foil:"#c3cad6" },
  { id:"spin", name:"Spin Cycle", lv:1, mode:"match9", bg:["#33c7c0","#0c6f7a"], ink:"#ffffff", pop:"#fff27a", font:"Bungee", icon:"wheel", tag:"Match 3 of 9", foil:"#c9e2e2" },
  { id:"lint", name:"Lint Trap", lv:1, mode:"climb", bg:["#b7a9d6","#5f4c8f"], ink:"#ffffff", pop:"#ffe14a", font:"Luckiest Guy", icon:"sock", tag:"Climb up. One trap in every row", foil:"#cfc8de" },
  { id:"tank", name:"Full Tank", lv:2, mode:"streak", bg:["#ff8a1f","#a83208"], ink:"#ffffff", pop:"#ffe14a", font:"Bungee", icon:"fire", tag:"Flames from the bottom up", foil:"#d8c4b4" },
  { id:"eggs", name:"Sunny Side", lv:3, mode:"match6", bg:["#ffd84a","#e09400"], ink:"#5b2c00", pop:"#d3122a", font:"Luckiest Guy", icon:"egg", tag:"Match 3 to win", foil:"#e6dfc9" },
  { id:"coffee", name:"Bottomless Cup", lv:3, mode:"streak", bg:["#8a5a3a","#3a1f10"], ink:"#fff3d6", pop:"#ffcf6a", font:"Rye", icon:"mug", tag:"Cups from the bottom up", foil:"#cbb8a6" },
  { id:"pie", name:"Slice Of Pie", lv:3, mode:"rows", bg:["#ff9ab0","#c23a5e"], ink:"#ffffff", pop:"#fff27a", font:"Luckiest Guy", icon:"pizza", tag:"Match a whole row to win it", foil:"#e8cdd4" },
  { id:"dash", name:"Dine And Dash", lv:3, mode:"pick", bg:["#2fae8f","#0b5a48"], ink:"#ffffff", pop:"#ffe14a", font:"Bungee", icon:"cash", tag:"3 picks to find the cash", foil:"#bcd8cf" },
  { id:"strike", name:"Strike Zone", lv:5, mode:"tictac", bg:["#e5202e","#5a0a3a"], ink:"#ffffff", pop:"#ffe14a", font:"Bungee", icon:"pin", tag:"Three X in a line wins the prize", foil:"#d8c0cc" },
  { id:"derby", name:"Dead Heat", lv:6, mode:"race", bg:["#3aa655","#145a2a"], ink:"#ffffff", pop:"#ffe14a", font:"Rye", icon:"horse", tag:"Your horse 4 times wins", foil:"#c4d8c8" },
  { id:"photo", name:"Photo Finish", lv:6, mode:"sum", bg:["#2b3a5c","#0f1629"], ink:"#ffffff", pop:"#ffcf3a", font:"Bungee", icon:"star", tag:"Your total beats theirs, you win", foil:"#aab6cc" },
  { id:"trifecta", name:"Trifecta", lv:6, mode:"code", bg:["#b3282d","#4f0a10"], ink:"#fff0d0", pop:"#ffcf3a", font:"Rye", icon:"crown", tag:"Match a printed code to win", foil:"#d6b8b0" },
  { id:"longshot", name:"Long Shot", lv:6, mode:"match9", bg:["#5b2f8f","#1f0a3d"], ink:"#ffffff", pop:"#9dff2e", font:"Bungee", icon:"horse", tag:"Match 3 of 9", foil:"#b7a6cf" },
  { id:"balloon", name:"Pop Goes It", lv:8, mode:"bomb", bg:["#ff6fb0","#7a2fd0"], ink:"#ffffff", pop:"#fff27a", font:"Luckiest Guy", icon:"balloon", tag:"Dodge 3 bombs. Sell after 3", foil:"#e0c4e4" },
  { id:"duck", name:"Lucky Duck", lv:8, mode:"find", bg:["#3fb8f0","#1464b0"], ink:"#ffffff", pop:"#ffe14a", font:"Luckiest Guy", icon:"duck", tag:"Every duck pays its prize", foil:"#c6def0" },
  { id:"striker", name:"High Striker", lv:8, mode:"streak", bg:["#e5202e","#8a1220"], ink:"#ffffff", pop:"#ffe14a", font:"Rye", icon:"bell", tag:"Bells from the bottom up", foil:"#dcc0b8" },
  { id:"keno", name:"Sunset Keno", lv:9, mode:"keno", bg:["#ff7a4a","#7a1f6a"], ink:"#ffffff", pop:"#ffe14a", font:"Bungee", icon:"sun", tag:"Match 2 or more draws", foil:"#e0bcb4" },
  { id:"safe", name:"Crack The Safe", lv:10, mode:"code", bg:["#3a4250","#12161d"], ink:"#d9f4ff", pop:"#38e1ff", font:"Bungee", icon:"key", tag:"Match a printed code to win", foil:"#9aa6b6" },
  { id:"cold", name:"Cold Deck", lv:10, mode:"beat", bg:["#1f4f8f","#081c3a"], ink:"#e6f4ff", pop:"#8fe0ff", font:"Rye", icon:"spade", tag:"Your card beats theirs, you win", foil:"#a9bcd4" },
  { id:"blackout", name:"Blackout Bingo", lv:10, mode:"bingo", bg:["#26262e","#07070a"], ink:"#ffffff", pop:"#ffcf3a", font:"Bungee", icon:"ball", tag:"Four in a line wins", foil:"#8d8d9a" },
  { id:"pearl", name:"Pearl Diver", lv:12, mode:"collect", bg:["#2fb6c9","#0a3f66"], ink:"#ffffff", pop:"#ffd9ec", font:"Luckiest Guy", icon:"pearl", tag:"Find 3 or more pearls", foil:"#b4d8de" },
  { id:"kraken", name:"Kraken Climb", lv:12, mode:"climb", bg:["#4a2f8f","#120a35"], ink:"#d6c6ff", pop:"#3dffd0", font:"Rye", icon:"kraken", tag:"Climb up. One trap in every row", foil:"#a79ccc" },
  { id:"trident", name:"Trident", lv:12, mode:"rows", bg:["#0f8f8a","#04383f"], ink:"#eafffb", pop:"#ffcf3a", font:"Bungee", icon:"fish", tag:"Match a whole row to win it", foil:"#a4ccca" },
  { id:"orbit", name:"Orbit 21", lv:13, mode:"hit21", bg:["#26408f","#080f2e"], ink:"#ffffff", pop:"#ff9a3a", font:"Bungee", icon:"planet", tag:"Get close to 21. Do not bust", foil:"#a2aed0" },
  { id:"nova", name:"Supernova", lv:14, mode:"keno", bg:["#ffb03a","#8a1040"], ink:"#ffffff", pop:"#fff27a", font:"Bungee", icon:"sun", tag:"Match 2 or more draws", foil:"#e6c49a" },
  { id:"laser", name:"Laser Grid", lv:15, mode:"pick", bg:["#10151d","#000000"], ink:"#ff5a6a", pop:"#ff3b52", font:"Monoton", icon:"gem", tag:"3 picks to find the cash", foil:"#6f7a8a" },
  { id:"master", name:"Master Key", lv:15, mode:"code", bg:["#d9a63a","#5a3a05"], ink:"#2b1a00", pop:"#ffffff", font:"Rye", icon:"key", tag:"Match a printed code to win", foil:"#d4b468" },
  { id:"clown", name:"Clown Tax", lv:8, mode:"debt", bg:["#ffcf3a","#d3122a"], ink:"#7a0f1a", pop:"#d3122a", font:"Luckiest Guy", icon:"clown", tag:"Red boxes subtract. Add it up", foil:"#e0c8a0", pay:4, risky:true },
  { id:"marker", name:"The Marker", lv:10, mode:"curse", bg:["#5a0f16","#12040a"], ink:"#ffd9c9", pop:"#ff3b52", font:"Rye", icon:"skull", tag:"Match 3. Red ones cost you", foil:"#8a6a6e", pay:4, risky:true },
  { id:"siren", name:"Siren Song", lv:12, mode:"debt", bg:["#0a5f7a","#1a0a35"], ink:"#d6fff6", pop:"#ff5a8a", font:"Rye", icon:"shark", tag:"Red boxes subtract. Add it up", foil:"#8fb4bc", pay:5, risky:true },
];

// high rollers: rarer wins, much bigger prizes
for(const [id,pay,odds] of [['dice',3,.42],['poker',4,.32],['neon',5,.26],['longshot',6,.22],['nova',10,.14],['royal',8,.17],['alien',8,.17],['last',20,.08]]) Object.assign(TICKETS.find(t=>t.id===id),{pay,odds});
export const PRICE={
  penny:1,tictac:3,fruit:8,gum:25,
  socks:30,quarters:60,spin:120,lint:250,
  sevens:200,bingo:500,dice:1200,tank:3e3,
  eggs:2e3,coffee:5e3,pie:1.2e4,dash:3e4,
  cherry:2e4,party:5e4,poker:1.2e5,devil:3e5,
  cow:2e5,word:5e5,beat:1.2e6,strike:3e6,
  derby:2e6,photo:5e6,trifecta:1.5e7,longshot:4e7,
  gold:3e7,haunt:1e8,hit21:3e8,iou:1e9,
  balloon:6e8,duck:2e9,striker:6e9,clown:2e10,
  shark:1.5e10,temple:5e10,keno:2e11,neon:8e11,
  safe:5e11,cold:2e12,blackout:8e12,marker:3e13,
  dragon:2e13,tide:1e14,royal:4e14,pharaoh:1.5e15,
  pearl:1e15,kraken:4e15,trident:2e16,siren:8e16,
  moon:5e16,fuel:3e17,vault:1.5e18,orbit:6e18,
  hole:5e18,nova:3e19,alien:1.5e20,cosmic:6e20,
  laser:5e20,master:3e21,inf:2e22,last:1e23,
};
TICKETS.forEach(t=>t.price=PRICE[t.id]);
TICKETS.sort((a,b)=>a.lv-b.lv||a.price-b.price);
// How strong your coin has to be for each ticket. It climbs three levels a catalog, and a bit more inside it, so every few tickets ask for a sharper coin
TICKETS.forEach(t=>{ const i=TICKETS.filter(q=>q.lv===t.lv).indexOf(t); t.need=Math.round(3*t.lv+i*.8+(t.risky?1:0)+(t.pay>4?1:0)); t.coat=1.25**t.need; t.luck=Math.round(2.25*t.lv+i*.7); });
// a price partway through the ticket list, so upgrades cost what you can afford at the point where you need them
const FIRST=[...Array(16)].map((_,i)=>TICKETS.find(t=>t.lv===i).price);
export const priceAt=x=>{ x=Math.max(0,x); const i=Math.min(14,Math.floor(x)); return FIRST[i]*(FIRST[i+1]/FIRST[i])**(x-i); };

/* ---------- coins: max out the edge and the size of the one you have, then trade up. The new one starts small, keeps its edge and can go further ---------- */
export const COINS=[
  { n:'Lucky Penny',    t:'1',  a:'#f0a06a', b:'#b8602c', ink:'#6b2f10', metal:1, rough:.34 },
  { n:'Buffalo Nickel', t:'5',  a:'#e4e8ee', b:'#8f97a5', ink:'#4c5260', metal:1, rough:.3 },
  { n:'Silver Dollar',  t:'1$', a:'#ffffff', b:'#aab4c4', ink:'#5a6478', metal:1, rough:.16 },
  { n:'Brass Token',    t:'B',  a:'#ffe08a', b:'#b07a1c', ink:'#5f3d06', metal:1, rough:.26 },
  { n:'Gold Eagle',     t:'50', a:'#fff0a8', b:'#e8a010', ink:'#7a4800', metal:1, rough:.12 },
  { n:'Platinum Disc',  t:'Pt', a:'#ffffff', b:'#9fc0d8', ink:'#33536b', metal:1, rough:.07 },
  { n:'Emerald Coin',   t:'E',  a:'#a8ffd0', b:'#0a9a5a', ink:'#02442a', metal:.15, rough:.06, gem:1 },
  { n:'Ruby Coin',      t:'R',  a:'#ffb0b8', b:'#d30f36', ink:'#560313', metal:.15, rough:.06, gem:1 },
  { n:'Diamond Coin',   t:'D',  a:'#ffffff', b:'#7fdcff', ink:'#1a6d94', metal:.1, rough:.02, gem:1, shine:1 },
  { n:'Star Coin',      t:'★',  a:'#fff2a0', b:'#a04dff', ink:'#26005e', metal:.4, rough:.04, gem:1, shine:2 },
];
export const EDGE_STEP=5, SIZE_MAX=5;
export const edgeCap=()=>EDGE_STEP*(S.coin+1);
export const coinCost=t=>9*priceAt(EDGE_STEP*t/3);
export const coinMaxed=()=>U('sharp')>=edgeCap()&&U('size')>=SIZE_MAX;
export function tradeUp(){ if(!COINS[S.coin+1]||!coinMaxed()||!spend(coinCost(S.coin+1))) return false; S.coin++; S.upg.size=0; return true; }
export const coinWidth=(l=U('size'))=>(1+.05*S.coin)*(1+.12*l);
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
  { id:'payout', name:'Fine Print',      desc:l=>`All ticket prizes ${payMult(l).toFixed(2)}×. Next ${payMult(l+1).toFixed(2)}×`, base:8, g:2.7, max:200, icon:'cash' },
  { id:'luck',   name:'Luck',            desc:l=>{ const d=TICKETS.find(t=>t.id===S.sel)||TICKETS[0], w=q=>{ const v=winP(q,d)*100; return (v<10?v.toFixed(1):Math.round(v))+'%'; }; return `Luck ${l}. ${d.name} wants ${d.luck} and wins ${w(l)}. Next level: ${w(l+1)}`; }, cost:l=>5*priceAt((l+.6)/2.25), base:1, max:40, icon:'clover' },
  { id:'sharp',  name:'Edge',            desc:l=>{ const d=TICKETS.find(t=>t.id===S.sel)||TICKETS[0]; return `Strength ${l}. ${d.name} needs ${d.need}`+(l<d.need?', so it scratches slowly':''); }, cost:l=>3*priceAt(l/3), get max(){ return edgeCap(); }, base:1, icon:'star', coin:1 },
  { id:'size',   name:'Size',            desc:l=>`Width ${Math.round(coinWidth(l)*100)}%. Next ${Math.round(coinWidth(l+1)*100)}%`, cost:l=>1.6*priceAt((EDGE_STEP*S.coin+l)/3), get max(){ return SIZE_MAX; }, base:1, icon:'penny', coin:1 },
  { id:'golden', name:'Golden Touch',    desc:l=>`${pct(goldP(l))} of tickets are golden and pay 10×`, base:400, g:3.2, max:16, icon:'nugget' },
  { id:'combo',  name:'Hot Streak',      desc:l=>`Each win in a row adds ${l*4}%. Next ${(l+1)*4}%`, base:300, g:4, max:12, icon:'fire' },
  { id:'robo',   name:'Mini Chomper',    desc:l=>l?`Eats a ticket every ${miniSecs(l).toFixed(1)}s, tray holds ${miniCap(l)}. Next ${miniSecs(l+1).toFixed(1)}s and ${miniCap(l+1)}`:'A small Chomper that scratches tickets for you. Tap a card to redeem or shred it', base:2500, g:5.5, max:12, icon:'bot' },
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
  { id:'bot',    name:'Bot Buddy',      desc:l=>`Start with Mini Chomper level ${l}`, max:5, cost:l=>5*2.5**l|0 },
  { id:'nerve',  name:'Nerves of Steel',desc:l=>`Double or Nothing wins ${50+l*2}% of the time`, max:5, cost:l=>6*2**l },
];

export const COSMETICS = {
  rig:{ label:'Chomper', items:[['shop','Shop Floor',0],['barn','Barn Find',15],['diner','Cherry Cola',25],['taxi','Yellow Cab',40],['felt','High Roller',55],['tux','Black Tie',70],['cash','Cold Cash',90],['jade','Jade Dragon',120],['gold','Solid Gold',180],['space','Milky Way',250]] },
  coin:{ label:'Coin', items:[['best','My best coin',0],['penny','Penny',0],['nickel','Nickel',0],['quarter','Quarter',5],['chip','Poker chip',12],['pick','Guitar pick',15],['doubloon','Doubloon',25],['card','Credit card',30],['pizza','Pizza slice',35],['vinyl','Vinyl',40],['saw','Saw blade',50],['diamond','Diamond',90]] },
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
  tk:LV.map((_,i)=>i?0:1), tn:{}, xp:{}, sel:'penny',
  crew:Array(10).fill(0), upg:{}, home:0, homeMax:0, viewHome:-1, casino:false, games:{wheel:true}, perks:{},
  own:{}, eq:{coin:'best',flakes:'foil',foil:'stock',back:'red',felt:'green',rig:'shop'},
  av:{skin:'#e8b48c',hair:'bowl',hairColor:'#6b3f1d',hat:'beanie',glasses:'none',outfit:'rags',chain:'none'},
  ach:{}, got:{}, won:{}, jk:{}, dry:0, prog:4, cold:0, hi:{}, bin:0, pend:0, tray:[], wheelAt:0, daily:0, dayN:0, vip:0, last:Date.now(), auto:false, robo:true, bet:.1,
  set:{sfx:true,music:true,shake:true,hq:true,buzz:true}, tut:0, tips:{}, coin:0,
  st:{tickets:0,wins:0,best:0,streak:0,bestStreak:0,cans:0,golden:0,jackpots:0,spins:0,hands:0,bjs:0,balls:0,roul:0,crash:0,bestCrash:0,flips:0,flipRow:0,bestFlip:0,wheel:0,clov:0,busts:0,played:0},
});
export let S = D();
const KEY='last-buck-save-1';
export function load(raw){
  try{ const j = raw || JSON.parse(localStorage.getItem(KEY)||'null'); if(j){ const was=j.prog||0; S = merge(D(), j); if(was<2){ // saves from before there were 16 stops
      const top=Math.max(0,(j.tk||[1]).lastIndexOf(1)), nt=[0,2,4,5,7,9,11,13,14,15][top], ojk=(j.jk||{})[top]||0; S.tk=LV.map((_,i)=>i<=nt?1:0); if(!was) for(const id of [...Object.keys(j.tn||{}),...['penny','sevens','cherry','cow','gold','shark','dragon','moon','hole','last'].filter((_,i)=>(j.tkN||[])[i])]) S.won[id]=S.won[id]||1; S.jk={}; LV.forEach((l,i)=>{ if(i<nt) S.jk[i]=l.jackpots; }); S.jk[nt]=was?ojk:0; TICKETS.forEach(t=>{ if(t.lv<nt) S.won[t.id]=S.won[t.id]||1; }); const p=page(nt); let far=-1; p.forEach((t,i)=>{ if(S.won[t.id]) far=i; }); for(let i=0;i<far;i++) S.won[p[i].id]=S.won[p[i].id]||1;  }
    if(was<4){ // coins came in: turn the old edge and size levels into a coin that can hold them
      const L=S.upg.sharp||0, z=S.upg.size||0; S.coin=Math.min(COINS.length-1,Math.max(0,Math.ceil(L/EDGE_STEP)-1)); S.upg.sharp=Math.min(L,edgeCap()); S.upg.size=Math.min(SIZE_MAX,Math.round(z*SIZE_MAX/12)); if(S.eq.coin==='penny') S.eq.coin='best'; S.prog=4; }
    if(was<3){ // tickets used to level up by scratching, then for a short while with money. Both turn into XP
      const old=j.tl||{}; for(const t of TICKETS){ const a=(S.tn[t.id]||0)*5, b=old[t.id]?xpFor(old[t.id]):0; if(a||b) S.xp[t.id]=Math.max(S.xp[t.id]||0,a,b); } delete S.tl; } if(S.tkN){ ['penny','sevens','cherry','cow','gold','shark','dragon','moon','hole','last'].forEach((k,i)=>{ if(S.tkN[i]) S.tn[k]=Math.max(S.tn[k]||0,S.tkN[i]); }); delete S.tkN; } if(typeof S.sel!=='string') S.sel='penny'; } }catch(e){}
  return S;
}
function merge(a,b){ for(const k in b){ if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]) merge(a[k],b[k]); else if(b[k]!=null) a[k]=b[k]; } return a; }
export function save(){ S.last=Date.now(); try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
export function wipe(){ S=D(); try{ localStorage.removeItem(KEY);}catch(e){} }

/* ---------- formulas ---------- */
export const U = id => S.upg[id]||0;
export const P = id => S.perks[id]||0;
const LUCKY=.006; // how much each luck level leans the prizes toward the big ones
// Your chance to win depends on your luck against the luck that card asks for, and every card asks for more than the one before it.
// With just enough luck you win about 28% of the time early on and 20% at the end. Fall behind and it drops off fast. Every level past it closes in on 95%, so old cards become close to a sure thing
export function winP(l,d){ const odds=d?d.odds||(d.risky?.34:1):1, x=l-(d?d.luck:0), base=(.28-.0055*(d?d.lv:0))*odds; if(x<0) return Math.max(.004,base*Math.exp(x/6.5)); const top=d&&d.risky?.8:.95; return top-(top-base)*Math.exp(-x/(10/Math.sqrt(odds))); }
export function goldP(l){ return .01+.01*l; }
export const miniSecs = l => 7/(1+.3*(l-1)), miniCap = l => Math.min(12,3+l); // how fast Mini Chomper eats on a thin coat, and how many cards its tray holds
export const sharpAt = () => .94;
export function power(l){ return 1.25**l; }
// how much of the coat one pass takes off. At the strength a ticket asks for it all goes at once, a few levels short takes a few passes, and far short is a slog
export const biteOn = d => Math.max(.02,Math.min(1,(power(U('sharp'))/d.coat)**1.5));
function pct(x){ return (x*100).toFixed(x<.1?1:0)+'%'; }
function fx(x){ return x<100? (x<10?+x.toFixed(2):Math.round(x))+'×' : fmtN(x)+'×'; }
export const achMult = () => 1+.03*Object.keys(S.ach).length;
export const vipLevel = () => Math.floor(Math.sqrt(S.vip/12));
export const vipMult = () => 1+.05*vipLevel();
export const karmaMult = () => 1+.06*S.karmaAll;
export const fren = { until:0, mult:1 };
export const frenzyOn = () => performance.now()<fren.until;
export const globalMult = calm => HOMES[S.homeMax].mult*achMult()*vipMult()*karmaMult()*(!calm&&frenzyOn()?fren.mult:1);
export const mileMult = n => { let m=1; for(const x of MILES) if(n>=x) m*=2; return m; };
export const crewInc = i => CREW[i].inc*S.crew[i]*mileMult(S.crew[i])*1.25**U('crew')*globalMult();
export const income = () => { let t=0; for(let i=0;i<CREW.length;i++) t+=crewInc(i); return t; };
export const crewCost = (i,n=1) => CREW[i].cost*1.15**S.crew[i]*((1.15**n-1)/.15);
export const crewMax = i => Math.max(0,Math.floor(Math.log(S.money*.15/(CREW[i].cost*1.15**S.crew[i])+1)/Math.log(1.15)));
// each ticket gets better the more of it you scratch
// Every ticket levels up on its own. Redeeming it earns XP and bigger wins earn more
export const TLMAX=9;
// Some tickets come with a bonus number. Match all three digits for the super jackpot. It almost never happens
export const BONUS = { rate:.18, from:1, super:5000, two:5, odds:l=>1/(5000-62*Math.min(40,l)), near:.03 };
export const xpNeed = l => Math.round(60*1.5**l/5)*5;                 // XP to get from level l to the next
export const xpFor = l => { let x=0; for(let i=0;i<l;i++) x+=xpNeed(i); return x; };
export const tkLv = id => { let x=S.xp[id]||0, l=0; while(l<TLMAX&&x>=xpNeed(l)) x-=xpNeed(l++); return l; };
export const tkXp = id => { const l=tkLv(id); return [Math.round((S.xp[id]||0)-xpFor(l)), xpNeed(l)]; }; // how far into this level
export const xpGain = m => 10+Math.round(Math.min(50,2*Math.max(0,m)));
const LVB=[0,.08,.15,.21,.27,.32,.37,.42,.46,.5];                       // each level helps a little less than the last, and a maxed ticket pays half again as much
export const tkMult = l => 1+LVB[Math.min(l,TLMAX)];
export const collected = () => TICKETS.filter(t=>S.got[t.id]).length;
export const setMult = () => 1+.02*collected();
// Everything that raises ticket prizes for good is multiplied together, then squeezed: the first bonuses count in full, later ones less and less.
// Without this a late ticket paid back dozens of times its price on average, and losing stopped mattering
export const squeeze = m => m<=1.4?m:1.4+.6*Math.log(m/1.4);
export const payMult = (l=U('payout')) => squeeze(1.1**l*setMult()*globalMult(true)**.4);
export const ticketMult = id => tkMult(tkLv(id))*payMult()*(frenzyOn()?Math.sqrt(fren.mult):1);
export const comboMult = () => 1+.04*U('combo')*Math.min(S.st.streak,25);
export const upgCost = id => { const u=UPG.find(x=>x.id===id); return u.cost?u.cost(U(id)):u.base*u.g**U(id); };
export const pickupVal = () => 1.7**U('street')+income()*.1;
export const goldMult = () => 10+5*P('gild');
export const karmaGain = () => Math.floor((S.run/1e8)**.3);
export const casinoEdge = () => 1+.01*U('edge');
export const flipP = () => .5+.02*P('nerve');

export function rollTier(luck,d){
  if(Math.random()>winP(luck,d)) return 0;
  let tot=0; const w=TIERS.map(([m,p],i)=>{ const x=p*(1+LUCKY*luck)**i; tot+=x; return x; });
  let r=Math.random()*tot;
  for(let i=0;i<w.length;i++){ r-=w[i]; if(r<=0) return TIERS[i][0]; }
  return 1;
}
export function tierOdds(luck,d){ let tot=0; const w=TIERS.map(([m,p],i)=>{ const x=p*(1+LUCKY*luck)**i; tot+=x; return x; }); return TIERS.map(([m],i)=>[m,winP(luck,d)*w[i]/tot]); }
// push-your-luck tickets keep steady prizes. Luck helps them another way: it quietly moves traps out from under your coin
export const LIVE_EV = .28*TIERS.reduce((a,[m,p])=>a+m*p,0)/TIERS.reduce((a,[,p])=>a+p,0);
export const saveP = (luck,d) => { const x=luck-d.luck; return x<=0?0:.9*(1-Math.exp(-x/11)); };

export const listeners=[];
export const emit=(e,d)=>listeners.forEach(f=>f(e,d));
export function earn(x){ S.money+=x; if(x>0){ S.run+=x; S.life+=x; } if(S.money>S.peak) S.peak=S.money; }
export function spend(x){ if(S.money+1e-9<x) return false; S.money=Math.max(0,S.money-x); return true; }

export function prestige(share=1){
  const k=Math.floor(karmaGain()*share); S.karma+=k; S.karmaAll+=k; S.resets++;
  const keep=P('loyal')*10;
  S.crew=S.crew.map(n=>Math.min(n,keep)); S.upg={}; S.coin=0; if(P('bot')) S.upg.robo=P('bot');
  S.tk=LV.map((_,i)=>i?0:1); S.tn={}; S.xp={}; S.won={}; S.jk={}; S.dry=0; S.sel='penny'; S.home=0; S.homeMax=0; S.viewHome=-1;
  S.casino=false; S.games={wheel:true}; S.run=0; S.st.streak=0;
  S.pend=0; S.tray=[]; S.money=[0,500,2e4,1e6,1e8,1e10][P('start')]||0;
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
  ['coin','Trading Up','Trade in a maxed out coin',()=>S.coin>=1],
  ['gem','Gem Cutter','Own a coin made of emerald',()=>S.coin>=6],
  ['supr','One in Five Thousand','Hit the super jackpot',()=>(S.st.supers||0)>=1],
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
  ['cat32','Regular','Try 32 different tickets',()=>collected()>=32],
  ['cat10','Browser','Try 10 different tickets',()=>collected()>=10],
  ['cat28','Full Catalog','Try all 64 tickets',()=>collected()>=64],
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
