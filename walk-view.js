import {northRows} from './grid.js'
import {routes,stops,signWidth,signPosition,sample,walker,journey} from './walks.js'
import {W,H,tint,height} from './terrain.js'

export function trailSigns(parent,{box,group}){
 for(const id in stops){
  const {y}=walker(journey(id))
  const [x,z]=signPosition(id)
  const ground=height(x,z)
  const pole=group(parent,x,id==='gap'?ground:Math.max(y,ground),z)
  box(pole,0x71462f,0,.77,0,.13,1.54,.13)
  box(pole,0x176356,0,1.22,0,signWidth,.38,.16)
  box(pole,0xffdc78,0,1.22,0,.2,.2,.18).rotation.z=Math.PI/4
 }
 for(const r of routes){
  if(r.kind==='stairs'||r.kind==='mountain'||r.kind==='mine'||r.kind==='lake')continue
  for(let d=.15;d<r.length;d+=.3){
   const {x,y,z,yaw}=sample(r,d)
   const spring=z===4&&x<=-15.1&&x>=-23.6
   if(spring&&x>=-21.85&&x<=-16.15)continue
   const bridge=spring||r.kind==='boardwalk'&&z>=46&&z<=61
   if(r.to==='divide'&&x>=22.8){
    // Tilt each strip about its local cross axis. Extend the gravel
    // footing down through the voxel ledges along both edges.
    const rise=sample(r,d+.15).y-sample(r,d-.15).y
    const pitch=-Math.atan2(rise,.3),depth=Math.hypot(.3,rise)+.055
    const fill=box(parent,0xb28d59,x,y-.43,z,1.16,.78,.36)
    fill.rotation.y=yaw
    const tread=box(parent,0xe4be80,x,y+.01,z,1.2,.065,depth)
    tread.rotation.y=yaw
    tread.rotateX(pitch)
    continue
   }
   const plank=box(parent,bridge?0xb67d4c:0xe4be80,x,y+(bridge?-.07:.028),z,bridge?1.9:1.18,bridge?.18:.025,bridge?.29:.36)
   plank.rotation.y=yaw
   if(bridge)plank.rotateX(-Math.atan2(sample(r,d+.15).y-sample(r,d-.15).y,.3))
  }
 }
}

export function showTrails(w,network=routes){
 const dialog=document.getElementById('walkMap')
 const c=dialog.querySelector('canvas').getContext('2d')
 c.setTransform(4,0,0,4,480,320)
 for(let z=-80;z<128;z++)for(let x=-120;x<80;x++){
  c.fillStyle='#'+tint((z+northRows)*W+x+W/2).toString(16).padStart(6,'0')
  c.fillRect(x,z,1,1)
 }
 for(const r of network){
  c.beginPath()
  for(const p of r.points)c.lineTo(...p)
  c.strokeStyle='#153e37';c.lineWidth=2.3;c.stroke()
  c.strokeStyle=r===w.route?'#ff9043':'#fff2bd';c.lineWidth=1.15;c.stroke()
 }
 const list=dialog.querySelector('ol')
 list.replaceChildren()
 c.font='bold 4px system-ui';c.textAlign='center'
 Object.entries(stops).forEach(([id,[name,x,z]],i)=>{
  const li=document.createElement('li')
  li.textContent=name+(w.seen.has(id)?' ✓':'')
  list.append(li)
  c.fillStyle=w.seen.has(id)?'#ffda81':'#fff9e9'
  c.beginPath();c.arc(x,z,id==='iron'||id==='copper'?2.8:3.5,0,7);c.fill()
  c.fillStyle='#153e37';c.fillText(i+1,x,z+1.45)
 })
 const p=walker(w)
 c.beginPath();c.arc(p.x,p.z,4.3,0,7);c.strokeStyle='#cd4127';c.lineWidth=1;c.stroke()
 dialog.showModal()
}
