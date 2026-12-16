import {height,lakeLevel} from './terrain.js'
import {lift} from './highlands.js'

// Track only storm water above the permanent lake. Sample windward
// slopes on the inside of the rim, excluding the submerged floor.
export function crater(){
 let rise=0,count=0
 for(let x=-72;x<=-28;x++)for(let z=-79;z<=-35;z++){
  if(Math.hypot(x+50,z+57)>22||height(x,z)<=lakeLevel)continue
  rise+=lift(height,x,z)
  count++
 }
 return {rate:.5+4*rise/count,storage:0,input:0,loss:0,spill:0,ditch:0,bypass:0,used:0}
}
export function refill(c,rain,dt){
 const input=c.rate*rain*dt
 c.input+=input
 c.storage+=input
 const loss=Math.min(c.storage,.18*dt)
 c.loss+=loss
 c.storage-=loss
 const spill=Math.max(0,c.storage-4)
 c.storage-=spill
 c.spill+=spill
 const saved=Math.min(spill,12-c.ditch)
 c.ditch+=saved
 c.bypass+=spill-saved
}
export function divert(c){
 if(c.ditch<4)return false
 c.ditch-=4
 c.used+=4
 return true
}
