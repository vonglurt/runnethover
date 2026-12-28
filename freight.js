export const depotX=-32
export const fields=[['Wheat',-42],['Beans',0],['Squash',-84]]
// Sample cubic bends once. Road paint and cart travel use the same chords.
export const barnOffset=5.5
export const depotBuildingX=depotX-4.5
function road(x){
 const side=Math.sign(depotX-x),west=side>0
 const z=west?25.4:26.6,r=3.4,k=r*.55228475
 const points=[[x,36]],distances=[0]
 function line(X,Z){
  const [u,v]=points.at(-1)
  const length=Math.hypot(X-u,Z-v)
  if(!length)return
  points.push([X,Z])
  distances.push(distances.at(-1)+length)
 }
 function bend(a,b,c,d,e,f,n=12){
  const [u,v]=points.at(-1)
  for(let i=1;i<=n;i++){
   const t=i/n,s=1-t
   line(u*s**3+3*s*s*t*a+3*s*t*t*c+t**3*e,v*s**3+3*s*s*t*b+3*s*t*t*d+t**3*f)
  }
 }
 line(x,z+r)
 bend(x,z+r-k,x+side*(r-k),z,x+side*r,z)
 if(x===-84){
  // Swing north between the two western barns, then join the wheat road.
  bend(-73,z,-72,22.5,-62,22.5)
  bend(-54,22.5,-53,z,-46,z)
  line(-42+r,z)
 }
 if(!west){
  bend(-8,z,-8,27.9,-15,27.9)
  bend(-21,27.9,-22,z,depotX+r,z)
 }
 line(depotX-side*r,z)
 bend(depotX-side*(r-k),z,depotX,z-r+k,depotX,z-r)
 line(depotX,20)
 return {points,distances,length:distances.at(-1)}
}
const roads=fields.map(([,x])=>road(x))
export function routes(){
 return fields.map(([crop,x],i)=>({crop,x,worker:['Ira','Sol','Mae'][i],waiting:0,inside:false,bay:false,stock:3,irrigated:false,active:false,delivered:0,load:0,distance:0,...roads[i],clock:0}))
}
export function position(r){
 const d=r.distance>r.length?2*r.length-r.distance:r.distance
 if(d<=0)return r.points[0]
 if(d>=r.length)return r.points.at(-1)
 let a=0,b=r.distances.length-1
 while(b-a>1){
  const m=(a+b)>>1
  if(r.distances[m]<=d)a=m
  else b=m
 }
 const t=(d-r.distances[a])/(r.distances[b]-r.distances[a])
 const [x,z]=r.points[a],[X,Z]=r.points[b]
 return [x+(X-x)*t,z+(Z-z)*t]
}
// Stop before the western merge. The returning driver keeps the shared
// lane until the whole cart is safely back on its own branch.
export const approach=17
// East of the merge Sol can stage eight units from the depot. The west
// branch still needs the full approach because Ira and Mae share it.
export const bayDistance=8
export const gate=r=>r.bay&&r.crop==='Beans'?bayDistance:approach
export function fleetStep(lines,dt,deliver,tank){
 const owners=lines.filter(r=>r.inside)
 let next
 for(const r of lines){
  if(!r.active||r.distance<r.length-gate(r))r.waiting=0
  else if(r.load&&!r.inside&&r.distance>=r.length-gate(r)){
   r.waiting++
   if(!next||r.waiting>next.waiting)next=r
  }
 }
 // A cart on the opposite branch may enter once the returning cart
 // has cleared the junction, even if it stops immediately afterwards.
 if(next&&owners.every(r=>r.bay&&next.bay&&!r.load&&
    r.distance>=r.length+bayDistance&&(r.crop==='Beans')!==(next.crop==='Beans'))){
  next.inside=true
  next.waiting=0
 }
 for(const r of lines){
  // Closing the bay never moves an approaching cart backwards.
  const limit=r.inside?r.length:Math.max(r.distance,r.length-gate(r))
  step(r,dt,()=>deliver(r),tank,limit)
  if(r.inside&&!r.load&&(r.distance>=r.length+gate(r)||r.distance===0))r.inside=false
 }
}
export function step(r,dt,deliver,tank,limit=r.length){
 r.clock+=dt
 if(r.clock>=10){
  r.clock-=10
  if(r.irrigated)irrigate(r,tank)
  else r.stock=Math.min(6,r.stock+1)
 }
 if(!r.active)return
 if(!r.distance&&!r.load){
  if(!r.stock)return
  r.stock--;r.load=1
 }
 r.distance=Math.min(r.distance+dt*6,r.load?limit:2*r.length)
 if(r.load&&r.distance===r.length&&deliver()){r.load=0;r.delivered++}
 if(r.distance===2*r.length)r.distance=0
}

// A full store must never draw water. Other crops retain the timed refill.
export function irrigate(r,tank){
 if(r.crop!=='Beans'||!r.irrigated||r.stock>=6||tank.water<2)return false
 tank.water-=2
 tank.used+=2
 r.stock++
 return true
}

// Match the local X axis of the rendered plank span. The road datum is
// zero, with the tops of the planks flush with the wagon's travel height.
export const freightBridges=[
 {x:-63,z:22.6,length:9,yaw:.06,width:3.6},
 {x:-25,z:26.9,length:7,yaw:-.1,width:3.6}
]
export const deckTop=.05
export function freightDeck(x,z){
 return freightBridges.find(b=>{
  const dx=x-b.x,dz=z-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw)
  return Math.abs(dx*c-dz*s)<=b.length/2&&Math.abs(dx*s+dz*c)<=b.width/2-.105
 })
}
