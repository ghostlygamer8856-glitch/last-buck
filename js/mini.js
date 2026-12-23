// Mini Chomper: a compact version of the machine that parks beside it. Tickets drop into its jaws, get chewed clean inside, and roll out onto a tray.
import { THREE,V,box,cyl,sph,grp,rot,mat,cv,tex,lerp,clamp,rnd,mesh } from './gfx.js';
import { skinMat,plain,badge } from './skins.js';
export const MINI=V(2.1,0,.36), CARD=.275; // where it stands, and how big its tickets are next to yours
const LEAN=.8, SLOT=V(0,.78,.27), DOWN=V(0,-Math.cos(LEAN),Math.sin(LEAN)), OUT=V(0,Math.sin(LEAN),Math.cos(LEAN)); export const MOUTH=1.3;
// a card on the tray: s is how far it has slid out of the slot, h how high it lies in the pile
export function onTray(m,s,h=0,dx=0,tw=0){ m.position.copy(SLOT).addScaledVector(DOWN,s).addScaledVector(OUT,.03+h); m.position.x+=dx; m.rotation.set(-LEAN,0,tw); }
export const slotCut=()=>new THREE.Plane().setFromNormalAndCoplanarPoint(DOWN,SLOT.clone().add(MINI));
export const mouthCut=()=>new THREE.Plane(V(0,1,0),-(MOUTH-.03));
export function makeMini(skin){ const g=grp(), body=skinMat(skin,'body',[.8,1]), cast=skinMat(skin,'cast',[.2,.9]), bar=skinMat(skin,'bar',[.8,.2]), dk=mat('#141312',{roughness:.7,metalness:.3}), haz=skinMat(skin,'strip',[1,.1]), bolt=plain(skin,'bolt'), yel=plain(skin,'clip'), plate=skinMat(skin,'plate',[.8,1]);
  const shell=grp(); g.add(shell); const add=(...o)=>shell.add(...o), hex=(x,y,z,q=.02)=>rot(cyl(q,q,.018,bolt,x,y,z,6),1.5708,rnd(1),0);
  add(box(.66,1.1,.2,body,0,.58,-.13,.02),box(.66,.34,.44,body,0,1.0,.02,.025),box(.66,.5,.3,body,0,.27,0,.02),box(.6,.14,.3,dk,0,.77,.1)); for(const x of[-1,1]){ add(box(.075,1.2,.52,cast,x*.352,.62,-.01,.02),box(.09,.05,.62,cast,x*.352,.035,.02,.012)); for(const y of[.2,.62,1.1]) for(const z of[-.17,.16]) add(rot(cyl(.02,.02,.018,bolt,x*.395,y,z,6),0,0,1.5708)); }
  add(box(.6,.045,.03,haz,0,.86,.245,.004),box(.6,.035,.03,haz,0,1.18,.245,.004)); const nm=badge(skin,.5,.085,'MINI'); nm.position.set(0,1.125,.25); add(nm);
  // the readout
  const c=cv(300,96), t=tex(c), scr=mesh(new THREE.PlaneGeometry(.5,.16),new THREE.MeshBasicMaterial({map:t,toneMapped:false}),0,.99,.257,false); add(box(.55,.2,.03,cast,0,.99,.236,.01),scr);
  // the slot the cards come out of, with a brush roller that rubs off the last of the foil
  const brush=grp(rot(cyl(.045,.045,.56,mat('#c9a46a',{roughness:1}),0,0,0,14),0,0,1.5708)); for(let i=0;i<9;i++){ const a=i*.7; brush.add(box(.56,.012,.012,mat('#8a6a3a'),0,Math.cos(a)*.047,Math.sin(a)*.047)); } brush.position.set(0,.815,.235); add(brush);
  // jaws on top: two rows of teeth that open for a ticket and grind it up
  const jaw=s=>{ const j=grp(box(.62,.06,.13,bar,0,.015,s*.065,.012),box(.6,.02,.02,haz,0,.05,s*.12,.003)); for(let i=0;i<9;i++){ const q=mesh(new THREE.ConeGeometry(.03,.085,4),bolt,(i-4+(s>0?.25:-.25))*.066,.045,s*.015); q.rotation.set(-s*.35,.785,0); j.add(q); } j.position.set(0,1.235,s*.012); add(j); return j; }; const j1=jaw(1), j2=jaw(-1); add(rot(cyl(.03,.03,.66,bolt,0,1.235,.15,10),0,0,1.5708),rot(cyl(.03,.03,.66,bolt,0,1.235,-.15,10),0,0,1.5708));
  // the tray
  const tray=grp(box(.72,1.0,.025,plate,0,-.5,-.02,.006),box(.72,.05,.09,haz,0,-1.005,.02,.006)); for(const x of[-1,1]) tray.add(box(.028,1.02,.085,cast,x*.367,-.5,.012,.008)); tray.position.copy(SLOT); tray.rotation.x=-LEAN; g.add(tray,box(.5,.06,.05,cast,0,.05,.93,.01)); for(const x of[-.28,.28]) g.add(rot(cyl(.018,.018,.42,bolt,x,.2,.62,8),.35));
  const lm=new THREE.MeshBasicMaterial({color:'#ffb02e',toneMapped:false}), lamp=grp(cyl(.036,.042,.03,cast,0,0,0,14),sph(.032,lm,0,.032,0,14)); lamp.position.set(.3,1.2,-.19); add(lamp); g.traverse(o=>{ if(o.isMesh){ o.castShadow=!o.material.isMeshBasicMaterial; o.receiveShadow=true; } }); g.position.copy(MINI); let key='', open=0;
  return { g, step(dt,time,o){ g.visible=o.level>0; if(!g.visible) return; const chew=o.phase==='chew', wide=o.phase==='in'; open=lerp(open,wide?1:chew?.28+.28*Math.sin(time*22):0,1-Math.exp(-dt*(chew?40:14))); j1.rotation.x=open*.95; j2.rotation.x=-open*.95; if(chew||o.phase==='out') brush.rotation.x-=dt*16; const sh=chew?1:0; shell.position.set(Math.sin(time*47)*.007*sh,Math.abs(Math.sin(time*22))*.012*sh,0); shell.rotation.z=Math.sin(time*31)*.007*sh; tray.position.x=0; lm.color.set(o.full?(Math.sin(time*7)>0?'#ff3a22':'#4a1a12'):o.wins?'#5fe06a':'#ffb02e');
      const k=[o.a,o.b,o.col,Math.round(o.k*24)].join('|'); if(k!==key){ key=k; const x=c.getContext('2d'); x.fillStyle='#0e0a04'; x.fillRect(0,0,300,96); x.fillStyle=o.col; x.textBaseline='middle'; x.textAlign='left'; x.font='40px Bungee,Impact'; x.fillText(o.a,12,35,190); x.textAlign='right'; x.fillText(o.b,290,35,96); x.globalAlpha=.28; x.fillRect(12,68,276,14); x.globalAlpha=1; x.fillRect(12,68,276*clamp(o.k,0,1),14); t.needsUpdate=true; } } }; }
