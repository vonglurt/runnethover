const {sin,cos,max,min,abs,round}=Math
export const shore=x=>160+1.6*cos(.18*x)+.8*sin(.49*x)-.014*max(0,abs(x)-13)**2
export const stream=z=>9+2.3*cos((z-138)*.36)+.8*sin(z*.73)
export const bridle=z=>z<=94?0:z<136?-2.9*sin((z-94)*Math.PI/42):z<148?2.7*sin((z-136)*Math.PI/12):-5*(1-cos((min(158,z)-148)*Math.PI/10))
export function southLand({heights,idx,reserve,landscape}){
 const forest=[],foam=[],river=[]
 for(let z=92;z<163;z++)for(let x=-64;x<64;x++){
  const u=x+.5,v=z+.5,k=idx(x,z),dist=abs(u-bridle(v))
  const edge=min(shore(u)-v,58-abs(u)+2*cos(.42*v))
  const grain=sin(x*17+z*37)*cos(x*41-z*11)
  // Protect the race corridors and leave the tide pool rims untouched.
  if(z>=134&&edge>0){
   const taper=min(1,(v-134)/7)
   const ridge=10*max(0,1-abs(v-141-2.4*sin(.21*u))/10)**1.6*min(1,abs(u)/22)*taper
   const sand=edge<6+sin(u*.24)
   let y=sand?(edge<1? -1:edge<2.2?-.75:edge<3.4?-.25:0):min(1,(edge-5)/5)*max(0,ridge*(1+.16*grain))
   let color=sand?(edge<2.2?0xc59d69:edge<3.4?0xe2b678:0xffdf9a):y>5?0x507754:grain>.3?0x88b85f:0x86ab53
   const bank=abs(u-stream(v)),width=1.25+max(0,v-151)*.26
   if(z>=136&&bank<width+2){
    y=bank<width?max(-1,1.25-(v-136)*.1):max(y,1.6-(v-136)*.09)
    color=bank<width?0x42b9be:0xeed293
    if(bank<width)river.push([u,round(y*4)/4,v])
   }
   if(z===134&&y>=0){
    y=max(-.5,min(.25,heights[idx(x,z-1)]/4+.5))
    color=0xefd092
   }
   const yard=u> -17&&u<1&&v<147
   if(yard&&z>=135){y=0;color=0x99bc61}
   if(z>=136&&!sand&&!yard&&dist>4&&bank>width+3&&grain>.39&&z%2===0&&x%2===0){
    forest.push([u,round(y*4)/4,v,grain])
   }
   if(edge<1&&grain>.15)foam.push([u,v])
   heights[k]=round(y*4)
   reserve[k]=color
  }
  if(dist<2.25&&z<=158){
   heights[k]=0
   reserve[k]=dist<1.45?0xe9bb78:0xf3d391
  }
 }
 landscape.beach.grass=landscape.beach.grass.filter(([x,,z])=>abs(x-bridle(z))>2.25&&z<134)
 return {forest,foam,river}
}
