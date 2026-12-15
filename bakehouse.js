import * as T from 'three/webgpu'

export function bakehouse({box,mesh,ball,sun}){
 const room=new T.Scene(),camera=new T.OrthographicCamera()
 room.background=new T.Color(0x245357)
 room.add(sun.clone(),new T.HemisphereLight(0xfff3d5,0xfcd1a0,1.8))
 const oak=0x985638,honey=0xe4a660,teal=0x276565,ivory=0xffedc5,iron=0x30393d
 const block=(...args)=>box(room,...args)
 const disk=(...args)=>mesh(room,'disk',...args)
 block(oak,0,-.23,0,8,.36,5.6)
 for(let i=0;i<14;i++)block(i%2?honey:0xd39257,0,-.04,i*.4-2.6,8,.08,.39)
 block(ivory,0,1.6,-2.8,8,3.2,.16)
 block(ivory,-4,1.6,0,.16,3.2,5.6)
 block(teal,0,3.23,-2.8,8.2,.15,.24)
 block(teal,-4,3.23,0,.24,.15,5.6)
 for(const x of [-4,4])block(oak,x,1.6,-2.7,.18,3.2,.22)
 for(const x of [1.35,2.55])for(const y of [1.72,2.52])block(0x87dadd,x,y,-2.66,1.14,.74,.12)
 block(oak,1.95,1.28,-2.58,2.7,.12,.42)
 // Hearth and worktop
 block(0xb55136,-3,1,-2,1.8,2,1.4)
 block(0x96402f,-3,2.6,-2.2,.95,1.2,.95)
 block(iron,-3,.79,-1.28,1.3,1.18,.1)
 for(let i=-1;i<=1;i++)ball(room,0xff9528,-3+i*.32,.52,-1.19,.38,i?.48:.77,.21)
 block(teal,-.46,.55,-2,3.2,1.1,1.3)
 block(ivory,-.46,1.17,-2,3.36,.14,1.45)
 disk(iron,-1.34,1.48,-2,.89,.48,.89)
 disk(0xdb7329,-1.34,1.73,-2,.78,.04,.78)
 for(let i=0;i<3;i++)block(ivory,-1.5+.15*i,2+i*.09,-2,.036,.28,.036).rotation.z=-.2
 // Open pantry
 for(const z of [-.55,2.3])block(teal,-3.47,1.25,z,.86,2.5,.12)
 for(const y of [.27,1,1.73,2.46])block(oak,-3.47,y,.875,.93,.1,3)
 // Dinette
 block(0xb64d37,1.67,.02,.62,4.15,.04,3.82)
 for(const z of [-1.1,2.34])block(honey,1.67,.05,z,4,.02,.09)
 for(const x of [.24,3.1]){
  block(teal,x,.53,.62,.74,.15,1.56)
  block(teal,x+(x<1?-.32:.32),.99,.62,.11,.95,1.56)
  for(const z of [0,1.24])block(oak,x,.26,z,.61,.52,.13)
 }
 for(const x of [1,2.32])for(const z of [-.35,1.59])block(oak,x,.55,z,.17,1.1,.17)
 block(honey,1.66,1.1,.62,1.85,.17,2.45)
 block(teal,1.66,1.2,.62,1.86,.04,.64)
 disk(ivory,1.66,1.24,.62,1,.07,1)
 for(const z of [-.12,1.41])disk(ivory,2.12,1.34,z,.26,.3,.26)
 const jars=Array.from({length:12},(_,i)=>{
  const y=.56+.73*Math.floor(i/4),z=-.17+i%4*.68
  return [disk(0xe99134,-3.42,y,z,.45,.48,.45),disk(ivory,-3.42,y+.27,z,.49,.08,.49)]
 })
 const meal=ball(room,honey,0,0,0,.8,.39,.67)
 meal.material=meal.material.clone()
 return function draw(renderer,queue,stage){
  jars.forEach((pair,i)=>pair.forEach(m=>m.visible=i<queue.length-Number(stage>0)))
  meal.visible=stage>0
  meal.position.set(...(stage===1?[.12,1.44,-2]:[1.66,1.46,.62]))
  meal.material.color.set(queue[0]?.color??honey)
  const a=innerWidth/innerHeight,h=Math.max(5,5.5/a)
  Object.assign(camera,{left:-a*h,right:a*h,top:h,bottom:-h})
  camera.position.set(5,10,14);camera.lookAt(0,.59,0);camera.updateProjectionMatrix()
  renderer.render(room,camera)
 }
}
