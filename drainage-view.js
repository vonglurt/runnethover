import {beaconFlow,stormDepth,dryPaddies,fillPaddies,tickPaddies} from './paddies.js'
import {rates} from './spring.js'
import {catchments,pulse,tankCapacity,toggleTank,season,advanceSeason,rainStatus,raining} from './drainage.js'

export function drainageView(land,{group,box,mesh},fields){
 let paddies=dryPaddies(),lastOut=0,discharge=0
 const root=group(land,0,0,0)
 root.visible=false
 let basins=catchments(),weather=season()
 const showers=group(land,0,0,0)
 const drops=Array.from({length:64},(_,i)=>
  box(showers,0x92e8f6,11+12*((i*.618)%1),0,24+11*((i*.413)%1),.04,.66,.04))
 // The inlet taps the western path above the field. The pipe slopes
 // from the bottom of the tank to the eastern edge of the beans.
 function buildTank(x,z){
  const body=group(land,x,0,z)
  mesh(body,'disk',0x765a44,0,.42,0,4.8,.84,4.8)
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12
   box(body,0xb79065,2.16*Math.sin(a),1.65,2.16*Math.cos(a),.63,1.74,.29).rotation.y=a
  }
  const water=mesh(body,'disk',0x39bcda,0,1,0,4.15,.12,4.15)
  return {body,water}
 }
 const first=buildTank(18.5,26.5),second=buildTank(19.5,32.5)
 const connector=box(second.body,0xb8723f,-.5,.86,-3,.42,.38,2.2)
 connector.rotation.y=Math.atan2(1,6)
 const pipe=group(first.body,0,0,0)
 pipe.rotation.y=-Math.atan2(4.5,6)
 box(pipe,0xb8723f,0,.61,4.7,.42,.38,5.6).rotation.x=.1
 const views=basins.map(({path},i)=>{
  const g=group(root,0,0,0)
  const color=i?0x69e5ff:0x35e2bb
  for(const [j,{x,y,z}] of path.entries()){
   const prev=path[j-1]||path[j]
   const drop=prev.y-y
   box(g,color,x+.5,y+.14,z+.5,1.04,.22,1.04)
   if(drop)box(g,color,(x+prev.x+1)/2,y+.14+drop/2,(z+prev.z+1)/2,.54,drop,1)
  }
  const {x,y,z}=path.at(-1)
  const pool=mesh(g,'disk',color,x+.5,y+.23,z+.5,1,.2,1)
  const bead=mesh(g,'ball',0xfff6c1,0,0,0,1.15,1.15,1.15)
  return {g,pool,bead}
 })
 function tick(active,time){
  const {water,capacity}=basins[0].tank
  second.body.visible=capacity>tankCapacity
  // Both connected tanks share one water level.
  first.water.visible=second.water.visible=water>0
  first.water.position.y=second.water.position.y=.85+water/capacity*1.55
  showers.visible=raining(weather)
  if(showers.visible)drops.forEach((drop,i)=>drop.position.y=2+(1-(i*.41+time*1.7)%1)*9)
  root.visible=active
  if(!active)return
  basins.forEach(({path,held,input},i)=>{
   const {g,pool,bead}=views[i]
   g.visible=input>0
   pool.scale.x=pool.scale.z=held*1.65
   const d=(time*.28%1)*(path.length-1),j=Math.floor(d)
   const a=path[j],b=path[j+1]
   bead.position.set(a.x+.5+(b.x-a.x)*(d-j),a.y+1+(b.y-a.y)*(d-j),a.z+.5+(b.z-a.z)*(d-j))
  })
 }
 function reset(){basins=catchments();weather=season();paddies=dryPaddies();lastOut=discharge=0}
 function advance(){
  advanceSeason(weather,basins)
  tickPaddies(paddies,fields,weather,raining(weather))
 }
 function rain(wind){
  pulse(basins,wind)
  fillPaddies(paddies,fields,stormDepth*basins[0].last/12)
 }
 function toggle(button){
  button(weather.running?'Pause season':weather.ticks?'Resume season':'Start season',()=>{weather.running=!weather.running})
 }
 function panel(button,back,visit){
  button('Equal rain',()=>rain(0))
  button('From west',()=>rain(-1))
  button('From east',()=>rain(1))
  toggle(button)
  button('Dry reset',()=>{
   const capacity=basins[0].tank.capacity
   reset()
   basins[0].tank.capacity=capacity
  })
  button('Cistern',visit)
  button('Divide',back)
  return basins.map((b,i)=>(i?'East plain':'Farm valley')+' · In '+b.input+' · Soil '+b.soil+' · Held '+b.held+' · Spill '+b.spill).join('\n')+
   '\nCistern '+basins[0].tank.water+'/'+basins[0].tank.capacity+' · Overflow '+basins[0].tank.overflow+' · '+rainStatus(weather)
 }
 function storage(button){
  const tank=basins[0].tank
  const locked=tank.water>tankCapacity
  const name=locked?'Drain to 6 to unlink':tank.capacity===tankCapacity?'Link second tank':'Unlink tank'
  button(name,()=>toggleTank(tank),locked)
 }
 function snapshot(){
  return {weather,paddies,basins:basins.map(({path,...state})=>state)}
 }
 function restore(data){
  weather=data.weather
  paddies=data.paddies;lastOut=paddies.river;discharge=0
  basins.forEach((b,i)=>Object.assign(b,data.basins[i]))
 }
 return {snapshot,restore,tick,reset,panel,toggle,storage,advance,
  get weather(){return weather},get paddies(){return paddies},get showers(){return raining(weather)},
  divert(rate,dt){
   const split=beaconFlow(paddies,weather,rate,dt,fields)
   discharge=dt?Math.max(0,paddies.river-lastOut)/dt:0
   lastOut=paddies.river
   return split
  },
  get discharge(){return discharge},
  get intakeOpen(){return paddies.intake==='open'||(paddies.intake==='auto'&&weather.running)},
  get flow(){return {...rates(basins[0].tank.spring),paused:!weather.running&&weather.ticks>0}},get status(){return rainStatus(weather)},get tank(){return basins[0].tank}}
}
