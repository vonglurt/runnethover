import {sample,stops} from './walks.js'
import {caldera,beds,idx} from './terrain.js'

export function trailGuide(w){
 const r=w.track
 const marks=[[0,stops[r.from][0]],[r.refuge,'Refuge'],[r.rim,'Caldera rim'],[r.mine,'Quartz vein'],[r.length,stops[r.to][0]]]
 const upcoming=marks.filter(([d])=>(d-w.d)*w.dir>0)
 const [d,name]=(w.dir===1?upcoming[0]:upcoming.at(-1))??[w.d,stops[w.at][0]]
 const p=sample(r,w.d)
 return {...p,yaw:p.yaw+(w.dir<0?Math.PI:0),name,distance:Math.abs(d-w.d)}
}

export function quartzAhead(w){
 return w.route?.kind==='loop'&&(w.track.mine-w.d)*w.dir>0
}

export function deliveryGuide(w,cargo){
 if(cargo){
  const r=w?.track
  const rim=r?.rim??(r?.from==='peak'?0:r?.to==='peak'?r.length:undefined)
  const delta=(rim-w?.d)*w?.dir
  const action=delta===0?'Unload':delta<0?'Turn back to deliver':'Deliver'
  return {target:'Caldera rim',text:action+' '+cargo.toLowerCase()+' · Caldera rim'}
 }
 if(w?.collect&&quartzAhead(w))return {target:'Quartz vein',text:'Pick up electrum · Quartz vein'}
}

export function showMountainMap(loop,ground,w,cargo){
 const task=deliveryGuide(w,cargo)
 const dialog=document.getElementById('mountainMap')
 const canvas=dialog.querySelector('canvas'),c=canvas.getContext('2d')
 const ink='#113d39',cream='#fff6da',gold='#ffc453'
 const xy=p=>[(p.x+76)*9,(p.z+62)*9]
 c.setTransform(2,0,0,2,0,0)
 for(let x=-76;x<-4;x++)for(let z=-62;z<1;z++){
  const k=idx(x,z),h=ground(x,z)
  const shade=Math.round(Math.max(-8,Math.min(8,ground(x-1,z-1)-h))*2)
  c.fillStyle=caldera.has(k)?'#37969b':beds[k]?'#b89150':
   'hsl('+(115+Math.floor(h/4)*5)+' 23% '+(34+Math.floor(h/3)*2+shade)+'%)'
  c.fillRect((x+76)*9,(z+62)*9,9,9)
 }
 c.lineCap='round'
 c.lineJoin='round'
 function draw(r,color,width){
  c.beginPath()
  const n=Math.ceil(r.length*6)
  for(let i=0;i<=n;i++)c.lineTo(...xy(sample(r,r.length*i/n)))
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 draw(loop,ink,10)
 draw(loop,w?cream:gold,5)
 if(w)draw(w.track,gold,5)
 c.font='italic 22px Georgia'
 c.fillStyle=cream
 c.fillText('Crater Lake',143,72)
 c.font='bold 21px system-ui'
 const labels=[[0,'High pass',0,43],[loop.refuge,'Refuge',-60,0],
  [loop.rim,'Caldera rim',-24,-49],[loop.mine,'Quartz vein',-54,-25]]
 for(const [d,label,dx,dy] of labels){
  const [x,y]=xy(sample(loop,d)),width=c.measureText(label).width+24
  const X=x+dx,Y=y+dy,active=task?.target===label
  c.strokeStyle=ink;c.lineWidth=3
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
  c.beginPath();c.arc(x,y,8,0,Math.PI*2);c.fillStyle=cream;c.fill();c.stroke()
  c.beginPath();c.roundRect(X-width/2,Y-17,width,34,11);c.fillStyle=active?gold:ink;c.fill();c.stroke()
  c.fillStyle=active?ink:cream;c.textAlign='center';c.fillText(label,X,Y+7)
 }
 let status='High pass → Refuge → Caldera rim → Quartz vein → High pass'
 if(w){
  const p=trailGuide(w)
  c.save();c.translate(...xy(p));c.rotate(Math.PI-p.yaw)
  c.beginPath();c.moveTo(0,-20);c.lineTo(14,15);c.lineTo(0,9);c.lineTo(-14,15);c.closePath()
  c.strokeStyle=cream;c.lineWidth=6;c.stroke();c.fillStyle='#d63932';c.fill();c.restore()
  status=w.route?'Next · '+p.name+' in '+p.distance.toFixed(1)+' units':'At '+p.name
  status+=' · '+w.steps.toFixed(1)+' walked'
 }
 if(task)status=task.text+' · '+status
 dialog.querySelector('output').textContent=status
 canvas.setAttribute('aria-label',status)
 dialog.showModal()
}
