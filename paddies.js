import {drainX,west,north} from './rice-flume.js'

// One game water unit covers ten cells to depth one. The dikes rise .25.
export const rim=.22,unit=.1,stormDepth=.117
export function paddyLayout(rice){
 const fields=Array.from({length:7},(_,i)=>({base:(7-i)/2,cells:[]}))
 for(const [x,y,z] of rice){
  // Low furrows follow the central spillway. Shallow shelves at the
  // outer edges emerge first as water is lost to seepage and evaporation.
  const offset=Math.abs(x-drainX)
  const floor=Math.min(.18,.011*offset*(.85+.15*Math.cos((z+north)*.7+(x+west)*.31)))
  fields[7-y*2].cells.push({x,z,floor})
 }
 for(const field of fields){
  field.cells.sort((a,b)=>a.floor-b.floor)
  let sum=0
  for(const [i,cell] of field.cells.entries()){
   cell.threshold=(i*cell.floor-sum)*unit
   sum+=cell.floor
  }
  field.capacity=(field.cells.length*rim-sum)*unit
 }
 return fields
}
export function dryPaddies(){
 return {intake:'auto',water:Array(7).fill(0),rain:0,irrigation:0,loss:0,river:0}
}
export function validPaddies(s,fields){
 return ['auto','open','closed'].includes(s.intake)&&s.water.length===fields.length&&s.water.every((v,i)=>v>=0&&v<=fields[i].capacity)&&
  [s.rain,s.irrigation,s.loss,s.river].every(v=>v>=0)&&
  Math.abs(s.rain+s.irrigation-s.loss-s.river-s.water.reduce((a,b)=>a+b,0))<1e-6*(1+s.rain+s.irrigation)
}
// Invert the volume curve at each shelf. Both rendering and the gauge
// use the same count of submerged cells and level above the furrow.
export function surface(field,volume){
 if(!volume)return {depth:0,wet:0}
 const {cells}=field
 let lo=0,hi=cells.length
 while(lo<hi){
  const mid=(lo+hi)>>1
  if(cells[mid].threshold<volume)lo=mid+1
  else hi=mid
 }
 const last=cells[lo-1]
 return {wet:lo,depth:last.floor+(volume-last.threshold)/(unit*lo)}
}
export function fillPaddies(s,fields,rainDepth,irrigation=0){
 s.irrigation+=irrigation
 let flow=irrigation
 for(const [i,field] of fields.entries()){
  const rain=rainDepth*unit*field.cells.length
  s.rain+=rain
  const total=s.water[i]+rain+flow
  s.water[i]=Math.min(field.capacity,total)
  flow=total-s.water[i]
 }
 s.river+=flow
}
export function tickPaddies(s,fields,weather,showers){
 if(!weather.running&&weather.ticks)return
 // The west-facing paddies catch direct rain over the same three-second
 // storms as the farm, separately from water collected by the bean cistern.
 if(showers)fillPaddies(s,fields,stormDepth/180)
 for(let i=0;i<fields.length;i++){
  if(!s.water[i])continue
  const {wet}=surface(fields[i],s.water[i])
  const lost=Math.min(s.water[i],unit*(.0032*wet+.0009*fields[i].cells.length)/60)
  s.water[i]-=lost
  s.loss+=lost
 }
}

// Juniper lake outflow splits above Beacon Falls. Keep at least three
// quarters in the falls and limit the ditch to its conveyance capacity.
export function beaconFlow(s,weather,rate,dt,fields){
 const open=s.intake==='open'||(s.intake==='auto'&&weather.running)
 const paused=weather.ticks>0&&!weather.running
 const branch=open&&!paused?Math.min(.085,rate*.25):0
 if(branch>0)fillPaddies(s,fields,0,branch*dt)
 return {branch,falls:rate-branch}
}
