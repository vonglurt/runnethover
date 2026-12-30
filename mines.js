import {orderBook,dispatch,receive} from './foundry-orders.js'
import {pump,startLift,advanceLift,liftView,sump} from './water-lift.js'
import {cascade,release,harvest,capacity} from './irrigation.js'
import {foundry,sites,work} from './geology.js'
import {height,beds,idx} from './terrain.js'

export function mines(land,fixed,{group,box,mesh},irrigatePaddies){
 const drawLift=liftView(land,fixed,{group,box,mesh})
 const pools=[0,1,2].map(()=>group(land,0,0,0))
 const crops=[0,1,2].map(()=>group(land,0,0,0))
 for(let z=-32;z<=-14;z++)for(let x=-61;x<=-42;x++){
  if(beds[idx(x,z)]!==2)continue
  const y=height(x,z),row=2-(y-4.5)/6
  if(x===Math.floor(sump.x)&&z<=Math.floor(sump.z)+1)continue
  const plot=crops[row]
  box(pools[row],0x48b9c8,x+.5,y+.04,z+.5,1,.07,1)
  mesh(plot,'cone',0xb2d756,x+.5,y+.48,z+.5,.53,.91,.53)
  mesh(plot,'cone',0x729538,x+.24,y+.38,z+.62,.35,.67,.35)
 }
 for(const {x,z,color} of sites){
  const g=group(fixed,x,height(x,z),z)
  mesh(g,'gem',0x62594e,0,1,-.8,5.2,4.6,3.5)
  box(g,0x27252a,0,1,.9,2.2,2,.35)
  for(const side of [-1,1]){
   box(g,0x88502e,side*1.14,1,1.2,.3,2.4,.36)
   mesh(g,'gem',color,side*1.83,.38,1.28,1,.94,.92)
  }
  box(g,0xd39955,0,2.26,1.2,3,.4,.5)
  for(const x of [-.52,.52])box(g,0x454148,x,.1,1.65,.12,.13,1.8)
 }
 let s,site,c,lift,orders
 function reset(){
  lift=pump();drawLift(lift)
  s=foundry();orders=orderBook();site=-1;c=cascade()
  update()
 }
 function update(){
  crops.forEach((g,i)=>{
   g.visible=c.water[i]===capacity
   pools[i].visible=c.water[i]>0
   pools[i].position.y=.06*(c.water[i]-1)
  })
 }
 function deliverOverflow(before){
  if(c.returned>before)irrigatePaddies(c.returned-before)
  update()
 }
 function tick(dt){
  if(!lift.load)return
  const before=c.returned
  if(advanceLift(lift,dt,c,s.sluices))deliverOverflow(before)
  drawLift(lift)
 }
 function panel(button,visit,title,meals,deliver,village,pool,send){
  if(site===-4){
   title.textContent='Mountain freight · '+orders.completed+' completed'
   if(orders.active){
    button('Resume shipment',send,s.carried!==null)
   }else{
    button('Dispatch for tin',()=>{if(dispatch(orders,s))send()},!s.ore[2]||s.carried!==null)
   }
   button('Quartz vein',()=>visit(2))
   button('Foundry',()=>visit(-1))
   const stock=' · Electrum '+s.ore[2]+' · Tin '+s.tin
   if(s.carried!==null)return 'Unload your pack at the Rim first.'+stock
   if(orders.active)return 'On hold · '+(orders.tinReceived?'Tin received at Rim':'Tin to Rim')+
    ' · '+(orders.electrumReceived?'Electrum received at High pass':'Electrum to High pass')+stock
   if(!s.ore[2])return (s.remaining[2]?'Mine electrum at Quartz vein to order tin.':'No electrum left to trade.')+stock
   return 'Send 1 electrum to High pass for 1 tin at the Rim.'+stock
  }
  if(site===-2||site===-3){
   title.textContent=(lift.load?'Lifting 4 units':'Rim spring')+' · '+s.sluices+' / 3 repaired'
   button('Release 4 units',()=>{const before=c.returned;release(c,s.sluices);deliverOverflow(before)})
   button('Divert lake spill',()=>{
    startLift(lift,pool,s.sluices)
   },!!lift.load||!s.sluices||pool.ditch<4)
   button(site===-3?'All terraces':'Inspect lift',()=>visit(site===-3?-2:-3))
   button(c.closed?'Open middle gate':'Close middle gate',()=>c.closed=!c.closed,s.sluices<2)
   button('Harvest rice',()=>{harvest(c,deliver);update()},!c.water.includes(capacity)||meals>=12)
   button('Foundry',()=>visit(-1))
   button('Village',village)
   return (site===-3?'Under the trail · 15.70 → 17.80 lift. ':'')+'Upper → Middle → Lower · '+c.water.join(' → ')+'　Each needs 3. Rice channel '+Math.floor(pool.ditch)+'/12 · Lake used '+pool.used+' · '+
    'In '+c.inflow+' · Spill '+c.spill+' ('+c.returned+' to paddies) · Used '+c.used+' · Pantry '+meals+'/12'+
    (s.sluices<3?' · Repair gates from the top down.':c.closed?' · Middle gate closed.':'')
  }
  const [cu,fe,au]=s.ore
  const item=sites[site]
  title.textContent=item?item.name+' · '+s.remaining[site]+' left':'Rim foundry · '+s.sluices+' / 3 repaired'
  if(item){
   button('Mine '+item.ore.toLowerCase(),()=>work(s,'mine',site),!s.remaining[site])
   button('Foundry',()=>visit(-1))
   return item.note+' '+item.ore+' ore held · '+s.ore[site]
  }
  button('Rice terraces',()=>visit(-2))
  sites.forEach((m,i)=>button(m.name,()=>visit(i)))
  button('Mountain freight',()=>visit(-4))
  button('Trade electrum for tin',()=>work(s,'trade'),!au)
  button('Cast bronze',()=>work(s,'cast'),cu<2||!s.tin)
  button('Smelt iron',()=>work(s,'smelt'),!fe)
  button('Repair sluice',()=>{work(s,'repair');update()},!s.bronze||!s.iron)
  return 'Copper ore '+cu+' · Iron ore '+fe+' · Electrum '+au+' · Tin '+s.tin+' · Bronze '+s.bronze+' · Iron '+s.iron+
   (s.sluices===3?' · Release spring water at Rice terraces.':' — Cast 2 copper ore lots with 1 tin shipment. Fit 1 bronze and 1 iron per sluice.')
 }
 function trailPanel(at,button,open){
  const i=['copper','iron','quartz'].indexOf(at)
  if(i>=0)button('Pack '+sites[i].ore.toLowerCase()+' · '+s.remaining[i]+' left',()=>work(s,'pack',i),s.carried!==null||!s.remaining[i])
  if(at==='peak'){
   if(s.carried!==null)button('Unload ore',()=>work(s,'unload'))
   button('Foundry',()=>open(-1))
  }
 }
 function restore(data){
  s=data.foundry;orders=data.orders;c=data.cascade;lift=data.lift
  drawLift(lift);update()
 }
 return {get atRice(){return site===-2||site===-3},get orders(){return orders},receive:report=>receive(orders,s,report),
  snapshot:()=>({foundry:s,cascade:c,lift,orders}),restore,tick,get lifting(){return lift.load},reset,panel,trailPanel,get cargo(){return sites[s.carried]?.ore},select(i){site=i;return i===-3?sump:sites[i]}}
}
