import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/RoundedBoxGeometry.js';
import { S, COINS } from './state.js';
import { coinFace } from './lux.js';
import { icon } from './icons.js';
export { THREE };
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
export const pick=a=>a[Math.random()*a.length|0];
export const lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export let renderer, W=1, H=1, envTex;
export const view={ top:120, bottom:190 }; // pixels covered by UI, worlds frame their subject between them

export function initGfx(canvas){
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  renderer.toneMapping=THREE.NeutralToneMapping; renderer.toneMappingExposure=1.02;
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  resize(); addEventListener('resize',resize); new ResizeObserver(()=>{ const a=document.getElementById('app'); if(a.clientWidth!==W||a.clientHeight!==H) dispatchEvent(new Event('resize')); }).observe(document.getElementById('app'));
  const pm=new THREE.PMREMGenerator(renderer), e=new THREE.Scene(); e.background=new THREE.Color('#1b1d26');
  const strip=(col,i,w,h,x,y,z)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(i),side:2})); m.position.set(x,y,z); m.lookAt(0,0,0); e.add(m); };
  strip('#fff4e0',9,5,2.4,0,7,2); strip('#cfe2ff',5,2,6,-7,2,2); strip('#ffd9b8',5,2,6,7,2,1); strip('#ffffff',3.5,9,1,0,2.5,8); strip('#ff9ad0',2,3,3,-5,1,-7); strip('#9ad8ff',2,3,3,5,2,-7); strip('#8a7a68',.8,14,14,0,-6,0);
  envTex=pm.fromScene(e,.03).texture; pm.dispose();
}
export function resize(){ const a=document.getElementById('app'); W=a.clientWidth||innerWidth||390; H=a.clientHeight||innerHeight||844; renderer.setPixelRatio(Math.min(devicePixelRatio||1, S.set.hq?2:1.25)); renderer.setSize(W,H,false); }

/* a World is one 3D place with its own scene, camera and input */
export class World{
  constructor(fov=36){ this.scene=new THREE.Scene(); this.scene.environment=envTex; this.cam=new THREE.PerspectiveCamera(fov,W/H,.1,300); this.off=0; this.shot={at:V(0,0,0),dir:V(0,.3,1),w:4,h:5}; this.pos=V(0,3,10); this.look=V(0,0,0); this.shake=0; this.snap=true; this.speed=5; this.base=fov; this.maxD=12; }
  goto(at,dir,w,h,maxD){ this.shot={at:at.clone(),dir:dir.clone(),w,h}; if(maxD) this.maxD=maxD; }
  camStep(dt,sway=0,t=0){
    // frame the subject between the HUD and the menus. Never back off past maxD: widen the lens instead, so places keep their depth
    const c=this.cam,s=this.shot,tan=Math.tan(this.base*Math.PI/360),asp=W/H,avail=Math.max(120,H-view.top-view.bottom), need=Math.max(s.h/2*H/avail, s.w*.53/asp), d=Math.min(this.maxD,need/tan), fov=Math.min(100,Math.atan(need/d)*360/Math.PI); c.fov=this.snap?fov:lerp(c.fov,fov,1-Math.exp(-dt*this.speed));
    const want=s.at.clone().addScaledVector(s.dir.clone().normalize(),d), k=this.snap?1:1-Math.exp(-dt*this.speed);
    this.pos.lerp(want,k); this.look.lerp(s.at,k); this.off=lerp(this.off,(view.bottom-view.top)/2,this.snap?1:1-Math.exp(-dt*8)); this.snap=false;
    c.position.copy(this.pos); c.position.x+=Math.sin(t*.35)*sway; c.position.y+=Math.sin(t*.27+1)*sway*.5;
    if(this.shake>.002){ if(S.set.shake){ c.position.x+=(Math.random()-.5)*this.shake; c.position.y+=(Math.random()-.5)*this.shake; } this.shake*=Math.exp(-dt*7); }
    c.lookAt(this.look); c.aspect=asp; c.setViewOffset(W,H,0,this.off,W,H); c.updateProjectionMatrix();
  }
  sun(col='#fff',i=2,p=[4,9,6],r=7,size=1024){ const l=new THREE.DirectionalLight(col,i); l.position.set(...p); l.castShadow=true; l.shadow.mapSize.set(size,size); const s=l.shadow.camera; s.left=-r;s.right=r;s.top=r;s.bottom=-r;s.near=.5;s.far=40; l.shadow.bias=-.0006; l.shadow.normalBias=.03; this.scene.add(l,l.target); return l; }
  update(){} down(){} move(){} up(){} enter(){} exit(){}
}
const rc=new THREE.Raycaster(), ndc=new THREE.Vector2();
export function ray(world,x,y,objs,rec=true){ ndc.set(x/W*2-1,-(y/H)*2+1); rc.setFromCamera(ndc,world.cam); return objs?rc.intersectObjects(objs,rec):rc.ray; }
export function toScreen(world,v){ const p=v.clone().project(world.cam); return {x:(p.x+1)/2*W,y:(1-p.y)/2*H}; }

/* tweens and timers on game time */
const tw=[]; export const ease={ out:t=>1-(1-t)**3, inOut:t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2, back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2, lin:t=>t, bounce:t=>{const n=7.56,d=2.75;return t<1/d?n*t*t:t<2/d?n*(t-=1.5/d)*t+.75:t<2.5/d?n*(t-=2.25/d)*t+.9375:n*(t-=2.625/d)*t+.984;}, inn:t=>t*t*t };
export function tween(d,f,e=ease.out,delay=0){ return new Promise(r=>tw.push({t:-delay,d,f,e,r})); }
export const wait=d=>tween(d,()=>{});
export function tweens(dt){ for(let i=tw.length-1;i>=0;i--){ const a=tw[i]; a.t+=dt; if(a.t<0) continue; const k=Math.min(1,a.t/a.d); a.f(a.e(k),k); if(k>=1){ tw.splice(tw.indexOf(a),1); a.r(); } } }

