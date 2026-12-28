import {school,swim,inWater} from './swimming.js'
import {koi} from './koi.js'
import {Vector3} from 'three'
import assert from 'node:assert/strict'
import {catchments,pulse} from './drainage.js'
import {routes,fleetStep} from './freight.js'
import {cascade,release,harvest} from './irrigation.js'

// One minute per day in this fixture. The only change is a western
// storm at the start of day nine. Let the delivery sink accept all loads.
function weather(storm){
 const basins=catchments(),tank=basins[0].tank,lines=routes(),beans=lines[1]
 beans.active=beans.irrigated=true
 const days=[]
 for(let day=1;day<=10;day++){
  if(day===9&&storm)pulse(basins,-1)
  const stored=tank.water
  for(let i=0;i<3600;i++)fleetStep(lines,1/60,()=>true,tank)
  assert.equal(tank.water+tank.used+tank.overflow,basins[0].spill)
  days.push({day,stored,end:tank.water,used:tank.used,spill:tank.overflow,deliveries:beans.delivered})
 }
 return days
}
const fair=weather(false),wet=weather(true)
assert.deepEqual(wet.slice(0,8),fair.slice(0,8))
assert.ok(wet[8].stored>fair[8].stored&&wet[9].deliveries>fair[9].deliveries)
console.log('Fair then storm',fair.slice(7),wet.slice(7))

// Three repaired gates. No recharge and one request per round.
function drought(budget){
 const c=cascade(),served=[]
 for(let i=0;i<6;i++){
  if(budget>=4){release(c,3);budget-=4}
  let n=0
  harvest(c,()=>{n++;return true})
  served.push(n)
  assert.equal(c.inflow,c.used+c.spill+c.water.reduce((a,b)=>a+b))
 }
 return {served,used:c.used,left:c.water}
}
const free=drought(Infinity),limited=drought(12)
console.log('Free then finite spring',free,limited)
assert.deepEqual(limited.served.slice(0,3),free.served.slice(0,3))
assert.equal(limited.served[3],0)
assert.ok(free.served[3]>0)


// Compare rendered fin triangles in the pond plane. Overlap in this
// projection is a visual crowding measure, not a 3D collision.
function fins(model,f){
 model.pose(f)
 model.root.updateMatrixWorld()
 const triangles=[]
 for(const m of model.finMeshes){
  const g=m.geometry,vertices=[]
  for(let i=0;i<g.attributes.position.count;i++){
   const {x,z}=new Vector3().fromBufferAttribute(g.attributes.position,i).applyMatrix4(m.matrixWorld)
   vertices.push([x,z])
  }
  const ids=g.index.array
  for(let i=0;i<ids.length;i+=3)triangles.push([vertices[ids[i]],vertices[ids[i+1]],vertices[ids[i+2]]])
 }
 return triangles
}
function separated(a,b){
 for(let i=0;i<3;i++){
  const [x,z]=a[i],[u,v]=a[(i+1)%3]
  const project=([X,Z])=>(X-x)*(v-z)-(Z-z)*(u-x)
  const p=a.map(project),q=b.map(project)
  if(Math.min(...p)>=Math.max(...q)||Math.min(...q)>=Math.max(...p))return true
 }
 return false
}
function crowd(n){
 const fish=school().slice(0,n),models=fish.map((_,i)=>koi(i))
 let samples=0,overlap=0,shore=0
 for(let k=0;k<7200;k++){
  const feeding=k%900<156
  swim(fish,n,k/60,1/60,feeding)
  if(!feeding||k%6)continue
  const shapes=models.map((m,i)=>fins(m,fish[i]))
  assert.ok(shapes.every(s=>s.length===8))
  samples++
  if(shapes.some(s=>s.some(t=>t.some(([x,z])=>!inWater(x,z)))))shore++
  if(shapes.some((s,i)=>shapes.some((r,j)=>j>i&&
    Math.hypot(fish[i].x-fish[j].x,fish[i].z-fish[j].z)<2.6&&
    s.some(a=>r.some(b=>!separated(a,b)&&!separated(b,a))))))overlap++
 }
 assert.equal(samples,208)
 return {n,samples,overlap,shore}
}
const feedingFrames=[2,4,8].map(crowd)
assert.ok(feedingFrames.every(row=>row.shore===0))
console.log('Feeding frames',feedingFrames)
