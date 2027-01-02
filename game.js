import {calls,caller,visitPose} from './house-call.js'
import {postX,north as postNorth,south as postSouth,postState,postPose,trip as postTrip,sendPost,readPost,validPost} from './district-post.js'
import {cleanup,pickup as leafPickup,drop as leafDrop} from './cleanup.js'
import {eligible,prioritize,gardenState,validGardens,gardenStep,growers,gardener,lanes} from './gardens.js'
import {gardenView} from './garden-view.js'
import {waterfrontWalk} from './waterfront.js'
import {harborView} from './harbor-view.js'
import {fleet,regrow,shipyard,workYard,yardTick,validYard} from './harbor.js'
import {inventory,drawInventory} from './inventory.js'
import {ranchBoard} from './ranch-board.js'
import {insideCrossing,waitingForCarts,advanceTrail} from './freight-crossing.js'
import {validBook} from './foundry-orders.js'
import {twoWay} from './two-way.js'
import {ranchJobs,validJobs,jobRide,ranchAction,handoff,skills,level} from './ranch-jobs.js'
import {ranchScene} from './ranch-view.js'
import {northRows} from './grid.js'
import {convoy} from './shared-crossing.js'
import {crews,rank,skill,profiles,practiceDelivery,residentName} from './delivery-skills.js'
import {riverStops} from './river-tour.js'
import {paddyLayout,validPaddies} from './paddies.js'
import {paddyView} from './paddy-view.js'
import {flume} from './rice-flume.js'
import {saveControls} from './island-save.js'
import {tide} from './beaches.js'
import {people,walkAt,support as streetSupport,sole,coatWidth} from './street-walk.js'
import {cityRoads,paving,plazas} from './streets.js'
import {westernPaths} from './western-paths.js'
import {easternWalk} from './eastern-walk.js'
import {easternExits} from './eastern-exits.js'
import {easternPassing} from './eastern-passing.js'
import {dt as queueStep} from './mountain-dispatch.js'
import {easternTimes} from './eastern-times.js'
import {easternFooting} from './eastern-footing.js'
import {refugeBypass} from './refuge-bypass.js'
import {showMountainMap,quartzAhead} from './mountain-map.js'
import {advanceSwitchback,connectedHike,startLeg,mountainLoop,completedLoop,trailStation} from './switchback-walk.js'
import {mountainNetwork} from './mountain-network.js'
import {islandRoad} from './island-road.js'
import {quartzReplay} from './quartz-replay.js'
import {quartzTrip} from './quartz-trip.js'
import {quartzBypass} from './quartz-bypass.js'
import {supportedRoad} from './supported-road.js'
import {supportedView} from './supported-view.js'
import {refugeFooting} from './refuge-footing.js'
import {parkingDeck,throughFreight} from './parking-deck.js'
import {approaches} from './mountain-approach.js'
import {staging} from './mountain-staging.js'
import {closerHold,refugeQueue,refugeWalk,refuge,dispatchTrial,throughWalk,throughTrial,cartTrip} from './mountain-dispatch.js'
import {installStairs} from './stair-install.js'
import {foundationView,addStairs} from './stair-view.js'
import {accessTrial,stairProfile} from './mountain-access.js'
import {surveyWidth,stairWidth} from './stair-width.js'
import {earthworks} from './mountain-works.js'
import {sweep} from './cart-clearance.js'
import {alignment,contact,footprint,halfWidth} from './mountain-deck.js'
import {surveyClimb} from './mountain-freight.js'
import {drainageView} from './drainage-view.js'
import {cityShift,crest} from './divide.js'
import {mountainWeather} from './mountain-view.js'
import {mines} from './mines.js'
import * as hike from './walks.js'
import {trailSigns,showTrails} from './walk-view.js'
import {lanternStudy} from './orchard.js'
import {field,flow,refill,stackStone,till,totals} from './runoff.js'
import {fieldView} from './field-view.js'
import {grazing,forecast,grazeDay,paddocks} from './grazing.js'
import {advanceRace,lineHint,paceHint,course,sprint,bests} from './pace.js'
import {inspectVillage} from './inspection.js'
import {careLog,exportCare} from './care.js'
import {lakeScenery,lakePoint,lakeLength,landmarks} from './lake.js'
import {physicalGate,newLap,ovalPoint,lapLength} from './oval.js'
import {ranchLength,ranchStop,setPace,length as rideLength,startRide,advanceRide,position as ridePosition,trees,lookout} from './riding.js'
import {stops,cape} from './cape.js'
import {validHorse,stable,stableState,act as horseAct,tick as horseTick,options} from './stable.js'
import {resident,practice,stride} from './residents.js'
import {bakehouse} from './bakehouse.js'
import {freightCells,southern,terrainStrokes,doorPaths,pads,landscape,surface,waterline,height,trail,coastScale,sculpt,undo,changes,W,H} from './terrain.js'
import {columns,atlas,updateDepth} from './atlas.js'
import {civic,lots} from './districts.js'
import {freightBridges,deckTop,fields,bayDistance,depotX,depotBuildingX,barnOffset,routes,position,fleetStep} from './freight.js'
import {homes,mealRequest} from './village.js'
import {school,swim,shoreline} from './swimming.js'
import {koi} from './koi.js'
import * as T from 'three/webgpu'
const $=id=>document.getElementById(id)
const {instance:{exports:{advance,farm,orchard_day,take_store}}}=await WebAssembly.instantiate(await (await fetch('./care.wasm')).arrayBuffer())
const openWorkshop=lanternStudy(orchard_day,take_store)
const renderer=new T.WebGPURenderer({antialias:true})
await renderer.init()
const canvas=renderer.domElement
document.body.prepend(canvas)
const scene=new T.Scene(), camera=new T.OrthographicCamera(-8,8,5,-5,.1,850)
scene.background=new T.Color(0x3598b7)
scene.add(new T.HemisphereLight(0xfff9e3,0xc0d6c1,1.8))
const sun=new T.DirectionalLight(0xffe8bb,2.1);sun.position.set(-4,9,5);scene.add(sun)
function group(parent,x,y,z){const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
const geo={box:new T.BoxGeometry(),gem:new T.DodecahedronGeometry(.5),ball:new T.SphereGeometry(.5,16,10),cone:new T.ConeGeometry(.5,1,8),disk:new T.CylinderGeometry(.5,.5,1,48)}
const mats=new Map()
function mesh(parent,shape,c,x,y,z,w,h,d){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,flatShading:shape==='gem'}))
 const m=new T.Mesh(geo[shape],mats.get(c));parent.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);return m
}
const box=(p,...a)=>mesh(p,'box',...a),ball=(p,...a)=>mesh(p,'ball',...a)
const shadow=(p,x,z,w,d)=>mesh(p,'disk',0x779455,x,.017,z,w,.012,d)
const land=group(scene,0,0,0),pasture=group(land,-10,0,5)
mesh(pasture,'disk',0xeac58b,0,.006,0,9,.01,1.9)
const wood=0x9e5834,cream=0xfff2ce
for(const s of [-1,1]){
 for(let i=0;i<4;i++)box(pasture,wood,0,.52,s*(1.05+i*.95),.18,1.04,.18)
 for(const y of [.34,.78])box(pasture,0xc58047,0,y,s*2.46,.13,.15,3.14)
}
for(const [x,z,h] of [[-4,-2,2.8],[-2.8,-2.8,3.3],[3,-2.7,2.6],[4.6,-1.6,3.4],[-4.5,1.9,1.7],[3.9,2,1.6]]){
 shadow(pasture,x,z,1.7,1.1);box(pasture,wood,x,.52,z,.27,1.04,.27)
 for(let i=0;i<3;i++)mesh(pasture,'cone',[0x236655,0x378365,0x509958][i],x,h*(.43+i*.18),z,h*(.66-i*.12),h*.57,h*(.66-i*.12))
}
for(let i=0;i<65;i++){
 const x=5.7*Math.sin(i*73),z=3.9*Math.cos(i*29)
 if(x*x/35+z*z/17>1||Math.abs(z)<1.3)continue
 for(let j=-1;j<=1;j++)mesh(pasture,'cone',0x598a43,x+j*.09,.13,z,.1,.28,.1).rotation.z=-j*.36
 if(i%3)ball(pasture,i%2?cream:0xffbb39,x,.29,z,.16,.16,.16)
}
const trough=group(pasture,3.38,0,0)
box(trough,wood,0,.27,0,1.2,.54,1.9)
for(const s of [-1,1]){
 box(trough,0xca8a51,s*.55,.55,0,.12,.2,2)
 box(trough,0xca8a51,0,.55,s*.95,1.2,.2,.12)
}
box(trough,0x39bccc,0,.57,0,1,.04,1.8)
for(let i=0;i<3;i++)box(trough,0xbffff4,.15*Math.cos(i*3),.6,i*.5-.55,.38,.01,.035)
const goat=group(pasture,-3,0,0),legs=[]
ball(goat,cream,0,.74,0,1.36,.86,.72)
for(const s of [-1,1])for(const j of [-1,1]){
 const leg=group(goat,s*.39,.58,j*.21);legs.push(leg)
 box(leg,cream,0,-.25,0,.14,.5,.14);box(leg,0x463331,0,-.49,0,.15,.17,.15)
}
ball(goat,cream,-.66,.94,0,.34,.17,.19).rotation.z=-.7
const head=group(goat,.4,.82,0)
ball(head,cream,.18,.22,0,.52,.8,.53)
ball(head,0xd79555,.41,.49,0,.7,.62,.58)
ball(head,cream,.7,.38,0,.34,.29,.41)
ball(head,0x493731,.84,.42,0,.12,.11,.24)
for(const s of [-1,1]){
 ball(head,0x271d18,.55,.55,s*.25,.105,.13,.09)
 ball(head,0xad633f,.19,.55,s*.35,.2,.16,.45).rotation.x=s*.35
 mesh(head,'cone',0x62443a,.29,.91,s*.15,.16,.5,.16).rotation.z=.35
}
const drop=group(goat,0,2,0)
ball(drop,0x0c92d1,0,0,0,.35,.35,.35);mesh(drop,'cone',0x0c92d1,0,.17,0,.31,.39,.31)
const rock=mesh(pasture,'gem',0x687381,0,.59,0,1.6,1.45,1.7)
rock.rotation.set(.1,.3,.28)
const ring=new T.Mesh(new T.TorusGeometry(.94,.035,8,48),new T.MeshBasicMaterial({color:0xfff3a2}))
ring.rotation.x=Math.PI/2;ring.position.y=.055;pasture.add(ring)
const hand=group(scene,0,1.65,0)
const ivory=0xfff4d6
ball(hand,ivory,.22,.55,0,.54,.57,.32)
for(let i=0;i<4;i++)ball(hand,ivory,i*.142,i?.33:.21,0,.137,i?.36:.65,.16)
ball(hand,ivory,.52,.48,.01,.18,.44,.21).rotation.z=.58
mesh(hand,'disk',0xe6a633,.22,.82,0,.51,.13,.39)
const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0),point=new T.Vector3()
const pi=Math.PI,{sin,cos}=Math
const fixed=group(land,0,0,0)
let seed=1307
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function disc(p,c,x,y,z,w,d,h=.04){return mesh(p,'disk',c,x,y,z,w,h,d)}
function rim(r,a){
 const q=r*coastScale(a)
 return [140*q*cos(a),104*q*sin(a)]
}
// Keep the survey comparison on the original, ungraded hillside.
const surveys=[false,true].map(contour=>{
 const stairs=stairProfile(contour)
 return {stairs,edges:surveyWidth(stairs)}
})
const eastern=installStairs()
const originalStairs=group(land,0,0,0)
addStairs(originalStairs,{path:eastern.path,supports:eastern.supports})
let installedRoad,network,roadActors
const earthChunks=new Map()
function rebuild(keys){
 installedRoad?.show(false)
 for(const key of keys){
  const old=earthChunks.get(key)
  if(old){land.remove(old);old.geometry.dispose();old.material.dispose();earthChunks.delete(key)}
  const next=columns((key%100)*32,Math.floor(key/100)*32,32)
  if(next){earthChunks.set(key,next);land.add(next)}
 }
 installedRoad?.show(true)
}
const tile=i=>Math.floor(i/W/32)*100+Math.floor((i%W)/32)
const tiles=new Set()
for(let j=0;j<H;j+=32)for(let i=0;i<W;i+=32)tiles.add(tile(j*W+i))
rebuild(tiles)
disc(fixed,0x2588aa,0,-1.28,0,1600,1600)
const climate=mountainWeather(land)
const paths=[]
for(let i=0;i<340;i++){
 const [x,z]=rim(1.04+rnd()*1.35,rnd()*pi*2)
 box(fixed,i%3?0x74d4d8:0xb0eeea,x,-1.045,z,.24+rnd()*1.2,.018,.055)
}
function path(x,z,X,Z,width=1.4){
 paths.push([x,z,X,Z])
 const d=Math.hypot(X-x,Z-z)
 box(fixed,0xdfbd7d,(X+x)/2,.009,(Z+z)/2,width,.015,d).rotation.y=Math.atan2(X-x,Z-z)
 disc(fixed,0xdfbd7d,x,.014,z,width,width,.012)
}
for(const a of [[-10,0,-11,-6],[-10,0,-5,3],[-5,3,1,2],[1,2,4,-3],[1,2,8,7],[8,7,12,8],[-11,-6,-3,-4],[-3,-4,1,2],[10,-3,10,4],[10,4,8,7]])path(...a)
function pine(x,z,h){
 if(x> -101&&x< -66&&z>=-24&&z<9)return
 if(eastern.path.some(p=>(x-p.x)**2+(z-p.z)**2<(h*.28+.65)**2))return
 if(x> -71&&x< -30&&z< -11||x<15&&x> -100&&z>24&&z<50||x>52&&x<134&&z<25&&z> -26&&h>4)return
 const y=height(x,z);if(y<0||y>13||z< -26||z>50)return
 if(y===0)shadow(fixed,x,z,h*.54,h*.38)
 box(fixed,wood,x,y+h*.2,z,.27,h*.4,.27)
 for(let j=0;j<2;j++)mesh(fixed,'cone',[0x206856,0x37885d][j],x,y+h*(.47+.26*j),z,h*(.56-j*.12),h*.66,h*(.56-j*.12))
}
for(let i=0;i<135;i++){
 const a=rnd()*pi*2,[x,z]=rim(.63+rnd()*.16,a)
 if(Math.hypot(x-10,z+3)<10.1)continue
 if((z>4&&x>4)||(z>8&&x<-5)||Math.abs(x-17)<2)continue
 pine(x,z,1.7+rnd()*3)
}
for(let i=0;i<210;i++){
 const [x,z]=rim(.76*Math.sqrt(rnd()),rnd()*pi*2)
 if(Math.hypot(x-10,z+3)<9)continue
 if((Math.abs(x+10)<6&&Math.abs(z-5)<4)||((Math.abs(x-12)-2.42)**2/20+(z-11)**2/18<1))continue
 if(cape(x,z))continue
 mesh(fixed,'gem',i%3?0x7ea649:0xf6d85c,x,.08,z,.38,.32,.35)
}
for(let i=0;i<48;i++){
 const [x,z]=rim(1.05+rnd()*.11,rnd()*pi*2)
 mesh(fixed,'gem',0x647c78,x,-1.09,z,1+rnd(),rnd()*1.7,1+rnd())
}
// A narrow pool remains between storms. The last ledges descend to the fork.
const creek=[],creekRipples=[]
let creekPhase=0
for(let i=0;i<23;i++){
 const x=-20+sin(i*.42)*1.3,z=1+i*.68,y=height(x,z)
 disc(fixed,0xbca979,x,y+.02,z,3+i*.08,2.8,.02)
 creek.push(disc(land,0x64cfc3,x,y+.045,z,3+i*.08,2.5),disc(land,0x3fabbf,x,y+.07,z,2.3+i*.08,2))
 if(i%3===0)creekRipples.push(box(land,0xd6fffa,x,.1,z,.46,.024,.1))
 if(i&&y<creek.at(-3).position.y-.08)
  box(land,0x64cfc3,x,y+.27,z-.36,1.65,.56,.65)
}
function springView(dt,{source,paused}){
 const wet=Math.min(1,Math.sqrt(source/.5))
 creek.forEach((m,i)=>m.scale.x=((i%2?2.3:3)+Math.floor(i/2)*.08)*(.53+.47*wet))
 if(!paused)creekPhase=(creekPhase+dt*.19*wet)%1
 creekRipples.forEach((m,i)=>{
  const u=22*((creekPhase+i/creekRipples.length)%1)
  m.visible=wet>.02
  m.scale.x=.54*wet
  m.position.set(-20+sin(u*.42)*1.3+.35*sin(i*3.7),creek[2*Math.floor(u)].position.y+.07,1+u*.68)
 })
}
for(let i=-4;i<=4;i++)box(fixed,wood,-19+i*.72,.31,4,.65,.22,1.8)
const fruit=[],lamps=[],doorBaskets=[],fish=[]
for(let i=0;i<6;i++){
 const x=-15+(i%3)*3.5,z=-9+Math.floor(i/3)*3.8
 shadow(fixed,x,z,3.3,2.2);box(fixed,wood,x,1,z,.48,2,.48)
 mesh(fixed,'gem',i%2?0x60973c:0x4c833f,x,2.35,z,3.7,3.7,3.7)
 const bunch=group(land,x,2.4,z)
 for(let j=0;j<7;j++)ball(bunch,0xffab27,1.52*cos(j*2.4),.63*sin(j*4),1.52*sin(j*2.4),.55,.68,.55)
 fruit.push(bunch)
}
const plaza=group(fixed,10,0,-3)
// The outer green stops short of the river, ten units east of the well.
disc(plaza,0x83ab52,0,.024,0,9.6,9.6)
disc(plaza,0xe9cc95,0,.05,0,8.65,8.65)
disc(plaza,0x9dbc60,0,.065,0,7.15,7.15)
disc(plaza,0xe6c594,0,.08,0,4.9,4.9)
box(plaza,0xe6c594,-4,.064,0,6,.06,1.65)
for(let i=0;i<32;i++){
 const a=i*pi/16
 box(plaza,i%2?0xf6dfad:0xe6c18c,4.22*sin(a),.089,4.22*cos(a),.78,.055,.18).rotation.y=a
}
box(plaza,0xe6c594,0,.064,4,1.32,.06,5.5)
const timber=0x72432e,glass=0x305562
function doorBasket(parent,face){
 // Clear the central path, flower bed and porch posts.
 const basket=group(parent,1.03,0,face+1.52)
 const empty=group(basket,0,0,0),full=group(basket,0,0,0)
 const slat=(g,c,x,y,z,w,h,d)=>box(g,c,x,y,z,w,h,d)
 slat(basket,timber,0,.09,0,.79,.18,.61)
 for(const side of [-1,1]){
  slat(basket,0xc48442,0,.28,side*.29,.81,.29,.09)
  slat(basket,0xe6a75a,side*.36,.28,0,.09,.29,.55)
  slat(basket,wood,side*.36,.59,0,.065,.48,.075)
 }
 slat(basket,wood,0,.84,0,.78,.07,.08)
 for(const [g,c] of [[empty,0xdc4935],[full,0x117563]]){
  for(const side of [-1,1]){
   slat(g,c,0,.43,side*.3,.88,.12,.1)
   slat(g,c,side*.39,.43,0,.1,.12,.56)
  }
 }
 const contents=new Map()
 let shown
 return ({basket:state,food})=>{
  basket.visible=state!=='away'
  empty.visible=state==='empty'
  full.visible=state==='full'
  if(!full.visible)return
  if(shown)shown.visible=false
  if(!contents.has(food)){
   const load=group(full,0,.49,0)
   fillBasket(load,food)
   contents.set(food,load)
  }
  shown=contents.get(food)
  shown.visible=true
 }
}
function fillBasket(g,food){
 const leaf=0x509442,gold=0xf8c04d
 switch(food){
 case 'Beans':
  for(let j=-2;j<=2;j++)
   ball(g,j%2?0x569842:0x95c949,j*.117,.13,.12+j*.02,.145,.65,.14).rotation.z=-j*.19
  break
 case 'Squash':
  for(let j=-2;j<=2;j++)ball(g,j%2?0xed761b:0xffa326,j*.105,.13,.07,.26,.45-.036*Math.abs(j),.41-.05*Math.abs(j))
  box(g,0x57702b,0,.39,.07,.09,.19,.09).rotation.z=-.26
  break
 case 'Peas':
  for(let j=-1;j<=1;j++){
   ball(g,leaf,j*.19,.1,.06,.24,.54,.22).rotation.z=-j*.25
   for(let k=0;k<3;k++)ball(g,0xc5e765,j*(.16+k*.036),k*.14,.16,.15,.15,.15)
  }
  break
 case 'Kale':
  for(let j=-2;j<=2;j++)mesh(g,'gem',j%2?0x277349:0x76b94e,j*.115,.17,j%2?.15:-.05,.34,.67,.32).rotation.z=-j*.38
  break
 case 'Carrots':
  for(let j=-1;j<=1;j++){
   mesh(g,'cone',0xf37924,j*.19,.08,.12,.22,.53,.22).rotation.z=pi-j*.25
   ball(g,leaf,j*.25,.39,.12,.15,.32,.12).rotation.z=-j*.25
  }
  break
 case 'Wheat':
  for(let j=-2;j<=2;j++){
   box(g,0xcb8831,j*.085,.11,.12,.045,.47,.05).rotation.z=-j*.14
   mesh(g,'gem',gold,j*.12,.34,.12,.15,.31,.15).rotation.z=-j*.14
  }
  box(g,timber,0,.09,.12,.46,.07,.1)
  break
 case 'Rice':
  ball(g,0xd4a56c,0,.04,.02,.72,.39,.48)
  ball(g,cream,0,.2,.02,.69,.27,.46)
  for(let j=-2;j<=2;j++)ball(g,0xffffff,j*.12,.29,.1,.1,.1,.16)
  break
 case 'Pear':
  for(const side of [-1,1]){
   ball(g,0xb3ce46,side*.16,.08,.07,.36,.37,.37)
   ball(g,0xb3ce46,side*.16,.23,.07,.23,.31,.24)
   ball(g,leaf,side*.21,.38,.07,.12,.23,.09).rotation.z=-side*.85
  }
  break
 case 'Fish':
  ball(g,0x69bfc9,-.055,.14,.07,.57,.34,.29)
  mesh(g,'cone',0x297398,.24,.14,.07,.32,.25,.17).rotation.z=pi/2
  ball(g,0x183c46,-.2,.18,.19,.075,.075,.075)
  break
 default:
  box(g,0xd8ae77,0,.11,0,.62,.32,.43)
  box(g,cream,0,.11,0,.08,.34,.45)
  box(g,cream,0,.11,0,.64,.34,.07)
 }
}
function house({x,z,w,d,h,yaw,roof,wall,pitch,r},i){
 const home=group(fixed,x,0,z);home.rotation.y=yaw
 const B=(...a)=>box(home,...a)
 const face=d/2
 B(0x7c954c,0,.04,0,w+.5,.08,d+.52)
 B(0xa78964,0,.18,0,w+.15,.36,d+.14)
 B(wall,0,h/2+.13,0,w,h-.26,d)
 const rise=w*.5*Math.tan(pitch)
 const shape=new T.Shape()
 shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(0,rise);shape.closePath()
 const gable=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),new T.MeshStandardMaterial({color:wall}))
 gable.position.set(0,h,-face);home.add(gable)
 const windowAt=(u,v)=>{
 B(timber,u,v,face+.04,.68,.88,.1)
 B(glass,u,v,face+.105,.55,.72,.05)
 B(cream,u,v,face+.14,.06,.73,.04)
 B(cream,u,v,face+.14,.55,.055,.04)
 B(wood,u,v-.47,face+.15,.79,.12,.31)
 }
 for(const s of [-1,1]){
  const run=w/2+.26
  B(roof,s*run/2,h+rise-run/2*Math.tan(pitch),0,run/Math.cos(pitch)+.06,.2,d+.55).rotation.z=-s*pitch
  B(timber,s*(w/2-.07),h/2,face,.15,h,.16)
  windowAt(s*w*.315,1.24)
  if(i===2)windowAt(s*.79,2.81)
  B(glass,s*w*.5,1.28,0,.12,.9,.68)
  B(timber,s*(w/2+.025),1.28,0,.12,.07,.73)
 }
 B(roof,0,h+rise+.08,0,.21,.19,d+.65)
 B(timber,0,.97,face+.04,.95,1.94,.14)
 B(i%2?0xa95638:0x316765,0,.89,face+.13,.76,1.77,.09)
 ball(home,0xffce51,.24,.85,face+.21,.13,.13,.13)
 B(0xc7af86,0,.14,face+.38,1.29,.24,.67)
 if(i===2)B(timber,0,2.14,face+.08,w,.15,.12)
 if(i===0||i===1||i===4){
 const span=i===1?w+.18:1.64
 B(roof,0,2.04,face+.5,span,.14,1.1).rotation.x=.21
 for(const s of [-1,1])B(timber,s*(span/2-.12),.96,face+.9,.115,1.92,.115)
 }
 if(i===1||i===3){
 const side=1
 B(wall,w/2+.4,.79,-.28,1,1.58,d*.7)
 B(roof,w/2+.48,1.77,-.28,1.49,.18,d*.7+.43).rotation.z=-.32*side
 }
 if(i!==4){
 B(0xa05b3e,-w*.26,h+rise*.6,-.6,.46,1.74,.52)
 B(0xe2ac78,-w*.26,h+rise*.6+.86,-.6,.61,.19,.67)
 }
 if(i===0||i===2)disc(home,0x455558,0,h+.28,face+.05,.39,.39,.09).rotation.x=pi/2
 const lamp=group(land,x,0,z);lamp.rotation.y=yaw
 doorBaskets.push(doorBasket(lamp,face))
 lamps.push(ball(lamp,0xffbd3e,.57,1.85,face+.34,.32,.4,.32))
 const start=face+.7,end=r-1.38
 for(let j=0;j<7;j++)B(j%2?0xe5c38e:0xf2d7a3,0,.122,start+(end-start)*j/7,.86,.062,(end-start)/7-.035)
 for(let j=0;j<5;j++){
 const u=-1.06+.16*j
 ball(home,0x558d47,u,.31,face+.5,.37,.48,.42)
 ball(home,i%2?0xffaf35:0xf4795a,u,.59,face+.5,.19,.19,.19)
 }
}
homes.forEach(house)
const potter=group(land,4,0,-3),well=group(fixed,10,0,-3)
const winch=group(well,0,0,0);winch.rotation.y=1.23
for(const side of [-1,1]){
 box(winch,timber,0,1.63,side*1.16,.16,1.51,.16)
}
box(winch,wood,0,2.37,0,.21,.22,2.83)
box(winch,0xc49b61,0,1.98,0,.052,.94,.052)
disc(well,wood,0,1.45,0,.45,.45,.47)
disc(well,0x393f3d,0,1.69,0,.36,.36,.04)
disc(well,0x8a8170,0,.48,0,2.6,2.6,1)
disc(well,0x42bdd0,0,1,0,2.05,2.05)
for(let i=0;i<12;i++)box(well,0xd4bd92,1.16*cos(i*pi/6),1,1.16*sin(i*pi/6),.36,.4,.56).rotation.y=-i*pi/6
const parts={group,mesh,ball,box}
let horse=stableState(),drawStable
const shepherd=group(pasture,0,0,-1.3)
const guide=resident(shepherd,1,parts)
let plot=field(),drawPlot,flowClock=0
let pastureTrial=grazing(),drawPaddocks
let villageOpen=false,inventoryArea=-1
function openInventory(){
 villageOpen=false
 inventoryArea=area
 prev=''
 refresh()
}
$('inventoryPause').onclick=()=>{pauseFreight(!industry.orders.paused);refresh()}
$('closeInventory').onclick=()=>{inventoryArea=-1;prev='';refresh()}
$('inventoryHomes').onclick=()=>{inventoryArea=-1;focus(3);villageOpen=true;refresh()}
$('inventoryOrders').onclick=()=>{inventoryArea=-1;visitMine(-4);refresh()}
$('inventoryFarm').onclick=()=>{inventoryArea=-1;focus(9);refresh()}
let log,demo=-1,transfer=false,inspection=false
function demonstrate(){
 thirsty=true;goatReset();demo=0;prev=''
}
function visitPotter(){
 focus(3);personTick=0;personClear=false;block.position.set(7,.59,-3)
 transfer=true;log.begin()
}
function careStep(){
 log.step()
 if(demo>=0&&demo<180){
  demo++
  const progress=clamp((demo-60)/120,0,1)
  rock.position.x=-1.22*Math.min(1,progress*3)
  rock.position.z=2.35*Math.max(0,(progress-1/3)*1.5)
  rock.rotation.x=.1+progress*3.3
  if(demo===180){
   goatClear=true;log.open('Billy','Shepherd',true)
  }
 }
}
const movePotter=resident(potter,0,parts),drawPractice=practice(parts,sun)
potter.rotation.y=Math.PI/2
let exercise='Walk',elapsed=0,view=.58,paused=false
const thirst=drop.clone();potter.add(thirst);thirst.position.y=2.85
const block=rock.clone();land.add(block)
const halo=ring.clone();land.add(halo);halo.position.set(7,.08,-3)
const vase=group(land,8,0,-1.4)
ball(vase,0xc45f39,0,.64,0,1.15,1.25,1.15);disc(vase,0xffb566,0,1.16,0,.74,.74,.22)
const pond=group(fixed,12,0,11)
const swimmers=school(),shoal=group(land,12,0,11)
function pondBasin(scale,y,color){
 const shape=new T.Shape()
 for(let i=0;i<128;i++){
  const [x,z]=shoreline(i*pi/64)
  shape[i?'lineTo':'moveTo'](scale*x,-scale*z)
 }
 shape.closePath()
 const surface=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshStandardMaterial({color}))
 surface.rotation.x=-pi/2;surface.position.y=y;pond.add(surface)
}
pondBasin(1.11,.055,0xe4c889);pondBasin(1.045,.08,0x74cabc);pondBasin(1,.115,0x329eaa)
pondBasin(.89,.13,0x207788)
for(let i=0;i<40;i++){
 const [x,z]=shoreline(i*pi/20),[X,Z]=shoreline((i+1)*pi/20)
 disc(pond,wood,x,.29,z,.18,.18,.66)
 box(pond,0xc58a47,(x+X)/2,.45,(z+Z)/2,.085,.09,Math.hypot(X-x,Z-z)).rotation.y=Math.atan2(X-x,Z-z)
}
for(let i=0;i<8;i++){
 const f=koi(i);shoal.add(f.root);fish.push(f)
}
for(let i=0;i<9;i++)box(pond,0xc68c52,-3.5,.56,-4.7+i*.4,1.68,.18,.38)
for(const [x,z] of [[-4.9,1.6],[4.55,-2.1],[3,2.8]]){
 for(let j=0;j<3;j++)disc(pond,0x76ae58,x+.46*cos(j*2),.165,z+.33*sin(j*2),.53,.51)
 ball(pond,0xffb3ae,x,.24,z,.33,.24,.3)
}
const ripples=[0,1,2].map(()=>{
 const r=new T.Mesh(new T.TorusGeometry(1,.013,6,48),new T.MeshBasicMaterial({color:0xbff6e8}))
 r.rotation.x=pi/2;r.position.y=.17;shoal.add(r);return r
})
// Outer districts share the original village coordinates and meal store.
for(let i=0;i<430;i++){
 const x=-83+rnd()*160,z=-52+rnd()*103
 if((x>19&&x<99&&z>-27&&z<27)||(x<-36&&z>-19&&z<23)||Math.abs(z-26)<2||Math.abs(x+42)<2||Math.hypot(x/108,z/83)>.73||!(x< -26&&z<28||z< -25||z>51||x>70))continue
 pine(x,z,2+rnd()*4)
}
for(const [index,{x,z,yaw,i,a}] of lots.entries()){
 const b=group(fixed,x,height(x,z),z),w=1.8+rnd()*.53,h=1.45+rnd()*1.56
 b.rotation.y=yaw
 const depth=pads[index].depth
 box(b,0x947960,0,-depth/2,0,w+.1,depth,2.3)
 const c=[0xb95137,0x25605c,0x507084,0xc57b38,0x984534][Math.floor(rnd()*5)]
 box(b,i%3?cream:0xe6b583,0,h/2,0,w,h,2.17)
 for(const s of [-1,1]){
  box(b,c,s*w*.265,h+.36,0,w*.68,.18,2.47).rotation.z=-s*.56
  box(b,glass,s*.69,1.05,1.09,.38,.56,.08)
 }
 for(let j=0;j<4;j++)box(b,cream,0,h+j*.15,0,w*(1-j*.25),.155,2.14)
 box(b,timber,0,.68,1.12,.58,1.36,.08)
 // Keep the low-poly roof silhouette legible from the district camera.
 box(b,timber,0,h+.68,0,.14,.13,2.53)
 box(b,c,0,1.43,1.15,.86,.12,.25)
 box(b,0xf5be53,.17,.7,1.165,.085,.085,.04)
 for(const side of [-1,1]){
  box(b,cream,side*.69,1.05,1.14,.05,.56,.035)
  box(b,wood,side*.69,.75,1.14,.5,.08,.13)
 }
 if(rnd()>.33)box(b,wood,-.5,h+.6,-.46,.37,1.1,.39)

 if(rnd()>.3)pine(x-2.2*sin(yaw),z-2.2*cos(yaw),1.9+rnd()*2.15)
}
function landmark(i){
 const [,x,z,c]=civic[i],p=group(fixed,x,height(x,z-1),z)
 const depth=pads[lots.length+i].depth
 box(p,0x947960,0,-depth/2,-1,7.05,depth,4.7)
 if(i<5){
  const w=group(p,0,plazas[i].top-.059-p.position.y,3.95)
  disc(w,0x947960,0,-.42,0,4,4,.88)
  disc(w,0xe5c695,0,.039,0,4,4)
  disc(w,0xb68a61,0,.55,0,2.38,2.38,1.06)
  disc(w,0x46c6de,0,1.1,0,1.91,1.91)
  for(let j=0;j<12;j++)box(w,cream,1.08*sin(j*pi/6),1.1,1.08*cos(j*pi/6),.54,.38,.35).rotation.y=j*pi/6
  for(const s of [-1,1]){
   pine(x+s*4.5,z+1.6,2.8)
   mesh(p,'gem',0x78a74d,s*4.7,height(x+s*4.7,z-2)-p.position.y+.12,-2,2.6,1.37,3.5)
  }
 }
 const facade=i===0?0xcd5234:i===4?0x7092ab:0xffe7bc
 box(p,facade,0,1.85,-1,6.9,3.7,4.5)

 box(p,c,0,3.81,-1,7.44,.4,4.99)
 box(p,wood,0,1.28,1.32,1.35,2.56,.22)
 for(const s of [-1,1]){
  box(p,glass,2.23*s,1.94,1.31,1.34,1.75,.12)
  if(i===0)box(p,0x4d3632,1.64*s,1.39,1.46,2.8,2.77,.15)
 }
 if(i===0||i===4){
  box(p,c,-2.35,4.45,-1,2,4.1,2.08)
  mesh(p,'cone',timber,-2.35,7,-1,3.1,1.47,3.1)
  disc(p,cream,-2.35,5.43,.08,1.28,1.28,.1).rotation.x=pi/2
  box(p,timber,-2.35,5.59,.16,.08,.39,.07)
  box(p,timber,-2.19,5.42,.16,.39,.08,.07)
  if(i===0)for(const s of [-1,1])for(let j=0;j<4;j++)box(p,0xa8d6dd,1.64*s,1.3+j*.34,1.56,2.37,.15,.09)
 }else if(i===2){
  for(let j=-3;j<=3;j++)box(p,[0xc56844,0x9fa947,0x246775][j+3-(Math.floor((j+3)/3)*3)],j*.89,2.69,1.49,.64,1.71,.21)
  for(const s of [-1,1])box(p,c,s*1.83,4.64,-1,4.1,.27,5.35).rotation.z=-s*.34
 }else{
  for(let j=-3;j<=3;j++)if(j)disc(p,cream,j*.98,1.92,1.84,.39,.39,3.79)
  box(p,c,0,3.92,1.64,7.47,.34,1.58)
  if(i===1)for(let j=0;j<9;j++)box(p,cream,0,4.2+.19*j,1.75,7.22-j*.8,.2,1.33)
  else ball(p,c,0,3.97,-1,4.89,4.36,4.33)
 }
 // A shared cornice and locally distinct landmarks above the eaves.
 const brass=0xf1b947
 box(p,cream,0,3.57,-1,7.2,.14,4.77)
 if(i===0){
  // Twin roof lights above the engine bays.
  for(const side of [-1,1]){
   box(p,timber,side*1.55,4.08,-.12,1.66,.16,1.28)
   for(const n of [-1,1])box(p,0x90cbd0,side*1.55+n*.36,4.19,-.12,.64,.12,1.09)
   box(p,brass,side*3.19,2.36,1.4,.2,.43,.24)
  }
 }else if(i===1){
  disc(p,brass,0,4.65,2.46,.69,.69,.1).rotation.x=pi/2
  for(const s of [-1,1])box(p,0xb75235,s*2.44,2.5,1.54,.49,1.98,.09)
 }else if(i===2){
  box(p,timber,0,5.33,-1,.28,.22,5.49)
  // Folded pages over the lintel.
  for(const s of [-1,1]){
   box(p,cream,s*.48,3.66,1.78,.99,.58,.14).rotation.z=s*.17
   box(p,brass,s*.48,3.32,1.79,1.04,.1,.16).rotation.z=s*.17
  }
 }else if(i===3){
  disc(p,brass,0,5.97,-1,1.72,1.72,.21)
  disc(p,cream,0,6.34,-1,.94,.94,.62)
  mesh(p,'cone',c,0,6.96,-1,1.57,.83,1.57)
  ball(p,brass,0,7.44,-1,.32,.32,.32)
 }else if(i===4){
  for(const side of [-1,1]){
   box(p,cream,side*2.23,1.95,1.4,.09,1.73,.07)
   box(p,cream,side*2.23,1.95,1.4,1.32,.09,.07)
  }
  box(p,c,0,2.82,1.53,2.08,.23,1.1)
  mesh(p,'gem',brass,0,3.14,1.9,.57,.72,.25)
 }
 if(i===5)for(const s of [-1,1]){
  disc(p,brass,s*3.42,4.93,-1,2.34,2.34,.19)
  disc(p,cream,s*3.42,2.5,-1,2.18,2.18,5)
  mesh(p,'cone',c,s*3.42,6.48,-1,3.16,3.06,3.16)
  box(p,0xf1b947,s*3.42,8.15,-1,.2,1.1,.2)
  box(p,0xb03926,s*3.42+.58,8.43,-1,1.1,.66,.1)
 }
}
for(let i=0;i<6;i++)landmark(i)

