import assert from 'node:assert/strict'
import {Vector3} from 'three/webgpu'
import {school,swim,inWater} from './swimming.js'
import {koi} from './koi.js'
// Project the posed fin triangles onto the pond plane. Overlap here is a
// crowding measure from above, not a 3D collision.
export function fins(model,f){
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
// Distance by which a point lies beyond the waterline, or 0 inside it.
export function ashore(x,z){
 if(inWater(x,z))return 0
 let low=0,high=2
 for(let i=0;i<20;i++){
  const mid=(low+high)/2
  if(inWater(x,z,-mid))high=mid;else low=mid
 }
 return high
}
// A 2.6-second feeding window every 15 seconds. Sample every sixth step.
export function crowd(n,seconds=120,every=6){
 const fish=school().slice(0,n),models=fish.map((_,i)=>koi(i))
 const row={n,feeding:0,overlap:0,cruising:0,cruiseOverlap:0,shore:0,beyond:0,nearest:Infinity}
 for(let k=0;k<seconds*60;k++){
  const feeding=k%900<156
  swim(fish,n,k/60,1/60,feeding)
  if(k%every)continue
  const shapes=models.map((m,i)=>fins(m,fish[i]))
  const far=Math.max(...shapes.flat(2).map(([x,z])=>ashore(x,z)))
  if(far>0)row.shore++
  row.beyond=Math.max(row.beyond,far)
  const touching=shapes.some((s,i)=>shapes.some((r,j)=>j>i&&
   Math.hypot(fish[i].x-fish[j].x,fish[i].z-fish[j].z)<2.6&&
   s.some(a=>r.some(b=>!separated(a,b)&&!separated(b,a)))))
  if(feeding){
   row.feeding++;row.overlap+=touching
   for(let i=0;i<n;i++)for(let j=0;j<i;j++)row.nearest=Math.min(row.nearest,Math.hypot(fish[i].x-fish[j].x,fish[i].z-fish[j].z))
  }else{row.cruising++;row.cruiseOverlap+=touching}
 }
 row.beyond=+row.beyond.toFixed(3);row.nearest=+row.nearest.toFixed(3)
 return row
}
// Experiment 86 measured the earlier school the same way: fins overlapped
// in 2, 56 and 165 of 208 feeding frames for two, four and eight fish.
const limit={2:[2,4],4:[10,30],6:[25,60],8:[45,120]}
for(const n of [2,3,4,5,6,7,8]){
 const row=crowd(n)
 console.log(JSON.stringify(row))
 assert.equal(row.feeding,208)
 assert.equal(row.shore,0,n+' fish put a fin past the waterline')
 if(limit[n]){
  assert.ok(row.overlap<=limit[n][0],n+' feeding fish overlapped in '+row.overlap+' frames')
  assert.ok(row.cruiseOverlap<=limit[n][1],n+' cruising fish overlapped in '+row.cruiseOverlap+' frames')
 }
}
// Every step of two minutes for the full pond, fins against the waterline only.
const full=crowd(8,120,1)
assert.equal(full.shore,0)
console.log('Eight fish, every step',JSON.stringify(full))
