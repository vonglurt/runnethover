import * as T from 'three/webgpu'
import {width,depth,waterAt} from './runoff.js'
export function fieldView({box,mesh,ball},sun){
 const scene=new T.Scene(),camera=new T.OrthographicCamera()
 scene.background=new T.Color(0x204c49)
 scene.add(sun.clone(),new T.HemisphereLight(0xfff6dc,0xecdcb7,1.8))
 box(scene,0x643721,0,-.24,0,width+.36,.5,depth+.36)
 for(const side of [-1,1]){
  box(scene,0xe5af6b,side*5.58,.21,0,.16,.52,7.26)
  box(scene,0xe5af6b,0,.21,side*3.58,11.32,.52,.16)
 }
 const colors=[0x9edfc9,0x60cacc,0x259fbd,0x1767a0,0x19467e].map(color=>new T.Color(color))
 const cells=Array.from({length:width*depth},(_,i)=>{
  const x=i%width-5,z=Math.floor(i/width)-3
  const soil=box(scene,(i%2?0xb67341:0xc8864a),x,0,z,.994,1,.994)
  const water=box(scene,0x309dc3,x,0,z,.992,1,.992)
  water.material=water.material.clone()
  const target=z===3&&Math.abs(x)<=1
  if(target){
   box(scene,x?0xf3cc72:0xfff7d5,x,.26,3.61,.87,.58,.15)
   ball(scene,0x63ac4e,x,.68,3.61,.31,.45,.32)
   for(const side of [-1,1])ball(scene,0x9fcb51,x+side*.14,.69,3.61,.18,.37,.17).rotation.z=-side*.69
  }
  return {soil,water}
 })
 const stones=Array.from({length:3},()=>mesh(scene,'gem',0x677981,0,0,0,1.03,.81,.98))
 return (renderer,s)=>{
  let rock=0
  cells.forEach(({soil,water},i)=>{
   const y=s.soil[i]*.082+.04
   soil.scale.y=y;soil.position.y=y/2
   const h=waterAt(s,i)*.082
   water.visible=h>0
   water.material.color.copy(colors[Math.min(4,Math.floor(Math.sqrt(waterAt(s,i)*2)))])
   water.scale.y=Math.max(.012,h)
   water.position.y=y+water.scale.y/2
   for(let k=0;k<s.rocks[i];k++)stones[rock++].position.set(soil.position.x,y+.38+.74*k,soil.position.z)
  })
  const a=innerWidth/innerHeight,h=Math.max(5.7,7/a)
  Object.assign(camera,{left:-a*h,right:a*h,top:h,bottom:-h})
  camera.position.set(4,15,17);camera.lookAt(0,.28,0);camera.updateProjectionMatrix()
  renderer.render(scene,camera)
 }
}