/* materials, geometry shortcuts (cached) */
const mc={},gc={};
export function mat(color,o={}){ const k=color+JSON.stringify(o); return mc[k]||(mc[k]=new THREE.MeshStandardMaterial({color,roughness:.65,metalness:0,envMapIntensity:.55,...o})); }
export const glow=(color,i=1)=>{ const k='g'+color+i; return mc[k]||(mc[k]=new THREE.MeshBasicMaterial({color:new THREE.Color(color).multiplyScalar(i),toneMapped:i>1})); };
export const gold=()=>mat('#ffc34a',{metalness:1,roughness:.24,envMapIntensity:1.2}), chrome=()=>mat('#e8ecf2',{metalness:1,roughness:.16,envMapIntensity:1.1});
const g=(k,f)=>gc[k]||(gc[k]=f());
export function mesh(geo,m,x=0,y=0,z=0,sh=true){ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.castShadow=sh; o.receiveShadow=sh; return o; }
export const box=(w,h,d,m,x,y,z,r=0)=>mesh(g(`b${w},${h},${d},${r}`,()=>r?new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)):new THREE.BoxGeometry(w,h,d)),m,x,y,z);
export const cyl=(a,b,h,m,x,y,z,s=28)=>mesh(g(`c${a},${b},${h},${s}`,()=>new THREE.CylinderGeometry(a,b,h,s)),m,x,y,z);
export const sph=(r,m,x,y,z,s=24)=>mesh(g(`s${r},${s}`,()=>new THREE.SphereGeometry(r,s,Math.max(8,s*.7|0))),m,x,y,z);
export const cap=(r,l,m,x,y,z)=>mesh(g(`k${r},${l}`,()=>new THREE.CapsuleGeometry(r,l,6,16)),m,x,y,z);
export const tor=(R,r,m,x,y,z,a=6.2832)=>mesh(g(`t${R},${r},${a}`,()=>new THREE.TorusGeometry(R,r,12,48,a)),m,x,y,z);
export const pln=(w,h,m,x,y,z)=>mesh(g(`p${w},${h}`,()=>new THREE.PlaneGeometry(w,h)),m,x,y,z,false);
export const grp=(...c)=>{ const o=new THREE.Group(); if(c.length)o.add(...c); return o; };
export const rot=(o,x=0,y=0,z=0)=>{ o.rotation.set(x,y,z); return o; };

