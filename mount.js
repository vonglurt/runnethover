import {Vector3} from 'three/webgpu'
export const duration=2.2
function ease(t,a,b){
 const f=Math.max(0,Math.min(1,(t-a)/(b-a)))
 return f*f*(3-2*f)
}
// Coordinates relative to Fern. Both boots begin on the raised mounting block.
export function mountPose(build,t){
 const leg=build?.46:.49
 const rise=ease(t,.25,.52),swing=ease(t,.46,.78),sit=ease(t,.78,1)
 const pelvis=new Vector3(-.81+.38*rise+.43*swing, .55+2*leg+.07,0)
 pelvis.y+=(1.985-pelvis.y)*rise-.155*sit
 const lean=Math.sin(Math.PI*t)
 const legs=[-1,1].map(side=>{
  const left=side<0
  const hip=pelvis.clone()
  hip.x+=side*(.414*swing)
  hip.z=-side*.125*(1-rise)
  const ankle=new Vector3(-.81,.65,-side*.15)
  if(left){
   ankle.y+=.49*ease(t,0,.16)
   ankle.x+=.396*ease(t,.1,.25)
   ankle.z-=.02*rise
  }else{
   const lift=ease(t,.25,.53),over=ease(t,.53,.8),drop=ease(t,.8,1)
   ankle.x+=.12*lift+1.104*over
   ankle.y+=1.35*lift-.86*drop
   ankle.z-=.48*lift;ankle.z+=.76*drop
  }
  const delta=ankle.clone().sub(hip)
  const reach=Math.sqrt(leg*leg-delta.lengthSq()/4)
  const axis=delta.normalize()
  const pole=new Vector3(left?-.38*(1-rise):-.85*(1-swing)+1.45*(swing-sit),left?0:1.8*(rise-sit),1)
  pole.addScaledVector(axis,-pole.dot(axis)).normalize()
  const knee=hip.clone().lerp(ankle,.5).addScaledVector(pole,reach)
  return {hip,knee,ankle,side}
 })
 return {pelvis,legs,lean,travel:0}
}
