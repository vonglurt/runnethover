import assert from 'node:assert/strict'
import {westernPaths} from './western-paths.js'
import {height,doorPaths,pads} from './terrain.js'
import {support} from './street-walk.js'
import {lots} from './districts.js'
const {sin,cos,hypot,abs,ceil,max}=Math
function audit(original){
 const counts={}
 for(const {name,x,z,X,Z,width} of westernPaths(original)){
  const d=hypot(X-x,Z-z),n=ceil(d/.05),m=ceil(width/.05)
  const row=counts[name]??={samples:0,buried:0}
  for(let i=-ceil(n*width/2/d);i<=n;i++)for(let k=0;k<=m;k++){
   const side=width*(k/m-.5)
   if(i<0&&hypot(i*d/n,side)>width/2)continue
   row.samples++
   if(height(x+(X-x)*i/n+(Z-z)*side/d,z+(Z-z)*i/n-(X-x)*side/d)>0)row.buried++
  }
 }
 return counts
}
const before=audit(true),after=audit(false)
for(const [name,row] of Object.entries(after))console.log(name,before[name].buried,'->',row.buried,'of',row.samples)
let worst=0
assert.equal(doorPaths.length,lots.length+6)
for(const [i,steps] of doorPaths.entries()){
 let last=pads[i].level
 for(const s of steps){
  worst=max(worst,abs(s.level-last))
  for(let j=-10;j<=10;j++)for(let k=-4;k<=4;k++){
   const a=s.w*j*.099999,b=s.d*k*.249999
   const y=height(s.x+a*cos(s.yaw)+b*sin(s.yaw),s.z-a*sin(s.yaw)+b*cos(s.yaw))
   assert.ok(y<=s.level&&y>=s.base,'Tread support '+i)
  }
  last=s.level
 }
 const s=steps.at(-1)
 const drop=abs(support(s.x+s.d*sin(s.yaw),s.z+s.d*cos(s.yaw),0)-last-.06)
 worst=max(worst,drop)
 if(drop>.25)console.log('drop',i,drop)
}
console.log('Doors',doorPaths.length,'maximum step',worst)
assert.ok(worst<=.250001)
for(const row of Object.values(after))assert.equal(row.buried,0)
