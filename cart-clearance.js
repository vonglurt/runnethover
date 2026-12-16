import {height,idx} from './terrain.js'
import {routes,sample} from './walks.js'

// Local half width, rear, front, bottom, top. The driver envelope
// includes the brim. Wheels are tested separately in surveyClimb.
const bounds=[
 [.74,-.875,.875,.54,.9],
 [.66,-.64,.64,.835,1.745],
 [.47,.5,1.44,.565,2.08]
]
function walkers(){
 const cells=new Map()
 for(const r of routes){
  for(let i=0;i<=Math.ceil(r.length*10);i++){
   const p=sample(r,Math.min(i/10,r.length)),k=idx(p.x,p.z)
   if(!cells.has(k))cells.set(k,[])
   cells.get(k).push(p)
  }
 }
 return cells
}

// Project a pitched component onto the path tangent and vertical axis.
// The enclosing rectangle deliberately overestimates corner contact.
function project([width,rear,front,low,high],c,s){
 const length=(front-rear)/2,h=(high-low)/2
 const z=length+rear,y=low+h
 return {width,along:z*c-y*s,reach:length*c+h*Math.abs(s),
  bottom:.05+y*c+z*s-h*c-length*Math.abs(s),
  top:.05+y*c+z*s+h*c+length*Math.abs(s)}
}
export function sweep(path,ground=height,paths=walkers(),obstacles=[]){
 const flags=new Uint8Array(path.length)
 const count=[0,0,0,0]
 for(let i=0;i<path.length;i++){
  const [x,y,z]=path[i],a=path[i-1]||path[i],b=path[i+1]||path[i]
  const dx=b[0]-a[0],dz=b[2]-a[2],dy=b[1]-a[1]
  const run=Math.hypot(dx,dz),len=Math.hypot(run,dy)
  const u=dx/run,v=dz/run,edge=(Math.abs(u)+Math.abs(v))/2
  for(const [j,box] of bounds.entries()){
   const {width,along,reach,bottom,top}=project(box,run/len,dy/len)
   const X=x+along*u,Z=z+along*v
   const rx=Math.abs(u)*reach+Math.abs(v)*width,rz=Math.abs(v)*reach+Math.abs(u)*width
   // Separating axes for narrow planks and posts. Keep their vertical
   // bounds conservative, as for the pitched cart components above.
   for(const o of obstacles){
    const dx=o.x-X,dz=o.z-Z
    if(Math.abs(dx)>rx+o.radius||Math.abs(dz)>rz+o.radius||o.top<y+bottom||o.bottom>y+top)continue
    const dot=Math.abs(u*o.u+v*o.v),cross=Math.abs(u*o.v-v*o.u)
    if(Math.abs(dx*u+dz*v)<=reach+o.reach*dot+o.width*cross&&
       Math.abs(dx*v-dz*u)<=width+o.width*dot+o.reach*cross&&
       Math.abs(dx*o.u+dz*o.v)<=o.reach+reach*dot+width*cross&&
       Math.abs(dx*o.v-dz*o.u)<=o.width+width*dot+reach*cross)flags[i]|=1<<j
   }
   for(let m=Math.floor(X-rx-.4);m<=X+rx+.4;m++)
   for(let n=Math.floor(Z-rz-.4);n<=Z+rz+.4;n++){
    const A=m+.5-X,B=n+.5-Z
    // Separating axes of the terrain cell and the rotated footprint.
    if(Math.abs(A)<rx+.5&&Math.abs(B)<rz+.5&&
       Math.abs(A*u+B*v)<reach+edge&&Math.abs(A*v-B*u)<width+edge&&
       ground(m,n)>y+bottom)flags[i]|=1<<j
    if(flags[i]&8)continue
    const nearby=paths.get(idx(m,n))
    if(!nearby)continue
    for(const p of nearby){
     if(p.y+.05>y+top||p.y+2.2<y+bottom)continue
     const ax=p.x-X,az=p.z-Z
     const side=Math.max(0,Math.abs(ax*v-az*u)-width)
     const end=Math.max(0,Math.abs(ax*u+az*v)-reach)
     if(side*side+end*end<=.4**2){flags[i]|=8;break}
    }
   }
  }
  for(let j=0;j<4;j++)if(flags[i]&(1<<j))count[j]++
 }
 return {flags,count}
}
