import * as T from 'three/webgpu'
import {drainX,drainStart,drainEnd} from './rice-flume.js'
import {surface,rim} from './paddies.js'

export function paddyView(land,fixed,{box,mesh},fields,spillways,height){
 const pose=new T.Object3D()
 const gauge=document.getElementById('paddyGauge')
 const rows=gauge.querySelector('tbody')
 const layers=fields.map((field,i)=>{
  const {cells,base}=field
  const sheet=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshStandardMaterial({color:i%2?0x49aba7:0x58beb5}),cells.length)
  pose.rotation.x=-Math.PI/2
  for(const [k,{x,z,floor}] of cells.entries()){
   const soil=floor+.008
   box(fixed,floor>.09?0xb89763:0x997548,x,base+soil/2,z,1,soil,1)
   if(x!==drainX||z<drainStart||z>=drainEnd)
    mesh(fixed,'cone',0xbcd85b,x,base+soil+.36,z,.42,.86,.42)
   pose.position.set(x,0,z)
   pose.updateMatrix()
   sheet.setMatrixAt(k,pose.matrix)
  }
  land.add(sheet)
  const {x,y,z}=spillways[i],bottom=height(x,z+1)
  for(const side of [-1,1])box(fixed,0x9e5834,x+side*.47,y+.1,z,.1,.2,1)
  box(fixed,0x896844,x,y+rim/2,z,.86,rim,1)
  const lip=box(land,0x54bfc4,x,y+rim+.01,z,.86,.026,1.05)
  const fall=box(land,0x54bfc4,x,(y+rim+bottom)/2,z+.52,.86,y+rim-bottom,.1)
  const row=rows.insertRow()
  row.innerHTML='<th scope="row">'+(i+1)+'</th><td><meter min="0" max="1" aria-label="Paddy '+(i+1)+' storage"></meter></td><td></td><td></td><td></td>'
  return {sheet,lip,fall,row,meter:row.querySelector('meter')}
 })
 const drops=new T.InstancedMesh(new T.BoxGeometry(.04,.47,.04),new T.MeshBasicMaterial({color:0xc9eeff}),120)
 drops.frustumCulled=false
 land.add(drops)
 pose.rotation.x=0
 let last=''
 return function draw(state,showers,time,open){
  if(gauge.hidden===open)gauge.hidden=!open
  drops.visible=showers
  if(showers){
   for(let i=0;i<drops.count;i++){
    const {base,cells}=fields[i%fields.length],{x,z}=cells[(i*37)%cells.length]
    const f=(time*1.7+i*.618)%1
    pose.position.set(x+f,base+7*(1-f),z)
    pose.updateMatrix()
    drops.setMatrixAt(i,pose.matrix)
   }
   drops.instanceMatrix.needsUpdate=true
  }
  let total=0,wetCells=0
  for(const [i,{sheet,lip,fall,row,meter}] of layers.entries()){
   const v=state.water[i],field=fields[i],{depth,wet}=surface(field,v)
   sheet.visible=v>0
   sheet.position.y=field.base+depth+.008
   lip.visible=fall.visible=depth>=rim-.00015
   if(!open)continue
   total+=v;wetCells+=wet
   const values=[v.toFixed(2)+' / '+field.capacity.toFixed(2),depth.toFixed(3),wet+' / '+field.cells.length]
   if(row.cells[2].textContent!==values[0])meter.value=v/field.capacity
   values.forEach((value,j)=>{if(row.cells[j+2].textContent!==value)row.cells[j+2].textContent=value})
  }
  if(open){
   const summary=wetCells+' wet cells · '+total.toFixed(2)+' stored · '+state.river.toFixed(2)+' to river'
   if(summary!==last)gauge.querySelector('small').textContent=last=summary
  }
 }
}
