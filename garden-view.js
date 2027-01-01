import * as T from 'three/webgpu'
import {crofts} from './harbor.js'
import {growers,gardener,marketLink} from './gardens.js'
import {resident} from './residents.js'

export function gardenView(land,fixed,parts){
 const {group,box,mesh}=parts
 const [x,y,z]=marketLink(.73)
 const stall=group(fixed,x+1.7,y,z)
 box(stall,0x945733,0,-.06,0,2.2,.96,1.54)
 for(const a of [-1,1])box(stall,0x744324,a,.98,0,.12,2.1,.12)
 for(let i=-3;i<=3;i++)box(stall,i%2?0xffedbc:0xca4838,i*.37,2,0,.38,.18,1.88)
 const farms=crofts.map(([x,z,y],i)=>{
  const actor=group(land,0,0,0),stride=resident(actor,i%2,parts)
  const basket=group(actor,0,1.14,-.38)
  box(basket,0xa46232,0,0,0,.63,.61,.43)
  for(let j=-1;j<=1;j++)mesh(basket,'gem',growers[i][2],j*.17,.34,0,.25,.31,.26)
  const crops=new T.InstancedMesh(new T.ConeGeometry(.29,.65,8),new T.MeshStandardMaterial({color:growers[i][2]}),42)
  for(let j=0;j<6;j++)for(let k=0;k<7;k++)
   crops.setMatrixAt(j*7+k,new T.Matrix4().makeTranslation(.8+j*.62,.325,-1.9+k*.64))
  crops.position.set(x,y+.1,z)
  land.add(crops)
  return {actor,stride,basket,crops}
 })
 return (g,weather)=>{
  for(const [i,f] of farms.entries()){
   const p=g.plots[i],q=gardener(g,i)
   f.crops.scale.y=g.active?(g.carrier===i&&!g.returning?.07:.12+.88*p.rain/360):1
   f.actor.position.set(q.x,q.y+.04,q.z)
   f.actor.rotation.y=q.yaw
   f.basket.visible=i===g.carrier&&!g.returning
   f.stride(g.active&&weather.running&&q.moving?'Walk':'Stand',q.steps)
  }
 }
}
