import {siding} from './two-way.js'
export const postWidth=.15
import {conduit} from './water-lift.js'
import {halfWidth} from './mountain-deck.js'
import {deckHeight} from './mountain-approach.js'
import {surveyClimb} from './mountain-freight.js'
import {refugeWalk,throughWalk} from './mountain-dispatch.js'
import {refugeFooting} from './refuge-footing.js'
import {idx} from './terrain.js'
import {routes,sample} from './walks.js'

export function supportedRoad(fit){
 const footing=refugeFooting(refugeWalk(throughWalk(fit.fork.holds[0],fit.peak.holds[0],true,'reverse')),fit)
 const {ground}=footing
 const cover=Math.min(...conduit.filter(p=>fit.floor.has(idx(p.x,p.z))).map(p=>ground(p.x,p.z)-p.y))
 const triangles=[],fascia=[],grid=new Map(),supports=[]
 function triangle(a,b,c){
  const u=b[0]-a[0],v=b[2]-a[2],w=c[0]-a[0],r=c[2]-a[2],det=u*r-v*w
  if(Math.abs(det)<1e-10)return
  triangles.push([a,b,c])
  function project(x,z){
   const s=((x-a[0])*r-(z-a[2])*w)/det,t=((z-a[2])*u-(x-a[0])*v)/det
   if(s>=-1e-7&&t>=-1e-7&&s+t<=1.0000001)return a[1]+s*(b[1]-a[1])+t*(c[1]-a[1])
  }
  for(let x=Math.floor(Math.min(a[0],b[0],c[0]));x<=Math.max(a[0],b[0],c[0]);x++)
  for(let z=Math.floor(Math.min(a[2],b[2],c[2]));z<=Math.max(a[2],b[2],c[2]);z++){
   const k=idx(x,z)
   if(!grid.has(k))grid.set(k,[])
   grid.get(k).push(project)
  }
 }
 function surface(x,z){
  let y
  for(const project of grid.get(idx(x,z))??[]){
   const h=project(x,z)
   if(h!==undefined&&(y===undefined||h>y))y=h
  }
  return y
 }
 function post(x,z,y){
  const base=ground(x,z)
  if(y>base&&!supports.some(p=>Math.hypot(x-p.x,z-p.z)<.22))supports.push({x,z,base,rise:y-base})
 }
 function ribbon(points,id){
  let prev,last
  for(const [i,[x,y,z]] of points.entries()){
   const a=points[i-1]??points[i],b=points[i+1]??points[i]
   const yaw=Math.atan2(b[0]-a[0],b[2]-a[2])
   function edge(d){
    const X=x+d*Math.cos(yaw),Z=z-d*Math.sin(yaw)
    return [X,id?deckHeight(id,X):y,Z]
   }
   const pair=[edge(-halfWidth),edge(halfWidth)]
   // Widen only the south edge. Keep posts and earthworks outside the rice.
   if(points===fit.road)pair[1][2]+=siding(x,z)
   if(prev){
    // Timber edging below the walking surface also hides the pier tops.
    for(const side of [0,1]){
     const a=prev[side],b=pair[side]
     const lower=([x,y,z])=>[x,y-.14,z]
     fascia.push([a,b,lower(a)],[lower(a),b,lower(b)])
    }
    triangle(prev[0],prev[1],pair[0])
    triangle(pair[0],prev[1],pair[1])
   }
   prev=pair
   if(last&&Math.hypot(x-last[0],z-last[2])<1.55)continue
   last=points[i]
   for(const offset of [-.71,.71]){
    const [X,Y,Z]=edge(offset)
    post(X,Z,Y)
    // The widened passing lane needs its own outer line of piers.
    const extra=points===fit.road?siding(x,z):0
    if(offset>0&&extra>.22)post(X,Z+extra,Y)
   }
  }
 }
 ribbon(fit.road)
 for(const plan of [fit.fork,fit.peak]){
  const terminal=plan===fit.fork?fit.road[0]:fit.road.at(-1)
  for(const [i,line] of plan.lines.entries()){
   ribbon([terminal,line[0]])
   ribbon(line,plan.id)
   const {x,z,w,h}=plan.pads[i],y=line.at(-1)[1]
   const corners=[[-w,-h],[w,-h],[w,h],[-w,h]].map(([u,v])=>[x+u,y,z+v])
   triangle(corners[0],corners[1],corners[2])
   triangle(corners[0],corners[2],corners[3])
   for(const [X,,Z] of corners)post(X+.2*Math.sign(x-X),Z+.2*Math.sign(z-Z),y)
  }
 }
 // At overlapping approach triangles the centerline estimate can leave
 // a small gap. Seat each pier against the finished deck at its own x,z.
 for(const p of supports)p.rise=surface(p.x,p.z)-p.base
 const wheels=fit.runs.map(({points})=>surveyClimb(points,(_,i,x,z)=>{
  const y=surface(x,z)
  return {on:y!==undefined,y:y??ground(x,z)}
 })).flat()
 const off=wheels.reduce((n,s)=>n+s.off,0),cross=Math.max(...wheels.map(s=>s.cross))
 const access=routes.filter(r=>r.from==='peak'||r.to==='peak').map(r=>{
  let step=0,last,where
  for(let i=0;i<=Math.ceil(r.length*20);i++){
   const {x,z}=sample(r,Math.min(r.length,i/20))
   const y=surface(x,z)??ground(x,z)
   if(last!==undefined&&Math.abs(y-last)>step){step=Math.abs(y-last);where=[x,y,z]}
   last=y
  }
  return {from:r.from,to:r.to,step,where}
 })
 return {wheels,cover,triangles,fascia,supports,ground,footing,surface,off,cross,access}
}
