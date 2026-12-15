// A fictional eroded volcanic arc over older carbonate rock. Coordinates are
// world units. These footprints describe a scenario, not a deposit predictor.
const {hypot,sin,cos,atan2,exp}=Math
export function ring(x,z){
 const a=atan2(z+57,x+50)
 return hypot(x+50,z+57)-24-1.4*sin(3*a)-.8*cos(5*a)
}
export function relief(x,z,old,noise){
 const d=ring(x,z)
 if(d>22||z>=-12)return old
 const a=atan2(z+57,x+50)
 const rim=23+3*cos(4*a)+2*sin(7*a)
 const basin=5.5+.35*noise+1.8*exp(-((d+15)**2)/28)
 const y=basin+(rim-basin)*exp(-((d/(d<0?6:12))**2))+noise*.65
 const fade=Math.min(1,(22-d)/11,Math.max(0,(-z-12)/10))
 return old+(y-old)*fade
}
export function host(x,z){
 const stock=hypot(x+79,z+51)
 if(stock<5)return 'porphyry'
 if(stock<8&&Math.abs(z+45+.15*(x+79))<1.3)return 'skarn'
 if(x>-34&&Math.abs(ring(x,z))<1.4&&z< -50&&z> -66)return 'vein'
 return ''
}
export const sites=[
 {name:'Copper mine',x:-79,z:-51,rock:'porphyry',ore:'Copper',color:0xc48a43,note:'Chalcopyrite and bornite in a weathered porphyry stock.'},
 {name:'Iron mine',x:-79,z:-45,rock:'skarn',ore:'Iron',color:0x595965,note:'Magnetite where the hot intrusion altered older limestone.'},
 {name:'Quartz vein',x:-25,z:-57,rock:'vein',ore:'Electrum',color:0xffecad,note:'Gold and silver in a shallow quartz vein along a ring fracture.'}
]
// Cubic contour traverses connected by short hairpins.
const bends=[
 [-36,-12,-43,-14,-54,-13,-62,-14],
 [-62,-14,-71,-15,-70,-21,-61,-20],
 [-61,-20,-55,-19,-46,-21,-40,-20],
 [-40,-20,-30,-19,-31,-27,-40,-26],
 [-40,-26,-48,-25,-55,-28,-61,-27],
 [-61,-27,-69,-26,-68,-34,-60,-33],
 [-60,-33,-57,-32,-53,-32,-50,-33]
]
export const ascent=[]
for(const [i,b] of bends.entries())for(let k=i?1:0;k<=360;k++){
 const t=k/360,u=1-t
 const axis=j=>u**3*b[j]+3*u*u*t*b[j+2]+3*u*t*t*b[j+4]+t**3*b[j+6]
 ascent.push([axis(0),i===0?3*t*t:(i+t)*3,axis(1)])
}
// Flat growing beds with a raised lip between successive road traverses.
export function bench(x,z){
 if(x< -61||x> -41)return null
 const row=[-16.75,-23.1,-29.85].findIndex((mid,i)=>Math.abs(z-mid-.48*sin(x*.34+i))<1.95)
 if(row<0)return null
 const edge=Math.abs(z-[-16.75,-23.1,-29.85][row]-.48*sin(x*.34+row))>1.25||x< -60||x> -42
 return {level:4.5+6*row+(edge?.25:0),edge}
}

export function foundry(){
 return {carried:null,remaining:[6,4,3],ore:[0,0,0],tin:0,bronze:0,iron:0,sluices:0}
}
export function work(s,action,i){
 if(action==='pack'&&s.carried===null&&s.remaining[i]>0){s.remaining[i]--;s.carried=i}
 if(action==='unload'&&s.carried!==null){s.ore[s.carried]++;s.carried=null}
 if(action==='mine'&&s.remaining[i]>0){s.remaining[i]--;s.ore[i]++}
 if(action==='trade'&&s.ore[2]){s.ore[2]--;s.tin++}
 if(action==='cast'&&s.ore[0]>=2&&s.tin){s.ore[0]-=2;s.tin--;s.bronze++}
 if(action==='smelt'&&s.ore[1]){s.ore[1]--;s.iron++}
 if(action==='repair'&&s.bronze&&s.iron&&s.sluices<3){s.bronze--;s.iron--;s.sluices++}
}
