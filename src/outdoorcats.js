// Neutral adaptation of outdoorcats.js/createCatPuppet at original 578ecc09b02c7355e299fc58d0e0127b622ee85a.
// Exploration and internal contact selectively adapted from 131b5d9d9c11a5853320d7b36b4bf61409367f39.
// #399 (original #3552): the cats are Realism Foundry 3D's (catfigure.js); a lighter body beyond `near`, each made when somebody comes near.
// Four exploring plus eight looping (#260) local-clock scenery animals. No targets, storage, audio, feeding or near-cat promotion.
import * as THREE from 'three';
import { OUTDOOR_CATS as C, SEASON, CAT_LIFE as LF, CAT_MODEL } from './config.js';
import {moodOf,seedOf,sitChoice,stretchPose} from './catlife.js';
import { CatPuppet } from './catpuppet.js';
import { OutdoorCatBrain } from './outdoorcatbrain.js';
import {hash01} from './outdoorcatroute.js';
import {CatNuzzle} from './catnuzzle.js';
import {Hearts} from './ambienthearts.js';
import {createCatClear} from './cathabitat.js';
import {noseShape,rubHeads,joinNoses,alignClimb} from './catcontact.js';
import { registerSeasonal } from './seasons.js';

/** Visual pose only: a deterministic absolute-clock walk, wash, look or sleep; #322 (original #2125): idle sitting chooses grooming
 * (face or flank), the tail round the paws or looking about on the same clock, a sleeping cat curls up, the last seconds of a long
 * ground rest are a stretch, the tail trails turns and flicks by mood, the ears twitch. `moved`: m since the last frame; `dt` 0 takes the pose at once. */
