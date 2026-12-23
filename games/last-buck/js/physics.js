// A tiny rigid body solver for things landing on the table. The table top is y = 0.
import { THREE, clamp } from './gfx.js';
const v=new THREE.Vector3(), r=new THREE.Vector3(), t=new THREE.Vector3(), w=new THREE.Vector3(), q=new THREE.Quaternion(), qi=new THREE.Quaternion(), up=new THREE.Vector3(), a=new THREE.Vector3();
const ringPts=(R,h,ax)=>{ const o=[]; for(let i=0;i<10;i++){ const c=Math.cos(i*.62832)*R,s=Math.sin(i*.62832)*R; for(const k of[h/2,-h/2]) o.push(ax==='z'?new THREE.Vector3(c,s,k):new THREE.Vector3(c,k,s)); } return o; };
export const discShape=(R,h)=>({ pts:ringPts(R,h,'z'), I:[R*R/4+h*h/12,R*R/4+h*h/12,R*R/2], flat:'z', h, R });
export const canShape=(R,h)=>({ pts:ringPts(R,h,'y'), I:[R*R/4+h*h/12,R*R/2,R*R/4+h*h/12], h, R:Math.max(R,h*.42) });
export const slabShape=(x,y,z)=>({ pts:[-1,1].flatMap(i=>[-1,1].flatMap(j=>[-1,1].map(k=>new THREE.Vector3(i*x/2,j*y/2,k*z/2)))), I:[(y*y+z*z)/12,(x*x+z*z)/12,(x*x+y*y)/12], flat:'y', h:y, R:Math.max(x,z)*.5 });
export class Body{
  constructor(obj,shape,o={}){ this.o=obj; this.s=shape; this.p=obj.position; this.q=obj.quaternion; this.v=new THREE.Vector3(...(o.v||[0,0,0])); this.w=new THREE.Vector3(...(o.w||[0,0,0])); this.e=o.e??.36; this.mu=o.mu??.45; this.still=0; this.asleep=false; this.age=0; this.hit=o.hit; }
  // inverse inertia (per unit mass) times a world vector
  inv(x){ qi.copy(this.q).invert(); x.applyQuaternion(qi); x.x/=this.s.I[0]; x.y/=this.s.I[1]; x.z/=this.s.I[2]; return x.applyQuaternion(this.q); }
  push(ix,iy,iz){ this.v.x+=ix; this.v.y+=iy; this.v.z+=iz; t.set(ix,iy,iz); w.crossVectors(r,t); this.w.add(this.inv(w)); }
  step(dt){ this.age+=dt; this.v.y-=13*dt; this.p.addScaledVector(this.v,dt); const L=this.w.length(); if(L>30) this.w.multiplyScalar(30/L); if(L>1e-4){ a.copy(this.w).normalize(); q.setFromAxisAngle(a,Math.min(L,30)*dt); this.q.premultiply(q).normalize(); }
    let deep=0, knock=0; for(const k of this.s.pts){ r.copy(k).applyQuaternion(this.q); const y=this.p.y+r.y; if(y>0) continue; deep=Math.max(deep,-y); v.crossVectors(this.w,r).add(this.v); if(v.y<0){ const vn=v.y; t.set(r.z*-1,0,r.x); w.copy(t); this.inv(w); const m=1+(w.z*r.x-w.x*r.z); const j=-(1+(vn<-.7?this.e:0))*vn/m; knock=Math.max(knock,-vn); const vt=Math.hypot(v.x,v.z)||1, f=Math.min(this.mu*j,vt*.42); this.push(-v.x/vt*f,j,-v.z/vt*f); } }
    if(deep) { this.p.y+=deep*.7; const d=Math.exp(-dt*3.2); this.w.multiplyScalar(d); this.v.x*=d; this.v.z*=d; } if(knock>1&&this.hit) this.hit(Math.min(1,knock/6));
    if(deep&&this.v.lengthSq()<.05&&this.w.lengthSq()<.5) this.still+=dt; else this.still=0; }
  settle(){ // after coming to rest, lie perfectly flat instead of hovering on an edge
    if(this.s.flat){ up.set(this.s.flat==='x'?1:0,this.s.flat==='y'?1:0,this.s.flat==='z'?1:0).applyQuaternion(this.q); const s=up.y<0?-1:1; if(Math.abs(up.y)<.999999){ a.set(0,s,0); q.setFromUnitVectors(up,a); this.q.premultiply(q); } this.p.y=this.s.h/2; } this.asleep=true; this.v.set(0,0,0); this.w.set(0,0,0); }
  wake(){ this.asleep=false; this.still=0; this.age=0; }
}
export function stepBodies(list,dt,lim={x:1.65,z0:-1.05,z1:1.95}){ const X1=lim.x1??lim.x, n=clamp(Math.ceil(dt*180),1,9), h=dt/n;
  for(let k=0;k<n;k++){ for(const b of list){ if(b.asleep) continue; b.step(h); if(b.p.x>X1||b.p.x<-lim.x){ b.p.x=clamp(b.p.x,-lim.x,X1); b.v.x*=-.4; } if(b.p.z<lim.z0){ b.p.z=lim.z0; b.v.z*=-.4; } if(b.p.z>lim.z1){ b.p.z=lim.z1; b.v.z*=-.4; }
      if(b.s.flat&&b.age>1.1&&b.p.y<b.s.R*1.3){ up.set(0,b.s.flat==='y'?1:0,b.s.flat==='z'?1:0).applyQuaternion(b.q); const s=up.y<0?-1:1; a.set(0,s,0); w.crossVectors(up,a); if(w.lengthSq()<1e-4&&Math.abs(up.y)<.5) w.set(1,0,0); b.w.addScaledVector(w,h*26); }
      if(b.still>.16||b.age>3.4) b.settle(); }
    for(let i=0;i<list.length;i++) for(let j=i+1;j<list.length;j++){ const A=list[i],B=list[j]; if(A.asleep&&B.asleep) continue; const dx=B.p.x-A.p.x,dz=B.p.z-A.p.z,dy=B.p.y-A.p.y,R=(A.s.R+B.s.R)*.92; if(Math.abs(dy)>.45) continue; const d=Math.hypot(dx,dz)||.01; if(d>=R) continue; const nx=dx/d,nz=dz/d,g=(R-d); for(const [b,s] of[[A,-1],[B,1]]){ if(b.asleep){ if(g<.03) continue; b.wake(); } b.p.x+=nx*g*.14*s; b.p.z+=nz*g*.14*s; b.v.x+=nx*g*3*s; b.v.z+=nz*g*3*s; } } } }
