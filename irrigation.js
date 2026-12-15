// The three gates are repaired from the rim down. Water units are abstract.
export const levels=['Upper','Middle','Lower']
export const capacity=3
export function cascade(){
 return {water:[0,0,0],inflow:0,spill:0,used:0,closed:false}
}
export function release(c,repaired){
 let flow=4
 c.inflow+=flow
 for(let i=0;i<repaired&&flow;i++){
  if(i===1&&c.closed)break
  const held=Math.min(capacity-c.water[i],flow)
  c.water[i]+=held
  flow-=held
 }
 c.spill+=flow
}
export function harvest(c,deliver){
 for(const [i,amount] of c.water.entries()){
  if(amount!==capacity)continue
  if(!deliver(levels[i]))break
  c.water[i]=0
  c.used+=capacity
 }
}