/* canvas textures */
export function cv(w,h,f){ const c=document.createElement('canvas'); c.width=w;c.height=h; if(f) f(c.getContext('2d'),w,h); return c; }
export function tex(c,o={}){ const t=new THREE.CanvasTexture(c); t.colorSpace=o.data?THREE.NoColorSpace:THREE.SRGBColorSpace; t.anisotropy=4; if(o.rep){ t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(...o.rep); } if(o.nomip){ t.generateMipmaps=false; t.minFilter=THREE.LinearFilter; } return t; }
const speck=(c,w,h,n,a,cols=['#000','#fff'])=>{ for(let i=0;i<n;i++){ c.globalAlpha=Math.random()*a; c.fillStyle=pick(cols); const s=Math.random()*2.4+.4; c.fillRect(Math.random()*w,Math.random()*h,s,s);} c.globalAlpha=1; };
const tc={};
export function surf(kind,rep=[1,1],a,b){ const k=kind+rep+a+b; if(tc[k]) return tc[k]; const c=cv(512,512,(c,w,h)=>{
  const F=x=>{c.fillStyle=x;c.fillRect(0,0,w,h);};
  if(kind==='concrete'){ F(a||'#8d8a86'); for(let i=0;i<60;i++){c.globalAlpha=.05;c.fillStyle=pick(['#000','#fff']);c.beginPath();c.ellipse(rnd(w),rnd(h),rnd(20,90),rnd(20,70),rnd(3),0,7);c.fill();} speck(c,w,h,9000,.3); c.strokeStyle='#4b4845';c.lineWidth=2;for(let i=0;i<4;i++){let x=rnd(w),y=rnd(h),d=rnd(6);c.globalAlpha=.65;c.beginPath();c.moveTo(x,y);for(let j=0;j<18;j++){d+=rnd(-.6,.6);x+=Math.cos(d)*11;y+=Math.sin(d)*11;c.lineTo(x,y);}c.stroke();} for(let i=0;i<9;i++){c.globalAlpha=.5;c.fillStyle='#3d3a38';c.beginPath();c.arc(rnd(w),rnd(h),rnd(3,7),0,7);c.fill();} }
  if(kind==='asphalt'){ F('#23242a'); speck(c,w,h,16000,.4,['#000','#666','#999']); }
  if(kind==='wood'){ const n=b||4; for(let i=0;i<n;i++){ c.save();c.beginPath();c.rect(0,i*h/n,w,h/n);c.clip(); F(a||'#8b5a33'); c.globalAlpha=rnd(.16);F(pick(['#000','#fff']));for(let j=0;j<46;j++){c.globalAlpha=rnd(.05,.22);c.strokeStyle=pick(['#2a1507','#000','#fff2d8']);c.lineWidth=rnd(.5,2.4);const y=rnd(i*h/n,(i+1)*h/n),q=rnd(8);c.beginPath();c.moveTo(0,y);c.bezierCurveTo(w*.3,y+q,w*.6,y-q,w,y);c.stroke();}c.globalAlpha=.7;c.fillStyle='#1d0e05';c.fillRect(0,(i+1)*h/n-3,w,3);c.fillRect(rnd(w),i*h/n,2.5,h/n);c.restore();} }
  if(kind==='marble'){ F(a||'#f3f0ec'); for(let i=0;i<26;i++){let x=rnd(w),y=rnd(h),d=rnd(.4,1.1);c.strokeStyle=b||'#8d8894';c.lineWidth=rnd(.6,5);c.globalAlpha=rnd(.08,.4);c.beginPath();c.moveTo(x,y);for(let j=0;j<40;j++){d+=rnd(-.35,.35);x+=Math.cos(d)*13;y+=Math.sin(d)*13;c.lineTo(x,y);}c.stroke();} }
  if(kind==='felt'||kind==='cloth'){ F(a||'#0f7a4a'); speck(c,w,h,22000,.16); }
  if(kind==='brick'){ F('#5e554e'); for(let r=0;r<16;r++)for(let i=-1;i<8;i++){c.fillStyle=pick(a?[a]:['#a4513a','#97462f','#b05b41','#8a3f2b']);c.globalAlpha=rnd(.8,1);c.fillRect(i*64+(r%2)*32+2,r*32+2,60,28);}speck(c,w,h,9000,.25); }
  if(kind==='carpet'){ F(a||'#5b1030'); for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.save();c.translate(x*128+64,y*128+64);if((x+y)%2){c.fillStyle=b||'#e0a02b';for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.beginPath();c.ellipse(0,30,9,24,0,0,7);c.fill();}c.fillStyle='#1c7f86';c.beginPath();c.arc(0,0,16,0,7);c.fill();}else{c.strokeStyle='#1c7f86';c.lineWidth=7;c.rotate(Math.PI/4);c.strokeRect(-30,-30,60,60);c.fillStyle='#d6402f';c.fillRect(-13,-13,26,26);}c.restore();}speck(c,w,h,20000,.2); }
  if(kind==='paper'){ F(a||'#c9b27a'); for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.save();c.translate(x*128+(y%2?64:0)+32,y*128+64);c.fillStyle=b||'#8d6d3a';c.globalAlpha=.55;for(let i=0;i<5;i++){c.rotate(1.2566);c.beginPath();c.ellipse(0,17,7,13,0,0,7);c.fill();}c.restore();}speck(c,w,h,6000,.12);c.globalAlpha=.16;for(let i=0;i<7;i++){c.fillStyle='#4b2f10';c.fillRect(rnd(w),0,rnd(4,16),h*rnd(.2,.8));} }
  if(kind==='tile'){ F(a||'#f2ede2'); c.fillStyle=b||'#2a2a31'; for(let y=0;y<4;y++)for(let x=0;x<4;x++)if((x+y)%2)c.fillRect(x*128,y*128,128,128); speck(c,w,h,5000,.08); }
  if(kind==='steel'){ F(a||'#3d4045'); for(let i=0;i<260;i++){ c.globalAlpha=rnd(.02,.1); c.fillStyle=pick(['#000','#fff']); c.fillRect(0,rnd(h),w,rnd(.6,2.4)); } for(let i=0;i<60;i++){ c.globalAlpha=rnd(.12,.5); c.strokeStyle=pick(['#a9adb3','#15161a','#c9ccd0']); c.lineWidth=rnd(.5,1.8); const x=rnd(w),y=rnd(h),q=rnd(-.5,.5),l=rnd(10,90); c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(q)*l,y+Math.sin(q)*l); c.stroke(); } for(let i=0;i<26;i++){ c.globalAlpha=rnd(.08,.34); c.fillStyle=pick(['#7a4322','#5b2f17','#8c5a2e']); c.beginPath(); c.ellipse(rnd(w),rnd(h),rnd(4,30),rnd(3,14),rnd(3),0,7); c.fill(); } speck(c,w,h,7000,.22); }
  if(kind==='hazard'){ F('#e0a81c'); c.fillStyle='#17171a'; for(let i=-2;i<10;i++){ c.beginPath(); c.moveTo(i*128,h); c.lineTo(i*128+64,h); c.lineTo(i*128+64+h*.5,0); c.lineTo(i*128+h*.5,0); c.fill(); } for(let i=0;i<150;i++){ c.globalAlpha=rnd(.2,.8); c.fillStyle=pick(['#4a4c50','#6b6d70','#2e2f33']); c.fillRect(rnd(w),rnd(h),rnd(2,26),rnd(1,7)); } speck(c,w,h,8000,.3); }
  if(kind==='tread'){ F(a||'#34373c'); for(let y=0;y<8;y++)for(let x=0;x<8;x++){ c.save(); c.translate(x*64+32,y*64+32); c.rotate(((x+y)%2?1:-1)*.78); c.fillStyle='#23252a'; c.beginPath(); c.ellipse(1.5,2.5,20,6,0,0,7); c.fill(); c.fillStyle='#595d64'; c.beginPath(); c.ellipse(0,0,20,5.5,0,0,7); c.fill(); c.fillStyle='#7b8088'; c.beginPath(); c.ellipse(-1,-1.5,16,2,0,0,7); c.fill(); c.restore(); } speck(c,w,h,9000,.25); }
  if(kind==='moon'){ F('#a7a9ad'); speck(c,w,h,16000,.3); for(let i=0;i<34;i++){const x=rnd(w),y=rnd(h),r=rnd(4,32);c.globalAlpha=.32;c.fillStyle='#6a6c72';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='#e4e6ea';c.lineWidth=2.5;c.beginPath();c.arc(x+1,y+1,r,0,3);c.stroke();} }
 }); return tc[k]=tex(c,{rep}); }
