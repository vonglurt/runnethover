import {northRows} from './grid.js'
import {crater,refill} from './crater.js'
import * as T from 'three/webgpu'
import {channel,humidity,watershed,weatherStep} from './highlands.js'
import {landscape,reserve,height,caldera,idx,waterline,setLakeStorage,W,H,tint} from './terrain.js'

export function mountainWeather(land){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d'),fade=ctx.createRadialGradient(64,64,0,64,64,64)
 fade.addColorStop(0,'#eff9ff')
 fade.addColorStop(1,'#eff9ff00')
 ctx.fillStyle=fade;ctx.fillRect(0,0,128,128)
 const texture=new T.CanvasTexture(canvas)
 const matrix=new T.Object3D()
 function markers(n,color,opacity){
  const mat=new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false})
  const m=new T.InstancedMesh(new T.BoxGeometry(),mat,n)
  m.frustumCulled=false
  land.add(m)
  return m
 }
 function put(m,i,x,y,z,w,h,d){
  matrix.position.set(x,y,z);matrix.scale.set(w,h,d)
  matrix.updateMatrix();m.setMatrixAt(i,matrix.matrix)
 }
 let state=watershed(height),pool=crater()
 // One horizontal mesh moves through the fixed voxel bed. Higher
 // shelves occlude it as storage recedes.
 const sheet=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial(),caldera.size)
 const cell=new T.Object3D()
 cell.rotation.x=-Math.PI/2
 let n=0
 for(const i of caldera){
  cell.position.set(i%W-W/2+.5,0,Math.floor(i/W)-northRows+.5)
  cell.updateMatrix()
  sheet.setMatrixAt(n,cell.matrix)
  sheet.setColorAt(n++,new T.Color(tint(i)))
 }
 land.add(sheet)
 function syncLake(){
  setLakeStorage(pool.storage)
  sheet.position.y=waterline-.001
 }
 syncLake()
 const currents=markers(landscape.flows.length*28,0xd5ffff,.66)
 const drift=landscape.flows.map(()=>0)
 const lake=markers(44,0xc0ffff,.56)
 const systems=state.basins.map(({r,clouds})=>{
  const mist=new T.SpriteMaterial({map:texture,transparent:true,depthWrite:false})
  const banks=Array.from({length:14},(_,i)=>{
   const sprite=new T.Sprite(mist)
   sprite.scale.set(21+i%4*4,8+i%3*2,1)
   land.add(sprite)
   return sprite
  })
  const rain=markers(300,0xc9eeff,.55)
  const flow=markers(60,0xbcffff,.85)
  const water=markers(Math.abs(r.head-r.end),0x46cadd,.76)
  return {mist,banks,rain,flow,water,phase:0}
 })
 function tick(dt,spring,drainage){
  weatherStep(state,dt)
  refill(pool,humidity(state),dt)
  syncLake()
  const t=state.time
  const upstream=state.basins[0].out
  const {branch,falls}=drainage.divert(upstream,dt)
  const discharge=drainage.discharge
  const village=state.basins[1].out*.6
  const farm=(village+spring.source)/2
  const delta=(village+spring.mouth+discharge)/2
  // In reach order, with the paddy return joining one farm branch.
  const rates=[upstream,falls,village,farm,farm+discharge,delta,delta,branch,discharge,discharge]
  landscape.flows.forEach((points,k)=>{
   const rate=rates[k]
   const strength=Math.min(1,Math.sqrt(rate/.42))
   drift[k]=(drift[k]+dt*.055*strength)%1
   for(let n=0;n<28;n++){
    const [u,z]=points[Math.floor(((drift[k]+n/28)%1)*points.length)]
    const x=u+.7*Math.sin(n*17)
    const c=reserve[idx(x,z)]
    const visible=c===0x289eaf||c===0x46beba
    put(currents,k*28+n,x,height(x,z)+.04,z,visible?.52*strength:0,.035,.12)
   }
  })
  currents.instanceMatrix.needsUpdate=true
  for(let i=0;i<lake.count;i++){
   const x=-50+Math.sin(i*17.3)*15,z=-57+Math.cos(i*4.3)*14+(t*.54+i)%4-2
   put(lake,i,x,waterline+.035,z,caldera.has(idx(x,z))&&height(x,z)<waterline?.78+.52*Math.sin(i+t):0,.025,.09)
  }
  lake.instanceMatrix.needsUpdate=true
  state.basins.forEach(({r,rain:rate,storage,out,clouds},k)=>{
   const sys=systems[k],{mist,banks,rain,flow,water}=sys
   const wet=Math.min(1,rate)
   mist.opacity=wet*.36
   banks.forEach((sprite,i)=>{
    const p=clouds[(i*37)%clouds.length]
    sprite.position.set(p.x+3*Math.cos(t*.14+i),p.y+6,p.z+4*Math.sin(t*.19+i))
   })
   rain.count=Math.floor(300*wet)
   for(let i=0;i<rain.count;i++){
    const p=clouds[(i*17)%clouds.length],a=(t*1.7+i*.618)%1
    put(rain,i,p.x+Math.sin(i)*2,p.y+10-a*10,p.z+2-3*a,.074,.91,.074)
   }
   sys.phase=(sys.phase+dt*(.018*Math.min(1,out*5)+out*.05))%1
   const rise=Math.min(.48,storage*.06)
   for(let i=0;i<water.count;i++){
    const z=r.head+(i+.5)*Math.sign(r.end-r.head),p=channel(r,z)
    const width=p.width*(.55+.39*Math.min(1,out))
    const y=height(p.x,z)
    put(water,i,p.x,y+rise-.28,z,width*2,.68,1.04)
   }
   for(let i=0;i<flow.count;i++){
    const z=r.head+(r.end-r.head)*((i/flow.count+sys.phase)%1)
    const p=channel(r,z)
    put(flow,i,p.x+.5*Math.sin(i),height(p.x,z)+rise+.1,z,.25*Math.min(1,out*5),.065,.45+out*.4)
   }
   for(const m of [rain,flow,water])m.instanceMatrix.needsUpdate=true
  })
 }
 function snapshot(){
  return {pool,time:state.time,mode:state.mode,basins:state.basins.map(({clouds,r,...b})=>b)}
 }
 function restore(data){
  pool=data.pool;state.time=data.time;state.mode=data.mode
  state.basins.forEach((b,i)=>Object.assign(b,data.basins[i]))
  syncLake()
 }
 return {snapshot,restore,tick,get pool(){return pool},get state(){return state},reset(){drift.fill(0);pool=crater();syncLake();state=watershed(height);systems.forEach(s=>s.phase=0)}}
}