for(const segment of cityRoads)paths.push(segment.slice(0,4))
for(const t of paving){
 const y=t.top-t.depth/2
 if(t.round)disc(fixed,0xdfbd7d,t.x,y,t.z,t.width,t.width,t.depth)
 else box(fixed,t.color??0xdfbd7d,t.x,y,t.z,t.width,t.depth,t.length).rotation.y=t.yaw
}
// Stone thresholds follow the actual door yaw and street grade.
for(const steps of doorPaths){
 const first=steps[0],last=steps.at(-1)
 paths.push([first.x,first.z,last.x,last.z])
 for(const [j,s] of steps.entries()){
  const top=s.level+.06,bottom=s.base-.045
  box(fixed,j%2?0xd9b779:0xe7c991,s.x,(top+bottom)/2,s.z,2*s.w,top-bottom,2*s.d).rotation.y=s.yaw
 }
}
for(const [u,z] of [[39,2],[55,-1],[47,-17],[73,0],[25,0],[37,-23],[67,21],[75,-5],[45,15]]){
 const x=u+cityShift
 mesh(fixed,'gem',0x81a84f,x,height(x,z)+.12,z,4.4,1.75,3.7)
 pine(x,z,4.1);pine(x+1,z+.88,2.6)
}
// Western bluff, lighthouse, waterfall and terraced rice.
const bluff=group(fixed,-110,0,-4)