export const surfMat=(kind,rep,o={},a,b)=>new THREE.MeshStandardMaterial({map:surf(kind,rep,a,b),roughness:.8,envMapIntensity:.4,...o});
let glowT; export function halo(color,size,x,y,z,o=.8){ glowT=glowT||tex(cv(128,128,c=>{const q=c.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.25,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(0,0,128,128);})); const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})); s.scale.set(size,size,1); s.position.set(x,y,z); return s; }
export function sign(text,{font='Bungee',size=120,color='#fff',w=1024,h=256,glow:gl=color,stroke,bg,sub}={}){ return tex(cv(w,h,c=>{ if(bg){c.fillStyle=bg;c.fillRect(0,0,w,h);} c.textAlign='center';c.textBaseline='middle';c.font=`${size}px "${font}", Impact, sans-serif`; let q=size; while(c.measureText(text).width>w*.93&&q>20){q-=4;c.font=`${q}px "${font}", Impact, sans-serif`;} if(gl){c.shadowColor=gl;c.shadowBlur=q*.28;} const y=sub?h*.42:h*.53; if(stroke){c.strokeStyle=stroke;c.lineWidth=q*.09;c.lineJoin='round';c.strokeText(text,w/2,y);} c.fillStyle=color;c.fillText(text,w/2,y);if(gl){c.shadowBlur=q*.1;c.fillText(text,w/2,y);} if(sub){c.font=`${q*.4}px "${font}", Impact, sans-serif`;c.fillText(sub,w/2,h*.84);} })); }
export const signM=(text,w,h,o={},x=0,y=0,z=0)=>pln(w,h,new THREE.MeshBasicMaterial({map:sign(text,{w:1024,h:Math.round(1024*h/w),...o}),transparent:!o.bg,toneMapped:false,depthWrite:!!o.bg,fog:false}),x,y,z);
export function sky(stops,dots=0){ return tex(cv(64,512,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);stops.forEach(([p,k])=>q.addColorStop(p,k));c.fillStyle=q;c.fillRect(0,0,w,h);})); }
export function stars(n=500,r=90,flat=.05){ const p=[]; for(let i=0;i<n;i++){const a=rnd(6.283),y=rnd(flat,1);const q=Math.sqrt(1-y*y);p.push(Math.cos(a)*q*r,y*r,Math.sin(a)*q*r);} const ge=new THREE.BufferGeometry(); ge.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); return new THREE.Points(ge,new THREE.PointsMaterial({color:'#fff',size:2,sizeAttenuation:false,fog:false,transparent:true,opacity:.85})); }

/* particles: one instanced pool per world */
export class Bits{
  constructor(scene,n=420,geo){ this.n=n; this.m=new THREE.InstancedMesh(geo||new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({side:2,metalness:.45,roughness:.35,envMapIntensity:1.2}),n); this.m.frustumCulled=false; this.p=[]; this.i=0; const c=new THREE.Color('#fff'); for(let i=0;i<n;i++){ this.p.push({l:0,x:0,y:-99,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,s:0,w:0}); this.m.setColorAt(i,c);} this.o=new THREE.Object3D(); this.o.scale.setScalar(0); this.o.updateMatrix(); for(let i=0;i<n;i++) this.m.setMatrixAt(i,this.o.matrix); this.live=true; this.floor=.02; this.col=new THREE.Color(); scene.add(this.m); }
  add(x,y,z,{vx=0,vy=0,vz=0,s=.05,life=2,color='#ccc',w=8,g=9,drag=1}={}){ const p=this.p[this.i]; Object.assign(p,{x,y,z,vx,vy,vz,s,l:life,L:life,g,drag,w:rnd(-w,w),rx:rnd(6),ry:rnd(6),land:false}); this.m.setColorAt(this.i,this.col.set(color)); this.m.instanceColor.needsUpdate=true; this.i=(this.i+1)%this.n; this.live=true; }
  burst(v,n,cols,o={}){ for(let i=0;i<n;i++){ const a=rnd(6.283),q=rnd(.3,1)*(o.pow||4); this.add(v.x+rnd(-.2,.2),v.y+rnd(-.2,.2),v.z,{vx:Math.cos(a)*q*.7,vy:Math.abs(Math.sin(a))*q+(o.up||1.5),vz:rnd(-.3,1)*q*.5,s:rnd(.05,.13)*(o.size||1),life:rnd(1.4,2.8),color:pick(cols),drag:o.drag||1.4,g:o.g||8}); } }
  step(dt){ if(!this.live) return; let any=false; const o=this.o; for(let i=0;i<this.n;i++){ const p=this.p[i]; if(p.l<=0){ if(p.s){ p.s=0;o.scale.setScalar(0);o.updateMatrix();this.m.setMatrixAt(i,o.matrix);} continue; } any=true; p.l-=dt; if(!p.land){ const d=Math.exp(-dt*p.drag); p.vx*=d;p.vz*=d;p.vy=p.vy*d-p.g*dt; p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rx+=p.w*dt;p.ry+=p.w*.7*dt; if(p.y<this.floor&&p.vy<0){p.y=this.floor+i*.00004;p.land=true;p.rx=-Math.PI/2;p.ry=0;} } o.position.set(p.x,p.y,p.z);o.rotation.set(p.rx,p.ry,p.w);o.scale.setScalar(p.s*Math.min(1,p.l*3));o.updateMatrix();this.m.setMatrixAt(i,o.matrix);} this.m.instanceMatrix.needsUpdate=true; this.live=any; }
}
export const DUST={ foil:['#e3e7ee','#aab1bd','#f7f9fc','#8d94a1'], confetti:['#e5202e','#ffd21f','#27b355','#35a0ff','#ff4f9a'], ember:['#ff6a1f','#ffd21f','#ff2e10','#5a2a1a'], cash:['#3ec274','#1f8a4c','#d9ffe6'], hearts:['#ff4f9a','#ffb3d3','#ff86ba'], toxic:['#9dff2e','#3dffb0','#e2ff6a'], gold:['#ffc62e','#fff0a8','#d99a10'] };

