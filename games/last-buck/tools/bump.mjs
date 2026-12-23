// Stamps a new version on the page, so phones load the new files right away instead of their saved copies.
// Every file is asked for as name?v=VERSION, and the page checks version.txt when it opens.
import { readFileSync,writeFileSync,readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root=new URL('../',import.meta.url), js=readdirSync(new URL('js/',root)).filter(f=>f.endsWith('.js')).sort(), h=createHash('sha1');
for(const f of [...js.map(f=>'js/'+f),'css/style.css']) h.update(readFileSync(new URL(f,root)));
const v=h.digest('hex').slice(0,8), imports={'three':'./lib/three.module.min.js','three/addons/':'./lib/'}; for(const f of js) imports['./js/'+f]='./js/'+f+'?v='+v;
let p=readFileSync(new URL('index.html',root),'utf8');
p=p.replace(/<!--V-->[\s\S]*?<!--\/V-->/,()=>`<!--V-->
<script>window.VER='${v}'; window.checkVer=function(){ return fetch('version.txt?'+Date.now(),{cache:'no-store'}).then(function(r){ return r.ok?r.text():''; }).then(function(t){ t=t.trim(); if(/^[0-9a-f]{8}$/.test(t)&&t!==VER&&new URLSearchParams(location.search).get('v')!==t) location.replace(location.pathname+'?v='+t); }).catch(function(){}); }; checkVer();</script>
<link rel="stylesheet" href="css/style.css?v=${v}">
<script type="importmap">${JSON.stringify({imports})}</script>
<!--/V-->`).replace(/<!--M-->[\s\S]*?<!--\/M-->/,()=>`<!--M--><script type="module" src="js/main.js?v=${v}"></script><!--/M-->`);
writeFileSync(new URL('index.html',root),p); writeFileSync(new URL('version.txt',root),v+'\n'); console.log(v);
