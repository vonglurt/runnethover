import {foundry,sites,work} from './geology.js'
import {height,beds,idx} from './terrain.js'

export function mines(land,fixed,{group,box,mesh}){
 const crops=[0,1,2].map(()=>group(land,0,0,0))
 for(let z=-32;z<=-14;z++)for(let x=-61;x<=-42;x++){
  if(beds[idx(x,z)]!==2)continue
  const y=height(x,z),row=(y-4.5)/6
  const plot=crops[row]
  box(plot,0x48b9c8,x+.5,y+.04,z+.5,1,.07,1)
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
 let s,site
 function reset(){
  s=foundry();site=-1
  update()
 }
 function update(){
  crops.forEach((g,i)=>g.visible=i<s.sluices)
 }
 function panel(button,visit,title){
  const [cu,fe,au]=s.ore
  const item=sites[site]
  title.textContent=item?item.name+' · '+s.remaining[site]+' left':'Rim foundry · '+s.sluices+' / 3 irrigated'
  if(item){
   button('Mine '+item.ore.toLowerCase(),()=>work(s,'mine',site),!s.remaining[site])
   button('Foundry',()=>visit(-1))
   return item.note+' '+item.ore+' ore held · '+s.ore[site]
  }
  sites.forEach((m,i)=>button(m.name,()=>visit(i)))
  button('Trade electrum for tin',()=>work(s,'trade'),!au)
  button('Cast bronze',()=>work(s,'cast'),cu<2||!s.tin)
  button('Smelt iron',()=>work(s,'smelt'),!fe)
  button('Repair sluice',()=>{work(s,'repair');update()},!s.bronze||!s.iron)
  return 'Copper ore '+cu+' · Iron ore '+fe+' · Electrum '+au+' · Tin '+s.tin+' · Bronze '+s.bronze+' · Iron '+s.iron+
   (s.sluices===3?' · All three terraces watered.':' — Cast 2 copper ore lots with 1 tin shipment. Fit 1 bronze and 1 iron per sluice.')
 }
 return {reset,panel,select(i){site=i;return sites[i]}}
}
