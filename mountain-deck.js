import {height,beds,road,caldera,idx} from './terrain.js'

// Four contour runs joined by cubic quarter circles outside the paddies.
export const halfWidth=.96
export function alignment(straightExit=false){
 const path=[[-36,0,-12]]
 function cubic(a,b,c,d,x,z,n=360){
  const [X,,Z]=path.at(-1)
  for(let i=1;i<=n;i++){
   const t=i/n,s=1-t
   const axis=(u,v,w,q)=>s**3*u+3*s*s*t*v+3*s*t*t*w+t**3*q
   path.push([axis(X,a,c,x),0,axis(Z,b,d,z)])
  }
 }
 function turn(side,r){
  const [x,,z]=path.at(-1),k=r*.55228475
  cubic(x+side*k,z,x+side*r,z-r+k,x+side*r,z-r,180)
  cubic(x+side*r,z-r-k,x+side*k,z-2*r,x,z-2*r,180)
 }
 cubic(-44,-12,-54,-12,-63,-12)
 turn(-1,4)
 cubic(-55,-20,-43,-20,-36,-20)
 turn(1,3.7)
 cubic(-38,-27.4,-39,-26.6,-42,-26.6,80)
 cubic(-48,-26.6,-55,-26.5,-63,-26.5,280)
 turn(-1,3.75)
 cubic(-59,-34,-54,straightExit?-33:-34,-50,-33)
 // Distribute each climb by arc length to keep the deck grade continuous
 // within a section even when the Bézier parameter changes speed.
 const levels=[0,3.4,6.1,9.4,12,15.4,18,21]
 for(let j=0;j<7;j++){
  const start=j*360,dist=[0]
  for(let i=start+1;i<=start+360;i++){
   const [x,,z]=path[i],[u,,v]=path[i-1]
   dist.push(dist.at(-1)+Math.hypot(x-u,z-v))
  }
  for(let i=1;i<=360;i++)path[start+i][1]=levels[j]+(levels[j+1]-levels[j])*dist[i]/dist[360]
 }
 return path
}

// Project wheel contacts onto the local deck, including the end aprons.
export function contact(points,i,x,z){
 let best=Infinity,y
 for(let j=Math.max(0,i-28);j<Math.min(points.length-1,i+28);j++){
  const [a,h,b]=points[j],[A,H,B]=points[j+1],u=A-a,v=B-b
  const t=Math.max(j?0:-20,Math.min(j===points.length-2?20:1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
  const d=(x-a-u*t)**2+(z-b-v*t)**2
  if(d<best){best=d;y=h+t*(H-h)}
 }
 return {on:best<=halfWidth**2,y}
}
export function footprint(points){
 const cells=new Set(),rice=new Set(),lake=new Set(),shared=new Set()
 let cut=0,fill=0
 for(let i=0;i<points.length;i++){
  const [x,y,z]=points[i],a=points[i-1]||points[i],b=points[i+1]||points[i]
  const yaw=Math.atan2(b[0]-a[0],b[2]-a[2])
  for(let j=-10;j<=10;j++){
   const X=x+Math.cos(yaw)*j*halfWidth/10,Z=z-Math.sin(yaw)*j*halfWidth/10,k=idx(X,Z)
   cells.add(k)
   if(beds[k])rice.add(k)
   if(caldera.has(k))lake.add(k)
   if(road[k])shared.add(k)
   const delta=height(X,Z)-y
   cut=Math.max(cut,delta)
   fill=Math.max(fill,-delta)
  }
 }
 return {cells:cells.size,rice:rice.size,lake:lake.size,shared:shared.size,cut,fill}
}
