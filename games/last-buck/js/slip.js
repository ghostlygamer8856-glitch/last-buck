// The payout slip: a strip of paper clipped to the side of the machine that lists what the ticket pays.
import { THREE,box,cyl,grp,rot,cv,tex,mat,surfMat } from './gfx.js';
import { $s } from './state.js';
import { icon } from './icons.js';
import { luxText } from './lux.js';
const CW=264, CH=720, SW=.94, SH=SW*CH/CW, FN='Bungee, Impact, sans-serif', FB='"Barlow Semi Condensed", sans-serif';
export function makeSlip(){ const g=grp(), c=cv(CW,CH), t=tex(c), st=surfMat('steel',[1,.2],{roughness:.55,metalness:.55,envMapIntensity:.75},'#4a4d50'), bolt=mat('#8f8b82',{metalness:.95,roughness:.38}), yel=mat('#d9a01c',{roughness:.5,metalness:.25});
  // a steel arm off the frame, a spring clip, and the paper hanging from it with a slight curl
  g.add(box(1.02,.07,.06,st,-.08,SH/2+.07,-.03,.012),box(.12,.2,.05,st,-.56,SH/2+.07,-.01,.01),rot(cyl(.028,.028,.03,bolt,-.56,SH/2+.12,.03,6),1.5708),rot(cyl(.028,.028,.03,bolt,-.56,SH/2+.02,.03,6),1.5708),box(.34,.13,.09,yel,0,SH/2+.02,.02,.014),rot(cyl(.03,.03,.36,bolt,0,SH/2+.09,.03,10),0,0,1.5708));
  const ge=new THREE.PlaneGeometry(SW,SH,1,16), p=ge.attributes.position; for(let i=0;i<p.count;i++){ const k=.5-p.getY(i)/SH; p.setZ(i,k*k*.16+Math.sin(k*5)*.008); } ge.computeVertexNormals(); ge.translate(0,-SH/2,0);
  const paper=new THREE.Mesh(ge,new THREE.MeshStandardMaterial({map:t,side:2,roughness:.9,envMapIntensity:.35,emissive:'#fff',emissiveMap:t,emissiveIntensity:.18})), hang=grp(paper); hang.position.set(0,SH/2,.02); g.add(hang); g.traverse(o=>{ if(o.isMesh) o.castShadow=true; }); let key='', kick=0;
  return { g, paper, half:SW/2, nudge(){ kick=1; },
    show(o){ const k=JSON.stringify(o); if(k===key) return; key=k; const x=c.getContext('2d'); x.clearRect(0,0,CW,CH); x.fillStyle='#fbf5e4'; x.beginPath(); x.moveTo(0,0); x.lineTo(CW,0); x.lineTo(CW,CH-12); for(let i=11;i>=0;i--){ x.lineTo((i+.5)*22,CH); x.lineTo(i*22,CH-12); } x.fill();
      const txt=(s,y,q,col,f=FN,w=CW-26,wt='')=>{ x.font=`${wt}${q}px ${f}`; while(x.measureText(s).width>w&&q>12){ q--; x.font=`${wt}${q}px ${f}`; } x.fillStyle=col; x.fillText(s,CW/2,y); }; x.textAlign='center'; x.textBaseline='middle';
      x.fillStyle='#1a1220'; x.fillRect(0,0,CW,92); txt('PAYS',38,50,'#ffd21f'); txt('Level '+(o.lv+1),75,27,'#fff',FB,CW-26,'700 ');
      // one line per prize: the symbol on the left, what it pays on the right
      const n=o.rows.length, rh=Math.min(74,(CH-92-112)/n), y0=98, list=o.rows.filter(r=>!r.dia), same=list.every(r=>r.n===list[0].n); o.rows.forEach((r,i)=>{ const y=y0+i*rh, my=y+rh/2+1; const metalRow=r.dia||r.lux&&!r.on; if(metalRow){ x.fillStyle='#1d0b34'; x.fillRect(6,y+2,CW-12,rh-4); } else if(r.on){ x.fillStyle=r.bad?'#ffb3ab':'#ffd21f'; x.fillRect(6,y+2,CW-12,rh-4); } else if(i%2){ x.fillStyle='rgba(26,18,32,.06)'; x.fillRect(6,y+2,CW-12,rh-4); }
        const ink=r.bad||r.top?'#c8102e':'#1a1220', q=Math.min(58,rh*.86), num=r.ic&&r.n&&!same; let lx=12; x.textAlign='left'; if(num){ x.font=`${Math.min(38,rh*.6)}px ${FN}`; x.fillStyle=metalRow?'#fff':'#1a1220'; x.fillText(r.n,lx,my); lx+=x.measureText(r.n).width+3; } if(r.ic){ icon(x,r.ic,lx+q/2,my,q); lx+=q; } else if(r.t){ let f=Math.min(34,rh*.55); x.font=`${f}px ${FN}`; while(x.measureText(r.t).width>88){ f--; x.font=`${f}px ${FN}`; } x.fillStyle=metalRow?'#ffd21f':'#6a5f6e'; x.fillText(r.t,lx,my+1); lx+=x.measureText(r.t).width; }
        const s=(r.bad?'−':'')+$s(Math.abs(r.v)); let f=Math.min(48,rh*.7); x.font=`${f}px ${FN}`; while(x.measureText(s).width>CW-14-lx-8&&f>14){ f--; x.font=`${f}px ${FN}`; } x.textAlign='right'; x.fillStyle=ink; if(r.dia) luxText(x,s,CW-13,my+1,'dia',f); else if(metalRow) luxText(x,s,CW-13,my+1,r.lux,f); else x.fillText(s,CW-13,my+1); }); x.textAlign='center';
      // XP toward the next level
      const fy=CH-104; x.fillStyle='#1a1220'; x.beginPath(); x.roundRect(12,fy+36,CW-24,40,12); x.fill(); const k0=o.max?1:o.xp[0]/o.xp[1]; if(k0>0){ x.save(); x.beginPath(); x.roundRect(17,fy+41,CW-34,30,8); x.clip(); x.fillStyle=o.max?'#ffd21f':'#19b566'; x.fillRect(17,fy+41,(CW-34)*k0,30); x.restore(); } txt(o.max?'MAX LEVEL':'XP '+o.xp[0]+' / '+o.xp[1],fy+18,28,'#1a1220',FB,CW-30,'800 '); t.needsUpdate=true; },
    step(dt,t){ kick*=Math.exp(-dt*3); hang.rotation.x=Math.sin(t*1.1)*.012-kick*.3*Math.sin(t*14); hang.rotation.z=Math.sin(t*.8+1)*.008+kick*.05*Math.sin(t*11); } }; }
