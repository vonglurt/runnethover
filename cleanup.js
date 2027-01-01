// One street steward per district. Leaves accumulate at a fixed bend.
// Save the shift start alongside the town clock so reloading halfway
// through a carry neither spawns a second bag nor loses the first.
// Drop times correspond to level verges along the five inner rings.
export const pickup=i=>5+2*i,drop=i=>[11.25,22.75,17.25,25.25,21.25][i]
export function cleanup(time,start,{speed,district}){
 const elapsed=Math.max(0,time-start),lap=2*Math.PI/speed
 const completed=Math.floor(elapsed/lap)+Number(elapsed%lap>=drop(district))
 const t=elapsed%lap
 return {completed,carrying:t>=pickup(district)&&t<drop(district),leaves:t<pickup(district)||t>=lap-12}
}
