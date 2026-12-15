import * as T from 'three/webgpu'

export const stride=4.25/4
const up=new T.Vector3(0,1,0)
const clamp=(x,max)=>Math.min(max,Math.max(0,x))

// Local +Z is forward. Each half stride has one planted foot.
export function pose(build,mode,distance,bend=0,end=Infinity,seat=.255){
 const seated=mode==='Saddle',walking=mode==='Walk'
 const leg=build?.46:.49,step=stride/2
 // Allow a half beat at each end to lift and settle the trailing boot.
 const phase=distance/step
 const travel=Number.isFinite(end)?clamp(distance-step/2,end):distance
 const atRest=!walking||(Number.isFinite(end)&&(travel===0||travel===end))
 const rise=atRest?1:Math.sin(Math.PI*phase)**2
 const height=seated?1.24:2*leg+.005+.065*rise-.18*bend
 const pelvis=new T.Vector3(0,height,-.17*bend)
 const legs=[-1,1].map((side,i)=>{
  const x=side*(seated?seat:build?.139:.122)
  const hip=new T.Vector3(x,height,pelvis.z)
  const start=Math.floor((phase-i)/2)*2+i
  const t=Math.max(0,phase-start-1)
  const target=k=>Number.isFinite(end)?clamp(k*step,end):(k+.5)*step
  const z=walking?T.MathUtils.lerp(target(start),target(start+2),t*t*(3-2*t))-travel:seated?.13:0
  const ankle=new T.Vector3(x,seated?.55:.1+(walking?.14*Math.sin(Math.PI*t)**2:0),z)
  const delta=ankle.clone().sub(hip)
  const reach=Math.sqrt(leg*leg-delta.lengthSq()/4)
  const knee=hip.clone().lerp(ankle,.5).addScaledVector(new T.Vector3(0,delta.z,-delta.y).normalize(),reach)
  return {hip,knee,ankle,planted:!seated&&t===0,side}
 })
 return {pelvis,legs,travel}
}

export function resident(parent,build,{group,mesh,ball,box},seat=.255){
 const skin=build?0x985443:0xc08050,shirt=build?0x21847e:0xba502d
 const hair=0x382620,pants=0x34465a,boot=0x512f22,gold=0xffbc58
 const body=group(parent,0,0,0)
 const width=build?.43:.53
 ball(body,pants,0,0,0,build?.51:.47,.28,.34)
 ball(body,shirt,0,.31,0,width,.76,.355)
 ball(body,shirt,0,.51,0,width+.08,.32,.34)
 mesh(body,'disk',boot,0,.105,0,width,.085,.36)
 box(body,gold,0,.105,.18,.105,.064,.025)
 ball(body,skin,0,.68,0,.19,.31,.19)
 ball(body,skin,0,.863,.01,.41,.48,.41)
 ball(body,hair,0,.986,-.035,.44,.31,.44)
 ball(body,skin,0,.844,.208,.073,.072,.065)
 for(const s of [-1,1]){
  ball(body,hair,s*.081,.872,.199,.038,.052,.032)
  ball(body,skin,s*.2,.85,0,.074,.112,.077)
 }
 if(build){
  ball(body,hair,0,1.09,-.176,.29,.28,.29)
  mesh(body,'disk',gold,0,.68,0,.32,.075,.3)
 }else{
  mesh(body,'disk',gold,0,1.04,0,.72,.048,.72)
  mesh(body,'disk',0xd58a37,0,1.133,0,.46,.17,.46)
 }
 function segment(color,r){
  const m=mesh(parent,'disk',color,0,0,0,r,1,r)
  return (a,b)=>{
   m.position.copy(a).lerp(b,.5)
   m.scale.y=a.distanceTo(b)
   m.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())
  }
 }
 const limbs=[-1,1].map(s=>{
  const hipCover=seat>.255?ball(body,pants,s*.27,-.028,0,.42,.21,.22):null
  const thigh=segment(pants,.199),shin=segment(pants,.158)
  const kneeCap=ball(parent,pants,0,0,0,.199,.199,.199)
  const foot=group(parent,0,0,0)
  box(foot,boot,0,-.058,.06,.186,.084,.335)
  ball(foot,boot,0,.002,.04,.19,.18,.288)
  const arm=group(body,s*width*.51,.52,0)
  ball(arm,shirt,0,0,0,.182,.18,.18)
  mesh(arm,'disk',shirt,0,-.154,0,.178,.31,.178)
  const elbow=group(arm,0,-.31,0)
  ball(elbow,skin,0,0,0,.131,.132,.13)
  mesh(elbow,'disk',skin,0,-.135,0,.126,.27,.126)
  ball(elbow,skin,0,-.29,0,.134,.186,.145)
  return ({hip,knee,ankle},mode,bend)=>{
   if(hipCover){
    const x=hip.x-body.position.x
    hipCover.position.x=x*.65
    hipCover.scale.x=Math.max(.12,Math.abs(x)+.006)
   }
   thigh(hip,knee);shin(knee,ankle);kneeCap.position.copy(knee)
   foot.position.copy(ankle)
   arm.rotation.x=mode==='Saddle'?-.32:ankle.z*1.35-.68*bend
   arm.rotation.z=s*(mode==='Saddle'?(seat>.255?.28:.49):.19)
   elbow.rotation.x=mode==='Saddle'?-1.17:-.23-.38*bend
  }
 })
 return (mode,distance,bend=0,end=Infinity,custom)=>{
  const {pelvis,legs,travel}=custom??pose(build,mode,distance,bend,end,seat)
  body.position.copy(pelvis);body.rotation.x=.78*bend
  limbs.forEach((update,i)=>update(legs[i],mode,bend))
  return travel
 }
}

