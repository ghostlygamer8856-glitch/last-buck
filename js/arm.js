// The Sorting Arm: a jointed robot arm that empties Mini Chomper's tray. A turning base, a shoulder, an upper arm, an elbow, a forearm, a wrist
// and a three fingered hand. It is told where its fingertips should go, and works out the angle of every joint itself, the way a real one does.
import { THREE,V,box,cyl,sph,grp,rot,mat,lerp,clamp,mesh } from './gfx.js';
import { skinMat,plain,badge } from './skins.js';
export const ARM=V(1.72,0,1.95), SOLD=V(1.17,0,1.9), SCRAP=V(2.28,0,1.96), BIN_H=.32;
const L1=.54, L2=.47, HAND=.2, SH=.3; // upper arm, forearm, wrist to fingertips, height of the shoulder
const TAU=Math.PI*2, wrap=a=>((a%TAU)+TAU)%TAU, jerk=k=>k*k*k*(k*(k*6-15)+10); // starts and stops softly, like a servo
// joint angles that put the fingertips at p with the hand at angle a, measured from straight up. The elbow always bends upward
export function solve(p,a){ const x=p.x-ARM.x, z=p.z-ARM.z, r=Math.hypot(x,z)-Math.sin(a)*HAND, h=p.y-SH-Math.cos(a)*HAND, D=clamp(Math.hypot(r,h),.12,L1+L2-.004), up=Math.atan2(r,h), s=up-Math.acos(clamp((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)), e=Math.PI-Math.acos(clamp((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1)); return [wrap(Math.atan2(x,z)),s,e,a-s-e]; }
export const REST=solve(V(1.86,.5,1.52),2.75);
export function makeArm(skin){ const g=grp(), body=new THREE.MeshPhysicalMaterial({color:'#ff8a14',roughness:.38,metalness:.1,clearcoat:.7,clearcoatRoughness:.25}), cast=skinMat(skin,'cast',[.3,.5]), haz=skinMat(skin,'strip',[.7,.1]), bolt=plain(skin,'bolt'), yel=mat('#3b4048',{roughness:.35,metalness:.8}), dk=mat('#16150f',{roughness:.65,metalness:.4}), rod=mat('#d9dde2',{roughness:.14,metalness:1}), rub=mat('#22201e',{roughness:.95});
  const barrel=(r,w,m=cast)=>rot(cyl(r,r,w,m,0,0,0,22),0,0,1.5708), pin=(r,w)=>rot(cyl(r,r,w,bolt,0,0,0,6),0,0,1.5708);
  // bolted down plate and the turntable
  const foot=grp(box(.44,.045,.44,cast,0,.022,0,.012),cyl(.19,.205,.05,dk,0,.068,0,30),cyl(.172,.172,.022,yel,0,.1,0,30)); for(const x of[-1,1]) for(const z of[-1,1]) foot.add(cyl(.02,.02,.02,bolt,x*.18,.055,z*.18,6));
  const base=grp(cyl(.158,.168,.07,body,0,.145,0,28)); for(const x of[-1,1]) base.add(box(.045,.21,.2,body,x*.105,.265,0,.012),(o=>{ o.position.set(x*.165,SH,0); return o; })(barrel(.075,.075,dk)),(o=>{ o.position.set(x*.21,SH,0); return o; })(pin(.03,.03))); base.add(box(.13,.12,.1,dk,0,.225,-.14,.012),box(.15,.02,.105,haz,0,.29,-.14,.004)); // motor pack
  // upper arm: two plates with a piston between them
  const a1=grp(barrel(.082,.155,cast)); a1.position.y=SH; for(const x of[-1,1]){ a1.add(box(.034,L1-.02,.105,body,x*.062,L1/2,0,.012)); for(const y of[.17,.29,.41]) a1.add((o=>{ o.position.set(x*.081,y,0); return o; })(rot(cyl(.026,.026,.008,dk,0,0,0,16),0,0,1.5708))); } a1.add(box(.09,.05,.07,haz,0,L1*.5,.01,.006));
  const tube=cyl(.03,.03,.25,dk,0,0,0,14), pist=cyl(.015,.015,.26,rod,0,0,0,12); a1.add(tube,pist);
  // elbow and forearm, with the cables that run down its back
  const a2=grp(barrel(.074,.19,yel),pin(.034,.215)); a2.position.y=L1; const fore=mesh(new THREE.CylinderGeometry(.042,.064,L2-.09,4),body,0,L2/2+.01,0); fore.rotation.y=.785; a2.add(fore,box(.08,.1,.1,cast,0,.09,-.035,.014),box(.074,.022,.09,haz,0,.27,0,.004)); for(const x of[-.018,.018]){ const c=new THREE.CatmullRomCurve3([V(x,-.1,-.075),V(x*1.3,.03,-.115),V(x,.2,-.068),V(x,.36,-.05),V(x*.6,L2-.01,-.05)]); a2.add(mesh(new THREE.TubeGeometry(c,18,.009,6),x<0?rub:mat('#b3261a',{roughness:.7}))); }
  // wrist and hand
  const a3=grp(barrel(.046,.11,cast),pin(.02,.13)); a3.position.y=L2; const palm=grp(cyl(.03,.036,.045,dk,0,.045,0,18),cyl(.058,.05,.03,yel,0,.078,0,20),cyl(.05,.058,.02,dk,0,.1,0,20)); a3.add(palm); const fing=[]; for(let i=0;i<3;i++){ const turn=grp(), k=grp(), t=grp(); turn.rotation.y=i*TAU/3+Math.PI/2; k.position.set(0,.1,.042); k.add(rot(cyl(.012,.012,.034,bolt,0,0,0,10),0,0,1.5708),box(.022,.06,.018,body,0,.03,0,.005)); t.position.y=.06; t.add(rot(cyl(.01,.01,.028,bolt,0,0,0,10),0,0,1.5708),box(.019,.045,.015,cast,0,.022,0,.004),box(.021,.02,.02,rub,0,.045,-.002,.005)); k.add(t); turn.add(k); palm.add(turn); fing.push([k,t]); }
  const eyeM=new THREE.MeshBasicMaterial({color:'#5fe06a',toneMapped:false}); a3.add(sph(.013,eyeM,0,.03,.052,10));
  a2.add(a3); a1.add(a2); base.add(a1); const all=grp(foot,base); all.position.copy(ARM); g.add(all);
  // where the cards end up
  const till=grp(box(.5,BIN_H-.03,.26,mat('#1f7a48',{roughness:.45,metalness:.35}),0,(BIN_H-.03)/2,0,.02),box(.52,.035,.28,cast,0,BIN_H-.016,0,.01),box(.42,.012,.035,dk,0,BIN_H+.001,0)); till.position.copy(SOLD); const sg=badge(skin,.36,.09,'SOLD'); sg.position.set(0,.16,.134); till.add(sg);
  const bin=grp(box(.5,BIN_H-.05,.26,mat('#7d2320',{roughness:.55,metalness:.3}),0,(BIN_H-.05)/2,0,.02),box(.52,.04,.06,haz,0,BIN_H-.03,.115,.006),box(.52,.04,.06,haz,0,BIN_H-.03,-.115,.006)); bin.position.copy(SCRAP); const rs=[-1,1].map(s=>{ const r=grp(barrel(.036,.44,bolt)); for(let i=0;i<8;i++){ const q=box(.024,.022,.096,dk,(i-3.5)*.055,0,0); q.rotation.x=i*.8; r.add(q); } r.position.set(0,BIN_H-.035,s*.04); bin.add(r); return r; }); const sb=badge(skin,.36,.09,'SCRAP'); sb.position.set(0,.15,.134); bin.add(sb); g.add(till,bin);
  g.traverse(o=>{ if(o.isMesh){ o.castShadow=!o.material.isMeshBasicMaterial; o.receiveShadow=true; } });
  let q=REST.slice(), from=q, to=q, t=1, d=1, grip=.5, gripTo=.5, chew=0, still=0, look=0; const A=V(0,0,0), B=V(0,0,0), tip=new THREE.Object3D(); tip.position.y=HAND-.012; a3.add(tip); const YUP=V(0,1,0);
  const pose=()=>{ base.rotation.y=q[0]; a1.rotation.x=q[1]; a2.rotation.x=q[2]; a3.rotation.x=q[3]; fing.forEach(([k,n])=>{ k.rotation.x=lerp(-.02,.62,grip); n.rotation.x=lerp(-.42,-.5,grip); });
    // the piston spans from the shoulder plate to just past the elbow, so it really does stretch as the elbow opens
    const c=Math.cos(q[2]), s=Math.sin(q[2]); A.set(0,.1,-.062); B.set(0,L1+c*.06+s*.07,s*.06-c*.07); const dir=B.clone().sub(A), l=dir.length(); dir.normalize(); tube.quaternion.setFromUnitVectors(YUP,dir); pist.quaternion.copy(tube.quaternion); tube.position.copy(A).addScaledVector(dir,.125); pist.position.copy(B).addScaledVector(dir,-.13); };
  pose();
  return { g, get still(){ return t>=1; }, tip:o=>tip.getWorldPosition(o),
    go(target,secs,g1=gripTo){ from=q.slice(); to=target.slice(); d=Math.max(.05,secs); t=0; gripTo=g1; still=0; }, grip(v){ gripTo=v; }, grind(s){ chew=s; }, snap(){ q=REST.slice(); from=to=q; t=1; grip=gripTo=.5; pose(); g.updateMatrixWorld(true); },
    step(dt,time,o){ g.visible=o.show; if(!o.show) return; const was=t; t=Math.min(1,t+dt/d); if(was<1){ const k=jerk(t); q=to.map((v,i)=>lerp(from[i],v,k)); } still+=t>=1?dt:0;
      const live=q.slice(); if(o.idle&&t>=1){ const w=Math.min(1,still*.7); look=lerp(look,o.watch?.16:Math.sin(time*.45)*.22,1-Math.exp(-dt*2)); live[0]+=look*w; live[1]+=Math.sin(time*1.25)*.018*w; live[3]+=Math.sin(time*1.25+.8)*.05*w; } else if(t>=1&&still<.3) live[2]+=Math.sin(still*46)*.012*Math.exp(-still*14); // a little shudder when it stops
      grip=lerp(grip,gripTo,1-Math.exp(-dt*18)); const keep=q; q=live; pose(); q=keep; if(o.idle&&t>=1) from=live; eyeM.color.set(o.off?'#6d675c':o.idle?'#5fe06a':'#ffb02e'); if(chew>0){ chew-=dt; rs[0].rotation.x+=dt*19; rs[1].rotation.x-=dt*19; bin.position.x=SCRAP.x+Math.sin(time*70)*.006; } g.updateMatrixWorld(true); } }; }
