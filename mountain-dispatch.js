import {alignment} from './mountain-deck.js'
import {routes,sample} from './walks.js'

const dt=.05,pace=1.85,clearance=2.6
let site
function survey(){
 const points=alignment(true).map(([x,,z])=>[x,z]),distances=[0]
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i],[a,b]=points[i-1]
  distances.push(distances[i-1]+Math.hypot(x-a,z-b))
 }
 const road={points,distances,length:distances.at(-1)}
 const arms={}
 for(const to of ['iron','quartz']){
  const r=routes.find(r=>r.from==='peak'&&r.to===to)
  let end=0
  // Reserve the whole approach from its outermost close point to the rim.
  for(let d=0;d<r.length;d+=.1){
   const p=sample(r,d)
   if(points.some(([x,z])=>(x-p.x)**2+(z-p.z)**2<clearance**2))end=d
  }
  arms[to]={r,end:end+1}
 }
 return {road,arms}
}

// Requests own the entire crossing, including both mine approaches.
// A paused owner retains its place until it physically exits the zone.
export function crossing(){
 let owner=null
 const queue=[]
 return {
  request(id){
   if(id!==owner&&!queue.includes(id))queue.push(id)
   if(owner===null)owner=queue.shift()
   return owner===id
  },
  leave(id){
   if(id===owner)owner=null
  }
 }
}

export function dispatchTrial(from,action,guard=true,arrival=1){
 site??=survey()
 const {road,arms}=site
 const a=arms[from],b=arms[from==='iron'?'quartz':'iron']
 const lock=crossing()
 // Signed walker distance is zero at the rim. Start just outside the gate.
 let d=-a.end-.1,dir=1,pause=0,entered=false,done=false,changed=false
 let closest
 let held=0,walkWait=0,nearest=Infinity,contacts=0
 const carts=[0,1,2].map(id=>({id,arrival:arrival+id*2,d:0,wait:0,done:false}))
 const order=[]
 for(let tick=0;tick<4800;tick++){
  const time=tick*dt
  if(!done){
   if(!entered&&d+pace*dt>=-a.end){
    if(lock.request('walk')){
     entered=true
     held=Math.ceil((a.end+b.end)/pace/dt)
    }else walkWait+=dt
   }
   if(entered||d+pace*dt< -a.end){
    if(!changed&&d>=0){
     changed=true
     if(action==='reverse')dir=-1
     if(action!=='walk')pause=120
    }
    if(pause)pause--
    else d+=dir*pace*dt
    if(entered&&!guard&&--held===0)lock.leave('walk')
    if(entered&&(d< -a.end||d>b.end)){
     lock.leave('walk')
     done=true
    }
   }
  }
  const walker=sample(d<0?a.r:b.r,Math.abs(d))
  for(const c of carts){
   if(c.done||time<c.arrival)continue
   if(!lock.request(c.id)){c.wait+=dt;continue}
   const p=sample(road,c.id%2?c.d:road.length-c.d)
   const gap=Math.hypot(p.x-walker.x,p.z-walker.z)
   if(gap<nearest){
    nearest=gap
    closest={cart:{...p,yaw:p.yaw+(c.id%2?0:Math.PI)},walker:{...walker,yaw:walker.yaw+(dir*(d<0?-1:1)<0?Math.PI:0)}}
   }
   if(gap<clearance)contacts++
   c.d+=6*dt
   if(c.d>=road.length){
    c.done=true
    order.push(c.id)
    lock.leave(c.id)
   }
  }
  if(done&&order.length===3)break
 }
 return {closest,order,done,walkWait,wait:carts.map(c=>c.wait),contacts,nearest,exit:dir===1?b.r.to:a.r.to}
}
