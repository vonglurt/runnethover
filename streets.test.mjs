import assert from 'node:assert/strict'
import {height,landings,doorPaths} from './terrain.js'
import {paving,plazas,covers} from './streets.js'
const {sin,cos,abs,max}=Math
let count=0,worst=0
for(const [i,steps] of doorPaths.entries()){
 const t=steps.at(-1),s=sin(t.yaw),c=cos(t.yaw)
 const local=[...paving,...plazas].filter(p=>abs(p.x-t.x)<6&&abs(p.z-t.z)<6)
 let gap=0,unpainted=0
 for(const distance of [.001,.12,.24,2*landings[i].d+.003])for(let k=-20;k<=20;k++){
  const x=t.x+s*(t.d+distance)+c*t.w*k/20,z=t.z+c*(t.d+distance)-s*t.w*k/20
  const tiles=local.filter(p=>covers(p,x,z))
  if(!tiles.some(p=>p.top>=height(x,z)))unpainted++
  const y=max(height(x,z),...tiles.map(p=>p.top))
  gap=max(gap,abs(y-t.level-.06))
 }
 if(gap>.250001||unpainted){console.log(i,gap.toFixed(3),unpainted);count++}
 worst=max(worst,gap)
}
console.log('joins',doorPaths.length,'failed',count,'worst',worst)
assert.equal(count,0)
