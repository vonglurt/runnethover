import {CatmullRomCurve3,Vector3} from 'three'
import {footDeck,routes,sample} from './walks.js'
import {routes as freight} from './freight.js'

export function westernPaths(original=false){
 const paths=[]
 function add(name,a,b,width){
  paths.push({name,x:a.x,z:a.z,X:b.x,Z:b.z,width})
 }
 const turn=new CatmullRomCurve3([[original?-42:-41,9],[-36,3],[-39,-11]].map(([x,z])=>new Vector3(x,0,z)))
 const pts=turn.getPoints(Math.ceil(turn.getLength()/1.2))
 for(let i=1;i<pts.length;i++)add('High Pass',pts[i-1],pts[i],1.72)
 const falls=routes.find(r=>r.to==='falls')
 const n=Math.ceil(falls.length/1.2)
 for(let i=0;i<n;i++){
  const a=sample(falls,falls.length*i/n),b=sample(falls,falls.length*(i+1)/n)
  if(!footDeck((a.x+b.x)/2,(a.z+b.z)/2)){
   const width=!original&&a.x< -58&&a.x> -68?.7:1.4
   add('Falls',a,b,width)
  }
 }
 add('Farm north',{x:-42,z:25.4},{x:-42,z:9},1.4)
 add('Farm east',{x:original?-42:-41.3,z:9},{x:-21,z:9},1.4)
 const seen=new Set()
 for(const {points,x,crop} of freight()){
  add(crop+' fields',{x,z:36},{x,z:48},2.1)
  for(let j=1;j<points.length;j++){
   const [x,z]=points[j-1],[X,Z]=points[j],key=[x,z,X,Z].join()
   if(seen.has(key))continue
   seen.add(key)
   add(crop+' road',{x,z},{x:X,z:Z},2.5)
  }
 }
 return paths
}
