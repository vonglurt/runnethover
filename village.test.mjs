import {homes} from './village.js'
import assert from 'node:assert/strict'
for(const {x,z,yaw,r,w,d,name} of homes){
 const dx=Math.sin(yaw),dz=Math.cos(yaw)
 assert(Math.hypot(x+dx*r-10,z+dz*r+3)<1e-8)
 for(let i=0;i<=100;i++){
  const X=4+4.25*i/100-x,Z=-3-z
  assert(Math.abs(X*dz-Z*dx)>w/2+.52||Math.abs(X*dx+Z*dz)>d/2+.52)
 }
 console.log(name,'faces well, approach clear')
}
