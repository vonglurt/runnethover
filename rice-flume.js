// Each reach overlaps its neighbour. Keep the fall shallow over the road,
// then spill down into the lower bench beyond the south shoulder.
export function flume(x=-53.5,levels=[5,4.99,4.98,4.97,4.96,4.95,4.52,4.09,3.66]){
 const pieces=[]
 for(const [i,y] of levels.entries()){
  const z=-16+i
  if(i>=6){
   const drop=levels[i-1]-y
   pieces.push({x,y:y+drop/2,z:z-.5,w:1.15,h:drop,d:.12,water:true})
  }
  if(i===0||i===8)for(const side of [-1,1])pieces.push({x:x+side*.65,y:y-.5,z,w:.2,h:1,d:.24})
  for(const side of [-1,1])pieces.push({x:x+side*.65,y,z,w:.2,h:.44,d:1.04})
  pieces.push({x,y,z,w:1.16,h:.16,d:1.05,water:true})
 }
 return pieces
}
