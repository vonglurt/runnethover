import {duration,mountPose} from './mount.js'
import {hoof as trailHoof,position} from './riding.js'
import * as T from 'three/webgpu'
import {resident} from './residents.js'

export function stableState(){
 return {phase:'Meet',bond:0,age:0,build:0,distance:0,angle:-1.06}
}
const steps={
 Meet:['Pet','Petting','Offer a quiet hand and let Fern sniff it.'],
 Petting:[null,null,'Fern leans into your hand.'],
 Brush:['Groom','Grooming','Brush along her coat, then give her space.'],
 Grooming:[null,null,'A last stroke down her back…'],
 Space:[null,null,'Fern steps away. Wait and see whether she comes back.'],
 Return:[null,null,'Fern is walking back to you.'],
 Familiar:['Fit bridle','Bridled','Fern has come back on her own. She knows you now.'],
 Bridled:['Fit saddle','Ready','Bridle fitted. Set the blanket and saddle in place.'],
 Mounting:[null,null,'Left boot in the stirrup. Swing the right leg over.'],
 Dismounting:[null,null,'Step down onto the block.'],
 Ready:['Mount','Mounting','Saddle secured. Pick a rider or mount.'],
 Mounted:['Walk','Walking','Both boots are in the stirrups. Walk the ring or dismount.'],
 Walking:['Halt','Mounted','Walking the ring. Halt before dismounting.']
}
export function validHorse(s){
 return Object.hasOwn(steps,s.phase)&&[0,1].includes(s.build)&&[0,1,2,3].includes(s.bond)
}
export function options(s){
 const [action,next,hint]=steps[s.phase]
 const actions=action?[[action,next]]:[]
 if(s.phase==='Ready')actions.push(['Switch rider','Switch'])
 if(s.phase==='Mounted')actions.push(['Dismount','Dismounting'])
 return {actions,hint}
}
export function act(s,label){
 const next=options(s).actions.find(([name])=>name===label)?.[1]
 if(!next)return
 if(next==='Switch'){s.build=1-s.build;return}
 s.phase=next;s.age=0
}
export function tick(s,dt){
 s.age+=dt
 if(s.phase==='Walking')s.distance+=dt*1.15
 const advance=phase=>{s.phase=phase;s.age=0}
 if(s.age>=duration&&s.phase==='Mounting')advance('Mounted')
 if(s.age>=duration&&s.phase==='Dismounting')advance('Ready')
 if(s.phase==='Petting'&&s.age>=1.1){s.bond=1;advance('Brush')}
 if(s.phase==='Grooming'&&s.age>=1.6){s.bond=2;advance('Space')}
 if(s.phase==='Space'&&s.age>=3&&s.bond>=2)advance('Return')
 if(s.phase==='Return'&&s.age>=1.5){s.bond=3;advance('Familiar')}
}
export function stable(parts,sun){
 const {group,ball,box,mesh}=parts
 const scene=new T.Scene(),camera=new T.OrthographicCamera()
 // Clip foreground rails when the player turns toward the outside of the ring.
 camera.near=3.4
 scene.background=new T.Color(0xb2dfdf)
 scene.fog=new T.Fog(0xc4e3cd,11,24)
 scene.add(sun.clone(),new T.HemisphereLight(0xfff4de,0xe3c68e,1.7))
 const chestnut=0xa64f2b,bay=0x80371f,mane=0x392324,cream=0xffedcc,leather=0x542c22,gold=0xf5bb54
 const disk=(p,...args)=>mesh(p,'disk',...args)
 disk(scene,0x84af61,0,-.13,0,60,.24,60)
 disk(scene,0xd7ae70,0,-.05,0,9.8,.1,9.8)
 disk(scene,0x97b861,0,-.04,0,5.7,.1,5.7)
 for(let i=0;i<32;i++){
  const spoke=group(scene,0,0,0)
  spoke.rotation.y=i*Math.PI/16
  box(spoke,leather,0,.56,6,.14,1.12,.14)
  for(const y of [.4,.86])box(spoke,0xe5b676,.58,y,5.94,1.21,.118,.075).rotation.y=.098
  if(i%3){
   const z=14+i%5
   box(spoke,bay,0,1.3,z,.4,2.6,.4)
   for(let j=0;j<3;j++)mesh(spoke,'cone',[0x236658,0x3d8563,0x62a45f][j],0,2+j*.94,z,3.5-j*.7,3,3.5-j*.7)
  }
  for(let j=0;j<3;j++)ball(spoke,j?0xf9d65a:cream,.17*j,.12,5.3+.17*j,.1,.17,.1)
 }
 const coach=group(scene,5.26,0,1.27)
 coach.rotation.y=-2.35
 const teach=resident(coach,1,parts)
 // Open stall beside the ring, with a hay rack and shaded water.
 for(const x of [6.4,9.6])for(const z of [-3,3])box(scene,leather,x,1.8,z,.19,3.6,.19)
 box(scene,0xa94b32,9.55,1.7,0,.17,3.4,6)
 box(scene,0x305455,8,3.68,0,4.5,.21,6.9).rotation.z=-.09
 box(scene,leather,7,.42,-1,1,.84,2.2)
 box(scene,0x69cdcf,7,.86,-1,.88,.06,2)
 box(scene,gold,7.7,.56,1.72,1.4,1.12,1.42)
 const root=group(scene,0,0,0),body=group(root,0,0,0)
 disk(root,0xb28854,0,.012,0,.93,.012,2.15)
 ball(body,chestnut,0,1.18,0,.61,.77,1.93)
 ball(body,chestnut,0,1.21,-.65,.65,.83,.81)
 ball(body,chestnut,0,1.2,.58,.61,.81,.69)
 const neck=group(body,0,1.32,.63)
 ball(neck,chestnut,0,.394,.189,.43,1.24,.54).rotation.x=.47
 ball(neck,mane,0,.59,.017,.235,.98,.31).rotation.x=.52
 const head=group(neck,0,.87,.425)
 head.rotation.x=.56
 ball(head,chestnut,0,0,.117,.43,.496,.766)
 ball(head,bay,0,-.035,.456,.356,.319,.365)
 ball(head,cream,0,.173,.29,.116,.079,.43).rotation.x=.37
 const bridle=group(head,0,0,0)
 for(const side of [-1,1]){
  ball(head,mane,side*.201,.04,.157,.068,.089,.086)
  ball(head,cream,side*.229,.061,.17,.016,.021,.018)
  ball(head,mane,side*.107,-.017,.596,.051,.069,.057)
  ball(head,bay,side*.11,.24,-.106,.122,.36,.128).rotation.x=-.46
  box(bridle,leather,side*.21,0,.01,.028,.46,.049)
  ball(bridle,gold,side*.22,-.136,.032,.05,.074,.074)
  box(bridle,leather,side*.193,-.126,.212,.03,.044,.42)
 }
 disk(bridle,leather,0,-.02,.411,.39,.062,.383).rotation.x=Math.PI/2
 const tail=group(body,0,1.42,-.93)
 ball(tail,mane,0,-.44,-.18,.235,1.19,.29).rotation.x=.32
 const bags=group(body,0,0,0)
 for(const side of [-1,1]){
  box(bags,leather,side*.39,1.34,-.57,.29,.56,.57)
  box(bags,gold,side*.39,1.52,-.57,.32,.09,.58)
 }
 const tack=group(body,0,0,0)
 ball(tack,0x137372,0,1.46,0,.73,.29,1.04)
 ball(tack,leather,0,1.575,0,.59,.23,.89)
 for(const side of [-1,1]){
  ball(tack,bay,0,1.627,side*.34,.52,.211,.218)
  box(tack,leather,side*.365,1.29,.15,.035,.5,.075)
  box(tack,gold,side*.414,1.02,.18,.243,.04,.175)
 }
 const block=group(root,-.95,0,0)
 box(block,leather,0,.26,0,.68,.52,1)
 box(block,0xc58943,0,.505,0,.71,.09,1.06)
 box(block,0xc58943,-.51,.13,0,.32,.26,1.06)
 const riders=[0,1].map(i=>{
  const node=group(tack,0,0,0)
  return {node,update:resident(node,i,parts,.414)}
 })
 const reins=[-1,1].map(side=>{
  const strap=disk(body,leather,0,0,0,.024,1,.024)
  const bit=new T.Vector3(side*.21,-.136,.032)
  const grip=new T.Vector3(side*.35,2.03,.4)
  return visible=>{
   strap.visible=visible
   if(!visible)return
   const end=bit.clone().applyMatrix4(head.matrix).applyMatrix4(neck.matrix)
   strap.position.copy(end).lerp(grip,.5)
   strap.scale.y=end.distanceTo(grip)
   strap.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(grip).normalize())
  }
 })
 const legs=[]
 for(const side of [-1,1])for(const front of [-1,1]){
  const joint=group(root,side*.185,0,front*.64)
  const upper=ball(joint,chestnut,0,0,0,.223,1,.227)
  const lower=ball(joint,bay,0,0,0,.135,1,.146)
  const hoof=group(joint,0,0,0)
  disk(hoof,cream,0,.176,0,.141,.18,.141)
  disk(hoof,mane,0,.068,.015,.18,.136,.221)
  legs.push((d,motion,bob,ride)=>{
   const f=((d/1.24+side*.25+(front>0?.25:0))%1+1)%1
   const t=Math.max(0,(f-.6)/.4)
   let z=(.3-f+t*t*(3-2*t))*1.24*motion,y=.19+.17*Math.sin(Math.PI*t)*motion
   let x=0
   if(ride?.speed){
    const foot=trailHoof(ride,side,front)
    const dx=foot.x-root.position.x,dz=foot.z-root.position.z,yaw=root.rotation.y
    z=dx*Math.sin(yaw)+dz*Math.cos(yaw)-joint.position.z
    x=dx*Math.cos(yaw)-dz*Math.sin(yaw)-joint.position.x
    y=.19+foot.lift
   }
   hoof.position.set(x,y-.19,z)
   const kneeY=(y+1.18+bob)/2,kneeZ=z*.5+front*(.08+.14*Math.sin(Math.PI*t)*motion)
   function bone(m,a,b,c,e){
    m.position.set(0,(a+c)/2,(b+e)/2)
    m.scale.y=Math.hypot(a-c,b-e)+.16
    m.rotation.x=Math.atan2(b-e,a-c)
   }
   bone(upper,1.18+bob,0,kneeY,kneeZ);bone(lower,kneeY,kneeZ,y,z)
   lower.position.x=x/2
   lower.rotation.z=Math.atan2(x,kneeY-y)
  })
 }
 const brush=group(body,.35,1.4,0)
 box(brush,cream,0,0,0,.081,.137,.24);box(brush,leather,.055,0,0,.046,.16,.253)
 const hand=ball(body,0xe6a273,.23,2.08,1.1,.14,.16,.24)
 return (renderer,s,time,ride,world,view,stall=false,feedUntil=0)=>{
  const {phase,age}=s
  coach.visible=!stall
  bags.visible=!!ride?.supplies
  teach('Stand',0,.03*Math.sin(time*1.7))
  const away=phase==='Space'?Math.min(1,age/1.5):phase==='Return'?1-age/1.5:0
  const d=ride?ride.d:s.distance-away*1.72,a=d/3.8
  root.position.set(3.8*Math.cos(a),0,3.8*Math.sin(a));root.rotation.y=-a
  if(stall){
   root.position.set(8.35,0,-.48)
   root.rotation.y=-.28
  }
  if(ride){
   const p=position(ride)
   root.position.set(p.x,0,p.z);root.rotation.y=p.yaw
  }
  const moving=ride?ride.speed>0:phase==='Walking'||(away>0&&away<1)
  const bob=ride?.speed>2?.077*Math.sin(d*2*Math.PI/2.6):moving?.034*Math.sin(d*10):0
  body.position.y=bob
  legs.forEach(update=>update(d,Number(moving),bob,ride))
  tail.rotation.z=.19*Math.sin(time*2)
  neck.rotation.x=.04*Math.sin(time*2)+(phase==='Petting'?.16:0)+bob
  if(stall)neck.rotation.x+=Math.max(0,Math.min(1,(feedUntil-time)*2,(time+4-feedUntil)*2))*.86
  brush.visible=phase==='Grooming';brush.position.z=.43*Math.cos(age*9)
  hand.visible=phase==='Petting';hand.position.y=2.03+.076*Math.sin(age*10)
  const mounted=phase==='Mounted'||phase==='Walking'
  const boarding=phase==='Mounting'||phase==='Dismounting'
  block.visible=!stall&&(boarding||phase==='Ready')
  tack.visible=mounted||block.visible;bridle.visible=tack.visible||phase==='Bridled'
  neck.updateMatrix();head.updateMatrix()
  reins.forEach(update=>update(mounted))
  riders.forEach(({node,update},i)=>{
   node.visible=tack.visible&&s.build===i
   if(!node.visible)return
   const t=mounted?1:phase==='Ready'?0:phase==='Mounting'?age/duration:1-age/duration
   const frame=mountPose(i,t)
   update('Saddle',0,frame.lean*.57,Infinity,frame)
  })
  if(ride){
   world.add(root)
   renderer.render(world,view)
   scene.add(root)
   return
  }
  const aspect=innerWidth/innerHeight,h=Math.max(2.31,2.54/aspect)
  Object.assign(camera,{left:-aspect*h,right:aspect*h,top:h,bottom:-h})
  const v=s.angle-s.distance/3.8
  camera.position.set(3.8*Math.cos(s.distance/3.8)+7*Math.sin(v),3.38,3.8*Math.sin(s.distance/3.8)+7*Math.cos(v))
  if(stall)camera.position.set(1.2,2.45,.26)
  camera.lookAt(root.position.x,1.27,root.position.z);camera.updateProjectionMatrix()
  renderer.render(scene,camera)
 }
}
