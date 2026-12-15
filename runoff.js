// A sealed 11 by 7 plot. Soil and water use the same integer height units.
const scale=256
export const width=11,depth=7
export const index=(x,z)=>x+z*width
const sum=a=>a.reduce((a,b)=>a+b,0)
export function field(){
 const soil=Array.from({length:width*depth},(_,i)=>18-2*Math.floor(i/width))
 const rocks=soil.map(()=>0)
 for(const x of [4,5,6])rocks[index(x,2)]=1
 const s={soil,rocks,tilled:false,stack:0}
 refill(s)
 return s
}
export function refill(s){
 s.water=s.soil.map(()=>0)
 for(const x of [4,5,6])s.water[index(x,0)]=40*scale
 s.tick=0;s.running=false
}
export function stackStone(s){
 if(s.tick||s.running||s.stack>=3)return
 const x=[5,4,6][s.stack]
 s.rocks[index(x,2)]--
 s.rocks[index(0,0)]++
 s.stack++
}
export function till(s){
 if(s.tick||s.running||s.tilled||s.stack<3)return
 for(let z=1;z<depth;z++){
  s.soil[index(5,z)]-=6
  for(const x of [4,6])s.soil[index(x,z)]+=3
 }
 s.tilled=true
}
export function totals(s){
 return {water:sum(s.water)/scale,soil:sum(s.soil),stones:sum(s.rocks),bed:sum(s.water.slice(index(4,6),index(7,6)))/scale,center:s.water[index(5,6)]/scale}
}
export const waterAt=(s,i)=>s.water[i]/scale
export function flow(s){
 const next=s.water.slice()
 const level=s.water.map((w,i)=>w+(s.soil[i]+s.rocks[i]*9)*scale)
 for(let i=0;i<level.length;i++){
  if(!s.water[i])continue
  const x=i%width
  const neighbors=[i-width,i+width]
  if(x>0)neighbors.push(i-1)
  if(x<width-1)neighbors.push(i+1)
  const lower=neighbors.filter(j=>level[j]<level[i]-1)
  const demand=sum(lower.map(j=>level[i]-level[j]))
  // Bound every transfer by the old supply, preserving symmetry at forks.
  const fraction=Math.min(1/8,s.water[i]/demand)
  for(const j of lower){
   const amount=Math.floor((level[i]-level[j])*fraction)
   next[i]-=amount;next[j]+=amount
  }
 }
 s.water=next
 if(++s.tick>=40)s.running=false
}
