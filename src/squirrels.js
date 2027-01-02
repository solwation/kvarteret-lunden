// Public #237: local ambient animals only, selected original 578ecc09 model/poses and adapted brain.
// Public #325 (original #2128 e5784ceb): the tail's S-wave and hop/leap balance, the jerky scan, sitting up to nibble and the nose-down
// bury/dig scrabble; the month from registerSeasonal tilts the brain's ground pauses. Passive scenery: no sound, names, objects or interaction.
// Public #397 (original #3553): Realism Foundry 3D's squirrel on its joints: the clips first, then the life offsets on top (never on top of last frame's).
import * as THREE from 'three';
import {SQUIRRELS as C,SQUIRREL_LIFE as SL,SQUIRREL_CLIMB as SCL} from './config.js';
import {registerSeasonal} from './seasons.js';
import {SquirrelBrain,winterMonth} from './squirrelbrain.js';
import {squirrelClips,squirrelFigure,squirrelGeometry,winterCoat} from './squirrelmodel.js';
import {tailWave,scanHead,eatPaws,TAIL_JOINTS} from './squirrellife.js';
import {siteWind,siteWindOffset} from './sitewind.js';
import {squirrelTrees,squirrelLand} from './squirrelhabitat.js';
// Public #328 (original #2132 8a89f610): the brains climb the trees' drawn trunks and limbs (squirrelclimb.js); upright on a stem it does
// not hop, the haunch offset follows the pitch so the body stays pressed to the bark, and out on a limb it rides the crown's wind sway.
/** Upright on a trunk (climbing up, head first down, or a limb run's stretch round the stem). */
const isClimbing=b=>(b.state==='up'||b.state==='down'||b.state==='limb')&&Math.abs(b.pitch)>.9;
const HAUNCH=.065; // m behind the body centre: where it sits
const TAIL_BONES=['Tail_0','Tail_1','Tail_2','Tail_3','Tail_4','Tail_5','Tail_Tip'].map(n=>'Joint_'+n),LIFE_BONES=[...TAIL_BONES,'Joint_Head','Joint_Forearm_L','Joint_Forearm_R','Joint_Paw_L','Joint_Paw_R'];
const Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),V2=new THREE.Vector3(),turn=(bone,x,y=0)=>bone.quaternion.multiply(Q.setFromEuler(E.set(x,y,0)));
export class Squirrels {
 constructor({scene,camera,feet,crowns,southFeet,ground,forms=[],rnd=Math.random}){
  Object.assign(this,{camera,rnd,time:0,month:new Date().getMonth()+1});this.winter=winterMonth(this.month);
  this.trees=squirrelTrees(feet,crowns,southFeet,ground,forms);const taken=new Set(),morsel=[new THREE.SphereGeometry(SL.morsel.r,7,5),new THREE.MeshStandardMaterial({color:SL.morsel.color,roughness:.9})];
  const env={trees:this.trees,ground,walkable:(x,z)=>squirrelLand(ground,x,z),rnd,player:camera.position,month:()=>this.month};
  this.animals=C.animals.flatMap((spec,i)=>{
   const [x,z]=C.starts[i],g=i===C.animals.length-1?'south':'river',pool=this.trees.map((t,j)=>({j,d:Math.hypot(t.x-x,t.z-z)})).filter(q=>this.trees[q.j].g===g).sort((a,b)=>a.d-b.d),start=pool.find(q=>!taken.has(q.j))?.j??pool[0]?.j;
   if(start===undefined)return[];taken.add(start);const brain=new SquirrelBrain(spec,env,start),group=new THREE.Group(),{root,mesh:body,bones}=squirrelFigure(spec);
   root.scale.setScalar(spec.scale);root.position.z=HAUNCH*spec.scale;body.name=`ambient-squirrel-${i}`;body.raycast=()=>{};body.userData.noDetail=true;body.castShadow=false;
   const food=new THREE.Mesh(...morsel);food.name='squirrel-morsel';food.scale.setScalar(spec.scale);food.visible=false;food.raycast=()=>{};food.userData.noDetail=true;
   group.add(root,food);group.rotation.order='YXZ';group.visible=false;scene.add(group);
   const mixer=new THREE.AnimationMixer(root),actions=Object.fromEntries(squirrelClips().map(clip=>[clip.name,mixer.clipAction(clip)]));actions.idle.play();
   return[{brain,body,group,bones,food,mixer,actions,active:actions.idle,rest:LIFE_BONES.map(n=>[bones[n],bones[n].quaternion.clone()]),flickT:9,flickAt:2+i,spec,seed:i*7919+13,tail:[],stateT:0,scanN:0,lastState:''}];
  });
  registerSeasonal(month=>{this.month=month;this.winter=winterMonth(month);if(this.winter)this.hide();}); // (#325: the month also tilts the ground pauses)
 }
 hide(){this.animals.forEach(a=>a.group.visible=false);}
 update(dt,hidden=false){
  if(this.winter||hidden){this.hide();return;}this.time+=Number.isFinite(dt)?Math.max(0,dt):0;
  for(const a of this.animals){const b=a.brain,d=Math.hypot(this.camera.position.x-b.x,this.camera.position.z-b.z);a.group.visible=d<C.drawDist;
   if(d<C.simDist)b.update(dt);if(!a.group.visible)continue;
   const geo=squirrelGeometry(a.spec,d>=C.look.near,winterCoat(this.month));if(a.body.geometry!==geo)a.body.geometry=geo;const run=b.run,hopPhase=this.time*14+a.spec.scale*9,hop=run&&!isClimbing(b)&&b.state!=='leap'?Math.abs(Math.sin(hopPhase))*.035:0;
   const yaw=b.yaw+(b.state==='perch'?Math.sin(this.time*.9+a.spec.scale*7)*.5:0),back=HAUNCH*a.spec.scale;
   const cp=Math.cos(b.pitch),sp=Math.sin(b.pitch); // (#328: the haunch sits `back` behind the brain's point along the body, upright too)
   a.group.position.set(b.x-Math.sin(yaw)*cp*back,b.y-sp*back+hop*a.spec.scale,b.z-Math.cos(yaw)*cp*back);
   if(b.swayK>0&&b.swayAt){const w=siteWindOffset(siteWind,b.swayAt,SCL.sway*b.swayK);a.group.position.x+=w.x;a.group.position.z+=w.z;} // (#328: out on a limb)
   a.group.rotation.set(-(b.pitch+b.rise*1.05),yaw,0,'YXZ');
   this.poseLife(a,b,Number.isFinite(dt)?Math.max(0,dt):0,hopPhase);
  }
 }
 /** #397: the clip for what it does, then #325's (original #2128) tail wave, scan head and eating paws on the joints (all derived from the brain's state/run/rise/pitch). */
 poseLife(a,b,dt,hopPhase){
  if(b.state!==a.lastState){a.lastState=b.state;a.stateT=0;a.scanN++;}else a.stateT+=dt;
  const climbing=isClimbing(b),eating=b.state==='eat',still=!b.run&&!climbing&&!['leap','eat','bury','dig'].includes(b.state);
  if(still&&(a.flickAt-=dt)<=0){a.flickAt=2+a.scanN%5;a.flickT=0;}a.flickT+=dt;
  for(const[bone,q]of a.rest)bone.quaternion.copy(q);
  a.mixer.update(dt);
  const next=a.actions[eating?'eat':climbing?'climb':b.run?'run':a.flickT<.6?'flick':'idle'];
  if(a.active!==next){a.active.crossFadeTo(next,.15,true);next.play();a.active=next;}
  next.timeScale=next===a.actions.run?Math.max(.6,Number(b.run)*(a.spec.speed??1)):1;
  const head=a.bones.Joint_Head;
  if(b.state==='scan'||b.state==='search'){const h=scanHead(a.stateT,a.seed+a.scanN);turn(head,h.pitch,h.yaw);}
  const leap=b.state==='leap'?Math.max(0,Math.min(1,.5-b.pitch/.9)):null,across=-Math.sin(b.yaw)*siteWind.dir.y+Math.cos(b.yaw)*siteWind.dir.x;
  tailWave(a.tail,{t:this.time,phase:a.seed%6.283,run:climbing||b.state==='leap'?0:b.run,hop:hopPhase*2,leap,rise:b.rise,wind:across*siteWind.power});
  for(let j=0;j<TAIL_JOINTS;j++)turn(a.bones[TAIL_BONES[j]],a.tail[j].x,a.tail[j].y);
  a.food.visible=eating;if(!eating)return;
  const e=eatPaws(this.time,a.seed);turn(head,e.head);
  for(const k of['L','R']){turn(a.bones['Joint_Forearm_'+k],e.fore);turn(a.bones['Joint_Paw_'+k],e.paw);}
  a.group.updateMatrixWorld(true);a.bones.Joint_Paw_L.getWorldPosition(V);a.bones.Joint_Paw_R.getWorldPosition(V2);a.group.worldToLocal(V.add(V2).multiplyScalar(.5));
  a.food.position.set(V.x,V.y+SL.morsel.at[0]*a.spec.scale,V.z+SL.morsel.at[1]*a.spec.scale); // (between the paws)
 }
}
