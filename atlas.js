import {northRows} from './grid.js'
import {sites} from './geology.js'
import {stops} from './cape.js'
import * as T from 'three/webgpu'
import {surface,caldera,idx,waterline,height,heights,W,H,sea,tint,road} from './terrain.js'
export function columns(left=0,top=0,size=W,ground=height){
 const xyz=[],rgb=[],c=new T.Color()
 function face(a,b,d,e,shade){
  xyz.push(...a,...b,...d,...a,...d,...e)
  for(let j=0;j<6;j++)rgb.push(c.r*shade,c.g*shade,c.b*shade)
 }
 for(let row=top;row<Math.min(H,top+size);row++)for(let col=left;col<Math.min(W,left+size);col++){
  const i=row*W+col
  const x=i%W-W/2,z=Math.floor(i/W)-northRows,y=ground(x+.5,z+.5)
  if(y<=sea)continue
  c.setHex(caldera.has(i)?0x94816b:tint(i))
  face([x,y,z],[x,y,z+1],[x+1,y,z+1],[x+1,y,z],1)
  const corners=[[x,z],[x,z+1],[x+1,z+1],[x+1,z]]
  for(let j=0;j<4;j++){
   const [u,v]=corners[j],[U,V]=corners[(j+1)%4]
   const h=ground(x+.5+v-V,z+.5+U-u)
   if(h<y)face([u,y,v],[u,h,v],[U,h,V],[U,y,V],.8)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.computeVertexNormals()
 if(!xyz.length)return null
 return new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
}
export let updateDepth=()=>{}
export function atlas(places,paths,travel){
 const el=id=>document.getElementById(id),map=el('map'),ctx=map.getContext('2d')
 const scale=4
 map.width=W*scale;map.height=H*scale
 ctx.scale(scale,scale)
 for(let i=0;i<W*H;i++){
  const x=i%W,z=Math.floor(i/W),level=Math.floor(heights[i]/20)
  ctx.fillStyle='#'+tint(i).toString(16).padStart(6,'0')
  ctx.fillRect(x,z,1,1)
  if(level>0&&!caldera.has(i)&&!road[i]&&(Math.floor(heights[i-1]/20)<level||Math.floor(heights[i-W]/20)<level)){
   ctx.fillStyle='#12393290';ctx.fillRect(x,z,1,1)
  }
 }
 ctx.translate(W/2,northRows)
 ctx.strokeStyle='#f6dc9e';ctx.lineWidth=.65;ctx.beginPath()
 for(const [x,z,X,Z] of paths){ctx.moveTo(x,z);ctx.lineTo(X,Z)}
 ctx.stroke()
 ctx.textAlign='center';ctx.font='bold 4px system-ui';ctx.lineJoin='round'
 for(const i of [6,7,9,20,21,11,13]){
  const [name,x,z]=places[i]
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,z,1.3,0,Math.PI*2);ctx.fill()
  ctx.strokeStyle='#163d38';ctx.lineWidth=1.6;ctx.strokeText(name,x,z-2.7);ctx.fillText(name,x,z-2.7)
 }
 for(const [label,x,z] of stops.slice(1)){
  ctx.strokeText(label,x,z);ctx.fillText(label,x,z)
 }
 for(const [name,x,z] of [['Crater Lake',-50,-55],['Wind pass',37,4],['Mill gap',-20,20],...sites.map(s=>[s.ore,s.x,s.z])]){
  ctx.strokeText(name,x,z);ctx.fillText(name,x,z)
 }
 function read(e){
  const r=map.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)*W/r.width-W/2),z=Math.floor((e.clientY-r.top)*H/r.height-northRows),y=height(x,z)
  el('coords').textContent='X '+x+'   Z '+z+'   ·   '+(caldera.has(idx(x,z))?y>=waterline?'Exposed shore':'Lake · depth '+(waterline-y).toFixed(2):y<=sea?'Ocean':y.toFixed(2)+' units relative to town')
  return [x,y,z]
 }
 let hover
 map.onpointermove=e=>{hover=e;read(e)}
 map.onpointerleave=()=>hover=null
 el('atlas').onclose=()=>hover=null
 updateDepth=()=>{if(hover)read(hover)}
 map.onclick=e=>{const [x,y,z]=read(e);if(y>sea){el('atlas').close();travel(x,surface(x,z),z)}}
 el('atlasBtn').onclick=()=>el('atlas').showModal()
 el('closeMap').onclick=()=>el('atlas').close()
 el('csv').onclick=()=>{
 const rows=[]
 for(let i=0;i<H;i++)rows.push(Array.from(heights.subarray(i*W,(i+1)*W),v=>v/4).join(','))
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/csv'}));a.download='caldera-keep-heights.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
}
