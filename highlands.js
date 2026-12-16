// A broad uplifted spine wraps behind the older caldera. Keep the original
// southern coastline and leave the western cone and its mine pads intact.
const {abs,sin,cos,hypot,min,max,exp}=Math
const clamp=t=>min(1,max(0,t))
const ease=t=>clamp(t)**2*(3-2*clamp(t))
export function uplift(x,z,old){
 if(z>=-27||z< -133)return old
 const outer=151-14*cos(x*.038)+6*sin(z*.14)
 const edge=min(outer-abs(x),z+128+4*sin(x*.09),-27-z)
 if(edge<=0)return old
 const apron=ease((hypot(x+50,z+57)-31)/12)
 const u=x+6*sin(z*.088)+3*cos(x*.11+z*.06)
 const crest=-94+6*sin(x*.064)+3*cos(x*.16)
 const d=abs(z-crest)
 const folds=abs(sin(u*.102)+.38*cos(z*.17+u*.06))
 const ridge=38+12*cos(u*.14+z*.11)+9*sin(u*.2-z*.08)-11*folds
 const slope=exp(-((d/(z<crest?24:49))**2))
 const rock=1.3*sin(x*.84+z*.31)+.8*cos(z*.91-x*.42)
 const base=12.95+ridge*slope+rock
 return max(old,-1.25+ease(edge/15)*apron*(base+1.25))
}

// Positive Z is south. Each channel crosses one flat lake before the outlet.
export const rivers=[
 {name:'Juniper',side:-1,x:-106,head:-103,end:-29,lake:-70,level:18,phase:0},
 {name:'Cloudwater',side:1,x:88,head:-101,end:-29,lake:-66,level:19,phase:1},
 {name:'North Beck',side:0,x:19,head:-97,end:-132,lake:-113,level:22,phase:2}
]
function riverX(r,t){
 const bend=sin(9*t+r.phase)*5+2*sin(22*t)
 return r.x+bend+(r.side?(r.side*158-r.x)*ease((t-.52)/.48):0)
}
export function channel(r,z){
 const south=r.side!==0
 const t=(z-r.head)/(r.end-r.head)
 const x=riverX(r,t)
 // Overlap the neighbouring voxel row even where the bend runs east-west.
 const step=1/(r.end-r.head)
 const span=max(abs(x-riverX(r,t-step)),abs(x-riverX(r,t+step)))
 const halfWidth=max(1.45,(span+1.1)/2)
 const d=(z-r.lake)*(south?1:-1)
 const radius=south?7:4
 const top=r.level+max(0,-d-radius)*(42-r.level)/(abs(r.lake-r.head)-radius)
 const y=top-(r.level+1.25)*ease((d-radius)/(abs(r.end-r.lake)-radius))
 return {x,y,z,width:halfWidth+(south?6:3)*max(0,1-(d/radius)**2)**.5}
}
export function cutRiver(x,z,h){
 for(const r of rivers){
  if((z-r.head)*(z-r.end)>0)continue
  const p=channel(r,z),distance=abs(x-p.x)-p.width
  if(distance>=10)continue
  if(distance<=0)return [p.y,true]
  const bank=p.y+(min(1,distance)*.65+distance*1.15)*ease(abs(r.end-z)/12)
  return [bank+(h-bank)*ease(distance/10),false]
 }
 return [h,false]
}

// Sample the rise encountered by air travelling north from the sea.
export function lift(height,x,z){
 return clamp((height(x,z)-height(x,z+8))/12)*ease(height(x,z)/22)
}
export function watershed(height){
 const basins=rivers.map(r=>{
  let rise=0,count=0
  const clouds=[]
  for(let x=r.x-26;x<=r.x+26;x+=2)
  for(let z=r.side?-94:-124;z<(r.side?-43:-98);z+=2){
   const rate=lift(height,x,z)
   rise+=rate
   count++
   if(rate>.25)clouds.push({x,y:height(x,z),z,rate})
  }
  return {r,clouds,rise:rise/count,storage:0,rain:0,out:0,total:0,input:0}
 })
 return {basins,time:0,mode:'Auto'}
}
export function humidity(w,phase=0){
 return w.mode==='Clear'?0:w.mode==='Rain'?1:
  .12+.88*(.5+.5*sin(w.time*.24+phase))**2
}
export function weatherStep(w,dt){
 w.time+=dt
 for(const b of w.basins){
  b.rain=humidity(w,b.r.phase)*(.08+3*b.rise)
  b.input+=b.rain*dt
  b.storage+=b.rain*dt
  // A lake holds back part of each pulse even after the rain stops.
  const released=b.storage*(1-exp(-dt/6))
  b.storage-=released
  b.total+=released
  b.out=dt?released/dt:0
 }
}
