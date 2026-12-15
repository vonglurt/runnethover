import * as T from 'three/webgpu'

export function grazing(){
 return {day:1,side:0,grass:[100,100],water:true,sheep:2,history:[]}
}
export function forecast(s){
 const mouths=s.sheep+1
 const demand=mouths*8
 const served=Math.min(s.grass[s.side],demand)
 return {demand,served,short:demand-served,waiting:s.water?Math.max(0,mouths-4):mouths}
}
export function grazeDay(s){
 const {served,short,waiting}=forecast(s)
 s.history.push({day:s.day,side:s.side,served,short,waiting})
 s.grass[s.side]-=served
 const rest=1-s.side
 s.grass[rest]=Math.min(100,s.grass[rest]+16)
 s.day++
}
export function paddocks(parts,sun,goat){
 const {group,box,mesh,ball}=parts
 const scene=new T.Scene(),view=new T.OrthographicCamera()
 scene.background=new T.Color(0x26655b)
 scene.add(sun.clone(),new T.HemisphereLight(0xfff7dc,0xd9e7ba,1.7))
 const wood=0x935535,cream=0xffedcc,black=0x443739
 const turf=[]
 box(scene,wood,0,-.23,0,14.4,.35,8.3)
 box(scene,0xd9b46a,0,-.05,0,14.2,.1,8.2)
 for(const s of [-1,1]){
  const field=group(scene,s*3.72,0,.52)
  box(field,0xb6be68,0,.008,0,6.25,.03,6.55)
  const shoots=[]
  for(let i=0;i<80;i++){
   const x=(i%10-4.5)*.6,z=(Math.floor(i/10)-3.5)*.8
   shoots.push(mesh(field,'cone',i%2?0x538747:0x72a947,x,.15,z,.48,.36,.46))
  }
  turf.push(shoots)
  for(const x of (s<0?[-7,0]:[7])){
   for(let j=0;j<5;j++)box(scene,wood,x,.49,j*1.41-1.88,.15,.98,.15)
   for(const y of [.38,.78])box(scene,cream,x,y,.94,.095,.105,5.67)
  }
  for(let j=s<0?0:1;j<8;j++)box(scene,wood,s*j,.49,3.78,.15,.98,.15)
  for(const y of [.38,.78])box(scene,cream,3.5*s,y,3.78,7,.105,.1)
 }
 box(scene,wood,0,.3,-3.34,5,.6,1.1)
 box(scene,0x40bed4,0,.61,-3.34,4.76,.04,.9)
 const barrier=group(scene,0,0,-2.64)
 for(const y of [.38,.78])box(barrier,0xbd452c,0,y,0,5.1,.16,.14)
 const herd=[goat.clone()]
 scene.add(herd[0])
 herd[0].children.at(-1).visible=false
 for(let i=0;i<5;i++){
  const sheep=group(scene,0,0,0)
  for(const x of [-.41,.41])for(const z of [-.25,.25])box(sheep,black,x,.31,z,.14,.62,.14)
  ball(sheep,cream,0,.77,0,1.57,1.12,1.05)
  for(let j=0;j<6;j++)ball(sheep,0xfff7df,.44*Math.cos(j*1.047),1.04,.31*Math.sin(j*1.047),.69,.64,.61)
  ball(sheep,black,.73,.83,0,.62,.72,.6)
  for(const side of [-1,1]){
   ball(sheep,black,.66,1,side*.31,.25,.19,.36)
   ball(sheep,cream,.95,.93,side*.18,.09,.09,.09)
  }
  herd.push(sheep)
 }
 return (renderer,s,time)=>{
  const aspect=innerWidth/innerHeight,h=Math.max(6.2,8.1/aspect)
  Object.assign(view,{left:-aspect*h,right:aspect*h,top:h,bottom:-h})
  view.position.set(0,14,15);view.lookAt(0,-1,0);view.updateProjectionMatrix()
  barrier.visible=!s.water
  turf.forEach((row,j)=>row.forEach((m,i)=>{
   m.visible=(i*37%80)<s.grass[j]*.8
   m.scale.y=.15+.003*s.grass[j]
   m.position.y=m.scale.y/2
  }))
  herd.forEach((animal,i)=>{
   animal.visible=i<=s.sheep
   animal.position.set((s.side?3.72:-3.72)+(i%2?1.5:-1.5),0,-1.38+Math.floor(i/2)*2.06)
   animal.rotation.y=(i%2?-2.65:-.48)+.06*Math.sin(time*2+i)
  })
  renderer.render(scene,view)
 }
}
