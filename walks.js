import {cityShift,saddle,farmGap,windGrade} from './divide.js'
import {height,trail,minePaths} from './terrain.js'
import {lakePoint,lakeLength} from './lake.js'
import {deckTop} from './freight.js'

// The two ends of an edge share a named stop. Either end can be the departure.
export const stops={
 town:['Old town',-2,0,'Three paths meet between the orchard and the village.'],
 pears:['Pear grove',-13.3,-7.1,'Six pear trees shelter the path to the hills.'],
 spring:['Spring bridge',-19,4,'Look downstream from the timber crossing.'],
 fork:['High pass',-36,-12,'Take the eastern stairs to quartz or the switchbacks to the rim.'],
 peak:['Caldera rim',-50,-33,'Look north into the collapsed volcanic basin.'],
 iron:['Iron mine',...minePaths[0].at(-1),'A limestone contact marks the iron workings.'],
 copper:['Copper mine',...minePaths[1].at(-1),'Follow the west ledge back to the iron workings.'],
 quartz:['Quartz vein',...minePaths[2].at(-1),'Trade electrum for tin at the rim foundry.'],
 rice:['Rice trail',-37,9,'Follow the Beacon Falls trail west past the seven rice terraces.'],
 falls:['Beacon falls',-94,8,'The lighthouse stands above the cascade to the west.'],
 koi:['Pond bend',6,6,'Watch the koi below the village green.'],
 divide:['Wind pass',37,saddle(37),'Old Town lies west. The hillside city opens to the east.'],
 gap:['Mill gap',farmGap,20,'The road drops south to the farms below the spur.'],
 library:['East library',26+cityShift,12,'The library garden opens onto the city lanes.'],
 fields:['Farm lane',-20,38,'Wheat grows to the west and beans to the east.'],
 sails:['Sail club',-34,65,'Two sails mark the north shore of Willow Lake.'],
 pier:['South pier',-34,113,'The timber pier reaches back into the lake.']
}
export const signWidth=.82
export function signPosition(id){
 // Leave the entire south landing clear, including the turn to Farm lane.
 if(id==='gap')return [farmGap+2.5,21.5]
 if(id==='peak')return [-49.5,-36.5]
 if(id==='fork')return [-37.5,-14.5]
 const [,x,z]=stops[id]
 return [x+.96,z+.46]
}
// Timber spans over the watershed channels. The renderer draws the same
// rectangles: local X follows the walk and the planks sit on the freight datum.
export const footbridges=[
 // Six planks at Pond bend, aligned with the Wind pass route. The river
 // bends back west here, below the Boathouse (experiment 90).
 {name:'Pond bend',x:20,z:4,length:6,yaw:-.345,width:3},
 {name:'Mill gap',x:-20,z:17,length:6,yaw:Math.PI/2,width:3},
 {name:'Paddy foot',x:-42,z:16,length:6,yaw:Math.PI/2,width:2.5},
 {name:'River bend',x:-58.72,z:18.62,length:9,yaw:-.398,width:1.8}
]
export function footDeck(x,z){
 return footbridges.find(b=>{
  const dx=x-b.x,dz=z-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw)
  return Math.abs(dx*c-dz*s)<=b.length/2&&Math.abs(dx*s+dz*c)<=b.width/2
 })
}
// Cross at the paddy foot, follow the south bank, then leave it early so
// the long span stays clear of the squash cart bridge.
export const fallsTrail=[[-42,11],[-42,21],[-54,20.6],[-64,16.4],[-75,12],[-87,10]]
const halfLake=Array.from({length:159},(_,i)=>{
 const {x,z}=lakePoint(lakeLength*(1-(i+1)/160)/2)
 return [x,z]
})
const links=[
 ['town','pears',[[-5,-2],[-9,-2.6],[-13.3,-3.1]]],
 ['town','spring',[[-6,.3],[-10,0],[-14,.6],[-15.1,4],[-16.1,4]]],
 ['town','koi',[[1,2],[3.4,4.6]]],
 ['koi','divide',[[9,4],[15,3.3],[17,3],...[20,23,26,29,32,35].map(x=>[x,saddle(x)])]],
 ['divide','library',[...[40,43,46,49,52].map(x=>[x,saddle(x)]),[55,5],[55,12]]],
 ['pears','fork',[[-17,-7.1],[-21,-11],[-27,-9],[-33,-10]]],
 ['fork','peak',trail.slice(1,-1).map(([x,,z])=>[x,z]),'mountain'],
 ['peak','iron',minePaths[0].slice(1,-1),'mine'],
 ['iron','copper',minePaths[1].slice(1,-1),'mine'],
 ['peak','quartz',minePaths[2].slice(1,-1),'mine'],
 ['spring','rice',[[-22.6,4],[-23.6,4],[-26,6.7],[-30,9]]],
 ['rice','fork',[[-36,3],[-38,-4]]],
 ['rice','falls',fallsTrail],
 ['rice','gap',[[-32,13],[-23,13],[-20,14]]],
 ['spring','gap',[[-22.6,4],[-23.6,4],[-24,10],[-20,15]]],
 ['gap','fields',[[-20,24]]],
 ['fields','sails',[[-20,46],[-20,61],[-25,64]],'boardwalk'],
 ['sails','pier',halfLake,'lake']
]
const coords=id=>stops[id].slice(1,3)
// Round corners with cubic Bézier arcs. Leave the bridge approaches straight.
function footpath(vertices){
 const result=[vertices[0]]
 for(let i=1;i<vertices.length-1;i++){
  const p=vertices[i]
  if(p[1]===4&&p[0]<0){result.push(p);continue}
  function toward(q){
   const t=Math.min(.4,2/Math.hypot(q[0]-p[0],q[1]-p[1]))
   return p.map((v,j)=>v+(q[j]-v)*t)
  }
  const a=toward(vertices[i-1]),b=toward(vertices[i+1])
  for(let k=0;k<=12;k++){
   const t=k/12,u=1-t
   result.push(p.map((v,j)=>u**3*a[j]+3*t*u*v+t**3*b[j]))
  }
 }
 return [...result,vertices.at(-1)]
}
export function buildRoute([from,to,via,kind]){
 const vertices=[coords(from),...via,coords(to)]
 const points=kind?vertices:footpath(vertices)
 let length=0
 const distances=points.map(([x,z],i)=>{
  if(i)length+=Math.hypot(x-points[i-1][0],z-points[i-1][1])
  return length
 })
 return {from,to,kind,points,distances,length}
}
export const routes=links.map(buildRoute)
export function connectStairs(path){
 const quartz=routes.find(r=>r.to==='quartz')
 const join=quartz.points.findIndex(([x,z])=>x===path.at(-1).x&&z===path.at(-1).z)
 if(join<0)throw Error('Missing quartz stair landing')
 const via=path.slice(1).map(p=>[p.x,p.z]).concat(quartz.points.slice(join+1,-1))
 const stairs=buildRoute(['fork','quartz',via,'stairs'])
 stairs.levels=path.map(p=>p.y)
 stairs.quartz=quartz
 stairs.start=quartz.distances[join]
 routes.push(stairs)
 return stairs
}
export const choices=id=>routes.filter(r=>r.from===id||r.to===id)
export const other=(r,id)=>r.from===id?r.to:r.from
function deck(x,z){
 // The existing spring bridge spans the creek. A raised boardwalk crosses the cape rim.
 if(z===4&&x>=-23.6&&x<=-15.1)return Math.min(.42,(-15.1-x)*.42,(x+23.6)*.42)
 if(x===-20&&z>=46&&z<=61)return Math.min(2.5,(z-46)*.44,(61-z)*.54)
 if(footDeck(x,z))return deckTop
 return 0
}
function horizontal(r,d){
 const {distances,points}=r
 let a=0,b=points.length-1
 while(b-a>1){
  const m=(a+b)>>1
  if(distances[m]<=d)a=m
  else b=m
 }
 const dx=points[b][0]-points[a][0],dz=points[b][1]-points[a][1]
 const t=Math.max(0,Math.min(1,(d-distances[a])/(distances[b]-distances[a])))
 const x=points[a][0]+dx*t,z=points[a][1]+dz*t
 return {x,z,yaw:Math.atan2(dx,dz),a,t}
}
function sampleGround(r,d){
 const {x,z}=horizontal(r,d)
 return footDeck(x,z)?deckTop:height(x,z)
}
// The protected switchbacks sometimes cross a taller voxel at a hairpin.
// Bound the grade in both directions on a common 0.05 unit sampling grid.
for(const route of routes){
 if(route.kind!=='mountain'&&route.kind!=='mine'&&route.from!=='divide'&&route.to!=='divide')continue
 const profile=Array.from({length:Math.ceil(route.length*20)+1},(_,i)=>sampleGround(route,i/20))
 for(let i=1;i<profile.length;i++)profile[i]=Math.max(profile[i],profile[i-1]-.05)
 for(let i=profile.length-2;i>=0;i--)profile[i]=Math.max(profile[i],profile[i+1]-.05)
 route.profile=profile
}
export function sample(r,d){
 if(r.sampleAt)return r.sampleAt(d)
 const {x,z,yaw,a,t}=horizontal(r,d)
 if(r.to==='divide'&&x>=22)return {x,z,yaw,y:windGrade(x)}
 if(r.levels){
  const end=r.levels.length-1
  if(a>=end)return sample(r.quartz,r.start+(d-r.distances[end]))
  return {x,z,yaw,y:r.levels[a]*(1-t)+r.levels[a+1]*t}
 }
 let y=Math.max(height(x,z),deck(x,z))
 if(r.profile){
  const {profile}=r
  const i=Math.floor(d*20)
  y=profile[i]+((profile[i+1]??profile[i])-profile[i])*(d*20-i)
 }
 return {x,z,y,yaw}
}
export function journey(id='town'){
 return {at:id,seen:new Set([id]),route:null,paused:false,fast:false,steps:0,d:0,dir:1}
}
export function depart(w,r,network=routes){
 if(w.route||!network.includes(r)||(r.from!==w.at&&r.to!==w.at))return
 w.dir=w.at===r.from?1:-1
 w.d=w.dir===1?0:r.length
 w.route=r;w.paused=false
}
export function walker(w){
 if(!w.route){
  const [x,z]=coords(w.at)
  return {x,z,y:Math.max(height(x,z),deck(x,z)),yaw:w.yaw??.3}
 }
 const p=sample(w.route,w.d)
 if(w.dir<0)p.yaw+=Math.PI
 return p
}
export function advanceWalk(w,dt){
 if(!w.route||w.paused)return
 const old=w.d
 w.d=Math.max(0,Math.min(w.route.length,old+w.dir*dt*(w.fast?4.5:1.85)))
 w.steps+=Math.abs(w.d-old)
 w.yaw=walker(w).yaw
 if(w.dir===1?w.d>=w.route.length:w.d<=0){
  w.at=w.dir===1?w.route.to:w.route.from
  w.seen.add(w.at);w.route=null
 }
}
export const destination=w=>w.dir===1?w.route.to:w.route.from
export const left=w=>w.dir===1?w.route.length-w.d:w.d
