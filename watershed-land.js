import {drainX,drainStart,drainEnd,west,north,flumeX,flumeEnd} from './rice-flume.js'
import {windGrade,saddle} from './divide.js'
import {northRows} from './grid.js'
import {beaches} from './beaches.js'
import {channel,rivers} from './highlands.js'
import {ascent} from './geology.js'
const {min,max,abs,hypot,sin,cos,round}=Math
const ease=t=>{t=min(1,max(0,t));return t*t*(3-2*t)}
const lake=channel(rivers[0],-66)
// Control points are x, south, surface level and half width. Keep grade
// linear along each reach so a bend cannot introduce a local uphill step.
// The trail blends its shoulder over 2.65 units. The supported road trial
// still met one dike at 3.0 and cleared at 3.25 (experiment 89).
export const shelfClearance=3.25
// Reserved colours of open channel cells, shared with the crossing checks.
export const channelColors=[0x289eaf,0x46beba]
// Old town was built on the datum: the well, five houses, the green and its
// paths all stand at zero. Hold the foothill back from this seat and let it
// rise over the blend beyond (experiment 90).
export const seat={a:[-8,-2],b:[10,-3],radius:10.5,blend:9}
export function seatDistance(x,z){
 const [ax,az]=seat.a,[bx,bz]=seat.b,ux=bx-ax,uz=bz-az
 const t=min(1,max(0,((x-ax)*ux+(z-az)*uz)/(ux*ux+uz*uz)))
 return hypot(x-ax-ux*t,z-az-uz*t)-seat.radius
}
const fork=[-24,17,-.5,2],mouth=[-86,57,-1,3]
export const reaches=[
 [[lake.x,-66,18,2],[-101,-57,17,2],[-99,-46,15,1.8],[-108,-31,12,2.6],[-101,-18,10,1.7],[-106,-8,8,2],[-106,0,8,2]],
 [[-106,1,7,2],[-106,4,0,2],[-106,8,-.25,6],[-116,10,-.5,3],[-126,16,-.75,2],[-145,12,-1,3]],
 // East of the Old town seat, wide at the Pond bend span, then east of the fish pond.
 [[5,-80,32,3],[1,-67,23,2],[10,-53,16,2],[6,-40,11,2.5],[14,-28,6,2],[17,-17,.25,1.7],[21.5,-8,0,1.5],[21.5,0,-.25,1.5],[20,4.5,-.25,2],[22,9,-.25,1.5],[22,12,-.25,1.5],[21,15.5,-.25,1.7],[10,19.5,-.5,2],[-6,16,-.5,1.8],fork],
 [fork,[-25,27,-.5,1.6],[-23,38,-.75,2],[-25,49,-.75,2],[-38,54,-.75,1.8],[-51,51,-.75,1.7],[-63,53,-1,2],mouth],
 [fork,[-36,15,-.5,1.5],[-49,18,-.5,1.5],[-62,20,-.5,2],[-64,33,-.75,2],[-61,45,-.75,1.8],[-66,53,-1,2],mouth],
 [mouth,[-98,60,-1,2],[-101,68,-1,2.3],[-112,78,-1,4]],
 [mouth,[-91,64,-1,2],[-87,71,-1,2],[-96,87,-1,3]],
 // A distributary leaves the Juniper stream before Beacon Falls.
 [[-105,-27,11,.95],[-98,-26,8.5,.95],[-92,-23,6,.95],[-84,-22,4.5,1],[drainX,drainStart-1,3.75,.82]],
 // Lower terrace tailwater and the old rim flume meet on the plain.
 [[drainX,drainEnd,.25,.82],[-75,8.5,0,.87],[-68,7.5,0,.95],[-62,10,-.25,.95],[flumeX,11,-.25,1]],
 [[flumeX,flumeEnd,3.5,1],[-55,-5,2.5,1.3],[-57,0,1,1],[-55,6,0,1],[flumeX,11,-.25,1],[flumeX,17.5,-.5,1]]
]
export function shapeLand({heights:h,reserve,idx,W,H,sea}){
 const color=new Uint32Array(h.length),rice=[],flows=[]
 const eligible=new Uint8Array(h.length)
 for(let i=0;i<h.length;i++){
  const x=i%W-W/2+.5,z=Math.floor(i/W)-northRows+.5
  if(reserve[i])continue
  // A hooked spit broadens the cape beyond the two protected loops.
  if(z>106&&x> -86&&x<76){
   const beach=131+2.4*cos(.09*x+1)+.85*sin(.24*x)-.016*max(0,abs(x+6)-38)**2-z
   const hook=4.6-hypot((x+61)/3,z-125-3*sin(.13*x))
   const depth=max(beach,hook)
   if(depth>0){
    h[i]=max(h[i],depth<2?-3:depth<4?-1:round(3*ease((depth-4)/5)*(.5+.5*sin(.3*x+z))))
    if(depth<9+2*sin(x*.22))color[i]=depth<2?0xf6dfa6:0xe9c77e
   }
  }
  // Sediment accumulates beyond the old shore, outside the horse cape.
  if(x< -82&&z>47){
   const fan=hypot((x+91)/22,(z-58)/20)+.06*sin(.43*x+.35*z)+.04*cos(.55*z)
   if(fan<1){
    h[i]=max(h[i],fan<.62?0:-2)
    color[i]=fan<.65?0x9db65f:0xe9cd93
   }
  }
  if(h[i]<=sea*4)continue
  // Extend the windward shoulder below the rugged upper peaks.
  if(z<10&&z> -61){
   const west=ease((-x-74)/19)*ease((x+141)/22)
   const middle=ease((x+15)/15)*ease((30-x)/12)*ease(seatDistance(x,z)/seat.blend)
   const foot=12*ease((7-z+3*sin(x*.2))/54)*max(west,middle)
   const spur=(8+6*ease(-z/46))*ease((27-abs(x+109+4*sin(z*.17)))/22)*ease((7-z)/10)
   h[i]=max(h[i],round(4*max(foot,spur)))
   if((west||middle)&&z< -6&&h[i]<65)eligible[i]=1
  }
  const edge=hypot(max(0,abs(x)-42),z-88)
  if(z>55&&h[i]<10&&(edge>33+sin(x*.19)&&!color[i]))color[i]=0xe8c886
 }
 // Move a quarter-block to the lower neighbour across steep faces.
 for(let pass=0;pass<3;pass++){
  const src=h.slice()
  for(let i=0;i<h.length;i++)if(eligible[i])for(const j of [i+1,i+W]){
   if(!eligible[j]||abs(src[i]-src[j])<5)continue
   const step=Math.sign(src[i]-src[j])
   h[i]-=step;h[j]+=step
  }
 }
 // A single bowed hillside, benched at seven equal elevation intervals.
 // The switchback shelf is graded later. Keep every dike clear of the
 // tread, its blended shoulder and the surveyed cart deck beside it.
 const shelf=ascent.filter(([x,,z])=>z> -13-shelfClearance&&x< -41+shelfClearance)
 const tier=new Uint8Array(h.length)
 for(let z=-13;z<17;z++)for(let x=-80;x< -41;x++){
  const i=idx(x-west,z-north),u=x+59-.26*z-2*sin(z*.21)
  const grade=z+u*u*.018+1.4*sin(x*.24)
  const width=15+2*cos(z*.33)-.018*z*z
  const band=Math.ceil((16-grade)/4)
  if(abs(u)>width||band<1||band>7)continue
  if(shelf.some(([a,,b])=>hypot(x+.5-a,z+.5-b)<shelfClearance))continue
  tier[i]=band
  h[i]=2*band
 }
 tier.forEach((level,i)=>{
  if(!level)return
  const rim=[i+1,i-1,i+W,i-W].some(j=>tier[j]<level||!tier[j])
  if(rim){h[i]++;reserve[i]=0x999346}
  else{
   reserve[i]=level%2?0x63b7a0:0x72c6ad
   rice.push([i%W-W/2+.5,h[i]/4,Math.floor(i/W)-northRows+.5])
  }
 })
 // One narrow notch per dike. The field above sets the spillway lip.
 const spillways=[]
 for(let z=drainStart+1;z<drainEnd;z++){
  const i=idx(drainX,z)
  if(reserve[i]!==0x999346)continue
  h[i]=h[i-W]
  reserve[i]=0x46beba
  spillways.push({x:drainX,z,y:h[i]/4})
 }
 // Blend the displaced fields into the western foothills. Keep the
 // southern floodplain low and leave the mine shelf outside this skirt.
 const ledge=new Map()
 tier.forEach((band,i)=>{
  if(!band)return
  const x=i%W-W/2,z=Math.floor(i/W)-northRows
  for(let u=x-6;u<=x+6;u++)for(let v=z-6;v<=z+6;v++){
   const j=idx(u,v),d=hypot(u-x,v-z)
   if(tier[j]||reserve[j]||d>=6||d>=ledge.get(j)?.d||v>=7||u>=-69)continue
   ledge.set(j,{band,d})
  }
 })
 for(const [i,{band,d}] of ledge)h[i]=round(h[i]+(band*2-h[i])*ease(1-d/6))
 const nearest=new Map()
 for(const line of reaches){
  const samples=[]
  flows.push(samples)
  for(let k=1;k<line.length;k++){
  const a=line[k-1],b=line[k],p=line[k-2]||a,q=line[k+1]||b
  for(let n=0;n<=96;n++){
   const t=n/96,s=1-t
   const curve=j=>a[j]*s+b[j]*t+.5*s*t*(s*(2*a[j]-p[j]-b[j])+t*(2*b[j]-a[j]-q[j]))
   const x=curve(0),z=curve(1),y=a[2]*s+b[2]*t,r=a[3]*s+b[3]*t
   if(n%4===0)samples.push([x,z])
   const apron=flows.length>7?2:z< -10?6:2
   for(let u=Math.floor(x-r-apron);u<=x+r+apron;u++)for(let v=Math.floor(z-r-apron);v<=z+r+apron;v++){
    const i=idx(u,v),d=hypot(u+.5-x,v+.5-z)-r
    if(d>apron||reserve[i]||h[i]<=sea*4||d>=nearest.get(i)?.d)continue
    nearest.set(i,{d,y,apron})
   }
  }
 }
 }
 for(const [i,{d,y,apron}] of nearest){
  if(d<=0){
   h[i]=round(y*4)
   reserve[i]=channelColors[d< -1?0:1]
  }else{
   const bank=y<=.25&&i%W-W/2< -68&&Math.floor(i/W)-northRows>=9?0:max(0,y+.25)
   const level=round(h[i]+(bank*4-h[i])*ease(1-d/apron))
   // A raised bank would bury the house lots at the edge of the seat.
   if(level>h[i]&&seatDistance(i%W-W/2+.5,Math.floor(i/W)-northRows+.5)<0)continue
   h[i]=level
   color[i]=y<=-1?0xe7cb90:0x739956
  }
 }
 // Cut the headgate through the northern dike at the highest tier.
 const gate=idx(drainX,drainStart-1)
 h[gate]=15;reserve[gate]=channelColors[1]
 // Spread the east bank into the hillside, preserving the channel and
 // the crest. Follow the curving saddle more closely across the trail bed.
 const windBed=new Set()
 for(let x=22;x<37;x++)for(let z=-11;z<17;z++){
  const i=idx(x,z)
  if(reserve[i])continue
  const across=abs(z+.5-saddle(x+.5))
  const bank=ease((34-x)/8)*ease((10-abs(z-4))/6)
  const trail=ease((5.5-across)/4)
  if(!bank&&!trail)continue
  const grade=windGrade(x+.5)
  const shoulder=min(h[i]/4,grade+.09*across**2)
  const natural=h[i]/4+(shoulder-h[i]/4)*bank
  // Keep the whole tread above the highest corner of each quarter-step.
  const bed=Math.floor(windGrade(x-.25)*4)/4
  h[i]=round(4*(natural+(bed-natural)*trail))
  if(across<=1.5)windBed.add(i)
 }
 const beach=beaches({heights:h,reserve,idx,color,sea})
 return {rice,color,flows,beach,windBed,spillways}
}