function pose(p,s,t,dt=0,moved=0,pair=null,c=null){
 const nuzzle=s.activity==='nuzzle',stretch=!s.walking&&!s.elevated&&!nuzzle&&s.restLeft>0&&s.restLeft<=LF.stretch.secs&&s.restDone>=LF.stretch.after;
 p.atEase();p.mood=moodOf(s.activity);p.lifeT=t;p.yawNow=s.yaw??0;p.act.climb=s.climbing?s.contactBlend??1:0;
 p.wantStand=s.walking||stretch||nuzzle?1:0;if(s.walking){if(p.stand>.5||!dt)p.stride(moved);p.head.rotation.x=s.climbing?-.1:.12;p.tailGroup.rotation.y=.3*Math.sin(t*4.5);}
 else if(stretch)p.bow=stretchPose(1-s.restLeft/LF.stretch.secs); // the rest is ending: up, a long stretch, then off it walks
 else if(s.activity==='wash')p.groom(t);
 else if(s.activity==='sleep')p.shut=p.asleep=true; // curled up, eyes shut
 else{
  const choice=nuzzle?'look':sitChoice(p.lifeSeed,t);
  if(choice==='groom')p.groom(t);
  else if(choice==='wrap')p.sitLook(t,true);
  else{if(!nuzzle)p.head.rotation.y=.45*Math.sin(t*.6);p.tailGroup.rotation.y=.08*Math.sin(t*2.3);}
 }
 if(pair)rubHeads(c,pair);
 p.pose(dt);
}
export class OutdoorCats{
 constructor({scene,camera,ground,barriers=[],trunks=[],lowMemory=false,now=()=>Date.now()/1000}){
  Object.assign(this,{scene,camera,ground,now,drawDist:lowMemory?C.drawDistPhone:C.drawDist,winter:false,lastTime:now(),hidden:false});
  this.cats=[...C.cats,...C.loops].map((spec,id)=>{const brain=new OutdoorCatBrain(spec,id,()=>this.now()),p=new CatPuppet(spec.fur,seedOf(`public-cat-${id}`)),group=new THREE.Group();
   group.name=`ambient-cat-${id}`;group.visible=false;group.rotation.order='YXZ';group.add(p.object);scene.add(group);
   const c=Object.assign(brain,{brain,p,group,nuzzleShape:null,state:null,shown:null});
   p.figure.onReady=model=>{c.nuzzleShape??=noseShape(p,model);}; // (the same nose in both details)
   return c;});
  this.clear=createCatClear(ground,barriers,trunks);
  this.nuzzle=new CatNuzzle({config:C.nuzzle,now:()=>this.now(),ground,clear:(c,ax,az,bx,bz)=>this.clear(ax,az,bx,bz),available:(c,paired)=>!!c.nuzzleShape&&!this.hidden&&!this.winter&&(paired?c.st==='social':c.st==='route'&&!c.at.walking&&!c.at.elevated&&c.at.activity!=='sleep'&&c.at.restLeft>C.nuzzle.timeout),seen:c=>this.seen(c),shape:c=>c.nuzzleShape,random:()=>hash01(Math.floor(this.now()/C.nuzzle.scan),245,0),burst:pair=>{this.hearts??=new Hearts(scene,C.nuzzle.hearts,C.nuzzle.heartScale);this.hearts.burst({...pair.point,y:pair.point.y+C.nuzzle.heartLift});}});
  registerSeasonal(month=>{this.winter=SEASON.snowMonths.includes(month);});
 }
 seen(c){const y=this.ground(c.x,c.z),p=new THREE.Vector3(c.x,y+.25,c.z);if(p.distanceTo(this.camera.position)>C.near)return false;p.project(this.camera);return Math.abs(p.x)<1&&Math.abs(p.y)<1&&p.z>-1&&p.z<1;}
 update(hidden=false){const now=this.now(),dt=Math.max(0,Math.min(C.nuzzle.maxStep,now-this.lastTime));this.lastTime=now;this.hidden=hidden;
  for(const c of this.cats)c.update(dt);
  this.camera.updateMatrixWorld();this.nuzzle.update(dt,this.cats);for(const c of this.cats)this.nuzzle.apply(c);
  for(const c of this.cats){let s=c.st==='social'?{...c.at,x:c.x,z:c.z,yaw:c.yaw,walking:c.walking,activity:'nuzzle',elevated:false,climbing:false}:c.st==='home'?{...c.at,x:c.x,z:c.z,yaw:c.yaw,walking:true,elevated:false,climbing:false}:c.at;
   const y=s.elevated?s.y:this.ground(s.x,s.z),d=Math.hypot(this.camera.position.x-s.x,this.camera.position.y-y,this.camera.position.z-s.z),visible=!hidden&&!this.winter&&Number.isFinite(y)&&d<this.drawDist,near=visible&&d<C.near;
   c.state={...s,plan:undefined,y,visible,near};c.group.visible=visible;
   const f=c.p.figure;if(!visible){c.shown=null;if(!(d<this.drawDist+CAT_MODEL.near[1]))f.release();continue;}
   // down a wall it goes as it came up, facing the brick
   const down=s.climbing&&s.pitch>0,yaw=s.yaw+(down?Math.PI:0),last=c.shown,moved=last?Math.hypot(s.x-last[0],y-last[1],s.z-last[2]):0;c.shown=[s.x,y,s.z];
   c.group.position.set(s.x,y,s.z);c.group.rotation.set(0,yaw,0);
   f.want('distant');if(d<C.near+CAT_MODEL.near[0])f.want('light',{first:near});else if(d>C.near+CAT_MODEL.near[1])f.release('light');f.show(near?'light':'distant');
   const pair=c.st==='social'&&this.nuzzle.pair?.cats.includes(c)?this.nuzzle.pair:null;
   pose(c.p,{...s,yaw},now-C.epoch+c.spec.phase,last?dt:0,moved<1?(down?-moved:moved):0,pair,c);
   if(pair)joinNoses(c,pair);alignClimb(c,s);
  }
  if(this.hearts){if(hidden||this.winter||!this.nuzzle.pair)this.hearts.points.visible=false;else this.hearts.update(dt);}
 }
}
