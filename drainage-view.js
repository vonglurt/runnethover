import {catchments,pulse} from './drainage.js'

export function drainageView(land,{group,box,mesh}){
 const root=group(land,0,0,0)
 root.visible=false
 let basins=catchments()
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
 function reset(){basins=catchments()}
 function panel(button,back){
  button('Equal rain',()=>pulse(basins))
  button('From west',()=>pulse(basins,-1))
  button('From east',()=>pulse(basins,1))
  button('Dry reset',reset)
  button('Divide',back)
  return basins.map((b,i)=>(i?'East plain':'Farm valley')+' · In '+b.input+' · Soil '+b.soil+' · Held '+b.held+' · Spill '+b.spill).join('\n')+
   '\nEach pulse adds 16 units. Reset to compare winds on dry ground.'
 }
 return {tick,reset,panel}
}
