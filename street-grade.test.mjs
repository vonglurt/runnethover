import assert from 'node:assert/strict'
import {civic,street} from './districts.js'
import {people,support} from './street-walk.js'

function peak(track,n){
 let last=support(...track(0)),rise=0
 for(let j=1;j<=n;j++){
  const y=support(...track(2*Math.PI*j/n))
  rise=Math.max(rise,Math.abs(y-last))
  last=y
 }
 return rise
}
for(let i=0;i<5;i++){
 const lanes=[-.43,0,.43].map(offset=>peak(a=>street(i,a,offset),2048))
 const routes=people.filter(p=>p.district===i).map(p=>peak(p.track,448))
 const worst=Math.max(...lanes,...routes)
 console.log(civic[i][0],worst)
 assert.ok(worst<=.250001)
}