for(let j=0;j<5;j++)disc(bluff,j%2?0xb54832:cream,0,9+j*2,0,5-j*.48,5-j*.48,2)
disc(bluff,timber,0,18.1,0,4.6,4.6,.55)
disc(bluff,0xffd769,0,19.32,0,2.7,2.7,2)
mesh(bluff,'cone',0xa32d21,0,21.23,0,5.2,2,5.2)
for(let j=0;j<12;j++){
 const a=j*pi/6
 box(bluff,timber,2*cos(a),18.76,2*sin(a),.13,1.25,.13)
}
for(let i=0;i<5;i++){
 box(bluff,0x55d7db,4,7.2-i*1.65,4.6+i*.87,3.8,1.94,1.9)
 box(bluff,0xc1eeeb,4,8.16-i*1.65,5.36+i*.87,3.86,.08,.34)
}
// Clumps on the outer bends leave gaps for the freight roads.
for(const [x,z] of [[-100,-31],[-96,-30],[-112,-14],[-116,-12],[-99,6],[-119,6],
 [6,-24],[7,-20],[17,-13],[20,-12],[24,10],[-69,39],[-68,41],[-58,37],
 [-75,53],[-78,52],[-98,55],[-96,54],[-94,67],[-96,68],[-104,60]]){
 const y=height(x,z)
 if(y<0)continue
 const size=1.4+.52*sin(x+z)
 box(fixed,timber,x,y+1,z,.34,2,.34)
 mesh(fixed,'gem',0x438358,x,y+1.8,z,size*2,size*1.9,size*2)
 mesh(fixed,'gem',0x78a54b,x+.32,y+2.6,z,size*1.5,size*1.42,size*1.5)
}
const spray=Array.from({length:22},(_,i)=>ball(land,0xddffff,-107+(i%7)*.48,0,3.8,.35,.33,.37))
// Timber flume carries the lowest upper bench across the switchback.
for(const {x,y,z,w,h,d,water} of flume())box(fixed,water?0x54bfc4:wood,x,y,z,w,h,d)
const paddies=paddyLayout(landscape.rice)
const drawPaddies=paddyView(land,fixed,parts,paddies,landscape.spillways,height)
// The water stays below the cart deck. Align railings with each approach.
function crossing(x,z,length,yaw,width){
 const span=group(fixed,x,0,z)
 span.rotation.y=yaw
 for(let i=0;i<length;i++){
  const u=i-(length-1)/2
  box(span,i%2?0xb8814b:0xcb945c,u,deckTop-.13,0,1,.26,width)
  if(i%3===0)for(const side of [-1,1])box(span,timber,u,.08,side*width/2,.21,1.6,.21)
 }
 for(const side of [-1,1])box(span,wood,0,.76,side*width/2,length,.14,.15)
}
for(const b of [...freightBridges,...hike.footbridges])crossing(b.x,b.z,b.length,b.yaw,b.width)
for(const {x,z,X,Z,width} of westernPaths())path(x,z,X,Z,width)
let lines=routes()
const [bayX,bayZ]=position({...lines[1],distance:lines[1].length-bayDistance})
const bayPad=group(land,bayX,.03,bayZ)
box(bayPad,0xcfaa72,0,0,0,4.4,.04,4.4)
for(const side of [-1,1]){
 box(bayPad,0xffefbe,0,.04,side*1.78,3.8,.025,.14)
 box(bayPad,wood,1.83,.64,side*2,.16,1.3,.16)
 box(bayPad,0x218580,1.83,1.22,side*2,.38,.44,.38)
}
for(let j=-1;j<=1;j++)box(bayPad,0xffefbe,-1.58,.04,j*.86,.22,.025,.57)
const carts=[],crates=[],waitingSigns=[]
for(const [i,line] of lines.entries()){
 const x=line.x,c=[0xedb841,0x72953d,0xe38332][i]
 for(let j=0;j<4;j++){
  const field=group(fixed,x+(j%2?8:-8),0,j<2?34:44)

  for(let k=0;k<10;k++){
   const u=k*1.23-5.55
   const bend=.68*sin(.32*u+j+x)
   box(field,0x966539,u,.06,bend,1.25,.13,8.45)
   box(field,c,u,.28,bend,.94,.46,8.15)
   for(let m=0;m<8;m++)mesh(field,'gem',c,u,.56,bend+m-3.5,.86,.72,.86)
  }
 }
 const barn=group(fixed,x+barnOffset,0,29)
 box(barn,0xbc5135,0,1.5,0,4,3,3.3)
 box(barn,timber,0,1.25,-1.67,2,2.48,.15)
 for(const s of [-1,1])box(barn,0x3e5757,s,3.35,0,2.55,.23,3.9).rotation.z=-s*.54
 const wagon=group(land,x,0,36);carts.push(wagon)
 const sign=group(land,x,3.25,36);waitingSigns.push(sign)
 mesh(sign,'gem',0xffb321,0,0,0,1.42,1.42,1.42)
 for(const side of [-1,1])box(sign,0x553c28,side*.17,0,.59,.16,.62,.12)
 box(wagon,wood,0,.72,0,1.48,.36,1.75)
 for(const s of [-1,1])for(const k of [-1,1])ball(wagon,0x403c32,s*.71,.45,k*.6,.24,.89,.89)
 crates.push(box(wagon,c,0,1.29,0,1.32,.91,1.28))
 box(wagon,0x39627b,0,1,.96,.68,.87,.54);ball(wagon,0xe5ab79,0,1.75,.97,.62,.65,.65)
 disc(wagon,c,0,2,.97,.94,.94,.16)
}
box(fixed,0xe7b865,depotBuildingX,1.62,20,4,3.24,4)
box(fixed,0x285650,depotBuildingX,3.37,20,4.6,.48,4.5)
box(fixed,wood,depotBuildingX+2,1.16,20,.18,2.3,2.7)
// The rock basins retain water at low tide. One shared vertical offset
// moves the shallow surfaces without changing terrain or race physics.
const {water:poolCells,rocks,grass}=landscape.beach
const saltwater=group(land,0,0,0)
const poolSheet=new T.InstancedMesh(geo.box,new T.MeshStandardMaterial({roughness:.3}),poolCells.length)
const poolMatrix=new T.Object3D()
for(const [j,[x,z,d]] of poolCells.entries()){
 poolMatrix.position.set(x,-.02,z)
 poolMatrix.scale.set(1,.04,1)
 poolMatrix.updateMatrix()
 poolSheet.setMatrixAt(j,poolMatrix.matrix)
 poolSheet.setColorAt(j,new T.Color(d<.6?0x269da7:d<.84?0x42b8b0:0x78d4bb))
}
saltwater.add(poolSheet)
for(const [x,y,z,g] of rocks){
 mesh(fixed,'gem',g>.65?0x66594e:0x99846b,x,y+.16,z,.7+g,.45+g*.76,.68+g*.4)
}
for(const [x,y,z] of grass){
 for(let j=-1;j<=1;j++){
  mesh(fixed,'cone',j?0xb0a54c:0x839149,x+j*.2,y+.29,z,.22,.78+.2*sin(x+j),.23).rotation.z=.24+j*.26
 }
}
const walkers=people.length,dummy=new T.Object3D()
const crowd=(g,color,count=walkers)=>{
 const m=new T.InstancedMesh(geo[g],new T.MeshStandardMaterial({color}),count)
 m.frustumCulled=false;land.add(m);return m
}
const coats=crowd('cone',0xffffff),faces=crowd('ball',0xefbd8d)
for(let i=0;i<walkers;i++)coats.setColorAt(i,new T.Color([0x365775,0xb25233,0x347864,0xed992c][i%4]))
const shoes=crowd('disk',0x493126,2*walkers),trousers=crowd('disk',0x344247,2*walkers)
const up=new T.Vector3(0,1,0),legAxis=new T.Vector3()
function placeFoot(index,foot,p){
 dummy.position.set(foot.x,foot.y+.047,foot.z)
 dummy.scale.set(sole*2,.094,sole*2)
 dummy.quaternion.identity()
 dummy.updateMatrix();shoes.setMatrixAt(index,dummy.matrix)
 legAxis.set(p.x-foot.x,p.hem+.075-foot.y,p.z-foot.z)
 dummy.position.addScaledVector(legAxis,.5)
 dummy.scale.set(.116,legAxis.length(),.116)
 dummy.quaternion.setFromUnitVectors(up,legAxis.normalize())
 dummy.updateMatrix();trousers.setMatrixAt(index,dummy.matrix)
}
// Small crop badges are shared across neighborhoods and fade after a handoff.
const badges=crews.map(({icon})=>{
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#fff8de';ctx.beginPath();ctx.arc(64,64,58,0,Math.PI*2);ctx.fill()
 ctx.font='76px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillStyle='#193834';ctx.fillText(icon,64,67)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 return new T.SpriteMaterial({map,transparent:true,depthWrite:false})
})
function uniform(i){
 const {shape,color}=crews[i],hat=group(land,0,0,0)
 disc(hat,color,0,0,0,.62,.62,.075)
 mesh(hat,shape,color,0,.12,0,.46,.32,.46)
 const band=disc(hat,cream,0,.075,0,.475,.475,.065)
 const pin=mesh(hat,'gem',0xffdb42,.14,.17,.18,.14,.14,.14)
 const badge=new T.Sprite(badges[i])
 land.add(badge)
 badge.scale.set(1.15,1.15,1)
 return (x,y,z,tier,cheer)=>{
  hat.visible=!!tier;badge.visible=cheer
  if(tier){
   hat.position.set(x,y,z)
   band.visible=tier>=2;pin.visible=tier>=3
  }
  if(cheer)badge.position.set(x,y+1.12+.12*sin(time*5),z)
 }
}
let roster=profiles(),selected=-1,profileOpen=false,training=false,jobs=ranchJobs(),lesson=0,inStall=false,feedUntil=0
const uniforms=[],wardrobes=people.map(()=>[]),celebrate=new Float64Array(walkers)
function visitHelper(i){
 focus(14+Math.floor(i/32))
 selected=i;profileOpen=true
 const p=townPose(people[i],time-shiftStart)
 dest.set(p.x,p.hem+1,p.z);goalZoom=.19;prev=''
 if(roster[i].xp[roster[i].job])celebrate[i]=time+4
}
const drivers=crews.map((_,i)=>uniform(i))
const cheers=[0,0,0]
let shiftStart=0
const stewards=people.filter(p=>p.i%32===0).map(person=>{
 const leaves=group(land,0,0,0),bin=group(land,0,0,0)
 for(let i=0;i<6;i++)ball(leaves,i%2?0xe59a25:0xa34b1f,.13*cos(i),.04+i*.013,.12*sin(i),.25,.09,.19)
 box(bin,0x286859,0,.23,0,.4,.46,.4)
 box(bin,0xffcf70,0,.47,0,.45,.08,.45)
 const bag=group(land,0,0,0)
 box(bag,0xa0592c,0,0,0,.32,.25,.31)
 box(bag,0xeeb362,0,.11,0,.36,.05,.35)
 for(const side of [-1,1]){
  box(bag,0x78402a,side*.13,.21,0,.035,.21,.035)
  ball(bag,side>0?0x96af37:0xe9902c,side*.07,.15,0,.16,.13,.22)
 }
 box(bag,0x78402a,0,.31,0,.29,.035,.035)
 function place(obj,seconds,offset){
  const [x,z]=person.track(person.phase+seconds(person.district)*person.speed,offset)
  obj.position.set(x,streetSupport(x,z,.22),z)
 }
 place(leaves,leafPickup,.21)
 place(bin,leafDrop,.72)
 return {draw(t,p){
  const job=cleanup(t,shiftStart,person)
  leaves.visible=job.leaves
  bag.visible=job.carrying
  if(job.carrying){
   const a=person.start-person.phase-(t-shiftStart)*person.speed
   bag.position.set(p.x-.32*cos(a),p.hem+.43,p.z-.32*sin(a))
   bag.rotation.y=-a
  }
 }}
})
let guestLabel='',post=postState(),followingPost=false,watchVisit=false
const courier=group(land,postX,0,0)
mesh(courier,'cone',0x244c79,0,.56,0,.65,1.12,.65)
ball(courier,0xefbd8d,0,1.09,0,.51,.56,.51)
mesh(courier,'disk',0x244c79,0,1.31,0,.6,.12,.6)
const letter=group(courier,0,.52,.31)
box(letter,cream,0,0,0,.42,.28,.05)
ball(letter,0xbb4128,0,0,.04,.1,.1,.04)
const boots=[0,1].map(()=>({
 shoe:ball(land,0x432f25,0,0,0,.18,.14,.2),
 leg:box(land,0x263e52,0,0,0,.11,1,.11)
}))
for(const z of [postNorth,postSouth]){
 const x=postX+.59,y=streetSupport(x,z,.22)
 box(land,wood,x,y+.42,z,.1,.84,.1)
 box(land,0xb8432d,x,y+.86,z,.35,.47,.36)
 box(land,cream,x,y+.9,z+.19,.25,.07,.025)
}
function drawPost(t){
 const p=postPose(post,t)
 courier.position.set(postX,p.y,p.z)
 letter.visible=p.status==='To library'||p.status==='Returning'
 p.feet.forEach(({x,y,z},i)=>{
  const {shoe,leg}=boots[i]
  shoe.position.set(x,y+.07,z)
  leg.position.set(x,(p.y+.15+y)/2,(z+p.z)/2)
  leg.scale.y=Math.hypot(p.y+.05-y,p.z-z)
  leg.rotation.x=Math.atan2(p.z-z,p.y+.05-y)
 })
 if(followingPost)dest.set(postX,p.y+.6,p.z)
}
function townPose(person,t){
 return calls.get(person.district)?.visitors.includes(person)?visitPose(person,t):walkAt(person,t)
}
function animateTown(t){
 const guest=watchVisit&&calls.has(area-14)?caller(t-shiftStart,area-14):null
 drawPost(t)
 updateSurf(t)
 saltwater.position.y=tide(t)
 spray.forEach((m,i)=>{const q=(t*1.05+i/22)%1;m.position.y=8.14-7.93*q*q;m.position.z=1.98+q*3.15})
 for(let i=0;i<walkers;i++){
  const p=townPose(people[i],t-shiftStart)
  if(i===guest?.i){
   const label=residentName(i)+' · '+(p.visit||'On the street')
   if(guestLabel!==label){guestLabel=label;prev=''}
  }
  if(i%32===0)stewards[i/32].draw(t,p)
  if(profileOpen&&selected===i)dest.set(p.x,p.hem+1,p.z)
  const profile=roster[i],crop=profile.job,tier=rank(profile.xp[crop])
  if(tier||uniforms[i]){
   let crew=uniforms[i]
   if(!crew||crew.crop!==crop){
    crew?.wear(0,0,0,0,false)
    crew=wardrobes[i][crop]??={crop,wear:uniform(crop)}
    uniforms[i]=crew
   }
   crew.wear(p.x,p.hem+1.34,p.z,tier,tier>0&&celebrate[i]>t)
  }
  placeFoot(i*2,p.left,p)
  placeFoot(i*2+1,p.right,p)
  dummy.quaternion.identity()
  dummy.position.set(p.x,p.hem+.56,p.z)
  dummy.scale.set(coatWidth,1.12,.64);dummy.updateMatrix();coats.setMatrixAt(i,dummy.matrix)
  dummy.position.y+=.53;dummy.scale.set(.51,.56,.51);dummy.updateMatrix();faces.setMatrixAt(i,dummy.matrix)
 }
 for(const batch of [coats,faces,shoes,trousers])batch.instanceMatrix.needsUpdate=true
 bayPad.visible=lines[1].bay
 lines.forEach((r,i)=>{
  const [x,z]=position(r),cart=carts[i]
  const sign=waitingSigns[i]
  sign.visible=!!r.waiting
  sign.position.set(x,3.25,z)
  sign.rotation.y=angle
  const dx=x-cart.position.x,dz=z-cart.position.z
  if(dx||dz)cart.rotation.y=Math.atan2(dx,dz)
  drivers[i](x+.97*sin(cart.rotation.y),deckTop+2.1,z+.97*cos(cart.rotation.y),rank(r.delivered),cheers[i]>t)
  cart.position.set(x,deckTop,z);crates[i].visible=!!r.load
 })
}

// Keep the riding lanes clear of scenery.
for(const {x,z,i} of trees){
 if(cape(x,z)?.[1]!==0x97bc64)continue
 const h=2.7+1.5*sin(i)**2
 box(fixed,wood,x,h*.27,z,.38,h*.54,.38)
 mesh(fixed,'cone',i%2?0x267260:0x40835a,x,h*.71,z,2.1,h,2.1)
}
for(let i=0;i<42;i++){
 const x=-34+16*sin(i*8.5),z=89+11*cos(i*4.3)
 if(cape(x,z)?.[0]<0)box(fixed,0x8edadd,x,-.47,z,1.7,.018,.12)
}
const updateSurf=ranchScene(fixed,parts,southern)
const stableYard=group(fixed,6,0,69)
box(stableYard,0xa84631,0,1.42,0,5.7,2.84,4)
for(const s of [-1,1]){
 box(stableYard,0x264f52,0,3.36,s*1.15,6.4,.24,2.77).rotation.x=s*.48
 box(stableYard,0x59352a,s*1.32,1.1,2.02,1.85,2.2,.1)
 for(let i=0;i<4;i++)box(stableYard,cream,s*1.32,.18+i*.25,2.13,1.92,.17,.11)
}
for(let i=-2;i<=2;i++)box(stableYard,cream,i*1.32,1.38,2.09,.14,2.76,.15)
for(let j=0;j<2;j++)for(let i=0;i<10;i++){
 const x=18+i*3.5,z=89+(j?20:-20)
 box(fixed,wood,x,.76,z,.28,1.52,.28)
 if(i<9)for(const y of [.58,1.2])box(fixed,cream,x+1.75,y,z,3.5,.16,.13)
}
lakeScenery(fixed,parts)
const lakeGates=group(land,0,0,0)
for(const lake of [false,true])for(let i=0;i<4;i++){
 const {x,z,yaw}=lake?lakePoint(lakeLength*i/4):ovalPoint(lapLength*i/4)
 const gate=group(lake?lakeGates:fixed,x,0,z)
 gate.rotation.y=yaw
 for(const s of [-1,1]){
  box(gate,wood,s*2.55,1.64,0,.14,3.28,.14)
  box(gate,i?0x1c716c:0xb4402e,s*2.55,2.63,0,.67,1.26,.16)
  for(let j=0;j<i;j++)box(gate,cream,s*2.55,2.63+(j-(i-1)/2)*.29,0,.42,.13,.185)
  ball(gate,0xffc45b,s*2.55,3.35,0,.32,.32,.32)
 }
 if(!i)for(let u=0;u<14;u++)for(let v=0;v<2;v++)
  box(gate,(u+v)%2?cream:0x273e40,(u-6.5)*.35,.006,(v-.5)*.35,.35,.012,.35)
}
// Roofed lookout beside the trail and a timber landing at the shore.
const pavilion=group(fixed,lookout.x,0,lookout.z)
for(const x of [-1,1])for(const z of [-1,1])box(pavilion,wood,x,1.65,z,.18,3.3,.18)
box(pavilion,cream,0,1.08,0,2.65,.22,2.65)
mesh(pavilion,'cone',0xb14b2f,0,3.76,0,4.25,1.34,4.25)
for(let i=0;i<17;i++)box(fixed,0xc98548,-34,.085,109.8-i*.48,2.4,.17,.455)
for(const x of [-35,-33])for(const z of [103,106,109])box(fixed,wood,x,.12,z,.18,1.6,.18)
const hiker=group(land,0,0,0),strideHiker=resident(hiker,0,parts)
trailSigns(fixed,parts)
const drainage=drainageView(land,parts,paddies)
function addPack(parent){
 const pack=group(parent,0,1.31,-.26)
 box(pack,0x854522,0,0,0,.54,.57,.32)
 box(pack,0xd7a95e,0,.21,-.03,.56,.14,.36)
 box(pack,0xffde87,0,.1,-.18,.1,.16,.05)
 return pack
}
const pack=addPack(hiker)
const industry=mines(land,fixed,parts)
const drawGardens=gardenView(land,fixed,parts)
let gardens=gardenState(),farmIndex=2,choosingFarm=false
const drawHarbor=harborView(land,fixed,parts)
const isla=group(land,0,0,0),strideIsla=resident(isla,1,parts)
let islaStatus=''
let yard=shipyard(),harborStop=0
const portViews=[
 ['Cloudwater Harbor',153,2,-53,.81],
 ['Spruce mill',141,3,-54,.43],
 ['Fishing pier',156,0,-51,.41],
 ['North light',164,4,-57,.61],
 ['East crofts',108,2,32,.99],
 ['Family farm',107,3,34,.32],
 ['Coast road',143,4,-18,1.53],
 ['Waterfront',147,2,-14,.71],
 ['Coast coach',145,4,-14,.38],
 ['Follow Isla',146,4,5,.21],
 ['Follow basket',107,3,34,.27]
]
function visitHarbor(i){
 choosingFarm=false
 focus(0)
 area=39
 harborStop=i
 const [,x,y,z,k]=portViews[i]
 dest.set(x,y,z)
 goalZoom=k*Math.max(1,1.5*innerHeight/innerWidth)
 goalAngle=i===10?-.36:i===9?.12:i>=6?.64:i>=4?.14:.24
}
function yardAction(action){
 if(!workYard(yard,action))return
 prev=''
 saves.autosave()
}
// Batch repeated scenery by material and geometry.
fixed.updateMatrixWorld(true)
const sets=new Map()
fixed.traverse(m=>{
 if(!m.isMesh)return
 const key=m.geometry.id+'-'+m.material.id
 if(!sets.has(key))sets.set(key,[])
 sets.get(key).push(m)
})
for(const ms of sets.values())if(ms.length>1){
 const batch=new T.InstancedMesh(ms[0].geometry,ms[0].material,ms.length)
 ms.forEach((m,i)=>{batch.setMatrixAt(i,m.matrixWorld);m.removeFromParent()})
 land.add(batch)
}
const places=[['Island',0,0],['Orchard',-11,-6],['Billy’s pasture',-10,5],['Village',10,-3],['Fish farm',12,11],['Spring',-20,3],['Old town',0,0],['East city',58+cityShift,-1],['Highlands',-50,-50],['Farm belt',-42,32],['Depot',depotX,20],...fields.map(([name,x])=>[name,x,36]),...civic.map(([name,x,z])=>[name,x,z])]
const marks=places.slice(1).map(([name,x,z],i)=>{
 const el=document.createElement('button');el.className='marker';el.textContent=name
 el.onclick=()=>focus(i+1);document.body.append(el)
 return {el,id:i+1,pos:new T.Vector3(x,i+1===8?52:height(x,z)+3,z)}
})
let area=0,angle=.18,goalAngle=.18,zoom=4.62,goalZoom=4.62
const center=new T.Vector3(),dest=center.clone()
const clamp=T.MathUtils.clamp
function resize(){
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(innerWidth,innerHeight)
}
resize();window.onresize=resize
const trailSidebar=matchMedia('(max-height:500px) and (orientation:landscape)')
let doorstepTilt=0
function frame(dt){
 const t=1-Math.exp(-7*dt)
 center.lerp(dest,t);zoom+=(goalZoom-zoom)*t;angle+=(goalAngle-angle)*t
 const a=innerWidth/innerHeight,h=Math.max(24,35/a)*zoom
 // Leave the left side for trail choices and the right edge for orbit controls.
 const offset=area===31&&trailSidebar.matches ? (.36*innerWidth-72)*h/innerHeight : 0
 Object.assign(camera,{left:-a*h-offset,right:a*h-offset,top:h,bottom:-h})
 const elevation=190+Math.min(zoom,2)*90
 let distance=area===39&&harborStop>=4?108:area===0&&goalAngle===0?177:area===38?(islandWalking?165:80+235*Math.max(0,Math.min(1,(.6-zoom)/.36))):area===37&&scanMode===12?165:area===37&&scanMode>=7?45:area===35?125:area===34?87:250
 // Look over the engine bays while keeping the two passing lanes in frame.
 doorstepTilt+=((watchVisit&&area===14?1:0)-doorstepTilt)*t
 if(area===14)distance-=145*doorstepTilt
 // Shorten the horizontal camera offset when a nearby ridge blocks the walker.
 if(area===31||(area===34&&zoom<2)||(area===38&&islandWalking)){
  for(let d=.75;d<=62;d+=.5){
   const x=center.x+d*sin(angle),z=center.z+d*cos(angle)
   const above=(area===38||area===31?Math.max(installedRoad.ground(x,z),joinedRoad.surface(x,z)??-Infinity):surface(x,z))-center.y+1.4
   if(above>0)distance=Math.min(distance,elevation*d/above)
  }
 }
 camera.position.copy(center).add(new T.Vector3(distance*sin(angle),elevation,distance*cos(angle)))
 camera.lookAt(center);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 const labelBounds=[]
 for(const {el,pos,id} of marks){
 const v=pos.clone().project(camera)
 el.hidden=area===39||area===38||area===37||area===36||area===35||area===34||area===33||area===8||area===32||area===31||area===30||area===29||area===28||area===27||area===26||area===25||area===24||area===23||area===22?true:id>=14?(id<20?(area!==7||zoom<.83):zoom<1.5):zoom>2.1?!(id>=6&&id<=9):zoom<.53||id===6||(id>9&&zoom<.85&&area!==9)||(id<6&&zoom>1.47)
 if(el.hidden)continue
 const x=(1+v.x)*innerWidth/2;let y=(1-v.y)*innerHeight/2
 // Keep the main destinations first. Avoid overlapping touch targets
 // without forcing a layout read for each label on every frame.
 const half=el.textContent.length*3.4+10
 if(innerWidth>=720&&id>=20){
  if(labelBounds.some(b=>Math.abs(b.y-y)<30&&Math.abs(b.x-x)<b.half+half))y-=34
  labelBounds.push({x,y,half})
 }
 if(innerWidth<720){
  if(labelBounds.some(b=>Math.abs(b.y-y)<29&&Math.abs(b.x-x)<b.half+half)){
   el.hidden=true
   continue
  }
  labelBounds.push({x,y,half})
 }
 el.style.left=x+'px';el.style.top=y+'px'
 }
}
let extraMeals=0,ledger,goatTick,personTick,goatClear,personClear,thirsty,time=0,acc=0,growth,feeding,drag,prev='',notice='',until=0
const drawRoom=bakehouse({box,mesh,ball,sun})
const queue=[],pearBasket=[]
let harvestId=0
let stage=0
function enterStable(){inStall=false;feedUntil=0;cancel();area=26;notice='';drawStable??=stable(parts,sun)}
function enterKitchen(){area=24;notice='';cancel()}
let ride=startRide()
function enterRide(route){
 area=28;follow=-1;ride=route;goalZoom=zoom=route.lake?.255:.175;goalAngle=angle=.68;prev=''
}
const board=ranchBoard(
 ()=>({jobs,lesson,meals:ledger>>8&15,mounted:horse.phase==='Mounted'}),
 mail=>{drawStable??=stable(parts,sun);enterRide(jobRide(jobs,lesson,mail));refresh()},
 ()=>{training=true;enterStable();prev='';refresh()},
 ()=>{if(lesson===1){lesson=jobs.packing?2:0;saves.autosave();prev='';refresh()}}
)
let stopIndex=0
function visitCape(i){
 const [,x,z,scale]=stops[i]
 focus(0);area=27;stopIndex=i;dest.set(x,0,z);goalZoom=scale;goalAngle=0
}
let walk=hike.journey()
let follow=-1,stop=-1
function visit(){
 stop=(stop+1)%homes.length
 const {x,z,yaw,d}=homes[stop]
 dest.set(x+Math.sin(yaw)*d*.58,1.5,z+Math.cos(yaw)*d*.58)
 goalAngle=angle+Math.atan2(Math.sin(yaw-angle),Math.cos(yaw-angle))
 goalZoom=.172;notice='';prev=''
}
function focus(i){
 followingPost=false;watchVisit=false
 profileOpen=false
 inventoryArea=-1;villageOpen=false;inspection=false;transfer=false
 follow=-1
 stop=-1
 area=i;const [,x,z]=places[i];dest.set(x,i===8?17:i===20?7:i===7||i>=14&&i<=19?height(x,z)+1:i?1:0,z)
 if(i===0)dest.z=23
 goalZoom=i>=14?(i===20?.93:i===21?.91:.49):i===0?5.4:i>=6?[1,1.63,1.85,1.82,.64,.62,.62,.62][i-6]:i===3?.352:i===4?.265:i?.22:1;goalAngle=i===3?-.11:i===8?.44:i===7?.46:.18;notice='';prev='';hand.visible=false
}
let trailIndex=0,radius=3,brush=1,editMsg=''
const cursor=ring.clone();cursor.visible=false;cursor.scale.setScalar(radius/.94);land.add(cursor)
function updateEarth(edits){
 if(!edits.length){editMsg='No change. Try uneven ground north of town.';prev='';return}
 const keys=new Set()
 for(const [i] of edits)for(const j of [i,i-1,i+1,i-W,i+W])keys.add(tile(j))
 rebuild(keys);atlas(places,paths,survey)
 editMsg=edits.length+' columns changed · '+changes()+(changes()===1?' edit.':' edits.')+' Map and CSV updated.'
 prev=''
}
function shapeMode(){
 follow=-1;area=23;prev='';editMsg='Click the slope to sculpt. Drag to pan. Roads and settled land are protected.'
 if(dest.z>=-26&&dest.z<=50){dest.set(-50,14,-41);goalZoom=.78}
 else goalZoom=Math.min(.78,goalZoom)
}
$('shape').onclick=shapeMode
function survey(x,y,z){
 follow=-1;area=22;dest.set(x,y,z);goalZoom=.68;prev=''
}
atlas(places,paths,survey)
const surveyCart=carts[0].clone()
surveyCart.visible=false
land.add(surveyCart)
let climbReport,leg=0,proposal
// Draw the design through the hillside so buried sections remain legible.
const overlay=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({depthTest:false,depthWrite:false}),420)
overlay.visible=false
overlay.renderOrder=50
overlay.frustumCulled=false
land.add(overlay)
const worksLayer=new T.InstancedMesh(overlay.geometry,overlay.material,1024)
worksLayer.visible=false
worksLayer.renderOrder=51
worksLayer.frustumCulled=false
land.add(worksLayer)
function previewWorks(){
 const result=proposal.works??=earthworks(alignment(true))
 const tile=new T.Object3D()
 tile.scale.set(.95,.08,.95)
 let n=0
 for(const [k,base] of result.floor){
  const x=k%W-W/2+.5,z=Math.floor(k/W)-northRows+.5
  tile.position.set(x,base/4,z)
  tile.updateMatrix()
  worksLayer.setMatrixAt(n,tile.matrix)
  const change=base/4-height(x,z)
  worksLayer.setColorAt(n++,new T.Color(result.blocked.has(k)?0xff3045:change<0?0xf39949:change>0?0x49dbe9:0xf5e8bd))
 }
 worksLayer.count=n
 worksLayer.instanceMatrix.needsUpdate=true
 worksLayer.instanceColor.needsUpdate=true
}
function previewAccess(contour=false){
 const {stairs,edges}=surveys[Number(contour)]
 proposal.access={contour,ledge:Math.max(...edges.slice(contour?720:480).map(p=>p.rise)),edge:Math.max(...edges.map(p=>p.rise)),cut:Math.max(...edges.map(p=>p.cut)),shared:accessTrial(false),east:accessTrial(true,contour),rise:Math.max(...stairs.map(p=>p.rise))}
 const plate=new T.Object3D()
 for(let i=0;i<stairs.length-1;i++){
  const a=stairs[i],b=stairs[i+1]
  plate.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)
  plate.lookAt(b.x,b.y,b.z)
  plate.scale.set(stairWidth,.08,Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)+.06)
  plate.updateMatrix()
  worksLayer.setMatrixAt(i,plate.matrix)
  worksLayer.setColorAt(i,new T.Color(Math.max(edges[i].cut,edges[i].rise)>2?0xff5342:0xffcf51))
 }
 worksLayer.count=stairs.length-1
 worksLayer.instanceMatrix.needsUpdate=true
 worksLayer.instanceColor.needsUpdate=true
}
function compareDeck(){
 const path=alignment(),sections=surveyClimb(path,contact)
 proposal={sections,...footprint(path),scans:[sweep(path),sweep([...path].reverse())]}
 proposal.scans[1].flags.reverse()
 scanMode=0
 setRoadOverlay(path)
 inspectClimb(leg)
}
function setRoadOverlay(path){
 const plate=new T.Object3D()
 for(let i=0;i<420;i++){
  const [x,y,z]=path[i*6],[X,Y,Z]=path[i*6+6]
  plate.position.set((x+X)/2,(y+Y)/2,(z+Z)/2)
  plate.lookAt(X,Y,Z)
  plate.scale.set(halfWidth*2,.08,Math.hypot(X-x,Y-y,Z-z)+.04)
  plate.updateMatrix()
  overlay.setMatrixAt(i,plate.matrix)
 }
 overlay.instanceMatrix.needsUpdate=true
}
const parking=group(land,0,0,0)
parking.visible=false
const layouts=new Map()
let landing
function inspectParking(id){
 if(!layouts.has(id)){
  const plan=staging(id)
  if(!plan)return
  const layer=group(parking,0,0,0)
  for(const [i,p] of plan.pads.entries()){
   const {x,z,w,h,top}=p
   for(let u=x-w;u<x+w;u++)for(let v=z-h;v<z+h;v++){
    const y=height(u,v)
    box(layer,0x846447,u+.5,(top+y)/2+.05,v+.5,1,top-y+.1,1)
   }
   box(layer,0xe2b579,x,top+.15,z,w*2,.1,h*2)
   const cart=carts[i].clone()
   cart.children[carts[i].children.indexOf(crates[i])].visible=true
   cart.rotation.y=w>h?-Math.PI/2:Math.PI
   cart.position.set(x,top+.21,z)
   layer.add(cart)
  }
  for(const p of plan.holds){
   disc(layer,0x30eedc,p.x,p.y+.12,p.z,.94,.94,.1)
   mesh(layer,'gem',0x30eedc,p.x,p.y+.64,p.z,.48,.78,.48)
  }
  layouts.set(id,{...plan,layer})
 }
 landing=id
 for(const [key,plan] of layouts)plan.layer.visible=key===id
 const rim=id==='peak'
 survey(...(rim?[-44,21,-33]:[-35,0,-10]))
 scanMode=7
 area=37
 center.copy(dest)
 goalZoom=zoom=rim?.54:.36
 goalAngle=angle=.08
}
let freightFit
let joinedRoad,joinedView,rimDetail,bypassFit,bypassView,showBypass
let trialTrip,trialHiker,trialStride,trialWalk
let fullHike,loopHike,islandHiker,islandPack,islandStride,islandWalking=false
let detour,escort,mountainWagon,returnWagon,cartReport,loads
function freightLoad(wagon,i,color){
 const crate=wagon.children[carts[i].children.indexOf(crates[i])]
 const metal=group(wagon,0,.9,0)
 for(let j=0;j<3;j++)for(const side of [-1,1]){
  box(metal,color,side*.31,.14+j*.27,0,.59,.25,1.16)
 }
 for(const z of [-.38,.38])box(metal,0x674126,0,.42,z,1.24,.84,.09)
 return {crate,metal}
}
// The order owns its guide and clock even when a survey uses trialWalk.
let shipment
function restoreFreight(){
 const book=industry.orders
 const guide=startLeg(fullHike,1)
 guide.d=fullHike.refuge
 guide.paused=true
 const service=twoWay(freightFit,fullHike,book.elapsed)
 service.order=true
 shipment={guide,service}
 escort=service
 islandWalking=true
 mountainWagon.visible=returnWagon.visible=true
 for(const load of loads)load.crate.visible=false
 moveFreight(0)
}
function pauseFreight(paused){
 industry.orders.paused=paused
 prev=''
 saves.autosave()
}
function sendFreight(){
 industry.orders.paused=false
 if(!shipment)restoreFreight()
 openMountainRoad()
 saves.autosave()
}
function placeWagons(c){
 mountainWagon.position.set(c.x,c.y+.05,c.z)
 mountainWagon.rotation.set(c.pitch,c.yaw,0,'YXZ')
 if(c.other){
  const b=c.other
  returnWagon.position.set(b.x,b.y+.05,b.z)
  returnWagon.rotation.set(b.pitch,b.yaw,0,'YXZ')
 }
}
function moveFreight(dt){
 const {guide,service}=shipment
 const waiting=insideCrossing(walk)
 service.paused=industry.orders.paused||waiting
 cartReport=service.step(guide,dt)
 if(waiting)cartReport.status='Waiting for hiker · Leave the road in Trails'
 placeWagons(cartReport)
 loads[0].metal.visible=!cartReport.upParked
 loads[1].metal.visible=!cartReport.downParked
 if(dt&&industry.receive(cartReport)){
  if(!industry.orders.active){
   shipment=null
   notice='Freight delivered · Tin at Rim · Electrum at High pass'
   until=time+4
  }
  prev=''
  saves.autosave()
 }
}
function startDetour(dir){
 detour??=easternWalk(installedRoad,eastern,originalStairs,freightFit,trialTrip,bypassFit)
 startIslandWalk(dir,detour.route)
}
function installMountainRoad(){
 freightFit??=throughFreight()
 joinedRoad??=supportedRoad(freightFit)
 bypassFit??=quartzBypass(joinedRoad,freightFit)
 trialTrip??=quartzTrip(bypassFit,joinedRoad,freightFit)
 if(!installedRoad){
  installedRoad=islandRoad(land,earthChunks,tile,freightFit,joinedRoad,bypassFit)
  for(const i of installedRoad.protectedCells)freightCells.add(i)
  network=mountainNetwork(installedRoad.climb,trialTrip,joinedRoad)
  installedRoad.show(true)
  roadActors=group(installedRoad.layer,0,0,0)
  mountainWagon=carts[0].clone()
  mountainWagon.children[carts[0].children.indexOf(crates[0])].visible=true
  returnWagon=carts[1].clone()
  returnWagon.children[carts[1].children.indexOf(crates[1])].visible=true
  roadActors.add(mountainWagon,returnWagon)
  loads=[freightLoad(mountainWagon,0,0xb8dcf2),freightLoad(returnWagon,1,0xffbe42)]
  fullHike=connectedHike(installedRoad.climb.route,trialTrip.route)
  loopHike=mountainLoop(fullHike,trialTrip.eastern)
  islandHiker=group(roadActors,0,0,0)
  islandStride=resident(islandHiker,0,parts)
  islandPack=addPack(islandHiker)
 }
}
function openMountainRoad(){
 if(shipment){
  trialWalk=shipment.guide
  islandWalking=true
  islandHiker.visible=true
  area=38
  goalAngle=angle=.18
  goalZoom=zoom=1.05
  prev=''
  return
 }
 escort=null
 for(const load of loads){load.crate.visible=true;load.metal.visible=false}
 returnWagon.visible=mountainWagon.visible=false
 islandWalking=false
 islandHiker.visible=false
 survey(-44,12,-25)
 center.copy(dest)
 area=38
 goalZoom=zoom=1.18
 goalAngle=angle=.14
}
function islandProgress(w){
  const stops=w.track===loopHike?[[w.track.rim,'Rim'],[w.track.mine,'Quartz']]:w.track===fullHike?[[w.track.rim,'Rim']]:[]
  const edge=(w.dir===1?stops:stops.reverse()).find(([d])=>(d-w.d)*w.dir>0)
  const next=edge?edge[1]+' in '+Math.abs(edge[0]-w.d).toFixed(1)+' · ':''
  const left=w.route?next+hike.left(w).toFixed(1)+' left · ':''
  const cargo=industry.cargo?'Carrying '+industry.cargo.toLowerCase()+' → Caldera rim':w.collect?'Stopping at Quartz':'Freight paused'
  if(escort?.order){
   if(!industry.orders.active)return 'Delivered · 1 tin at Rim · 1 electrum at High pass'
   return cartReport.status+' · '+(cartReport.upParked?'Tin delivered':'Tin ↑ Rim')+
    ' · '+(cartReport.downParked?'Electrum delivered':'Electrum ↓ High pass')
  }
  if(escort?.paired)return cartReport.status+' · Wagons '+cartReport.separation.toFixed(1)+' apart · Walker gap '+cartReport.gap.toFixed(1)
  if(escort)return left+'Cart · '+cartReport.status+' · Gap '+cartReport.gap.toFixed(1)+(cartReport.locked?' · Wait here for clearance':'')
  return left+w.steps.toFixed(1)+' walked · '+cargo
 }
