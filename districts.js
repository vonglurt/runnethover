import {cityShift} from './divide.js'
const {cos,sin,PI}=Math
export const civic=[
 ['Firehouse',33,-12,0xb53823,'A tower and two engine bays mark the northern firehouse.'],
 ['Courthouse',62,-14,0x777987,'Steps and stone columns face the public green.'],
 ['Library',33,12,0x25605a,'A reading garden sits beneath the copper roof.'],
 ['Museum',62,11,0xab6d38,'A domed gallery overlooks the southern foothills.'],
 ['Police station',87,-1,0x254973,'The blue clock tower marks the eastern approach.'],
 ['Hilltop estate',47,-1,0x385370,'The emperor’s hall looks across the five neighborhoods.'],
 ['Beacon falls',-110,-4,0xb73d32,'The western beacon rises above a cascading spring.'],
 ['Rice terraces',-55,4,0x649452,'Flooded paddies follow the foot of the bluff.']
]
for(const place of civic.slice(0,6))place[1]+=cityShift
export function street(i,a,offset=0){
 const [,x,z]=civic[i],b=a+.9*i
 const r=7.3+.54*sin(b*3)+.4*cos(b*2)+offset
 return [x+r*cos(a),z+r*sin(a)]
}
export const lots=[]
for(let i=0;i<5;i++){
 for(let j=0;j<16;j++){
  const a=PI/180*(90*Math.floor(j/4)+17.6+18.3*(j%4)+1.15*sin(j*7+i))
  const [x,z]=street(i,a,2.35+.49*sin(j*3.7))
  lots.push({x,z,yaw:-a-PI/2+.19*sin(i+4*j),i,a})
 }
}

// South-facing apron. The western edge eases down into Old town and
// the grade reaches zero before the depot and farm road.
export function hillside(x,z){
 const taper=t=>Math.max(0,Math.min(1,t))
 x-=cityShift
 const edge=taper((x-20)/13)*taper((109-x)/12)
 return Math.min(13,Math.max(0,(25-z)*.25))*edge*taper((z+43)/16)
}
