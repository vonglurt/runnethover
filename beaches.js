// Offshore sand accumulates along the two flanks. The southern grid
// originally ended at z=136. The pine ridge joins this dune belt at z=134.
const {hypot,abs,max,min,sin,cos,round}=Math
const pools=[[-64,121,4,2.5],[-53,126,6,2.7],[-40,129,3.5,2],
 [-30,126,5,2.3],[-17,127,2.8,1.6],[12,127,6,2.5],[29,128,4,2],
 [50,125,5,2.5],[65,118,4.5,2.3],[-81,100,3.2,5],[82,94,3,4.5]]
export const tide=t=>-.66+.19*sin(t*Math.PI/24)
export function beaches({heights,reserve,idx,color,sea}){
 const water=[],grass=[],rocks=[]
 let added=0,dunes=0
 for(let z=78;z<135;z++)for(let x=-95;x<=95;x++){
  const i=idx(x,z)
  if(reserve[i])continue
  const u=x+.5,v=z+.5
  const radius=hypot(max(0,abs(u)-42),v-88)
  if(radius<31)continue
  const limit=45+1.3*sin(.22*u+.11*v)+.7*cos(.32*v)+1.3*cos(.17*u)
  const depth=min(limit-radius,134.7-v)
  if(depth<=0)continue
  if(heights[i]<=4*sea)added++
  const wave=sin(.19*u+.16*v)+.4*cos(.32*u-.27*v)
  const ridge=radius-34.8-1.4*wave
  const dune=max(0,1-abs(ridge)/3.9)**1.6*(2.45+.75*sin(.22*u+.21*v))
  const grain=sin(153*x+71*z)*cos(17*x+59*z)
  let bed=depth<1.3?-.85:depth<2.8?-.45:.1+grain*.13+dune
  let sand=depth<1.3?0xcda875:depth<2.8?0xe1bd82:dune>1.25?0xf5d795:0xedc880
  let basin=false
  for(const [a,b,w,h] of pools){
   if(abs(u-a)>w*1.5||abs(v-b)>h*1.5)continue
   const d=hypot((u-a+.6*sin(v*1.12))/w,(v-b+.4*sin(.79*u))/h)+grain*.09
   if(d<1.42)basin=true
   if(d<1){
    bed=-1
    reserve[i]=d<.63?0x208c95:0x51bdb0
    water.push([u,v,d])
   }else if(d<1.42){
    bed=max(-.25,round((.12+grain*.38)*4)/4)
    sand=grain>.08?0x887862:0xd6b37c
    if(grain>.27)rocks.push([u,bed,v,grain])
   }
  }
  if(!basin&&dune>.5&&depth>3){
   dunes++
   if(grain>.57)grass.push([u,round(bed*4)/4,v])
  }
  heights[i]=round(4*bed)
  color[i]=sand
 }
 // Close shallow gaps where the outer rock lip meets the open coast.
 const wet=new Set(water.map(([x,z])=>idx(x,z)))
 for(const [x,z] of water)for(const [u,v] of [[x-1,z],[x+1,z],[x,z-1],[x,z+1]]){
  const i=idx(u,v)
  if(wet.has(i)||reserve[i]||heights[i]>=-1)continue
  if(heights[i]<=4*sea)added++
  heights[i]=-1
  color[i]=0x99846b
  rocks.push([u,-.25,v,.57])
 }
 return {water,grass,rocks,added,dunes}
}