function startIslandWalk(dir,route=trialTrip.route,previous){
 trialWalk=startLeg(route,dir,previous)
 islandWalking=true
 islandHiker.visible=true
 goalZoom=zoom=.2
 goalAngle=angle=route.kind==='detour'?.28:-2.45
 prev=''
}
let quartzRun,trafficPins
function inspectQuartzRun(action,releaseAtRefuge=true,follow=false){
 prev=''
 trialTrip??=quartzTrip(bypassFit,joinedRoad,freightFit)
 quartzRun=quartzReplay(freightFit,trialTrip,action,releaseAtRefuge,follow)
 if(!trafficPins){
  trafficPins=group(bypassView,0,0,0)
  for(const [i,color] of [0xffffff,0x2461db,0x8137cb,0xf05726,0x76ff36].entries()){
   const walker=i===0||i===4
   const pin=new T.Mesh(walker?new T.OctahedronGeometry(1.1):new T.BoxGeometry(1.9,.5,1.9),
    new T.MeshBasicMaterial({color,depthTest:false,depthWrite:false}))
   pin.renderOrder=60
   trafficPins.add(pin)
  }
 }
 trafficPins.visible=true
 survey(-44,10,-23)
 area=37
 scanMode=13
 center.copy(dest)
 goalZoom=zoom=1.2
 goalAngle=angle=0
}
function playQuartzRun(dt){
 const r=quartzRun
 if(!r.paused)r.time=Math.min(r.end,r.time+dt*12)
 if(r.time===r.end&&!r.paused){r.paused=true;prev=''}
 const i=Math.min(Math.floor(r.time*4),r.frames.length-2)
 const a=r.frames[i],b=r.frames[i+1],t=(r.time-a.time)/(b.time-a.time)
 for(const [j,p] of a.positions.entries()){
  const q=b.positions[j]
  trafficPins.children[j].position.set(p.x+t*(q.x-p.x),joinedRoad.surface(p.x,p.z)??p.y??12,p.z+t*(q.z-p.z))
 }
}
function inspectTrip(dir){
 if(!trialHiker){
  trialTrip??=quartzTrip(bypassFit,joinedRoad,freightFit)
  trialHiker=group(bypassView,0,0,0)
  trialStride=resident(trialHiker,0,parts)
  addPack(trialHiker)
  for(let d=trialTrip.joint;d<trialTrip.route.length;d+=.25){
   const p=hike.sample(trialTrip.route,d)
   box(bypassView,0xefd292,p.x,p.y+.02,p.z,.85,.05,.29).rotation.y=p.yaw
  }
 }
 const {route}=trialTrip
 trialWalk=Object.assign(hike.journey(dir===1?'peak':'quartz'),{route,dir,d:dir===1?0:route.length})
 trialHiker.visible=true
 scanMode=12
 goalZoom=zoom=.18
 goalAngle=angle=-2.45
 prev=''
}
let eastSurvey,eastMarkers,eastFit,eastView
let compareEast,eastTiming
function timeEastern(up=true,action='walk',late=false){
 compareEast??=easternTimes(freightFit,trialTrip,eastFit)
 const {east,road,opposing}=compareEast(up,action,2,late)
 eastTiming={east,road,opposing,up,action,late}
 prev=''
}
let passingTrial,passingGroup,passingActors,passingRun
let exitTrial,exitGroup,exitSnapshot
function showExit(first=0,delay=60,returning=false){
 if(!exitTrial){
  exitTrial=easternExits(passingTrial,freightFit,bypassFit.ground)
  exitGroup=group(eastView,0,0,0)
  for(const {path,supports} of exitTrial.lanes){
   addStairs(exitGroup,{path:path.slice(0,23),supports,tint:0xf18c63})
   addStairs(exitGroup,{path:path.slice(22),supports:[],tint:0x58daca})
  }
 }
 exitGroup.visible=true
 const q=exitTrial.trial(first,delay,false,2,false,returning)
 exitSnapshot={first,delay,q,returning,offset:0,playing:false}
 for(const [i,{actor,stride}] of passingActors.entries()){
  actor.visible=!!q.paths[i]
  if(!actor.visible)continue
  const path=q.paths[i],p=i?path[0]:path.at(-1),a=i?p:path.at(-2),b=i?path[1]:p
  actor.position.set(p.x,p.y+.05,p.z)
  actor.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)
  stride('Stand',0)
 }
 const p=q.paths[0][q.outbound]
 if(returning)playExit(0)
 dest.set(p.x+1,p.y+.6,p.z)
 center.copy(dest)
 goalAngle=angle=first?.3:-.25
 goalZoom=zoom=.14
 prev=''
}
function playExit(delta){
 const r=exitSnapshot,{q,delay}=r
 if(!r.returning)return
 if(r.playing){
  r.offset=Math.min(2,r.offset+delta)
  if(r.offset===2){r.playing=false;prev=''}
 }
 for(const [i,path] of q.paths.entries()){
  const {actor,stride}=passingActors[i]
  const tick=Math.max(0,q.turnTick+(r.offset-(i?delay:0))/queueStep)
  const j=Math.floor(tick),t=tick-j,p=path[j],b=path[j+1]
  actor.position.set(p.x+(b.x-p.x)*t,p.y+.05+(b.y-p.y)*t,p.z+(b.z-p.z)*t)
  const moving=p.x!==b.x||p.z!==b.z
  const facing=moving?b:path[i?Math.min(path.length-1,j+50):q.turnTick+1]
  actor.rotation.y=Math.atan2(facing.x-p.x,facing.z-p.z)
  stride(r.playing&&moving?'Walk':'Stand',tick*queueStep*1.85)
 }
}
function showPassing(action='walk'){
 if(exitGroup)exitGroup.visible=false
 if(!passingTrial){
  passingTrial=easternPassing(freightFit,eastFit,bypassFit.ground)
  passingGroup=group(eastView,0,0,0)
  // Keep both merges coral where the deck edges overlap.
  const {spur,supports}=passingTrial
  const trim=Math.ceil(spur.length/3)
  addStairs(passingGroup,{path:spur.slice(0,trim+1),supports,tint:0xf18c63})
  addStairs(passingGroup,{path:spur.slice(trim,-trim),supports:[],tint:0x58daca})
  addStairs(passingGroup,{path:spur.slice(-trim-1),supports:[],tint:0xf18c63})
  passingActors=[0,1].map(i=>{
   const actor=group(passingGroup,0,0,0)
   return {actor,stride:resident(actor,i,parts)}
  })
 }
 for(const {actor} of passingActors)actor.visible=true
 const result=passingTrial.replay(action)
 passingRun={...result,action,meeting:result.meetings.at(-1),offset:0,playing:false}
 passingGroup.visible=true
 dest.set(-21.6,15.4,-39.1)
 center.copy(dest)
 goalZoom=zoom=.18
 goalAngle=angle=.24
 playPassing(0)
 prev=''
}
function playPassing(delta){
 if(exitGroup?.visible)return playExit(delta)
 const r=passingRun
 if(r.playing){
  r.offset=Math.min(2,r.offset+delta)
  if(r.offset===2){r.playing=false;prev=''}
 }
 for(const [i,{actor,stride}] of passingActors.entries()){
  const path=r.paths[i],tick=r.meeting+r.offset/queueStep
  const j=Math.floor(tick),p=path[j],q=path[j+1],t=tick-j
  actor.position.set(p.x+(q.x-p.x)*t,p.y+.05+(q.y-p.y)*t,p.z+(q.z-p.z)*t)
  const moving=p.x!==q.x||p.z!==q.z
  const a=moving?p:path[r.meeting],b=moving?q:path[r.meeting+1]
  actor.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)
  stride(r.playing&&moving?'Walk':'Stand',tick*queueStep*1.85)
 }
}
function inspectEastFit(){
 if(passingGroup)passingGroup.visible=false
 eastTiming=null
 if(!eastFit){
  eastFit=easternFooting(eastSurvey,eastern,joinedRoad,bypassFit,freightFit)
  // Replace the boardwalk beyond the Rim hold in this isolated scene.
  const n=bypassFit.length.findIndex(d=>d>=trialTrip.hold.d)
  const path=bypassFit.path.slice(0,n).concat(eastFit.path.at(-1))
  const supports=bypassFit.supports.filter(p=>path.some(q=>q.x===p.x&&q.z===p.z))
  eastView=supportedView(joinedRoad,freightFit,{...bypassFit,path,supports})
  addStairs(eastView,{...eastFit,tint:0xf18c63})
 }
 scanMode=14
 dest.set(-30,22,-39)
 center.copy(dest)
 goalZoom=zoom=.79
 goalAngle=angle=-.32
 prev=''
}
function surveyEast(){
 scanMode=11
 trialTrip??=quartzTrip(bypassFit,joinedRoad,freightFit)
 if(!eastSurvey){
  eastSurvey=refugeBypass(freightFit,trialTrip,bypassFit)
  eastMarkers=group(bypassView,0,0,0)
  const points=eastSurvey.path
  const inks=[0xc43461,0xffffff].map(color=>new T.MeshBasicMaterial({color,depthTest:false,depthWrite:false}))
  for(let i=0;i<points.length;i+=4){
   const p=points[i],end=!i||i+4>=points.length
   const marker=box(eastMarkers,end?0xffffff:0xc43461,p.x,p.y+.24,p.z,end?1.3:.42,.16,end?1.3:.42)
   marker.material=inks[Number(end)]
   marker.renderOrder=65
  }
 }
 eastMarkers.visible=true
 survey(-32,14,-34)
 area=37
 center.copy(dest)
 goalZoom=zoom=1.44
 goalAngle=angle=0
 prev=''
}
function inspectSupports(detail=false,bypass=false){
 if(eastMarkers)eastMarkers.visible=false
 prev=''
 if(trialHiker)trialHiker.visible=false
 if(trafficPins)trafficPins.visible=false
 joinedRoad??=supportedRoad(freightFit)
 joinedView??=supportedView(joinedRoad,freightFit)
 showBypass=bypass
 if(bypass){
  bypassFit??=quartzBypass(joinedRoad,freightFit)
  bypassView??=supportedView(joinedRoad,freightFit,bypassFit)
 }
 rimDetail=detail
 survey(...(bypass?[-40,22,-36]:detail?[-37,20,-34]:[-45,10,-22]))
 area=37
 scanMode=11
 center.copy(dest)
 goalZoom=zoom=bypass?.57:detail?.42:1.25
 goalAngle=angle=detail?-.55:0
}
let footing,footingView
function inspectFooting(){
 footing??=refugeFooting(holdTrial.turnout,freightFit)
 footingView??=foundationView(footing)
 survey(refuge.x,12,-24.7)
 area=37
 scanMode=10
 center.copy(dest)
 goalZoom=zoom=.14
 goalAngle=angle=.8
}
let holdTrial
function inspectThrough(action,staged=false,eventIndex=null,late=false,passLimit=3,paired=false){
 freightFit??=throughFreight()
 const {points,flags}=freightFit.runs[0]
 holdTrial=null
 if(action){
  const {fork,peak,runs}=freightFit
  const cart=cartTrip(runs[0])
  const walk=late
   ?throughWalk(peak.holds.find(h=>h.from==='quartz'),fork.holds.find(h=>h.from==='pears'),false,action)
   :throughWalk(fork.holds.find(h=>h.from==='rice'),peak.holds.find(h=>h.from==='iron'),true,action)
  const turnout=refugeWalk(walk)
  const split=staged?throughTrial(walk,cart,false,true,turnout):null
  holdTrial={action,split,turnout,...throughTrial(walk,cart,false),control:throughTrial(walk,cart,false,false).contacts}
  if(eventIndex!==null){
   const convoy=[runs[0],runs[late?8:9],runs[16]]
   const trips=convoy.map(cartTrip),times=late?[60,70,55]:[4,1,2]
   const same=paired==='same'
   const second=same?{arrival:12,share:true,turnout:refugeWalk(throughWalk(
    fork.holds.find(h=>h.from==='pears'),peak.holds.find(h=>h.from==='iron'),true,'reverse'))}
    :paired?{arrival:12,turnout:refugeWalk(throughWalk(
    peak.holds.find(h=>h.from==='quartz'),fork.holds.find(h=>h.from==='pears'),false,'reverse'))}:null
   if(paired==='near')second.near=closerHold(second.turnout,freightFit)
   const queue=refugeQueue(turnout,trips,times,0,late,passLimit,second)
   const baseline=late?refugeQueue(turnout,trips,times):null
   holdTrial.queue={...queue,eventIndex,convoy,late,baseline,passLimit,paired}
  }
 }
 const plate=new T.Object3D()
 let n=0
 for(let i=0;i<points.length-1;i+=4){
  const [x,y,z]=points[i],[X,Y,Z]=points[i+4]
  plate.position.set((x+X)/2,(y+Y)/2,(z+Z)/2)
  plate.lookAt(X,Y,Z)
  plate.scale.set(halfWidth*2,.05,Math.hypot(X-x,Y-y,Z-z)+.05)
  plate.updateMatrix()
  worksLayer.setMatrixAt(n,plate.matrix)
  const overlap=!action&&flags.subarray(i,i+5).some(f=>f&8)
  worksLayer.setColorAt(n++,new T.Color(overlap?0xfd5583:0xffc344))
 }
 if(holdTrial?.queue){
  // Only the bay branches differ. The shared trunk is already drawn.
  for(const run of holdTrial.queue.convoy.slice(1)){
   const line=run.points
   for(let i=0;i<line.length-1;i+=8){
    if(i>=300&&i<line.length-301)continue
    const [x,y,z]=line[i],[X,Y,Z]=line[Math.min(i+8,line.length-1)]
    plate.position.set((x+X)/2,(y+Y)/2,(z+Z)/2)
    plate.lookAt(X,Y,Z)
    plate.scale.set(1.2,.05,Math.hypot(X-x,Y-y,Z-z)+.05)
    plate.updateMatrix()
    worksLayer.setMatrixAt(n,plate.matrix)
    worksLayer.setColorAt(n++,new T.Color(0xffc344))
   }
  }
 }
 if(staged){
  const {start}=holdTrial.turnout
  plate.position.set((start.x+refuge.x)/2,start.y,(start.z+refuge.z)/2)
  plate.lookAt(refuge.x,start.y,refuge.z)
  plate.scale.set(.9,.12,Math.hypot(refuge.x-start.x,refuge.z-start.z))
  plate.updateMatrix()
  worksLayer.setMatrixAt(n,plate.matrix)
  worksLayer.setColorAt(n++,new T.Color(0xe34e97))
  plate.position.set(refuge.x,start.y,refuge.z)
  plate.rotation.set(0,Math.PI/4,0)
  plate.scale.set(2,.14,2)
  plate.updateMatrix()
  worksLayer.setMatrixAt(n,plate.matrix)
  worksLayer.setColorAt(n++,new T.Color(0xe34e97))
 }
 if(action)for(const p of [...freightFit.fork.holds,...freightFit.peak.holds]){
  plate.position.set(p.x,p.y+.1,p.z)
  plate.rotation.set(0,Math.PI/4,0)
  plate.scale.set(1.65,.15,1.65)
  plate.updateMatrix()
  worksLayer.setMatrixAt(n,plate.matrix)
  worksLayer.setColorAt(n++,new T.Color(0x20eced))
 }
 if(holdTrial?.queue){
  const {events,eventIndex}=holdTrial.queue
  for(const [i,p] of events[eventIndex].positions.entries()){
   plate.position.set(p.x,p.y??12,p.z)
   const walker=i===0||i===4
   plate.rotation.set(0,walker?Math.PI/4:0,0)
   plate.scale.set(walker?1.25:2.1,.2,walker?1.25:2.1)
   plate.updateMatrix()
   worksLayer.setMatrixAt(n,plate.matrix)
   worksLayer.setColorAt(n++,new T.Color([0xffffff,0x2461db,0x8137cb,0xf05726,0x76ff36][i]))
  }
 }
 worksLayer.count=n
 worksLayer.instanceMatrix.needsUpdate=true
 worksLayer.instanceColor.needsUpdate=true
 survey(-45,10,-22)
 scanMode=9
 area=37
 center.copy(dest)
 goalZoom=zoom=1.24
 goalAngle=angle=0
}
let approachPlan,bayNumber
function inspectBay(id,index=0,showFit=false){
 const plan=approaches(id)
 if(!plan)return
 if(showFit)plan.fit=parkingDeck(plan)
 approachPlan=plan
 bayNumber=index
 landing=id
 const plate=new T.Object3D()
 let n=0
 function draw(color){
  plate.updateMatrix()
  worksLayer.setMatrixAt(n,plate.matrix)
  worksLayer.setColorAt(n++,new T.Color(color))
 }
 for(const j of [(index+1)%3,(index+2)%3,index]){
  const points=plan.lines[j]
  for(let i=0;i<points.length-1;i+=4){
   const [x,y,z]=points[i],[X,Y,Z]=points[i+4]
   plate.position.set((x+X)/2,(y+Y)/2,(z+Z)/2)
   plate.lookAt(X,Y,Z)
   plate.scale.set(showFit?2*halfWidth:.48,.04,Math.hypot(X-x,Y-y,Z-z)+.05)
   draw(j===index?0xffc344:0x37c2d1)
  }
 }
 for(const [j,p] of plan.pads.entries()){
  plate.rotation.set(0,0,0)
  plate.position.set(...plan.lines[j].at(-1))
  plate.scale.set(p.w*2,.08,p.h*2)
  draw(j===index?0xffc344:0x37c2d1)
 }
 for(const p of plan.holds){
  plate.rotation.y=Math.PI/4
  plate.position.set(p.x,p.y+.1,p.z)
  plate.scale.set(.85,.1,.85)
  draw(0xfd5583)
 }
 worksLayer.count=n
 worksLayer.instanceMatrix.needsUpdate=true
 worksLayer.instanceColor.needsUpdate=true
 survey(...(id==='peak'?[-43,21,-33]:[-30,0,-9]))
 scanMode=8
 area=37
 center.copy(dest)
 goalZoom=zoom=id==='peak'?.56:.39
 goalAngle=angle=0
}
let dispatch
function inspectDispatch(from='iron',action='reverse',guard=true){
 dispatch={from,action,guard,...dispatchTrial(from,action,guard)}
 const {cart,walker}=dispatch.closest
 survey((cart.x+walker.x)/2,(cart.y+walker.y)/2+1,(cart.z+walker.z)/2)
 scanMode=6
 area=37
 surveyCart.position.set(cart.x,cart.y+.05,cart.z)
 surveyCart.rotation.y=cart.yaw
 hiker.position.set(walker.x,walker.y+.05,walker.z)
 hiker.rotation.y=walker.yaw
 pack.visible=false
 strideHiker('Stand',0)
 center.copy(dest)
 goalZoom=zoom=.26
 goalAngle=angle=.3
}
let foundation,detail=0
function inspectFoundation(i){
 foundation??=foundationView(eastern)
 detail=i
 const p=foundation.path[[299,474,690][i]]
 survey(p.x,p.y,p.z)
 area=37
 scanMode=5
 center.copy(dest)
 goalZoom=zoom=.29
 goalAngle=angle=.64
}
let deckMode=false,scanMode=0
function inspectClimb(index){
 if(index===undefined){
  climbReport=surveyClimb()
  deckMode=false
  scanMode=0
 }
 leg=index??climbReport.findIndex(s=>s.score>1)
 if(leg<0)leg=0
 if(deckMode){
  survey(innerWidth>1000?-60:-50,12,-23)
  if(scanMode===4)dest.set(-54,12,-25)
  area=37
  center.copy(dest)
  goalAngle=angle=0
  goalZoom=zoom=scanMode===4?1.25:1.06
  const flags=proposal.scans[scanMode-1]?.flags
  for(let i=0;i<420;i++){
   let color=scanMode!==4&&Math.floor(i/60)===leg?0xffb631:0x39ddd3
   if(flags){
    let hits=0
    for(let j=i*6;j<=i*6+6;j++)hits|=flags[j]
    color=hits&7?(hits&8?0xd567ed:0xff553b):hits&8?0xffcb40:0x39ddd3
   }
   overlay.setColorAt(i,new T.Color(color))
  }
  overlay.instanceColor.needsUpdate=true
  return
 }
 const {x,z,yaw}=climbReport[leg]
 const y=height(x,z)
 survey(x,y+1,z)
 area=37
 surveyCart.position.set(x,y+.05,z)
 surveyCart.rotation.y=yaw
 center.copy(dest)
 goalAngle=angle=.21
 goalZoom=zoom=.23
}
function climb(){
 const [x,,z]=trail[trailIndex];survey(x,height(x,z),z)
 trailIndex=trailIndex===trail.length-1?0:Math.min(trail.length-1,trailIndex+360)
}
function goatReset(){
 demo=-1;inspection=false;rock.rotation.x=.1
 goatTick=0;goatClear=false;rock.position.set(0,.59,0)
}
let basin=-1,riverStop=-1,showGauge=true
function traceRiver(i){
 focus(0);area=34;riverStop=i
 const [,x,y,z,scale]=riverStops[i]
 dest.set(x,y,z);center.copy(dest)
 goalAngle=angle=0;goalZoom=zoom=scale
}
function rainTest(){
 focus(0);area=35;dest.set(43,12,29);center.copy(dest)
 goalAngle=angle=0;goalZoom=zoom=1.52
}
function cisternView(){
 focus(0);area=36;dest.set(15,1,29);center.copy(dest)
 goalAngle=angle=-.44;goalZoom=zoom=.45
}
function divideView(){
 riverStop=-1
 focus(0);area=34
 dest.set(8,10,0);center.copy(dest)
 goalAngle=angle=0
 goalZoom=zoom=Math.max(133/Math.max(24,35/(innerWidth/innerHeight)),176/Math.max(24*innerWidth/innerHeight,35))
}
function visitRange(i){
 focus(0);area=33;basin=i
 const r=climate.state.basins[i]?.r
 dest.set(r?r.x:0,r?r.level:21,r?r.lake:-77)
 goalAngle=angle=r?.side===0?Math.PI:r?r.side*.76:.12
 zoom=goalZoom=r?1.28:4.1
}
function visitMine(i){
 focus(0);area=32
 const site=industry.select(i)
 if(site)dest.set(site.x,height(site.x,site.z)+1,site.z)
 else dest.set(-54,11,-23)
 center.copy(dest)
 goalZoom=zoom=i===-3?.15:site?.31:.94
 goalAngle=angle=i===-3?.95:site?0:.27
}
function reset(){
 cheers.fill(0);celebrate.fill(0);roster=profiles();selected=-1;lesson=0;jobs=ranchJobs();training=false
 drainage.reset()
 climate.reset()
 gardens=gardenState();farmIndex=2
 yard=shipyard()
 industry.reset()
 shipment=null;escort=null;cartReport=null;islandWalking=false
 walk=hike.journey()
 pastureTrial=grazing()
 plot=field();flowClock=0
 bests.clear()
 log=careLog()
 horse=stableState()
 if(changes()){while(changes())undo();rebuild(tiles);atlas(places,paths,survey)}
 post=postState();shiftStart=time;extraMeals=0;queue.length=0;pearBasket.length=0;harvestId=0;stage=0
 lines=routes();ledger=6+8192;thirsty=true;goatReset();personTick=0;personClear=false;block.position.set(7,.59,-3)
 swimmers.splice(0,8,...school());growth=0;feeding=-10;drag=null;focus(0)
}
installMountainRoad()
reset()
function captureIsland(){
 const {at,route,seen,paused,fast,steps,d,dir}=walk
 return {
  gardens,yard,post,shiftStart,extraMeals,ledger,queue,pearBasket,harvestId,stage,growth,feeding,time,swimmers,roster,selected,lesson,jobs,
  goatTick,personTick,goatClear,personClear,thirsty,demo,transfer,care:log.snapshot(),
  rock:drag?.obj===rock?[0,.59,0]:rock.position.toArray(),rotation:rock.rotation.x,
  block:drag?.obj===block?[7,.59,-3]:block.position.toArray(),
  horse,bests:[...bests],walk:{at,...network.save(route,d),seen:[...seen],paused,fast,steps,dir},
  carts:lines.map(({points,distances,crop,x,worker,length,...cart})=>cart),
  industry:industry.snapshot(),climate:climate.snapshot(),drainage:drainage.snapshot(),
  plot,flowClock,pasture:pastureTrial,strokes:terrainStrokes()
 }
}
function validIsland(s){
 const w=s.walk,r=hike.routes[w.route],plots=s.industry.cascade
 return validPost(s.post,s.time)&&s.shiftStart>=0&&s.shiftStart<=s.time&&Number.isSafeInteger(s.extraMeals)&&s.extraMeals>=0&&(!s.extraMeals||(s.ledger>>16)===15)&&validGardens(s.gardens)&&validYard(s.yard)&&Object.hasOwn(hike.stops,w.at)&&w.seen.includes(w.at)&&w.seen.every(id=>Object.hasOwn(hike.stops,id))&&
  (w.route===-1||(r&&[r.from,r.to].includes(w.at)&&w.d>=0&&w.d<=r.length))&&
  [1,-1].includes(w.dir)&&s.carts.every((cart,i)=>cart.distance>=0&&cart.distance<=2*lines[i].length)&&
  Number.isInteger(s.selected)&&s.selected>=-1&&s.selected<s.roster.length&&[0,1,2].includes(s.lesson)&&validJobs(s.jobs,s.lesson)&&
  Number.isSafeInteger(plots.returned)&&plots.returned>=0&&plots.returned<=plots.spill&&
  validPaddies(s.drainage.paddies,paddies)&&validBook(s.industry.orders,s.industry.foundry)&&
  s.roster.every(p=>[0,1,2].includes(p.favorite)&&[0,1,2].includes(p.job)&&p.xp.every(x=>Number.isSafeInteger(x)&&x>=0))&&
  ['Auto','Rain','Clear'].includes(s.climate.mode)&&validHorse(s.horse)
}
function restoreIsland(s){
 reset()
 for(const stroke of s.strokes)sculpt(...stroke)
 if(s.strokes.length){rebuild(tiles);atlas(places,paths,survey)}
 ;({ledger,roster,selected,lesson,jobs,harvestId,stage,growth,feeding,time,goatTick,personTick,goatClear,personClear,
    thirsty,demo,transfer,horse,plot,flowClock,pasture:pastureTrial}=s)
 queue.push(...s.queue);pearBasket.push(...s.pearBasket)
 swimmers.splice(0,swimmers.length,...s.swimmers)
 log=careLog(s.care)
 rock.position.fromArray(s.rock);rock.rotation.x=s.rotation
 block.position.fromArray(s.block)
 for(const [key,splits] of s.bests)bests.set(key,splits)
 walk={...s.walk,seen:new Set(s.walk.seen),...network.resume(s.walk)}
 lines.forEach((line,i)=>Object.assign(line,s.carts[i]))
 post=s.post
 shiftStart=s.shiftStart
 extraMeals=s.extraMeals
 gardens=s.gardens
 yard=s.yard
 industry.restore(s.industry)
 if(industry.orders.active)restoreFreight()
 climate.restore(s.climate);drainage.restore(s.drainage)
 acc=0;ride=startRide();prev='';editMsg=''
}
const saves=saveControls(captureIsland,restoreIsland,validIsland)
function resetIsland(){reset();saves.autosave();refresh()}
function deliverMeal(source,color){
 if((ledger>>8&15)>=12)return false
 queue.push({source,color})
 ledger+=256
 return true
}
function act(code){
 // The original packed ledger has four bits for thanks. Continue
 // serving from the same FIFO after the lantern counter fills.
 const overflow=code===6&&(ledger>>16)===15&&queue.length>0
 const next=overflow?ledger-256:farm(ledger,code)
 if(next===ledger)return
 // The highest visible tree loses its bunch on an accepted pick.
 if(code===1)pearBasket.push({tree:ledger&15,id:++harvestId})
 const pear=code===2||code===3?pearBasket.shift():null
 if(code===2)queue.push({source:'Orchard · Tree '+pear.tree+' · Pear #'+pear.id,color:0xb3ce46})
 if(code===4)for(let i=0;i<2;i++)queue.push({source:'Fish farm · Fish',color:0xf09168})
 if(code===6){
  notice=homes[((ledger>>16)+extraMeals)%homes.length].name+' received '+queue.shift().source
  if(overflow)extraMeals++
  stage=0
 }
 ledger=next
 if(code===3)feeding=time
 if(code===1)notice='Picked pear #'+harvestId+' from tree '+pearBasket.at(-1).tree
 if(code===2)notice='Pear #'+pear.id+' delivered to the pantry'
 if(code===3)notice='Pear #'+pear.id+' fed to a new fish'
 if(code===4)notice='Two meals delivered'

 until=time+1.8
}
function refresh(){
 roadActors.visible=area===38||!!shipment&&!insideCrossing(walk)
 islandHiker.visible=area===38&&islandWalking
 detour?.show(area===38&&islandWalking&&trialWalk.track===detour.route)
 const ripe=ledger&15,basket=ledger>>4&15,meals=ledger>>8&15,count=ledger>>12&15,thanks=(ledger>>16&15)+extraMeals
 const served=thanks%homes.length,recipient=homes[served].name
 const shortfall=Math.max(0,homes.length-served-meals)
 const status=t=>t===240?'Thirst relieved':t>=150?'Drinking':t?'Walking to water':''
 const msg=notice&&time<until?notice:''
 if(inventoryArea!==area)inventoryArea=-1
 const showingStock=inventoryArea!==-1
 const tracking=!!shipment
 const waiting=waitingForCarts(walk,tracking)
 const occupied=tracking&&insideCrossing(walk)
 const gardening=area===39&&[4,5,10].includes(harborStop)
 if(!gardening)choosingFarm=false
 const carrier=gardens.carrier
 const atMarket=carrier>=0&&gardens.d===lanes[carrier].length&&!gardens.returning
 const shift=profileOpen&&selected>=0?cleanup(time,shiftStart,people[selected]):null
 const key=[followingPost,postTrip(post,time),post.read,shift?.completed,shift?.leaves,shift?.carrying,gardening&&drainage.status,gardening&&atMarket,area===39&&harborStop,area===39&&yard.growth[2]>=regrow,area===39&&harborStop===9&&islaStatus,area===39&&Math.ceil(yard.trip),area===39&&Math.ceil(yard.fishing),area===34&&riverStop===3&&drainage.showers,inventoryArea,waiting,occupied,tracking,industry.orders.paused,tracking&&showingStock?cartReport.upPercent:null,tracking&&showingStock?cartReport.downPercent:null,tracking&&showingStock?Math.floor(industry.orders.elapsed):null,inStall&&time<feedUntil,area===38&&cartReport?.locked,lines[1].bay,...lines.map(r=>[r.active,r.inside,!!r.waiting,r.load,r.stock,r.delivered,r.distance===0,r.distance===r.length]),ledger,area,industry.cargo,industry.lifting,lines[1].irrigated,drainage.tank.water,drainage.tank.capacity,area===5||area===35||area===36||area===34&&riverStop===3?drainage.status:null,climate.state.mode,area===8?waterline.toFixed(2):null,area===8||area===32?Math.floor(climate.pool.ditch):null,walk.at,walk.route?.to,walk.dir,walk.paused,walk.fast,plot.tick,plot.stack,plot.tilled,plot.running,stage,villageOpen,inspection,transfer,demo>=0,horse.phase,horse.build,ride.speed,ride.energy>=40,ride.dir,ride.result,ride.gates,area===28?Math.round(ride.d):0,status(goatTick),status(personTick),thirsty,msg,goatClear,personClear].join()
 if(prev===key)return
 board.refresh()
 prev=key
 $('stock').innerHTML=[['Pears',basket],['Fish',count],['Meals',meals],['Thanks',thanks]].map(([n,v])=>'<span>'+n+' <b>'+v+'</b></span>').join('')
 fruit.forEach((f,i)=>f.visible=i<ripe);lamps.forEach((l,i)=>l.visible=i<thanks)
 const requests=homes.map((_,i)=>mealRequest(i,served,queue,stage))
 doorBaskets.forEach((draw,i)=>draw(requests[i]))
 const report=area===3?inspectVillage({clear:personClear,tick:personTick,ripe,basket,fish:count,meals,stage,thanks,lines}):null
 const stockPanel=$('inventory')
 stockPanel.hidden=!showingStock
 let data
 if(showingStock||villageOpen){
  const live=tracking?{up:cartReport.upPercent,down:cartReport.downPercent,paused:industry.orders.paused,waiting:occupied}:null
  data=inventory(industry.snapshot(),lines,live)
  if(showingStock){
   drawInventory(stockPanel,data,meals)
   $('inventoryPause').hidden=!tracking||!data.active
   if(tracking)$('inventoryPause').textContent=industry.orders.paused?'Run carts':'Pause carts'
   $('inventoryHomes').hidden=area!==3
   $('inventoryOrders').hidden=area===38
   $('inventoryFarm').hidden=area===9||area===38
  }
 }
 const summary=$('villagePanel')
 summary.hidden=!villageOpen||area!==3||transfer||stop>=0
 if(!summary.hidden){
  summary.innerHTML='<h2>Village totals</h2><p>'+report.summary+'<br>'+report.needs+'</p>'+
   '<b>Meal round '+(1+Math.floor(thanks/homes.length))+' · '+served+' served · '+shortfall+' short</b>'+
   '<button id="showInventory">Inventory &amp; carts</button><p>'+data.left+' ore lots left · '+(industry.orders.active?data.status:industry.orders.completed+' orders complete')+'</p>'+
   report.rows.map((r,i)=>'<div><b>'+r.name+'</b> · '+requests[i].status+'<br>'+r.home+'<span>'+r.work+'</span></div>').join('')+
   '<button id="traceWell">Trace water</button><button id="closeVillage">Close</button>'
  // Saved source labels are plain text, never markup.
  summary.querySelectorAll('div').forEach((row,i)=>{
   if(requests[i].source)row.querySelector('b').after(' · '+requests[i].source)
  })
  $('showInventory').onclick=openInventory
  $('traceWell').onclick=()=>{villageOpen=false;inspection=true;refresh()}
  $('closeVillage').onclick=()=>{villageOpen=false;refresh()}
 }
 document.body.classList.toggle('racing',area===28&&!!ride.race)
 const panel=$('actions')
 let used=0
 function button(name,fn,off=false){
 const b=panel.children[used++]||document.createElement('button');b.textContent=name;b.disabled=off;b.onclick=()=>{fn();refresh()};if(!b.parentNode)panel.append(b)
 }
 function go(i){button(places[i][0],()=>focus(i))}
 document.body.classList.toggle('inside',area===30||area===29||area===28||area>=24&&area<=26)
 $('tip').style.whiteSpace=area===35?'pre-line':''
 document.body.classList.toggle('walking',area===31)
 document.body.classList.toggle('hiking',area===39||area===38||area===37||area===36||area===35||area===31||area===32||area===33||area===34)
 parking.visible=area===37&&scanMode===7
 surveyCart.visible=area===37&&(!deckMode||scanMode===6)
 worksLayer.visible=area===37&&deckMode&&[3,4,8,9].includes(scanMode)
 overlay.visible=area===37&&deckMode&&scanMode<5&&scanMode!==3
 $('title').textContent=area===39?portViews[harborStop][0]:area===38?'Mountain road':area===37?'Cart survey · '+(leg+1)+' / '+climbReport.length:area===36?'Bean cistern · '+drainage.tank.water+' / '+drainage.tank.capacity:area===35?'Divide · Rain test':area===34?'The Great Divide':area===33?'Mountain weather':area===32?'Foundry':area===31?hike.stops[walk.route?hike.destination(walk):walk.at][0]:area===30?'Runoff · '+plot.tick+' / 40':area===29?'Shared pasture':area===28?'Willow trail · '+(ride.speed>2?'Canter':ride.speed?'Walk':'Halt'):area===27?stops[stopIndex][0]:area===26?'Fern · '+horse.phase:area===25?'Residents · '+exercise:area===24?'Bakehouse · '+['Pantry','Kitchen','Dinette'][stage]:area===23?'Shape earth':area===22?'Terrain survey':places[area][0]
 let tip=''
 switch(area){
 case 38:{
  tip='Freight paused · Teal path to Quartz · Rice channel cover '+bypassFit.cover.toFixed(2)+' · Wait at the refuge for both carts'
  if(islandWalking){
   const w=trialWalk
   const climb=w.track.refuge!==undefined
   tip=islandProgress(w)
   $('title').textContent=w.route?'Island walk · To '+hike.stops[hike.destination(w)][0]:'Reached '+hike.stops[w.at][0]
   if(w.track===detour?.route&&w.route)$('title').textContent='Eastern detour · To '+hike.stops[hike.destination(w)][0]
   if(w.track===loopHike){
    const finished=completedLoop(w)
    $('title').textContent=w.route?'Mountain loop · '+(w.dir===1?'Rim first':'Stairs first'):finished?'Mountain loop complete':'Back at High pass'
   }
   if(escort?.order){
    const active=industry.orders.active
    $('title').textContent=active?'Mountain freight · Order '+(industry.orders.completed+1):'Order complete · Rim foundry'
    button('Inventory & carts',openInventory)
    if(active){
     button(industry.orders.paused?'Run carts':'Pause carts',()=>pauseFreight(!industry.orders.paused))
     button('Explore island',()=>focus(0))
     if(occupied)button('Return to Trails',()=>{focus(0);area=31;zoom=goalZoom=.26})
    }
    button(active?'Hold shipment':'Mountain freight',()=>{if(active)pauseFreight(true);visitMine(-4)})
    button('Foundry',()=>{saves.autosave();visitMine(-1)})
    break
   }
   if(escort){
    $('title').textContent=w.paused&&w.d===w.track.refuge?'Resting at the refuge':w.route?'Shared crossing · To Quartz':'Reached Quartz'
    if(w.route){
     if(escort.downhill&&w.d<w.track.refuge-2)button('Refuge approach',()=>{w.d=w.track.refuge-2;w.paused=false;prev=''})
     if(escort.paired&&cartReport.locked){
      $('title').textContent='High pass ↔ Rim'
      button(escort.paused?'Run carts':'Pause carts',()=>{escort.paused=!escort.paused;prev=''})
     }
     button(cartReport.locked?'Wait for cart':w.paused?'Resume':'Pause',()=>{w.paused=!w.paused;prev=''},cartReport.locked)
     button(w.fast?'Walk':'Hurry',()=>{w.fast=!w.fast;prev=''})
    }
    button('Road overview',openMountainRoad)
    button('Back to caldera',()=>focus(8))
    break
   }
   if(w.route){
    button(w.paused?'Resume':'Pause',()=>{w.paused=!w.paused;prev=''})
    button('Turn around',()=>{w.dir*=-1;w.collect=false;prev=''})
    if(climb||w.track===detour?.route){
     if(w.d===w.track.refuge&&w.paused)$('title').textContent='Resting at the refuge'
     if(w.track===installedRoad.climb.route)button('Refuge approach',()=>{w.d=w.track.refuge-w.dir*2;w.paused=false;prev=''})
     button(w.fast?'Walk':'Hurry',()=>{w.fast=!w.fast;prev=''})
    }else button('Waiting point',()=>{w.d=trialTrip.hold.d;w.paused=true;prev=''})
   }else{
    if(w.at==='peak'){
     if(climb||w.track===detour?.route)button('Continue to Quartz',()=>startIslandWalk(1,trialTrip.route,w))
     else button('Continue to High pass',()=>startIslandWalk(-1,installedRoad.climb.route,w))
    }
    if(w.track===loopHike)button('Reverse loop',()=>startIslandWalk(-w.dir,loopHike))
    else button('Return trip',()=>startIslandWalk(-w.dir,w.track,w))
   }
   const at=trailStation(w)
   if(quartzAhead(w)&&!industry.cargo){
    button(w.collect?'Skip Quartz stop':'Stop at Quartz',()=>{w.collect=!w.collect;prev=''})
   }
   if(at==='quartz'||at==='peak'){
    if(w.route)$('title').textContent='Stopped at '+hike.stops[at][0]
    industry.trailPanel(at,button,visitMine)
    if(at==='quartz'&&industry.cargo){
     button('Carry to Rim',()=>{
      if(w.route){w.dir=-1;w.paused=false;prev=''}
      else startIslandWalk(-1,trialTrip.route,w)
     })
    }
   }
   button('Road overview',openMountainRoad)
  }else{
   if(industry.cargo)tip='Carrying '+industry.cargo.toLowerCase()+' · Walk to Rim to unload'
   button('Mountain freight',()=>visitMine(-4))
   for(const mode of ['Two-way carts','Meet downhill cart','Walk with cart'])button(mode,()=>{
    const down=mode==='Meet downhill cart'
    startIslandWalk(1,fullHike)
    escort=mode==='Two-way carts'?twoWay(freightFit,fullHike):convoy(freightFit.runs[down?1:0].points,fullHike,down)
    returnWagon.visible=!!escort.paired
    cartReport=escort.step(trialWalk,0)
    mountainWagon.visible=true
    goalZoom=zoom=.32
    goalAngle=angle=.52
   },!!industry.cargo)
   button('Flume crossing',()=>{
    dest.set(-53.5,3,-12)
    goalZoom=.24
    goalAngle=1.14
   })
   button('Loop via Rim',()=>startIslandWalk(1,loopHike))
   button('Loop via stairs',()=>startIslandWalk(-1,loopHike))
   button('Eastern detour to Rim',()=>startDetour(1))
   button('Eastern detour to High pass',()=>startDetour(-1))
   button('High pass to Quartz',()=>startIslandWalk(1,fullHike))
   button('Quartz to High pass',()=>startIslandWalk(-1,fullHike))
   button('Climb from High pass',()=>startIslandWalk(1,installedRoad.climb.route))
   button('Descend from Rim',()=>startIslandWalk(-1,installedRoad.climb.route))
   button('Walk to mine',()=>startIslandWalk(1))
   button('Walk to Rim',()=>startIslandWalk(-1))
  }
  button('Trail map',()=>showMountainMap(loopHike,installedRoad.ground,islandWalking?trialWalk:null,industry.cargo))
  button('Back to caldera',()=>focus(8))
  break
 }
 case 37:{
  const s=climbReport[leg]
  tip=(s.score>1?'Needs work':'Within limits')+' · Section peaks vs targets · Grade '+Math.round(s.grade*100)+'% / 25% max · Turn radius '+s.radius.toFixed(2)+' / 3.40 min · Axle height gap '+s.cross.toFixed(2)+' / 0.25 max · Off-road samples '+s.off
  if(deckMode){
   const p=proposal.sections[leg]
   $('title').textContent='Proposed road · '+(leg+1)+' / 7'
   tip='Gold section · Grade '+Math.round(p.grade*100)+'% · Radius '+p.radius.toFixed(2)+' · Wheel gap '+p.cross.toFixed(2)+
    '. Whole route · '+proposal.shared+' shared road cells · Cut '+proposal.cut.toFixed(1)+' · Fill '+proposal.fill.toFixed(1)+' · Paddy overlap '+proposal.rice+'. Preview only.'
  }
  if(deckMode){
   if(scanMode===10){
    const {cut,fill,shared,supports,hits}=footing
    $('title').textContent='Hairpin refuge · Footing trial'
    tip='Pink standing pad · '+supports.length+' posts · Cut '+cut+' · Fill '+fill+' · Shared road cells '+shared+
     ' · Loaded runs clear '+hits.filter(n=>!n).length+'/'+hits.length
    button('Back to refuge',()=>inspectThrough(holdTrial.action,true))
    break
   }
   if(scanMode===13){
    const r=quartzRun
    const slow=r.wait[4]>=r.wait[0]?4:0
    tip='White from Quartz · Green from rice · Closest cart to walker '+r.walkerGap.toFixed(2)+
     ' · Clearance breaches '+r.contacts+' · 12× replay · '+(r.releaseAtRefuge?'Refuge release':'Whole road')+
     ' · Longest wait · Cart '+Math.max(...r.wait.slice(1,4)).toFixed(1)+' s · Walker '+r.wait[slow].toFixed(1)+' s'+
     ' (pad '+r.padWait[slow].toFixed(1)+' s, road '+r.roadWait[slow].toFixed(1)+' s)'
    if(r.releaseAtRefuge&&r.action==='reverse')button(r.follow?'Wait at trailhead':'Follow returning walker',()=>inspectQuartzRun(r.action,true,!r.follow))
    button(r.releaseAtRefuge?'Hold whole road':'Release at refuge',()=>inspectQuartzRun(r.action,!r.releaseAtRefuge))
    button(r.time===r.end?'Replay':r.paused?'Resume':'Pause',()=>{
     if(r.time===r.end){r.time=0;r.paused=false}
     else r.paused=!r.paused
     prev=''
    })
    button('Next release',()=>{
     r.time=r.events.find(e=>e.time>r.time)?.time??r.end
     r.paused=true
     prev=''
    })
    button(r.action==='reverse'?'Try pause':'Try reversal',()=>inspectQuartzRun(r.action==='reverse'?'pause':'reverse',r.releaseAtRefuge))
    button('Back to bypass',()=>inspectSupports(true,true))
    break
   }
   if(scanMode===12){
    const w=trialWalk
    $('title').textContent=w.route?'Pack trial · To '+hike.stops[hike.destination(w)][0]:'Reached '+hike.stops[w.at][0]
    tip='Pack clearance '+Math.min(...trialTrip.clearance.map(c=>c.min)).toFixed(3)+' · Shared landing · '+trialTrip.runs.filter(count=>count.every(n=>!n)).length+' cart runs clear'
    if(w.route){
     button(w.paused?'Resume':'Pause',()=>{w.paused=!w.paused;prev=''})
     button('Turn around',()=>{w.dir*=-1;prev=''})
     button('Waiting point',()=>{w.d=trialTrip.hold.d;w.paused=true;prev=''})
    }else button('Return trip',()=>inspectTrip(-w.dir))
    button('Back to bypass',()=>inspectSupports(true,true))
    break
   }
   if(scanMode===14&&exitGroup?.visible&&exitSnapshot.returning){
    const r=exitSnapshot,{first,delay,q}=r
    $('title').textContent=(first?'High pass':'Rim')+' · Return trip'
    tip='Round trip '+q.firstFinish.toFixed(2)+' s · '+(delay===Infinity?'Solo walk':'Second start '+delay+' s · Minimum gap '+q.peopleGap.toFixed(2))+
     ' · Extra wait at merge '+q.mergeDelay.toFixed(2)+' s · Trial only'
    button(r.playing?'Freeze':'Replay turn',()=>{
     if(!r.playing)r.offset=-2
     r.playing=!r.playing
     prev=''
    })
    button(first?'Rim turn':'High pass turn',()=>showExit(1-first,delay,true))
    button(delay===Infinity?'Delayed start':'Solo walk',()=>showExit(first,delay===Infinity?64:Infinity,true))
    button('Back to bays',()=>showExit(first))
    break
   }
   if(scanMode===14&&exitGroup?.visible){
    const {first,delay,q}=exitSnapshot
    $('title').textContent=(first?'High pass':'Rim')+' · Arrival bay'
    tip='First walker finished in '+q.firstFinish.toFixed(2)+' s · '+(delay===Infinity?'No second walker':'Second start at '+delay+' s · Gap '+q.peopleGap.toFixed(2))+
     ' · Wait '+q.stops.map(n=>n.toFixed(2)).join(' / ')+' s · Trial only'
    button('Return trip',()=>showExit(first,delay===Infinity?Infinity:64,true))
    button(first?'Rim bay':'High pass bay',()=>showExit(1-first,delay))
    button(delay===Infinity?'Delayed start':'Solo walk',()=>showExit(first,delay===Infinity?60:Infinity))
    button('Passing place',()=>showPassing())
    break
   }
   if(scanMode===14&&passingGroup?.visible){
    const r=passingRun
    $('title').textContent='Eastern passing place · '+({walk:'Walk',pause:'Pause',reverse:'Return'})[r.action]
    tip='Minimum gaps · Walkers '+r.peopleGap.toFixed(2)+' · Carts to walkers '+r.walkerGap.toFixed(2)+
     ' · Stop times '+r.waitAtStop.map(n=>n.toFixed(1)).join(' / ')+' s · Two-walker trial'
    button('Arrival bays',()=>showExit())
    button(r.playing?'Freeze':'Replay passing',()=>{
     if(!r.playing)r.offset=-2
     r.playing=!r.playing
     prev=''
    })
    button(({walk:'Try pause',pause:'Try return',reverse:'Try walk'})[r.action],()=>showPassing(r.action==='walk'?'pause':r.action==='pause'?'reverse':'walk'))
    button('Back to treads',inspectEastFit)
    break
   }
   if(scanMode===14&&eastTiming){
    const {up,action,late,road,east,opposing}=eastTiming
    const labels={walk:'Walk',pause:'6 s pause',reverse:'Return after 6 s'}
    $('title').textContent=(up?'High pass → Rim':'Rim → High pass')+' · '+labels[action]
    tip='Between Quartz holds · '+(late?'Late':'Early')+' carts · Eastern stairs '+east.elapsed.toFixed(2)+' s · Shared road '+road.elapsed.toFixed(2)+
     ' s · Road wait '+road.wait[0].toFixed(2)+' s · '+(opposing.peopleContacts?'Opposing walkers conflict · Solo trial only':'No opposing conflict sampled')
    button(up?'From Rim':'From High pass',()=>timeEastern(!up,action,late))
    button(late?'Early carts':'Late carts',()=>timeEastern(up,action,!late))
    for(const [id,label] of Object.entries(labels))if(id!==action)button(label,()=>timeEastern(up,id,late))
    button('Back to treads',inspectEastFit)
    break
   }
   if(scanMode===14){
    const {runs,supports,packs}=eastFit
    $('title').textContent='Eastern footpath · Tread fit'
    tip='Coral stairs · '+supports.length+' posts · '+runs.filter(r=>r.every(n=>!n)).length+'/18 loaded runs clear · Pack gaps '+packs.map(n=>n.toFixed(2)).join(' / ')+
     ' · Channel cover '+eastSurvey.cover.toFixed(2)+' · Trial only'
    button('Passing place',()=>showPassing())
    button('Compare times',()=>timeEastern())
    button('Eastern survey',surveyEast)
    button('Back to bypass',()=>inspectSupports(true,true))
    break
   }
   if(scanMode===11&&eastMarkers?.visible){
    const s=eastSurvey
    $('title').textContent='Eastern footpath · Survey'
    tip='White trailheads · '+s.length.toFixed(1)+' units · '+s.runs.filter(g=>g>=2.6).length+'/18 cart routes clear · Minimum gap '+Math.min(...s.runs).toFixed(2)+
     ' · Peak grade '+Math.round(100*s.grade)+'% · Channel cover '+s.cover.toFixed(2)+' · Survey only'
    button('Fit treads',inspectEastFit)
    button('Back to bypass',()=>inspectSupports(true,true))
    break
   }
   if(scanMode===11){
    const {off,cross,cover,access,supports}=joinedRoad
    const quartz=access.find(r=>r.to==='quartz')
    $('title').textContent=rimDetail?'Rim · Quartz crossing':'Supported road · Trial'
    tip=supports.length+' posts · Off deck '+off+' · Wheel gap '+cross.toFixed(2)+' · Channel cover '+cover.toFixed(2)+
     ' · Red marks Quartz step '+quartz.step.toFixed(2)
    if(showBypass){
     button('Eastern survey',surveyEast)
     button('Quartz traffic',()=>inspectQuartzRun('reverse'))
     button('Walk to mine',()=>inspectTrip(1))
     button('Walk to Rim',()=>inspectTrip(-1))
     $('title').textContent='Rim · Quartz bypass'
     tip='Teal boardwalk · '+bypassFit.supports.length+' posts · Largest rise '+bypassFit.step.toFixed(2)+
      ' · Landing lip '+bypassFit.lip.toFixed(2)+' · Channel cover '+bypassFit.cover.toFixed(2)+' · Trial only'
    }
    if(rimDetail)button(showBypass?'Original cut':'Try bypass',()=>inspectSupports(true,!showBypass))
    button(rimDetail?'Full road':'Quartz crossing',()=>inspectSupports(!rimDetail))
    button('Route map',()=>inspectThrough())
    break
   }
   if(scanMode===9){
    const {runs,cut,fill,blocked}=freightFit
    $('title').textContent='High pass to Rim · Bay 1 to 1'
    tip=runs.filter(r=>!r.hits).length+'/18 runs clear of terrain · Cut '+cut+' · Fill '+fill+
     ' · Protected conflicts '+blocked.size+' · Pink marks shared walking routes. Trial only.'
    if(holdTrial?.queue){
     const {events,eventIndex,cartGap,walkerGap,order,late,baseline,wait,passLimit,paired,peopleGap,maxOccupancy,shared}=holdTrial.queue
     const {id,finish,time}=events[eventIndex]
     const label=id===4?(finish?'Green returned':'Green at refuge'):id?['','Blue','Purple','Orange'][id]+' cart parked':finish?'Walker returned':'Walker at refuge'
     $('title').textContent=(eventIndex+1)+' / '+events.length+' · '+label+' · '+time.toFixed(1)+' s'
     tip='White walker · Cart order '+order.map(i=>['','blue','purple','orange'][i]).join(' → ')+
      ' · Closest carts '+cartGap.toFixed(2)+' · Walker gap '+walkerGap.toFixed(2)
     if(late){
      tip=passLimit+' before walker · Purple wait '+baseline.wait[2].toFixed(1)+' → '+wait[2].toFixed(2)+
       ' s · Walker wait '+baseline.wait[0].toFixed(0)+' → '+wait[0].toFixed(1)+' s · Total wait '+
       wait.reduce((a,b)=>a+b,0).toFixed(2)+' s · Finish '+events.at(-1).time.toFixed(1)+' s'
      for(const n of [1,2,3])button(n===1?'1 cart':n+' carts',()=>inspectThrough('reverse',true,1,true,n),n===passLimit)
     }
     if(paired)tip='Green starts at 12 s · Wait '+wait[4].toFixed(1)+' s · Peak pad occupancy '+maxOccupancy+
      ' · Walker spacing '+peopleGap.toFixed(2)+' · Cart to walker '+walkerGap.toFixed(2)
     if(paired==='near')tip='Closer stop · Green wait '+(wait[4]+shared).toFixed(2)+' → '+wait[4].toFixed(2)+
      ' s · Saved '+shared.toFixed(2)+' s · Peak pad occupancy '+maxOccupancy
     if(paired===true||paired==='near')button(paired==='near'?'Outer stop':'Closer stop',()=>inspectThrough('reverse',true,4,false,3,paired==='near'?true:'near'))
     if(paired==='same')tip='Rice and pears · Green wait '+(wait[4]+shared).toFixed(2)+' → '+wait[4].toFixed(2)+
      ' s · Shared departure '+shared.toFixed(2)+' s · Walker spacing '+peopleGap.toFixed(2)+' · Peak pad occupancy '+maxOccupancy
     if(paired)button(paired==='same'?'Opposite sides':'Same side',()=>inspectThrough('reverse',true,4,false,3,paired==='same'?true:'same'))
     if(!late)button(paired?'One walker':'Two walkers',()=>inspectThrough('reverse',true,0,false,3,!paired))
     button(eventIndex===events.length-1?'Replay':'Next release',()=>inspectThrough('reverse',true,(eventIndex+1)%events.length,late,passLimit,paired))
     button(late?'Early carts':'Late carts',()=>inspectThrough('reverse',true,0,!late))
     button('Back to holds',()=>inspectThrough(holdTrial.action,true))
     break
    }
    if(holdTrial){
     const {action,wait,contacts,control,nearest}=holdTrial
     $('title').textContent='Rice trail to Rim · '+(action==='reverse'?'Turn back':'Pause')
     tip='Teal walker stops · Cart waits '+wait.toFixed(1)+' s · Closest '+nearest.toFixed(2)+
      ' · Samples below 2.6 with hold '+contacts+' / without '+control
     const {split}=holdTrial
     if(split){
      $('title').textContent='Passing refuge · '+(action==='reverse'?'Turn back':'Pause')
      tip='Pink spur · Cart wait '+wait.toFixed(1)+' → '+split.cartWait.toFixed(1)+' s · Walker waits '+
       split.walkWait.toFixed(1)+' s · Closest '+split.nearest.toFixed(2)+' · Below 2.6 '+split.contacts+' · Timing trial'
     }
     if(split){
      button('Footing',inspectFooting)
      if(action==='reverse')button('Three carts',()=>inspectThrough(action,true,0))
     }
     button(split?'Whole route':'Try refuge',()=>inspectThrough(action,!split))
     button(action==='reverse'?'Try pause':'Turn back',()=>inspectThrough(action==='reverse'?'pause':'reverse',!!split))
     button('Route map',()=>inspectThrough())
    }else{
     button('Built road',()=>inspectSupports())
     button('Walker holds',()=>inspectThrough('reverse'))
    }
    button('Back to bay',()=>inspectBay(landing,bayNumber,true))
    button('Dispatch trial',()=>inspectDispatch())
    break
   }
   if(scanMode===8){
    const {entry,crossings}=approachPlan.reports[bayNumber]
    const rim=landing==='peak'
    $('title').textContent=(rim?'Rim':'High pass')+' · Bay '+(bayNumber+1)+' / 3'
    tip='Gold approach · Radius '+entry.turn.toFixed(2)+' · Grade '+Math.round(entry.grade*100)+'% · Nearest cart '+entry.neighbor.toFixed(2)+
     ' · '+crossings.length+' nearby trails. Pink walker stops. Revised layout preview.'
    const fit=approachPlan.fit
    if(fit){
     const hits=fit.checks.flat().reduce((a,b)=>a+b,0)
     tip='Deck '+fit.levels[bayNumber].toFixed(2)+' · Cut '+fit.cut+' cells · Fill '+fit.fill+
      (rim?' · Channel cover '+fit.cover.toFixed(2):' · Shared stair cells '+fit.stairs.size)+
      ' · Terrain hits '+hits+' across 6 loaded runs · Protected conflicts '+fit.blocked.size
    }
    if(fit)button('Through route',()=>inspectThrough())
    button(fit?'Centerlines':'Deck fit',()=>inspectBay(landing,bayNumber,!fit))
    button('Next bay',()=>inspectBay(landing,(bayNumber+1)%3))
    button(rim?'High pass':'Rim approaches',()=>inspectBay(rim?'fork':'peak'))
    button('Original pads',()=>inspectParking(landing))
    break
   }
   if(scanMode===7){
    const {pads,holds,signGap}=layouts.get(landing)
    const rim=landing==='peak'
    $('title').textContent=(rim?'Rim':'High pass')+' · Parking trial'
    tip='3 loaded carts · '+holds.length+' teal walker stops · Nearest trail '+Math.min(...pads.map(p=>p.trailGap)).toFixed(2)+
     ' · Max platform rise '+Math.max(...pads.map(p=>p.rise)).toFixed(2)+'. Sign to proposed road center '+signGap.toFixed(2)+'.'
    button('Approaches',()=>inspectBay(landing))
    button(rim?'High pass':'Rim parking',()=>inspectParking(rim?'fork':'peak'))
    button('Dispatch trial',()=>inspectDispatch())
    button('Caldera',()=>focus(8))
    break
   }
   if(scanMode===6){
    const {from,action,guard,nearest,contacts,order,wait}=dispatch
    $('title').textContent='Dispatch trial · '+(guard?'Wait for exit':'Timer')
    tip='From '+from+' · '+({reverse:'Pause 6 s and turn back',pause:'Pause 6 s',walk:'Walk through'})[action]+
     '. Closest gap '+nearest.toFixed(2)+' · '+contacts+' samples below 2.6 · '+order.length+'/3 carts finished. Last cart waited '+wait[2].toFixed(1)+' s.'
    button('Parking trial',()=>inspectParking('peak'))
    button(guard?'Try timer':'Wait for exit',()=>inspectDispatch(from,action,!guard))
    button(from==='iron'?'From quartz':'From iron',()=>inspectDispatch(from==='iron'?'quartz':'iron',action,guard))
    button('Next scenario',()=>inspectDispatch(from,({reverse:'walk',walk:'pause',pause:'reverse'})[action],guard))
    button('Section view',()=>{scanMode=0;inspectClimb(leg)})
    break
   }
   if(scanMode===5){
    const {cut,fill,posts,space}=foundation
    $('title').textContent='Stair trial · '+['Lower bend','Upper bend','Quartz landing'][detail]
    tip=cut+' cuts · '+fill+' fills · '+posts+' posts. '+space.samples+' walker samples · '+(space.terrain+space.posts+space.overhead)+' possible contacts. Terrain copy.'
    button('Next landing',()=>inspectFoundation((detail+1)%3))
    button('Contour walk',()=>{scanMode=4;inspectClimb(leg)})
    break
   }
   if(scanMode===4){
    const {shared,east,rise,contour,edge,cut,ledge}=proposal.access
    $('title').textContent=contour?'Contour walk · Trial':'Walking access · Trial'
    if(contour)button('Foundations',()=>inspectFoundation(0))
    button(contour?'Direct stairs':'Contour walk',()=>{
     previewAccess(!contour)
     inspectClimb(leg)
    })
    tip=east.F.toFixed(1)+' units · '+shared.n+' pairs · Mean wait '+shared.mean.toFixed(2)+' s shared vs '+east.mean.toFixed(2)+' s east · '+east.conflicts+
     ' conflicts. Teal carts · Gold stairs · Red above 2. Center peak '+rise.toFixed(2)+' · Full width '+edge.toFixed(2)+' · Cut '+cut.toFixed(2)+' · Quartz gap '+ledge.toFixed(2)+'.'
   }else if(scanMode===3){
    const w=proposal.works
    const [up,down]=w.scans.map(s=>s.flags.filter(v=>v&7).length)
    $('title').textContent='Earthworks · Trial only'
    tip='Straight rim exit · Orange cut '+w.cut+' · Blue fill '+w.fill+' · Red protected '+w.blocked.size+
     ' · Cream unchanged. Uphill / downhill contacts · Terrain '+up+' / '+down+' · Trail '+w.scans.map(s=>s.count[3]).join(' / ')+'.'
   }else if(scanMode){
    const {flags,count}=proposal.scans[scanMode-1]
    $('title').textContent=(scanMode===1?'Uphill':'Downhill')+' · Clearance'
    tip='Possible contacts in '+flags.length+' samples · Red terrain '+flags.filter(v=>v&7).length+
     ' (body '+count[0]+', crate '+count[1]+', driver '+count[2]+') · Gold trail '+count[3]+
     ' · Purple both · Teal clear. Before earthworks.'
   }
   if(!scanMode)button('Dispatch trial',()=>inspectDispatch())
   if(scanMode!==4)button('Compare access',()=>{
    previewAccess()
    setRoadOverlay(alignment(true))
    scanMode=4
    inspectClimb(leg)
   })
   if(scanMode!==3)button('Trial earthworks',()=>{
    if(scanMode===4)setRoadOverlay(alignment())
    previewWorks()
    scanMode=3
    inspectClimb(leg)
   })
   button(['Check uphill','Check downhill'][scanMode]??'Section view',()=>{
    if(scanMode===4)setRoadOverlay(alignment())
    scanMode=scanMode>=2?0:scanMode+1
    inspectClimb(leg)
   })
  }
  button(deckMode?'Walking trail':'Preview road',()=>{
   deckMode=!deckMode
   if(deckMode)compareDeck()
   else inspectClimb(leg)
  })
  if(!deckMode||!scanMode){
   button('Next section',()=>inspectClimb((leg+1)%climbReport.length))
   button('Previous',()=>inspectClimb((leg+climbReport.length-1)%climbReport.length))
  }
  button('Caldera',()=>focus(8))
  break
 }
 case 36:{
  const r=lines[1],tank=drainage.tank
  tip='Used '+tank.used+' · Overflow '+tank.overflow+' · Beans '+r.stock+'/6 crates · '+r.delivered+' delivered. '+
   (r.irrigated?'Every 10 seconds, 2 water grow 1 crate if space allows.':'Timed refill active. Use the cistern to grow beans from runoff.')
  tip+=' '+drainage.status+'.'
  drainage.toggle(button)
  drainage.storage(button)
  button(r.irrigated?'Use timed refill':'Use cistern',()=>{r.irrigated=!r.irrigated;r.clock=0})
  button('Rain test',rainTest)
  button(r.active?'Pause Sol':'Assign Sol',()=>r.active=!r.active)
  go(12)
  break
 }
 case 35:
  go(5)
  tip=drainage.panel((label,fn)=>button(label,()=>{fn();prev=''}),divideView,cisternView)
  break
 case 34:
  if(riverStop>=0){
   const [name,,,,,note]=riverStops[riverStop]
   $('title').textContent=(riverStop+1)+' / '+riverStops.length+' · '+name
   tip=note
   if(riverStop)button('Previous stop',()=>traceRiver(riverStop-1))
   if(riverStop<riverStops.length-1)button('Next stop',()=>traceRiver(riverStop+1))
   if(riverStop===3){
    tip=(drainage.showers?'Raining':drainage.status)+' · Juniper stream branches above Beacon Falls. '+(drainage.paddies.intake==='auto'?'The intake opens with the season.':'Gravity feeds tier 1 when the gate is open.')
    button(drainage.intakeOpen?'Close intake':'Open intake',()=>{
     drainage.paddies.intake=drainage.intakeOpen?'closed':'open';prev=''
    })
    button('Beacon stream',()=>{dest.set(-94,5,-11);goalZoom=1.42})
    drainage.toggle(button)
    button(showGauge?'Hide levels':'Show levels',()=>{showGauge=!showGauge;prev=''})
    button('Rim beds',()=>visitMine(-2))
   }
   if(riverStop>=5)button('Both outlets',()=>{dest.set(-98,0,70);goalZoom=1.38})
   button('Divide',divideView)
   break
  }
  button('Trace river',()=>traceRiver(0))
  button('Rice paddies',()=>traceRiver(3))
  tip='Wind pass connects Old Town and East City. Mill gap opens south to the farms.'
  button('Wind pass',()=>{dest.set(crest(4),5,4);goalZoom=.99})
  button('Mill gap',()=>{dest.set(-20,3,20);goalZoom=.92})
  button('Rain test',rainTest)
  button('Whole island',divideView)
  go(6);go(7);go(9)
  break
 case 33:{
  const w=climate.state
  $('title').textContent=(w.basins[basin]?.r.name||'Northern range')+' · '+w.mode
  for(const mode of ['Auto','Rain','Clear'])button(mode,()=>w.mode=mode,w.mode===mode)
  w.basins.forEach(({r},i)=>button(r.name,()=>visitRange(i),i===basin))
  if(basin>=0)button('Overview',()=>visitRange(-1))
  button('Crater Lake',()=>focus(8));button('Divide',divideView)
  break
 }
 case 32:
  tip=industry.panel((label,action,off)=>button(label,()=>{action();prev=''},off),visitMine,$('title'),meals,
   level=>deliverMeal('Caldera · '+level+' terrace · Rice',0xffedbd),()=>focus(3),climate.pool,sendFreight,occupied)
  if(industry.atRice)button('Rice return',()=>traceRiver(3))
  button('Inventory & carts',openInventory)
  break
 case 31:{
  if(walk.route){
   tip=(walk.route.kind==='stairs'?'Eastern stairs · ':'')+'From '+hike.stops[walk.at][0]+' · '+(walk.paused?'Paused':'On foot')
   button(walk.paused?'Resume':'Pause',()=>walk.paused=!walk.paused)
   button(walk.fast?'Stroll':'Brisk pace',()=>walk.fast=!walk.fast)
   button('Turn back',()=>walk.dir*=-1)
   button('Skip to stop',()=>{walk.paused=false;advanceTrail(walk,1000,tracking)},waiting)
   if(waiting){
    tip='Waiting for both carts · Turn back or wait for clearance'
    if(industry.orders.paused)button('Run carts',()=>pauseFreight(false))
   }
  }else{
   tip=hike.stops[walk.at][3]+' · '+walk.seen.size+' / '+Object.keys(hike.stops).length+' visited'
   for(const r of network.paths){
    if(r.from!==walk.at&&r.to!==walk.at)continue
    const id=hike.other(r,walk.at)
    button(hike.stops[id][0],()=>hike.depart(walk,r,network.paths))
   }
   if(walk.at==='fork'||walk.at==='peak')button('Mountain road',openMountainRoad)
   industry.trailPanel(walk.at,button,visitMine)
  }
  if(occupied)tip+=' · Carts waiting. Leave via Pear grove, Rice trail or a mine.'
  if(industry.cargo)tip+=' · Carrying '+industry.cargo.toLowerCase()+' → Caldera rim'
  button('Trail map',()=>showTrails(walk,network.paths))
  break
 }
 case 30:{
  const {water,soil,stones,bed,center}=totals(plot)
  const locked=plot.running||plot.tick>0
  tip='Water '+water+' · Soil '+soil+' · Stones '+stones+' ('+plot.stack+' stacked). Front bed '+bed.toFixed(2)+' · Center crop '+center.toFixed(2)+'. '+(locked?'Darker blue means deeper water. Reset water to edit.':plot.tilled?'Furrow and banks ready.':plot.stack===3?'Till or test the cleared slope.':'Stack the stones to unlock tilling.')
  button(plot.running?'Pause flow':'Run water',()=>{plot.running=!plot.running;flowClock=0},plot.tick>=40)
  button('Step',()=>flow(plot),plot.running||plot.tick>=40)
  button('Stack stone',()=>stackStone(plot),locked||plot.stack===3)
  button('Till row',()=>till(plot),locked||plot.stack<3||plot.tilled)
  button('Reset water',()=>refill(plot))
  button('New plot',()=>plot=field())
  go(9);break
 }
 case 29:{
  const s=pastureTrial,{short,waiting}=forecast(s)
  const last=s.history.at(-1)
  $('title').textContent='Day '+s.day+' · '+(s.side?'East':'West')+' pasture'
  tip='Billy + '+s.sheep+' sheep · Grass west '+s.grass[0]+'%, east '+s.grass[1]+'%. Today · '+short+' feed short · '+waiting+' without water. '+(last?'Yesterday · '+last.served+' eaten · '+last.waiting+' missed water.':'Resting land regrows 16 points a day.')
  button('Graze one day',()=>{grazeDay(s);prev=''})
  button('Rotate',()=>{s.side=1-s.side;prev=''})
  button(s.sheep===2?'Add 3 sheep':'Remove 3 sheep',()=>{s.sheep=s.sheep===2?5:2;prev=''})
  button(s.water?'Close trough':'Open trough',()=>{s.water=!s.water;prev=''})
  button('Start over',()=>{pastureTrial=grazing();prev=''})
  go(2);break
 }
 case 28:{
  if(ride.race){
   tip='Gates '+ride.gates+'/3 · '+(ride.result?'Time trial ended.':ride.gates===3?'Cross the checkered line.':'Next gate '+(ride.gates+1)+'. The clock runs through halts.')
   if(ride.lake){
    const next=landmarks[physicalGate(ride,ride.gates+1)%4]
    tip=(ride.reverse?'Counterclockwise':'Clockwise')+' · Gates '+ride.gates+'/3 · '+(ride.result?'South pier':'Next stop · '+next)
   }
   if(!ride.result){
    button('Walk',()=>setPace(ride,1.65),ride.speed===1.65)
    button('Canter',()=>setPace(ride,4.6),ride.speed===4.6)
    button('Sprint',()=>setPace(ride,sprint),ride.speed===sprint||ride.energy<40)
    if(ride.speed)button('Halt',()=>setPace(ride,0))
   }
   if(!ride.speed){
    if(ride.started)button('Restart lap',()=>enterRide(newLap(ride.lake,ride.reverse)))
    if(ride.lake&&(!ride.started||ride.result))button(ride.reverse?'Clockwise':'Counterclockwise',()=>enterRide(newLap(true,!ride.reverse)))
    button('Return to ring',enterStable)
   }
   button('Turn view',()=>goalAngle+=pi/4)
   break
  }
  const total=ride.ranch?ranchLength:rideLength
  const end=ride.dir===1?ride.d===total:ride.d===0
  tip=(end?(ride.dir===1?'Shore reached':'Stable reached'):ride.dir===1?'To the shore via the lookout':'Back to South stable')+' · '+Math.round(ride.d)+' / '+Math.round(rideLength)+' units from stable.'
  if(ride.ranch){
   $('title').textContent='Pine trail · '+(ride.speed>2?'Canter':ride.speed?'Walk':'Halt')
   const action=ranchAction(jobs,ride,lesson)
   const task=ride.mailRoute?'Collect letters at River beach':jobs.mail?'Mail for Nell · Ride to South stable':lesson===1?'Take supplies to River beach':
    ride.dir<0?'Return to South stable':ride.d===total?'Shore delivery complete':'Collect supplies at Pine ranch'
   tip=task+' · '+Math.round(ride.d)+' / '+Math.round(total)+' · '+skills(jobs)
   if(action){
    const full=(action==='Load supplies'||action==='Unload supplies')&&meals===12
    if(full){
     tip='Pantry full. Return to the ring to choose mail or serve a meal in the village.'
     button('Visit bakehouse',enterKitchen)
    }
    button(action,()=>{
     lesson=handoff(jobs,ride,lesson,action,()=>deliverMeal('Pine ranch · Fern → River beach',0xffca67))
     prev=''
    },full)
   }
  }
  if(!end){
   button('Walk',()=>setPace(ride,1.65),ride.speed===1.65)
   button('Canter',()=>setPace(ride,4.6),ride.speed===4.6)
  }
  if(ride.speed)button('Halt',()=>setPace(ride,0))
  else{
   button('Turn around',()=>ride.dir*=-1)
   button('Return to ring',enterStable)
  }
  button('Turn view',()=>goalAngle+=pi/4)
  break
 }
 case 27:
  tip=['The central trail links Willow Lake to the grass oval.','Follow the sandy bank around the lake.','A level track surrounds the striped infield.','Visit Fern in the practice ring.','Watch the saltwater rise among the rocks below the dune grass.','A cedar barn beside the trail to River beach.','The spring runs through wet sand to the sea.','Pines shelter the ridge above the ranch.'][stopIndex]
  if([0,3,5,6].includes(stopIndex))button('Job board',board.open)
  if(stopIndex===3||stopIndex===5)button('Stable',enterStable)
  if([3,5,6].includes(stopIndex))button('Meet trainer',()=>{training=true;enterStable()})
  stops.forEach(([label],i)=>{if(i!==stopIndex)button(label,()=>visitCape(i))})
  go(0);break
 case 26:{
  if(inStall){
   $('title').textContent='Fern’s stall'
   tip=time<feedUntil?'Fern nuzzles the hay.':'Nell · Leave fresh hay and let Fern rest after the trail.'
   button('Offer hay',()=>{feedUntil=time+4;prev=''},time<feedUntil)
   button('Return to ring',enterStable)
   go(3);break
  }
  const {hint,actions}=options(horse)
  tip='Familiarity '+horse.bond+'/3 · '+hint
  if(['Ready','Mounted','Walking'].includes(horse.phase))tip+=' Rider '+(horse.build+1)+'.'
  if(jobs.packing||jobs.homing)tip+=' · 🏅 '+skills(jobs)
  if(training){
   $('title').textContent='Trainer Nell · Fern'
   const guidance=jobs.mail?'Bring the letters home to me.':
    lesson===1?'Ride Pine trail to the beach hut and unload.':
    meals===12?'The pantry is full. Choose shore mail on the job board.':
    lesson===0?'Choose a job or take Pine trail for supplies.':'Ride out for provisions or bring back mail. '+skills(jobs)
   tip=(horse.phase==='Mounted'?guidance:hint)+' · Bond '+horse.bond+'/3'
  }
  button('Job board',board.open)
  button(training?'Finish lesson':'Ask trainer',()=>{training=!training;prev=''})
  for(const [label] of actions)button(label,()=>horseAct(horse,label))
  if(horse.phase==='Mounted'){
   button('Pine trail',()=>enterRide(jobRide(jobs,lesson)))
   button('Willow trail',()=>enterRide(startRide()))
   button('Lake race',()=>enterRide(newLap(true)))
   button('Time trial',()=>enterRide(newLap()))
  }
  if(['Meet','Brush','Familiar','Bridled','Ready'].includes(horse.phase))button('Visit stall',()=>{inStall=true;prev=''})
  button('Turn view',()=>horse.angle+=Math.PI/4)
  go(3);break
 }
 case 25:
  tip=exercise==='Walk'?'Watch each planted boot follow a floor mark.':exercise==='Bend'?'Both heels stay grounded as the hips move back.':'Practice saddle · Check knee clearance and stirrup contact from the side.'
  for(const name of ['Walk','Bend','Saddle'])button(name,()=>{exercise=name;elapsed=0;paused=false;prev=''},name===exercise)
  button(paused?'Resume':'Pause',()=>{paused=!paused;prev=''})
  button('Turn',()=>view+=Math.PI/4)
  go(3);break
 case 24:
  tip=recipient+' household · '+(meals?queue[0].source+' → Pantry'+['',' → Kitchen',' → Kitchen → Plate'][stage]+'. '+(meals-Number(stage>0))+' in pantry.':'Pantry empty. Pick and share a pear at the orchard or start a farm route.')
  if(meals){
   if(stage<2)button(stage?'Plate meal':'Prepare meal',()=>stage++)
   else button('Serve meal',()=>act(6))
  }else go(1)
  button('Leave bakehouse',()=>{focus(3);stop=0;visit()})
  break
 case 39:{
  if(harborStop<4){
   const haul=yard.trip>6?'Loaded cart · '+Math.ceil(yard.trip-6)+' s to pier':yard.trip?'Cart returning · '+Math.ceil(yard.trip)+' s':yard.cut===6?(yard.growth[2]>=regrow?'Grove restored':'Spruce regrowing'):'2 spruce → 4 boards'
   const fish=yard.fishing?(yard.fishing<=.001?'Pantry full':Math.ceil(yard.fishing)+' s to catch'):yard.landed+(yard.landed===1?' catch':' catches')
   const vessel=yard.boats?fleet[yard.vessel]+(yard.fishing?' · ':' next · '):''
   tip=haul+' · '+yard.boards+' boards · '+yard.boats+'/3 boats · '+vessel+fish
   button('Mill & haul',()=>yardAction('haul'),!!yard.trip||yard.cut>=6)
   button('Build boat',()=>yardAction('build'),yard.boards<4)
   button('Go fishing',()=>yardAction('fish'),!yard.boats||!!yard.fishing)
  }else if(gardening){
   const i=harborStop===10&&carrier>=0?carrier:farmIndex
   const [name,crop]=growers[i],plot=gardens.plots[i]
   const job=carrier<0?'':growers[carrier][0]+(gardens.returning?' returning':atMarket?' waiting · Pantry full':' delivering '+growers[carrier][1])
   if(harborStop===5)$('title').textContent=name+' · '+crop
   if(harborStop===10)$('title').textContent=job||'Waiting for harvest'
   const count=gardens.plots.reduce((n,p)=>n+p.delivered,0)
   const cropStage=plot.ready?'Harvested':plot.rain===360?'Ripening':Math.floor(plot.rain/3.6)+'% watered'
   const summary=harborStop===5?cropStage+' · '+plot.delivered+' delivered':count+' delivered'
   tip=gardens.active?[drainage.status.split(' · ')[0],summary,'Pantry '+meals+'/12',harborStop===10?'':job].filter(Boolean).join(' · '):
    'Five households · Two showers grow each crop. Harvest starts in the dry season.'
   const priority=gardens.priority
   const next=priority<0?'':growers[priority][0]+' next'
   if(next)tip+=' · '+next
   if(choosingFarm){
    $('title').textContent='Delivery order'
    tip=[job,next||'Regular rotation','Choose a ready basket for one trip'].filter(Boolean).join(' · ')
    const choose=j=>{
     if(prioritize(gardens,j)){prev='';saves.autosave()}
    }
    growers.forEach(([who,food],j)=>{
     const label=j===carrier?'On route':j===priority?'Next':eligible(gardens,j)?food:'Growing'
     button(who+' · '+label,()=>choose(j),!eligible(gardens,j)||priority===j)
    })
    if(next)button('Clear priority',()=>choose(-1))
    button('Done',()=>{choosingFarm=false;prev=''})
    break
   }
   if(gardens.active)button('Delivery order',()=>{choosingFarm=true;prev=''})
   if(!gardens.active)button('Start gardens',()=>{
    gardens.active=true;drainage.weather.running=true;prev='';saves.autosave()
   })
   else drainage.toggle(button)
   if(harborStop===5)button('Next household',()=>{farmIndex=(farmIndex+1)%growers.length;prev=''})
   if(harborStop!==10&&gardens.active)button('Follow basket',()=>visitHarbor(10),carrier<0)
   if(meals)button('Village pantry',enterKitchen)
  }else if(harborStop===9){
   $('title').textContent='Isla · '+islaStatus
   tip='Waterfront cottage ↔ Fishing pier'
  }else if(harborStop>=6)tip='East City → Waterfront → Cloudwater Bridge → Spruce mill and fishing pier'
  for(const [i,[name]] of portViews.entries()){
   if(i===harborStop||i===10)continue
   if(i===9||i===0||i===6||i===4||i===5&&harborStop===4||harborStop<4&&i<4||harborStop>=6&&harborStop!==10&&i>=6)
    button(name,()=>visitHarbor(i))
  }
  go(7)
  break
 }
 case 0:
 $('title').textContent='A harvest to share'
 tip=innerWidth<720?'Choose a destination or drag to explore.':'Scroll to zoom · Drag to pan · Right-drag to orbit · H to hide'
 button('Watershed',()=>{dest.set(-5,4,12);goalAngle=0;goalZoom=Math.max(6.35,171/Math.max(24*innerWidth/innerHeight,35))})
 go(6);go(7);go(9);go(3);button('Fishing port',()=>visitHarbor(0));button('South cape',()=>visitCape(0));button('Trails',()=>{focus(0);area=31;zoom=goalZoom=.26});button('Caldera',()=>focus(8));button('Mountains',()=>visitRange(-1));button('Divide',divideView);break
 case 1:
 tip=ripe+' of 6 trees ripe. Pick pears for Billy’s neighbors or feed the fish. One tree ripens every 12 seconds.'
 button('Lantern workshop',openWorkshop);button('Pick pear',()=>act(1),!ripe||basket>=8);button('Share 1 pear',()=>act(2),!basket||meals>=12);go(4);go(3);break
 case 2:
 if(demo>=0){
  tip=goatTick===240?'Billy drank. The shepherd cleared the way.':status(goatTick)||'Watch the shepherd beside Billy’s trough.'
  if(goatTick===240)button('Visit potter',visitPotter)
  button('End demonstration',goatReset)
 }else{
 button('Watch shepherd',demonstrate)
 button('Shared pasture',()=>{cancel();area=29;notice='';drawPaddocks??=paddocks(parts,sun,goat)})
 tip=!thirsty?'Billy is hydrated. He stays where he is.':status(goatTick)||'Billy is thirsty. Drag the stone onto grass beside the path.'
 button(thirsty?'Try a hydrated goat':'Try a thirsty goat',()=>{thirsty=!thirsty;goatReset()})
 button('Replay',goatReset);go(3)
 }
 if(inspection)tip=log.inspect('Billy',thirsty,goatClear,goatTick)
 button(inspection?'Close inspection':'Inspect Billy',()=>inspection=!inspection)
 if(log.events.length)button('Save events',()=>exportCare(log))
 break
 case 3:
 if(transfer){
  $('title').textContent='The potter'
  tip=''
  if(personTick===240||inspection){
   const result=log.report()
   tip=inspection?log.inspect('Potter',true,personClear,personTick):
    'Potter drank · First action · '+result.first+' · Route cleared in '+result.seconds.toFixed(1)+' s.'
   button(inspection?'Close inspection':'Inspect potter',()=>inspection=!inspection)
   button('Save events',()=>exportCare(log))
  }
  button('End visit',()=>focus(3))
  break
 }
 if(stop>=0){
  $('title').textContent=homes[stop].name+' · '+(stop+1)+' / 5'
  const architecture=['A sheltered porch beside the potter’s path.','A wide awning and a low side wing.','A second floor beneath the steepest gable.','A shallow green roof with a side extension.','A blue roof facing the well above the pond.'][stop]
  const row=report.rows[stop]
  const request=requests[stop]
  tip=request.status+(request.source?' · '+request.source:'')+' · '+architecture+' '+row.home+' · '+row.work
  if(stop===0)button('Trace water',()=>{focus(3);inspection=true})
  if(stop===1)button('Enter bakehouse',enterKitchen)
  button('Next house',visit);button('Back to well',()=>focus(3));break
 }
 tip=personTick===240?'The potter made a new vessel. Serve meals to light the houses.':status(personTick)||'The potter keeps looking at the well. What is in the way?'
 if(!inspection)tip+=' Empty basket · needs food. Full · reserved.'
 if(inspection)tip=report.trace+' '+log.inspect('Potter',true,personClear,personTick).split(' · ').at(-1)
 button('Village totals',()=>{villageOpen=true;inspection=false})
 button(inspection?'Close inspection':'Inspect potter',()=>inspection=!inspection)
 if(log.events.length)button('Save events',()=>exportCare(log))
 button('Stable',enterStable)
 button('Residents',()=>{cancel();area=25;notice='';exercise='Walk';elapsed=0;view=.58;paused=false});button('Tour homes',visit);button('Enter bakehouse',enterKitchen);button('Serve meal',()=>act(6),!meals);go(1);go(2);break
 case 4:
 tip=count+' of 8 fish. One pear raises one fish. Harvest two for two meals, leaving at least two to breed.'
 button('Feed 1 pear',()=>act(3),!basket||count>=8);button('Harvest pair',()=>act(4),count<4||meals>10);go(1);go(3);break
 case 5:
 drainage.toggle(button)
 button('River mouth',()=>{dest.set(-90,0,62);goalZoom=.85})
 button('Spring bridge',()=>focus(5))
 button('Cistern',cisternView)
 go(6);break
 case 6:go(5);tip='The original village, pasture and fish pond. Select a destination to explore.';go(3);go(1);go(4);go(2);break
 case 7:tip='Five neighborhoods rise from the eastern shore to the courthouse ridge.';button('Fishing port',()=>visitHarbor(0));button('Coast road',()=>visitHarbor(6));button('East crofts',()=>visitHarbor(4));go(19);go(14);go(9);break
 case 23:
 tip=editMsg
 button(brush===1?'✓ Raise':'Raise',()=>{brush=1;prev=''})
 button(brush===-1?'✓ Lower':'Lower',()=>{brush=-1;prev=''})
 button(brush===0?'✓ Smooth':'Smooth',()=>{brush=0;prev=''})
 button('Radius '+radius,()=>{radius=radius===3?6:radius===6?1:3;cursor.scale.setScalar(radius/.94);prev=''})
 button('Undo',()=>updateEarth(undo()),!changes())
 button('Done',()=>survey(dest.x,height(dest.x,dest.z),dest.z))
 break
 case 22:tip='Elevation '+dest.y.toFixed(2)+' · Open Map to travel to another contour.';button('Next bend',climb);go(8);go(6);break
 case 8:tip='Lake level '+waterline.toFixed(2)+' · Storm storage '+climate.pool.storage.toFixed(1)+'/4 · Rice channel '+Math.floor(climate.pool.ditch)+'/12. Overflow feeds the rim beds.';button('Lake view',()=>{dest.set(-50,waterline,-57);goalZoom=.93});button('Mountains',()=>visitRange(-1));button('Mines & foundry',()=>visitMine(-1));button('Cart survey',()=>inspectClimb());button('Mountain road',openMountainRoad);button('Start climb',()=>{trailIndex=0;climb()});go(7);go(6);break
 case 10:{
  const owners=lines.filter(r=>r.inside),bay=lines[1].bay
  const waiting=lines.filter(r=>r.waiting).sort((a,b)=>b.waiting-a.waiting)
  const status=!owners.length?'Lane clear':owners.map(owner=>!owner.active?'Paused in lane · '+owner.worker:
   owner.load&&owner.distance===owner.length?'Depot full · '+owner.worker:owner.worker+(owner.load?' inbound':' returning')).join(' + ')
  tip=status+' · Queue '+(waiting.map(r=>r.worker).join(' → ')||'empty')+
   ' · Pantry '+meals+'/12. '+(meals===12?'Serve a meal in the village to make room.':bay?'Bay open. Sol can pass returning western carts.':'Returning carts clear the lane before the next arrival.')
  button(bay?'Close bay':'Open bay',()=>{for(const r of lines)r.bay=!bay})
  for(const r of lines)button((r.active?'Pause ':'Assign ')+r.worker,()=>r.active=!r.active)
  go(9);go(3);break
 }
 case 9:
 tip='Choose a crop to assign a cart. Meals delivered · '+lines.map(r=>r.worker+' '+r.delivered+(r.active?' ●':' ○')).join('   ')
 button('Inventory & carts',openInventory)
 button('Runoff',()=>{cancel();area=30;notice='';drawPlot??=fieldView(parts,sun)})
 go(11);go(12);go(13);button('Depot traffic',()=>{focus(10);dest.set(-32,1,25);goalZoom=.68});go(3);break
 default:{
 if(area>=14){
 if(profileOpen){
  const p=roster[selected]
  $('title').textContent=residentName(selected)+' · '+civic[area-14][0]
  tip='Favorite '+lines[p.favorite].crop+' ×2 · Helping with '+lines[p.job].crop+' · '+p.xp.map((v,j)=>crews[j].icon+' '+v+' XP '+ '★'.repeat(rank(v))).join('  ')
  if(selected%32===0){
   tip=(shift.carrying?'Carrying leaves to compost':shift.leaves?'Collecting leaves':'Street clean')+' · '+shift.completed+(shift.completed===1?' bag':' bags')+' composted · '+tip
  }else button('Follow steward',()=>visitHelper(selected-selected%32))
  lines.forEach((r,j)=>button('Help '+r.crop,()=>{p.job=j;prev=''},j===p.job))
  button('Prefer '+lines[p.job].crop,()=>{p.favorite=p.job;prev=''},p.favorite===p.job)
  button('Next resident',()=>visitHelper((selected+1)%walkers))
  button('Next district',()=>visitHelper((selected+32)%walkers))
  button('Auto assign',()=>{selected=-1;profileOpen=false;prev=''})
  go(9);break
 }
 if(calls.has(area-14)){
  const porch=calls.get(area-14)
  if(watchVisit){
   $('title').textContent=civic[area-14][0]+' · House calls'
   tip=guestLabel
   button('Leave doorstep',()=>focus(area))
   break
  }
  button('House calls',()=>{
   watchVisit=true;guestLabel=''
   const inset=area===14?.65:0
   dest.set(porch.x+inset*porch.dx,porch.y+.55,porch.z+inset*porch.dz)
   goalZoom=.16;goalAngle=-.68;prev=''
  })
 }
 if(area===14||area===16){
  if(followingPost){
   const status=postTrip(post,time)
   $('title').textContent='Pip · District post'
   tip='Firehouse ↔ Library · '+status+' · '+post.read+' replies read'
   if(status==='Ready'){
    if(post.read){
     tip='Library reply · '+(shortfall?homes[served+meals].name+' needs food. '+shortfall+' meals short.':'All homes have food for this round.')+' · '+post.read+(post.read===1?' reply read':' replies read')
     button('Village requests',()=>{focus(3);villageOpen=true})
    }
    button('Send letter',()=>{if(sendPost(post,time))saves.autosave()})
   }
   if(status==='Reply waiting')button('Read reply',()=>{if(readPost(post,time))saves.autosave()})
   button('Leave post',()=>focus(area))
   break
  }
  button('District post',()=>{followingPost=true;goalZoom=.19})
 }
 if(area===21||area===20)button('Rice paddies',()=>traceRiver(3))
 if(area<=18)button('Meet residents',()=>visitHelper((area-14)*32))
 tip=civic[area-14][4]
 button('Next landmark',()=>focus(area===21?14:area+1));go(7);go(9);break
 }
 const r=lines[area-11]
 const phase=!r.active?'Off duty':r.waiting?'Waiting for lane':r.load&&r.distance===r.length?'Depot full':r.load?'Taking cargo to town':r.distance?'Returning':'At farm'
 tip=skill(r,area-11,phase)+' · '+r.stock+' crates ready · '+r.delivered+' delivered. '+(r.irrigated?'Cistern '+drainage.tank.water+'/'+drainage.tank.capacity+' · Needs 2 per crate.':'Fields refill every 10 seconds.')
 button(r.active?'Pause '+r.worker:'Assign '+r.worker,()=>r.active=!r.active)
 button('Delivery crew',()=>visitHelper(area-11))
 button('Follow cart',()=>{follow=area-11;goalZoom=.32})
 if(area===12)button('Cistern',cisternView)
 go(9);go(10);go(3)
 }
 }
 while(panel.children.length>used)panel.lastChild.remove()
 $('tip').textContent=msg||tip
}
$('transport').onclick=()=>focus(9);$('home').onclick=()=>focus(0);$('reset').onclick=resetIsland
function scale(s){goalZoom=clamp(goalZoom*s,.115,6.6)}
$('plus').onclick=()=>scale(.72);$('minus').onclick=()=>scale(1.38)
$('spin').onclick=()=>goalAngle+=pi/4
canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(clamp(e.deltaY*.002,-.45,.45)))}
canvas.oncontextmenu=e=>e.preventDefault()
function hit(e){
 ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},camera)
 ray.ray.intersectPlane(plane,point)
 if(!drag||(!drag.moved&&!drag.obj&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4)){
  const dir=ray.ray.direction
  for(let y=72;y>0;y-=.25){
   const x=point.x+y*dir.x/dir.y,z=point.z+y*dir.z/dir.y
   if(surface(x,z)>=y){point.set(x,y,z);break}
  }
 }
 return ray.intersectObjects([...(goatClear||demo>=0?[]:[rock]),...(personClear?[]:[block])],false)[0]?.object
}
canvas.onpointerdown=e=>{
 follow=-1
 if(drag)return
 const target=hit(e),obj=area!==23&&e.button===0&&target
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,anchor:ray.ray.intersectPlane(plane,new T.Vector3()),obj,orbit:e.button===2||e.shiftKey,start:angle,moved:false}
 if(drag.orbit)drag.obj=null
 if(transfer)log.action(drag.obj===block?'Stone':drag.orbit?'Orbit':'Ground')
 canvas.setPointerCapture(e.pointerId)
}
function pointer(e){
 if(drag&&drag.id!==e.pointerId)return
 const over=hit(e)
 cursor.visible=area===23;cursor.position.copy(point);cursor.position.y+=.2
 hand.visible=zoom<.57&&area!==23;hand.position.copy(point);hand.position.y+=over?1.44:.1
 canvas.style.cursor=hand.visible?'none':'grab'
 if(!drag)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(Math.hypot(dx,dy)>4)drag.moved=true
 if(!drag.moved)return
 if(drag.obj){
 drag.obj.position.copy(drag.obj.parent.worldToLocal(point.clone()));drag.obj.position.y=1
 hand.position.y=1.8
 }else if(drag.orbit)goalAngle=drag.start-dx*.009
 else{
 dest.copy(center).add(drag.anchor).sub(point);dest.y=center.y;dest.x=clamp(dest.x,-170,170);dest.z=clamp(dest.z,-133,H-northRows-1)
 }
}
canvas.onpointermove=pointer
canvas.onpointerleave=()=>{cursor.visible=false;hand.visible=false;canvas.style.cursor='grab'}
function cancel(){
 if(drag?.obj===rock)rock.position.set(0,.59,0)
 if(drag?.obj===block)block.position.set(7,.59,-3)
 drag=null
}
canvas.onpointercancel=cancel
canvas.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return
 pointer(e)
 const {obj,moved,orbit}=drag
 if(obj){
 const goatRock=obj===rock,x=goatRock?-10:7,z=goatRock?5:-3
 if(!moved||Math.abs(point.z-z)<1.1){cancel();return}
 obj.position.set((goatRock?0:x)+(point.x<x?-1:1),.59,(goatRock?0:z)+Math.sign(point.z-z)*2)
 if(goatRock)goatClear=true;else personClear=true
 log.open(goatRock?'Billy':'Potter','Player',!goatRock||thirsty)
 }else if(!moved&&!orbit){
 if(transfer){drag=null;return}
 if(area===23){updateEarth(sculpt(point.x,point.z,brush,radius));drag=null;return}
 let best=0,d=Infinity
 places.forEach(([,x,z],i)=>{const r=Math.hypot(point.x-x,point.z-z);if(i&&r<d){best=i;d=r}})
 if(surface(point.x,point.z)>6&&!(best>=14&&best<=20&&d<7.6))survey(point.x,surface(point.x,point.z),point.z)
 else if(d<7.6)focus(best)
 else if(point.z>=134&&Math.abs(point.x)<60)visitCape(point.z>=149?6:point.x>9?7:5)
 else if(point.z>=119&&Math.abs(point.x)<76)visitCape(4)
 else if(cape(point.x,point.z))visitCape(point.x< -5?1:point.x>10?2:3)
 else if(Math.hypot(point.x/140,point.z/104)<1){area=0;dest.set(point.x,height(point.x,point.z),point.z);goalZoom=.37}
 }
 drag=null
}
const hudToggle=$('hudToggle')
hudToggle.onclick=()=>{
 const hidden=document.body.classList.toggle('cleanView')
 const label=hidden?'Show interface':'Hide interface'
 hudToggle.setAttribute('aria-pressed',String(hidden))
 hudToggle.setAttribute('aria-label',label)
 hudToggle.title=label+' (H)'
}
window.onkeydown=e=>{
 if($('ranchBoard').open||$('savePanel').open||$('mountainMap').open||$('walkMap').open||$('atlas').open||$('lanternStudy').open)return
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(e.key.toLowerCase()==='h'&&!e.repeat)hudToggle.click()
 if(e.key==='F3'){e.preventDefault();document.body.classList.toggle('showStats')}
 if(e.key==='Escape'){
  if(document.body.classList.contains('cleanView'))hudToggle.click()
  else{cancel();focus(0)}
 }
 if(e.key==='r')resetIsland()
 if(e.key==='q')goalAngle-=pi/6
 if(e.key==='e')goalAngle+=pi/6
}
let previous=performance.now(),frames=[]
renderer.setAnimationLoop(()=>{
 const now=performance.now(),dt=Math.min(.083,(now-previous)/1000)
 if($('savePanel').open){previous=now;return}
 saves.tick(now)
 frames.push(now-previous);previous=now;time+=dt;acc+=dt
 if(frames.length===120){
 const avg=frames.reduce((a,b)=>a+b)/120,p95=frames.sort((a,b)=>a-b)[113]
 $('perf').textContent=Math.round(1000/avg)+' fps · p95 '+p95.toFixed(1)+' ms';frames=[]
 }
 while(acc>=1/60){
 drainage.advance()
 if(gardenStep(gardens,drainage.weather,drainage.showers,deliverMeal)){
  prev=''
  saves.autosave()
 }
 fleetStep(lines,1/60,r=>{
   const accepted=deliverMeal(r.crop+' field · '+r.worker+' → Depot',0xf4b24d)
   if(accepted){
    const crop=lines.indexOf(r)
    cheers[crop]=time+4
    for(const id of practiceDelivery(roster,crop,r.delivered,selected))celebrate[id]=time+4
   }
   return accepted
  },drainage.tank)
  swim(swimmers,ledger>>12&15,time,1/60,time-feeding<2.6)
 careStep()
 const beforeGoat=goatTick,beforePotter=personTick
 goatTick=advance(goatTick,goatClear,thirsty)
 personTick=advance(personTick,personClear,true)
 if(beforeGoat<240&&goatTick===240)log.finish('Billy')
 if(beforePotter<240&&personTick===240)log.finish('Potter')
 if(++growth>=720){growth=0;ledger=farm(ledger,5)}
 acc-=1/60
 }
 shepherd.visible=demo>=0
 if(shepherd.visible){
  const p=clamp((demo-60)/120,0,1)
  shepherd.position.set(rock.position.x-.22,0,rock.position.z-1.03)
  guide(demo>60&&demo<180?'Walk':'Stand',2.35*p,Math.sin(Math.PI*clamp((demo-30)/150,0,1))*.74)
 }
 const goatWalking=goatTick>0&&goatTick<150,drink=goatTick>=150&&goatTick<240
 goat.position.x=-3+5.18*Math.min(1,goatTick/150)
 goat.position.y=goatWalking?.05*Math.abs(sin(time*10)):0
 legs.forEach((l,i)=>l.rotation.z=goatWalking?sin(time*10)*.48*(i===0||i===3?1:-1):0)
 head.rotation.z=drink?-.83+.06*sin(time*9):.06*sin(time*3)
 drop.visible=thirsty&&goatTick<240;drop.position.y=2.15+.1*sin(time*4)
 ring.visible=!goatClear;ring.scale.setScalar(1+.05*sin(time*4))
 halo.visible=!personClear;halo.scale.copy(ring.scale)

 const bend=clamp(Math.min(personTick-150,240-personTick)/22,0,1)
 potter.position.x=4+movePotter(personTick>0&&personTick<150?'Walk':'Stand',(4.25+stride/2)*Math.min(1,personTick/150),bend*.57,4.25)
 vase.visible=personTick===240;thirst.visible=!vase.visible
 fish.forEach((f,i)=>{
  f.root.visible=i<(ledger>>12&15)
  if(f.root.visible)f.pose(swimmers[i])
 })
 ripples.forEach((r,i)=>{
  const age=time-feeding-i*.32
  r.visible=age>=0&&age<1.8;r.scale.setScalar(Math.max(.01,age*1.12))
 })
 if(area!==23)cursor.visible=false
 if(yardTick(yard,dt,()=>deliverMeal('Cloudwater · Fresh fish',0x79c3ca))){
  prev=''
  saves.autosave()
 }
 drawGardens(gardens,drainage.weather)
 if(area===39&&(harborStop===5||harborStop===10)){
  const i=harborStop===10&&gardens.carrier>=0?gardens.carrier:farmIndex
  const p=harborStop===10?gardener(gardens,i):lanes[i].stations[0]
  dest.set(p.x,p.y+1,p.z-1)
 }
 const coach=drawHarbor(yard,time)
 const walker=waterfrontWalk(time)
 islaStatus=walker.status
 isla.position.set(walker.x,walker.y+.05,walker.z)
 isla.rotation.y=walker.yaw
 strideIsla(walker.moving?'Walk':'Stand',walker.steps)
 if(area===39&&harborStop===9)dest.set(walker.x,walker.y+1,walker.z)
 if(area===39&&harborStop===8)dest.set(coach.x,coach.y+1,coach.z)
 if(shipment)moveFreight(dt)
 if(area===37&&scanMode===14&&passingGroup?.visible)playPassing(dt)
 if(area===37&&scanMode===13)playQuartzRun(dt)
 if((area===37&&scanMode===12)||(area===38&&islandWalking)){
  if(area===38)islandPack.visible=!!industry.cargo
  const actor=area===38?islandHiker:trialHiker
  const stride=area===38?islandStride:trialStride
  const w=trialWalk
  const moving=w.route&&!w.paused&&!$('mountainMap').open
  if(moving){
   const beforeQuartz=quartzAhead(w)
   if(w.route.refuge!==undefined)advanceSwitchback(w,dt,!!industry.cargo)
   else hike.advanceWalk(w,dt)
   if(!w.route||w.paused||beforeQuartz!==quartzAhead(w))prev=''
  }
  if(area===38&&escort&&!escort.order){
   const locked=cartReport.locked
   if(!$('mountainMap').open)cartReport=escort.step(w,dt)
   if(locked!==cartReport.locked)prev=''
   placeWagons(cartReport)
  }
  const p=hike.sample(w.track??trialTrip.route,w.d)
  actor.position.set(p.x,p.y+.05,p.z)
  actor.rotation.y=p.yaw+(w.dir<0?Math.PI:0)
  stride(moving?'Walk':'Stand',w.steps)
  dest.set(p.x,p.y+1,p.z)
  if(area===38&&escort?.paired&&cartReport.locked){
   const {x,y,z,other:b,separation}=cartReport
   dest.set((x+b.x)/2,(y+b.y)/2+1,(z+b.z)/2)
   goalAngle=.18
   goalZoom=Math.max(.27,(separation+6)/43)
  }else if(area===38&&escort){
   if(escort.paired)goalZoom=.32
   const mix=Math.min(.5,4/Math.max(1,cartReport.gap))
   dest.x+=(cartReport.x-p.x)*mix
   dest.z+=(cartReport.z-p.z)*mix
  }
  center.copy(dest)
 }
 hiker.visible=area===31||(area===37&&scanMode===6)
 if(area===31){
  pack.visible=!!industry.cargo
  const moving=walk.route&&!walk.paused&&!$('walkMap').open&&!waitingForCarts(walk,!!shipment)
  if(moving)advanceTrail(walk,dt,!!shipment)
  const p=network.onDeck(hike.walker(walk))
  hiker.position.set(p.x,p.y+.05,p.z);hiker.rotation.y=p.yaw
  strideHiker(moving?'Walk':'Stand',walk.steps)
  dest.set(p.x,p.y+1,p.z);center.copy(dest)
 }
 if(area===28){
  if(ride.race)advanceRace(ride,dt)
  else{
   const before=ride.d
   const trained=ride.ranch&&ride.supplies?level(jobs.mail?jobs.homing:jobs.packing):0
   advanceRide(ride,dt*(1+.04*trained))
   if(ride.ranch&&!ride.mailRoute&&!jobs.mail&&lesson!==1&&before<ranchStop&&ride.d>=ranchStop){
    ride.d=ranchStop;ride.speed=0;prev=''
   }
  }
  const {x,z}=ridePosition(ride)
  dest.set(x,1.1,z);center.copy(dest)
 }
 lakeGates.visible=area===28&&ride.lake===true
 if(area===30&&plot.running){
  flowClock+=dt
  while(flowClock>=.13&&plot.running){flow(plot);flowClock-=.13}
 }
 if(area===26)horseTick(horse,dt)
 drainage.tick(area===35,time)
 const flow=drainage.flow
 springView(dt,flow)
 climate.tick(dt,flow,drainage)
 industry.tick(dt)
 drawPaddies(drainage.paddies,drainage.showers,time,area===34&&riverStop===3&&showGauge)
 if($('atlas').open)updateDepth()
 animateTown(time);if(follow>=0)dest.copy(carts[follow].position);frame(dt);refresh()
 if(area===5){
  const label=drainage.status+' · Spring '+flow.source.toFixed(3)+'/s · At mouth '+flow.mouth.toFixed(3)+'/s · From cistern overflow'
  if($('tip').textContent!==label)$('tip').textContent=label
 }
 if(area===33){
  const b=climate.state.basins[basin]
  const tip=b?(b.r.side?'South':'North')+'bound · Rain '+b.rain.toFixed(2)+'/s · Stored '+b.storage.toFixed(1)+' · Outflow '+b.out.toFixed(2)+'/s':
   'Moist winds rise from the south. Select a lake to track rain, storage and river flow.'
  if($('tip').textContent!==tip)$('tip').textContent=tip
 }
 if(area===38&&islandWalking)$('tip').textContent=islandProgress(trialWalk)
 if(area===37&&scanMode===13){
  const r=quartzRun
  $('title').textContent='Quartz · '+(r.action==='reverse'?'Reversal':'Pause')+' · '+r.time.toFixed(1)+' / '+r.end.toFixed(1)+' s'
 }
 if(area===31&&walk.route)$('title').textContent='To '+hike.stops[hike.destination(walk)][0]+' · '+Math.ceil(hike.left(walk))+' left'
 if(area===30)drawPlot(renderer,plot)
 else if(area===29)drawPaddocks(renderer,pastureTrial,time)
 else if(area===28){
  if(ride.race){
   const best=bests.get(course(ride))
   $('runProgress').value=ride.d/ride.length
   $('charge').value=ride.energy
   $('energy').textContent='Energy '+Math.floor(ride.energy)+'%'
   $('remaining').textContent=Math.ceil(ride.length-ride.d)+' units left'
   $('lineHint').textContent=lineHint(ride)
   $('paceHint').textContent=paceHint(ride)
   $('comparison').textContent=(best?'Best '+best[3].toFixed(2)+' s':'First attempt')+(ride.delta==null?'':' · '+Math.abs(ride.delta).toFixed(2)+' s '+(ride.delta<0?'ahead':ride.delta>0?'behind':'tied'))
   $('title').textContent=(ride.lake?'Willow Lake · ':'Grass oval · ')+(ride.result||(!ride.started?'Start':ride.speed===sprint?'Sprint':ride.speed>2?'Canter':ride.speed?'Walk':'Halt'))+' · '+ride.seconds.toFixed(2)+' s'
  }
  drawStable(renderer,horse,time,ride,scene,camera)
 }
 else if(area===26)drawStable(renderer,horse,time,null,null,null,inStall,feedUntil)
 else if(area===25){
  if(!paused)elapsed+=dt
  drawPractice(renderer,exercise,elapsed,view)
 }else if(area===24)drawRoom(renderer,queue,stage)
 else renderer.render(area===37&&scanMode===14?eastView:area===37&&(scanMode===12||scanMode===13)?bypassView:area===37&&scanMode===11?(showBypass?bypassView:joinedView):area===37&&scanMode===10?footingView.scene:area===37&&scanMode===5?foundation.scene:scene,camera)
})
