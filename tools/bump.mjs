// Run this before every push: node tools/bump.mjs
// It gives the arcade page (and any game folder with its own bump script) a new version, so phones load the new files instead of saved copies.
import { readFileSync,writeFileSync,readdirSync,existsSync } from 'node:fs';
import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const root=new URL('../',import.meta.url);
for(const g of readdirSync(new URL('games/',root))){ const f=new URL(`games/${g}/tools/bump.mjs`,root); if(existsSync(f)) console.log(g,execFileSync('node',[fileURLToPath(f)]).toString().trim()); }
const js=readdirSync(new URL('js/',root)).filter(f=>f.endsWith('.js')).sort(), hash=createHash('sha1'); for(const f of [...js.map(f=>'js/'+f),'css/arcade.css']) hash.update(readFileSync(new URL(f,root)));
const v=hash.digest('hex').slice(0,8), imports={'three':'./games/last-buck/lib/three.module.min.js'}; for(const f of js) imports['./js/'+f]='./js/'+f+'?v='+v;
let p=readFileSync(new URL('index.html',root),'utf8');
p=p.replace(/<!--V-->[\s\S]*?<!--\/V-->/,()=>`<!--V-->
<script>window.VER='${v}'; window.checkVer=function(){ return fetch('version.txt?'+Date.now(),{cache:'no-store'}).then(function(r){ return r.ok?r.text():''; }).then(function(t){ t=t.trim(); if(/^[0-9a-f]{8}$/.test(t)&&t!==VER&&new URLSearchParams(location.search).get('v')!==t) location.replace(location.pathname+'?v='+t); }).catch(function(){}); }; checkVer();</script>
<link rel="stylesheet" href="css/arcade.css?v=${v}">
<script type="importmap">${JSON.stringify({imports})}</script>
<!--/V-->`).replace(/<!--M-->[\s\S]*?<!--\/M-->/,()=>`<!--M--><script type="module" src="js/main.js?v=${v}"></script><!--/M-->`);
writeFileSync(new URL('index.html',root),p); writeFileSync(new URL('version.txt',root),v+'\n'); console.log('arcade',v);
