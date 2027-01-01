import {crofts,driveway,track} from './harbor.js'

export const growers=[
 ['Mira','Beans',0x629c47],['Otis','Squash',0xe9a433],['Bea','Peas',0x84ab47],
 ['Kit','Kale',0x469560],['Lin','Carrots',0xe9812c]
]
export const marketLink=t=>[83.6+1.45*Math.sin(t*Math.PI),3.66+Math.max(0,15-17*t)*.25,10+t*(track(83.6)[2]-10)]
// One basket carrier uses the narrow lane at a time. The receiving stall
// sits just below the houses, clear of the street traffic above it.
export const lanes=crofts.map(([x,z,y])=>{
 const points=[[x,y+.08,z+1]]
 const segment=(n,at)=>{for(let i=1;i<=n;i++)points.push(at(i/n))}
 segment(20,t=>driveway(x,z,y,1-t))
 segment(Math.ceil(Math.abs(x-83.6)*2),t=>track(x+(83.6-x)*t))
 segment(12,t=>marketLink(1-t*.27))
 let length=0
 const stations=points.map(([x,y,z],i)=>{
  if(i)length+=Math.hypot(x-points[i-1][0],z-points[i-1][2])
  return {x,y,z,d:length}
 })
 return {stations,length}
})
export function gardenState(){
 return {active:false,carrier:-1,next:0,priority:-1,d:0,returning:false,plots:growers.map(()=>({tend:0,rain:0,ready:false,delivered:0}))}
}
const integer=n=>Number.isSafeInteger(n)&&n>=0
export function eligible(g,i){
 return g.active&&integer(i)&&i<g.plots.length&&i!==g.carrier&&g.plots[i].ready
}
export function prioritize(g,i){
 if(i!==-1&&!eligible(g,i))return false
 g.priority=i
 return true
}
export function validGardens(g){
 return g.plots.length===lanes.length&&g.plots.every(p=>integer(p.tend)&&p.tend<240&&integer(p.rain)&&p.rain<=360&&integer(p.delivered)&&(!p.ready||p.rain===360))&&
  (g.priority===-1||eligible(g,g.priority))&&integer(g.next)&&g.next<lanes.length&&g.d>=0&&(g.carrier===-1?g.d===0&&!g.returning:
   integer(g.carrier)&&g.carrier<lanes.length&&g.d<=lanes[g.carrier].length&&
   (g.returning||g.plots[g.carrier].ready))
}
// A full pair of three-second showers matures a bed. Stagger the pick
// through the dry interval. A full basket keeps its plot reserved.
export function gardenStep(g,weather,showers,deliver){
 if(!g.active||!weather.running)return false
 const phase=(weather.ticks-1)%3600
 let changed=false
 for(const [i,p] of g.plots.entries()){
  if(i!==g.carrier&&(!p.ready||p.tend))p.tend=(p.tend+1)%240
  if(showers&&p.rain<360)p.rain++
  if(p.rain===360&&!p.ready&&phase>=1080+i*90){p.ready=true;changed=true}
 }
 if(g.carrier===-1){
  // A one-time choice borrows the lane without advancing normal rotation.
  // Give a selected grower time to walk from the bed to the driveway.
  if(g.priority!==-1){
   if(g.plots[g.priority].tend)return changed
   g.carrier=g.priority
   g.priority=-1
   changed=true
  }else for(let j=0;j<lanes.length;j++){
   const i=(g.next+j)%lanes.length
   if(g.plots[i].ready&&!g.plots[i].tend){
    g.carrier=i
    g.next=(i+1)%lanes.length
    changed=true
    break
   }
  }
  if(g.carrier===-1)return changed
 }
 const i=g.carrier,p=g.plots[i],step=3.6/60
 if(g.returning){
  g.d=Math.max(0,g.d-step)
  if(!g.d){g.carrier=-1;g.returning=false;changed=true}
 }else{
  g.d=Math.min(lanes[i].length,g.d+step)
  if(g.d===lanes[i].length){
   const [name,crop,color]=growers[i]
   if(deliver('East Crofts · '+name+' · '+crop,color)){
    p.ready=false;p.rain=0;p.delivered++;g.returning=true;changed=true
   }
  }
 }
 return changed
}
export function gardener(g,i){
 const [x,z,y]=crofts[i]
 if(i!==g.carrier){
  const d=g.plots[i].tend/40
  return {x,y:y+.08,z:z+1-Math.min(d,6-d),yaw:d<3?Math.PI:0,steps:d,moving:!g.plots[i].ready||d>0}
 }
 const {stations,length}=lanes[i]
 const b=Math.max(1,stations.findIndex(p=>p.d>=g.d)),a=stations[b-1],p=stations[b],t=(g.d-a.d)/(p.d-a.d)
 return {x:a.x+t*(p.x-a.x),y:a.y+t*(p.y-a.y),z:a.z+t*(p.z-a.z),
  yaw:Math.atan2(p.x-a.x,p.z-a.z)+(g.returning?Math.PI:0),steps:g.d,moving:g.d<length}
}