/* the scratching coin, one model per skin. Lies in the XY plane, faces +Z, radius .5 */
function face(bg,draw,rim){ return tex(cv(256,256,c=>{ c.fillStyle=bg;c.fillRect(0,0,256,256); if(rim){c.strokeStyle=rim;c.lineWidth=10;c.beginPath();c.arc(128,128,112,0,7);c.stroke();} draw(c); })); }
const T=(c,t,y,s,col,f='Bungee')=>{c.fillStyle=col;c.font=`${s}px "${f}",Impact,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,128,y);};
// 'best' means the coin you have worked up to
export const coinId=id=>id==='best'?'c'+(S.coin||0):id;
const coinC={}; export const makeCoin=x=>{ const id=coinId(x); return (coinC[id]||(coinC[id]=buildCoin(id))).clone(); };
function buildCoin(id){
  const G=grp(); const disc=(m,f,b=f,th=.09,seg=48)=>{ const c=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,th,seg),[m,new THREE.MeshStandardMaterial({map:f,bumpMap:f,bumpScale:2.2,metalness:m.metalness,roughness:m.roughness+.06,envMapIntensity:1.1}),new THREE.MeshStandardMaterial({map:b,bumpMap:b,bumpScale:2.2,metalness:m.metalness,roughness:m.roughness+.06,envMapIntensity:1.1})]); c.rotation.x=Math.PI/2; c.rotation.y=Math.PI/2; c.castShadow=true; const t=new THREE.Mesh(new THREE.TorusGeometry(.48,.035,8,48),m); G.add(c); for(const z of[th/2,-th/2]){const q=t.clone();q.position.z=z;G.add(q);} };
  const M=(c,me=1,r=.3)=>new THREE.MeshStandardMaterial({color:c,metalness:me,roughness:r,envMapIntensity:1.15});
  if(/^c\d$/.test(id)){ const i=+id[1], q=COINS[i], f=face(q.a,c=>coinFace(c,i)); disc(M(q.gem?q.b:q.a,q.metal,q.rough),f,f,q.gem?.13:.09,q.gem?16:48); if(q.gem) G.traverse(o=>{ if(o.isMesh) o.material=[].concat(o.material).map(m=>new THREE.MeshPhysicalMaterial({ color:m.color, map:m.map||null, metalness:q.metal, roughness:q.rough, clearcoat:1, clearcoatRoughness:.03, envMapIntensity:1.9, flatShading:true, iridescence:q.shine?1:.25, iridescenceIOR:1.8, emissive:q.b, emissiveIntensity:.16 })); if(o.isMesh&&o.material.length===1) o.material=o.material[0]; }); }
  else if(id==='penny') disc(M('#d2743a',1,.38),face('#cf7440',c=>{T(c,'1',112,120,'#7d3a14');T(c,'LAST CENT',196,30,'#7d3a14');},'#8d4216'));
  else if(id==='nickel') disc(M('#c3c7cf'),face('#c7cbd3',c=>{T(c,'5',112,120,'#6a6f7a');T(c,'NICKEL',196,30,'#6a6f7a');},'#7d828d'));
  else if(id==='quarter') disc(M('#dfe3ea',1,.2),face('#dde1e8',c=>{T(c,'25',118,104,'#6f7683');T(c,'LAST BUCK',196,26,'#6f7683');},'#8f96a3'),undefined,.08);
  else if(id==='chip'){ disc(M('#e8192f',0,.45),face('#e8192f',c=>{c.fillStyle='#fff';for(let i=0;i<8;i++){c.save();c.translate(128,128);c.rotate(i*Math.PI/4);c.fillRect(-15,-128,30,32);c.restore();}c.beginPath();c.arc(128,128,74,0,7);c.fill();T(c,'100',132,50,'#e8192f');}),undefined,.13); }
  else if(id==='doubloon') disc(M('#ffc02e',1,.26),face('#ffc536',c=>{c.globalAlpha=.9;icon(c,'skull',128,122,130);},'#a86f00'),undefined,.12,14);
  else if(id==='vinyl') disc(M('#17171c',.2,.3),face('#17171c',c=>{c.strokeStyle='#3b3b45';c.lineWidth=2;for(let r=54;r<124;r+=6){c.beginPath();c.arc(128,128,r,0,7);c.stroke();}c.fillStyle='#ff4d2e';c.beginPath();c.arc(128,128,46,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(128,128,7,0,7);c.fill();T(c,'B SIDE',106,16,'#fff');}),undefined,.05);
  else if(id==='diamond'){ const m=new THREE.MeshPhysicalMaterial({color:'#bff3ff',metalness:.1,roughness:.02,envMapIntensity:2.4,flatShading:true,iridescence:.8,emissive:'#1a6f8a',emissiveIntensity:.35}); const a=new THREE.Mesh(new THREE.CylinderGeometry(.3,.5,.16,10),m),b=new THREE.Mesh(new THREE.ConeGeometry(.5,.5,10),m); a.position.z=.08;a.rotation.x=Math.PI/2;b.rotation.x=-Math.PI/2;b.position.z=-.25; a.castShadow=b.castShadow=true; G.add(a,b); }
  else{ const sh=new THREE.Shape(); let m,th=.07;
    if(id==='pick'){ sh.moveTo(0,-.52);sh.bezierCurveTo(.2,-.4,.56,.1,.46,.32);sh.bezierCurveTo(.36,.52,-.36,.52,-.46,.32);sh.bezierCurveTo(-.56,.1,-.2,-.4,0,-.52); m=new THREE.MeshPhysicalMaterial({color:'#c2410c',roughness:.18,clearcoat:1,envMapIntensity:1.2}); }
    if(id==='card'){ const w=.52,h=.33,r=.06; sh.moveTo(-w+r,-h);sh.lineTo(w-r,-h);sh.quadraticCurveTo(w,-h,w,-h+r);sh.lineTo(w,h-r);sh.quadraticCurveTo(w,h,w-r,h);sh.lineTo(-w+r,h);sh.quadraticCurveTo(-w,h,-w,h-r);sh.lineTo(-w,-h+r);sh.quadraticCurveTo(-w,-h,-w+r,-h); m=M('#23232b',.7,.3); th=.035; const f=pln(1,.62,new THREE.MeshStandardMaterial({map:tex(cv(320,200,c=>{const q=c.createLinearGradient(0,0,320,200);q.addColorStop(0,'#2a2a34');q.addColorStop(1,'#0c0c10');c.fillStyle=q;c.fillRect(0,0,320,200);c.fillStyle='#ffc62e';c.beginPath();c.roundRect(28,64,48,38,7);c.fill();c.fillStyle='#fff';c.font='26px Bungee,Impact';c.fillText('LAST BUCK',28,40);c.font='20px Bungee,Impact';c.fillText('MAXED OUT',28,170);})),metalness:.5,roughness:.35}),0,0,.05); G.add(f); }
    if(id==='pizza'){ sh.moveTo(0,-.55);sh.lineTo(.42,.34);sh.quadraticCurveTo(0,.52,-.42,.34);sh.closePath(); m=M('#ffc845',0,.6); const cr=cap(.09,.72,mat('#b8692a'),0,.42,.03); cr.rotation.z=Math.PI/2; G.add(cr); for(const[x,y]of[[-.12,.2],[.14,.12],[0,-.12]]){const p=cyl(.09,.09,.03,mat('#c92a1c'),x,y,.09,18);p.rotation.x=Math.PI/2;G.add(p);} }
    if(id==='saw'){ for(let i=0;i<=40;i++){const a=i/40*6.283,r=i%2?.42:.53;sh[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);} m=M('#cfd5de',1,.22); const h=new THREE.Path();h.absarc(0,0,.09,0,7);sh.holes.push(h); }
    const e=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:th,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:20}),m); e.position.z=-th/2; e.castShadow=true; G.add(e); }
  return G;
}

/* chunky toy people */
const OUT={ rags:['#6d5f47','#4a4a42'], tank:['#f3efe6','#3f5f8a'], cardigan:['#b06a9a','#6b5a73'], vest:['#1f7a4a','#33333b'], tracksuit:['#d8242f','#d8242f'], labcoat:['#f7f8fa','#3b4454'], suit:['#2c3a58','#2c3a58'], tux:['#17171c','#17171c'], hoodie:['#3b3f8f','#23232b'], gown:['#ffd257','#ffd257'], robe:['#8a1538','#8a1538'], goldsuit:['#ffc02e','#ffc02e'], space:['#eef1f6','#d5dae3'] };
export function makePerson(L){
  const G=grp(), body=grp(), head=grp(), armL=grp(), armR=grp(); G.add(body); G.userData={body,head,armL,armR};
  if(L.robot){ const s=mat('#aeb9c9',{metalness:.8,roughness:.35}),d=mat('#3a4354',{metalness:.6,roughness:.4}); body.add(box(.8,.75,.6,s,0,.72,0,.12),box(.5,.3,.05,d,0,.78,.31,.04),cyl(.2,.32,.35,d,0,.2,0)); for(let i=0;i<3;i++)body.add(sph(.035,glow(['#ff4d2e','#ffd21f','#3dffb0'][i],1.5),-.13+i*.13,.78,.35)); head.position.y=1.42; head.add(box(.72,.55,.55,s,0,0,0,.14),box(.56,.24,.05,mat('#0d1420',{roughness:.15}),0,.02,.28,.06),sph(.06,glow('#3dffb0',2),-.13,.02,.31),sph(.06,glow('#3dffb0',2),.13,.02,.31),cyl(.02,.02,.24,d,0,.38,0),sph(.06,glow('#ff4d2e',2),0,.52,0)); body.add(head); for(const[a,x]of[[armL,-1],[armR,1]]){for(let k=0;k<3;k++){const q=grp(cap(.05,.36,d,0,-.2,.05),sph(.09,s,0,-.44,.1));q.position.set(0,-k*.16,0);q.rotation.x=-.7-k*.25;q.rotation.z=x*(.25+k*.12);a.add(q);}a.position.set(x*.46,1,.08);body.add(a);} return G; }
  const sk=mat(L.skin,L.skin==='#e8c24a'?{metalness:1,roughness:.28}:{roughness:.6}), [ct,cb]=OUT[L.outfit]||OUT.rags, met=L.outfit==='goldsuit', top=mat(ct,met?{metalness:1,roughness:.3}:{roughness:.85}), bot=mat(cb,met?{metalness:1,roughness:.3}:{roughness:.85}), dark=mat('#1b1a20',{roughness:.5});
  const long=['labcoat','gown','robe'].includes(L.outfit);
  for(const x of[-.15,.15]){ body.add(cap(.12,.2,bot,x,.28,0)); body.add(box(.2,.13,.32,L.outfit==='space'?top:dark,x,.07,.05,.06)); }
  const torso=cap(.32,.3,top,0,.72,0); torso.scale.set(1.05,1,.82); body.add(torso);
  if(long) body.add(cyl(.33,.46,.55,top,0,.36,0));
  if(['suit','tux','goldsuit','vest'].includes(L.outfit)){ const sh=pln(.2,.3,mat('#ffffff'),0,.86,.272); sh.rotation.x=-.12; body.add(sh); body.add(L.outfit==='tux'?box(.16,.07,.05,mat('#c1121f'),0,.98,.27,.02):box(.06,.26,.03,mat(L.outfit==='vest'?'#17171c':'#c1121f'),0,.84,.285,.01)); }
  if(L.outfit==='tracksuit') for(const x of[-.05,.05]) body.add(box(.025,.5,.02,mat('#fff'),x,.74,.27));
  if(L.outfit==='hoodie') body.add(rot(tor(.2,.07,top,0,1.02,-.04),1.3));
  if(L.outfit==='rags') body.add(box(.16,.14,.02,mat('#9b7b4f'),.12,.66,.275,.01),box(.12,.1,.02,mat('#5c6f55'),-.14,.84,.255,.01));
  if(L.outfit==='robe'||L.outfit==='gown') { const b=tor(.32,.04,mat(L.outfit==='robe'?'#ffc62e':'#fff3c4'),0,.6,0); b.rotation.x=Math.PI/2; b.scale.z=1; body.add(b); }
  if(L.outfit==='cardigan') for(let i=0;i<3;i++) body.add(sph(.025,mat('#ffe9a8'),0,.6+i*.12,.275));
  if(L.outfit==='space'){ body.add(box(.3,.2,.08,mat('#5c6675'),0,.78,.26,.03),sph(.03,glow('#ff4d2e',2),-.07,.8,.31),sph(.03,glow('#3dffb0',2),.05,.8,.31),box(.5,.55,.22,mat('#c5cbd6'),0,.78,-.32,.08)); }
  head.position.y=1.42; body.add(head); const sk0=sph(.4,sk,0,0,0,32); sk0.scale.set(1,.96,.94); head.add(sk0);
  for(const x of[-1,1]){ head.add(sph(.075,sk,x*.39,-.02,0,14)); const e=sph(.05,dark,x*.14,.02,.355,16); e.scale.set(1,1.3,.6); head.add(e,sph(.016,glow('#ffffff'),x*.14+.018,.045,.39,8)); const br=box(.12,.028,.03,mat(L.hairColor),x*.14,.13,.37,.01); br.rotation.z=x*-.12; head.add(br); }
  head.add(sph(.05,sk,0,-.055,.385,14)); const mo=tor(.085,.014,mat('#7a2a22'),0,-.13,.35,Math.PI); mo.rotation.z=Math.PI; head.add(mo);
  const hm=mat(L.hairColor,{roughness:.75}), hs=(r,x,y,z,sx=1,sy=1,sz=1)=>{const o=sph(r,hm,x,y,z,20);o.scale.set(sx,sy,sz);head.add(o);return o;}, hatOn=['beanie','cap','cowboy','top'].includes(L.hat);
  const dome=(r,up)=>{ const o=mesh(g(`dome${r}${up}`,()=>new THREE.SphereGeometry(r,28,14,0,6.2832,0,up)),hm,0,.02,-.03); head.add(o); return o; };
  if(L.hair==='buzz') dome(.415,1.35); if(L.hair==='bowl'){ dome(.445,1.42); } if(L.hair==='long'){ dome(.44,1.38); hs(.3,0,-.18,-.2,1.35,1.5,.75); } if(L.hair==='bun'){ dome(.43,1.35); if(!hatOn) hs(.17,0,.46,-.1); }
  if(L.hair==='afro') hs(hatOn?.46:.56,0,hatOn?.05:.17,-.13); if(L.hair==='mullet'){ dome(.43,1.35); hs(.22,0,-.24,-.28,1.2,1.4,.7); }
  if(L.hair==='spikes'&&!hatOn) for(let i=0;i<13;i++){ const a=i/13*6.283*2,q=i<7?.26:.12,c=mesh(g('spk',()=>new THREE.ConeGeometry(.1,.3,8)),hm,Math.cos(a)*q,.4-(i<7?.06:0),Math.sin(a)*q-.04); c.lookAt(c.position.clone().multiplyScalar(3)); c.rotateX(Math.PI/2); head.add(c);} if(L.hair==='spikes') dome(.42,1.2);
  if(L.hair==='mohawk'){ if(!hatOn) for(let i=0;i<6;i++) hs(.11,0,.42-Math.abs(i-2)*.05-(i>3?.09:0),.24-i*.12,.5,1.5,1); }
  if(L.hair==='wild') for(const x of[-1,1]) for(let i=0;i<4;i++) hs(.13,x*(.38+i%2*.08),.1+i*.07-.05,-.06-i*.06); if(L.hair==='fin'){ const f=mesh(g('fin',()=>new THREE.ConeGeometry(.2,.46,3)),hm,0,.5,-.06); f.scale.x=.3; f.rotation.x=-.35; head.add(f); }
  const ht=L.hat, n0=head.children.length;
  if(ht==='beanie'){ const b=mesh(g('bean',()=>new THREE.SphereGeometry(.45,28,14,0,6.2832,0,1.35)),mat('#c1432e',{roughness:.95}),0,.05,-.02); const r=tor(.42,.06,mat('#8f2f20',{roughness:.95}),0,.14,-.02); r.rotation.x=Math.PI/2; head.add(b,r,sph(.09,mat('#f3e4c8',{roughness:1}),0,.52,-.02)); }
  if(ht==='cap'){ const m=mat('#1f6fd1'); head.add(mesh(g('capd',()=>new THREE.SphereGeometry(.45,28,14,0,6.2832,0,1.4)),m,0,.07,-.02)); const b=cyl(.3,.3,.035,m,0,.15,.4); b.scale.z=.85; b.rotation.x=.12; head.add(b); }
  if(ht==='cowboy'){ const m=mat('#8a5a2e'); const b=cyl(.72,.72,.045,m,0,.2,-.02); b.scale.x=.9; head.add(b,cyl(.3,.4,.36,m,0,.39,-.02),cyl(.41,.41,.06,mat('#2c1a0c'),0,.25,-.02)); }
  if(ht==='top'){ const m=mat('#17171c',{roughness:.35}); head.add(cyl(.62,.62,.04,m,0,.24,-.02),cyl(.4,.36,.56,m,0,.52,-.02),cyl(.375,.37,.1,mat('#c1121f'),0,.32,-.02)); }
  if(ht==='party'){ const c=mesh(g('pty',()=>new THREE.ConeGeometry(.24,.55,24)),mat('#ff4f9a'),0,.63,0); head.add(c,sph(.08,mat('#ffd21f'),0,.92,0)); for(let i=0;i<5;i++) head.add(sph(.03,mat('#fff'),Math.cos(i*1.3)*.17,.52+i*.045,Math.sin(i*1.3)*.17)); }
  if(ht==='crown'){ const c=grp(cyl(.34,.31,.16,gold(),0,.42,0)); for(let i=0;i<8;i++){const a=i/8*6.283;const s=mesh(g('crs',()=>new THREE.ConeGeometry(.08,.2,4)),gold(),Math.cos(a)*.3,.58,Math.sin(a)*.3);c.add(s,sph(.035,mat(i%2?'#e8192f':'#35a0ff',{roughness:.1}),Math.cos(a)*.335,.42,Math.sin(a)*.335,10));} head.add(c); }
  if(ht==='halo'){ const h=tor(.3,.035,glow('#ffe58a',1.6),0,.66,0); h.rotation.x=1.45; head.add(h,halo('#ffd257',1.3,0,.66,0,.35)); }
  if(['crown','party','halo'].includes(ht)&&['afro','bun','spikes','mohawk'].includes(L.hair)) head.children.slice(n0).forEach(o=>o.position.y+=L.hair==='afro'?.24:.12);
  const gl=L.glasses;
  if(gl==='round') for(const x of[-1,1]) head.add(tor(.105,.016,mat('#2b2b33'),x*.145,.02,.385)); if(gl==='shades'){ for(const x of[-1,1]) head.add(box(.23,.14,.05,mat('#0a0a0e',{roughness:.08,metalness:.4}),x*.135,.025,.385,.04)); head.add(box(.8,.03,.03,mat('#0a0a0e'),0,.07,.33)); }
  if(gl==='monocle') head.add(tor(.115,.018,gold(),.145,.02,.385),cyl(.006,.006,.3,gold(),.25,-.13,.36)); if(gl==='laser') head.add(box(.6,.13,.12,mat('#15151b',{roughness:.2}),0,.03,.35,.05),box(.52,.045,.03,glow('#ff2f4a',2.2),0,.03,.415),halo('#ff2f4a',.9,0,.03,.45,.35));
  if(L.chain&&L.chain!=='none'){ const m=L.chain==='silver'?chrome():L.chain==='gold'?gold():mat(L.chain==='pearls'?'#fdf6ea':'#c9f4ff',{roughness:.12,metalness:.2,envMapIntensity:1.6}); for(let i=0;i<13;i++){const a=Math.PI*(i/12);body.add(sph(L.chain==='pearls'?.036:.03,m,Math.cos(a)*.22,1.0-Math.sin(a)*.17,.17+Math.sin(a)*.13,10));} if(L.chain==='gold'||L.chain==='diamond'){const s=L.chain==='gold'?box(.12,.12,.04,m,0,.78,.31,.02):mesh(g('oct',()=>new THREE.OctahedronGeometry(.09)),m,0,.77,.32);body.add(s);} }
  for(const[a,x]of[[armL,-1],[armR,1]]){ const up=cap(.1,.26,L.outfit==='tank'?sk:top,0,-.2,0); a.add(up,sph(.1,L.outfit==='space'?mat('#5c6675'):sk,0,-.42,0,16)); a.position.set(x*.38,.98,0); a.rotation.z=x*.22; body.add(a); }
  if(L.outfit==='space'){ const v=new THREE.Mesh(g('visor',()=>new THREE.SphereGeometry(.56,28,18)),new THREE.MeshPhysicalMaterial({color:'#dff2ff',transparent:true,opacity:.18,roughness:.02,envMapIntensity:2.2,depthWrite:false})); head.add(v); const r=tor(.36,.06,mat('#c5cbd6'),0,-.36,0); r.rotation.x=Math.PI/2; head.add(r); }
  return G;
}
export function disposeTree(o){ o.traverse(x=>{ if(x.isMesh&&x.userData.own){ x.geometry.dispose(); [].concat(x.material).forEach(m=>{m.map&&m.map.dispose();m.dispose();}); } }); }
