// Keep the original field coordinates for the bed contours and saved
// stage-volume curves. Only their position on the island changes.
export const west=24,north=9
export const flumeX=-56.5,flumeEnd=-8.5
export const drainX=flumeX-west,drainStart=flumeEnd-north,drainEnd=17.5-north
const roadLevels=[5,4.99,4.98,4.97,4.96,4.95,4.52,4.09]

// Keep the fall shallow over the road. Custom profiles reproduce the
// straight spans in the original clearance trials.
export function flume(x=-53.5,levels=roadLevels){
 const pieces=[],turn=levels===roadLevels,last=levels.length-1
 for(const [i,y] of levels.entries()){
  const z=-16+i
  if(i>=6){
   const drop=levels[i-1]-y
   pieces.push({x,y:y+drop/2,z:z-.5,w:1.15,h:drop,d:.12,water:true})
  }
  for(const side of [-1,1]){
   if(turn&&i===last&&side<0)continue
   if(i===0||(!turn&&i===last))pieces.push({x:x+side*.65,y:y-.5,z,w:.2,h:1,d:.24})
   pieces.push({x:x+side*.65,y,z,w:.2,h:.44,d:1.04})
  }
  if(!turn||i!==last)pieces.push({x,y,z,w:1.16,h:.16,d:1.05,water:true})
 }
 if(turn){
  // Leave an opening in each rail for the inlet and the outfall.
  const width=x-flumeX,mid=(x+flumeX)/2,y=levels[last],z=flumeEnd-.5
  pieces.push({x:mid,y,z,w:width+1.16,h:.16,d:1.05,water:true})
  for(const side of [-1,1])pieces.push({x:mid+side*.58,y,z:z+side*.65,w:width,h:.44,d:.2})
  pieces.push({x:flumeX-.65,y,z,w:.2,h:.44,d:1.45})
  const drop=y-3.5
  pieces.push({x:flumeX,y:y-drop/2,z:flumeEnd,w:.74,h:drop,d:.36,water:true})
 }
 return pieces
}
