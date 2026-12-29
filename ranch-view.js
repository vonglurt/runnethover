// Split-rail paddock and cedar barn face the bridle path.
export function ranchScene(parent,{group,mesh,box,ball},land){
 const wood=0x754328,cream=0xffe7ac
 const barn=group(parent,-10,0,138)
 box(barn,0xad462f,0,1.85,0,8,3.7,5)
 for(let i=-7;i<=7;i++)box(barn,0x8e392b,i*.5,1.85,2.53,.065,3.7,.09)
 for(const s of [-1,1]){
  box(barn,0x254953,0,4.31,1.45*s,8.9,.3,3.45).rotation.x=s*.49
  box(barn,cream,3.88*s,1.87,2.59,.18,3.74,.16)
  box(barn,wood,s*.85,1.46,2.61,1.67,2.92,.17)
  box(barn,cream,s*.85,1.46,2.73,.15,3.28,.08).rotation.z=s*.5
  box(barn,cream,s*2.78,2.13,2.6,1.3,1.24,.14)
  box(barn,0x395766,s*2.78,2.13,2.7,1.07,1,.12)
 }
 box(barn,cream,0,3.35,2.58,8,.22,.15)
 for(let j=0;j<=6;j++){
  box(barn,wood,-6+2*j,.65,8,.18,1.3,.18)
  if(j<6)for(const h of [.45,1])box(barn,cream,-5+2*j,h,8,2,.12,.12)
 }
 for(const [x,z,c] of [[-13,143,0x924721],[-8,144,0xf5d49e]]){
  const pony=group(parent,x,0,z);pony.rotation.y=x===-13?.85:-1.2
  ball(pony,c,0,1.22,0,.83,.88,1.92)
  for(const a of [-1,1])for(const b of [-1,1]){
   box(pony,c,a*.23,.56,b*.6,.17,1.12,.19)
   box(pony,wood,a*.23,.09,b*.6,.19,.18,.23)
  }
  box(pony,c,0,1.76,.73,.45,1.05,.55).rotation.x=.42
  box(pony,c,0,2.15,1.14,.47,.44,.92).rotation.x=.33
  box(pony,0x43332a,0,1.83,.47,.23,1.18,.19).rotation.x=.42
  box(pony,wood,0,.94,-1,.22,1,.22).rotation.x=.24
  for(const a of [-1,1]){
   box(pony,c,a*.16,2.48,.9,.12,.26,.14)
   ball(pony,0x301e19,a*.237,2.22,1.14,.07,.09,.09)
  }
 }
 for(const [x,y,z,g] of land.forest){
  box(parent,wood,x,y+1.4,z,.45,2.8,.45)
  for(let j=0;j<3;j++){
   const w=3.4+g-j*.79
   mesh(parent,'cone',[0x17493f,0x23624c,0x498654][j],x,y+2+j*1.32+g,z,w,3.8,w)
  }
 }
 // Keep surf outside the static scenery batch so its swash stays animated.
 const surf=group(parent.parent,0,0,0)
 for(const [x,z] of land.foam)box(surf,0xb9fff0,x,-.93,z,1.2,.045,.26)
 for(const [x,y,z] of land.river)if(Math.sin(x*11+z*7)>.7)box(parent,0xa3eeea,x,y+.025,z,.68,.04,.12)
 const hut=group(parent,-15,0,155)
 box(hut,0xe3ad65,0,1,0,3,2,2.6)
 box(hut,0x358589,0,2.1,0,3.6,.32,3.3)
 box(hut,wood,1.51,.84,0,.12,1.68,.91)
 box(hut,cream,0,1.25,1.31,1.42,.92,.08)
 return t=>{surf.position.z=.35*Math.sin(t*1.4);surf.position.y=.04*Math.cos(t*1.4)}
}