export function practice(parts,sun){
 const {group,box,mesh,ball}=parts
 const scene=new T.Scene(),camera=new T.OrthographicCamera()
 scene.background=new T.Color(0x245357)
 scene.add(sun.clone(),new T.HemisphereLight(0xfff3d5,0xfcd1a0,1.9))
 const people=[0,1].map(i=>{
  const base=group(scene,i?1.04:-1.04,0,0)
  mesh(base,'disk',0x143c3d,0,-.105,0,2,.16,2)
  mesh(base,'disk',0xe6ba78,0,-.028,0,1.96,.056,1.96)
  const ticks=Array.from({length:7},()=>box(base,0xa66942,0,.002,0,.94,.003,.017))
  const stand=group(base,0,0,0)
  box(stand,0x75402a,0,.5,0,.19,1,.55)
  box(stand,0x75402a,0,.06,0,.76,.12,.79)
  ball(stand,0x572b1d,0,1,0,.29,.2,.94)
  for(const s of [-1,1]){
   ball(stand,0xa95831,0,1.066,s*.374,.295,.22,.19)
   box(stand,0xe5ae59,s*.255,.43,.18,.24,.04,.17)
   box(stand,0x75402a,s*.14,.705,.18,.024,.58,.052)
  }
  return {base,stand,ticks,update:resident(base,i,parts)}
 })
 return (renderer,mode,t,angle)=>{
  const distance=t*stride*.75
  people.forEach(({base,stand,ticks,update})=>{
   base.rotation.y=angle
   stand.visible=mode==='Saddle'
   ticks.forEach((tick,j)=>{
    tick.visible=mode==='Walk'
    tick.position.z=(j-3-distance%(stride/4)/(stride/4))*stride/4
    tick.visible&&=Math.abs(tick.position.z)<.84
   })
   update(mode,distance,mode==='Bend'?.5-.5*Math.cos(t*3):0)
  })
  const a=innerWidth/innerHeight,h=Math.max(1.94,2.24/a)
  Object.assign(camera,{left:-a*h,right:a*h,top:h,bottom:-h})
  camera.position.set(0,3.7,11);camera.lookAt(0,.89,0);camera.updateProjectionMatrix()
  renderer.render(scene,camera)
 }
}
