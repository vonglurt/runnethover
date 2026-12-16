import * as T from 'three/webgpu'
import {inspectSpace} from './stair-foundation.js'
import {stairWidth} from './stair-width.js'
import {idx} from './terrain.js'

export function foundationView({path,floor,ground,supports,cut,fill,pad}){
 const space=inspectSpace(path,ground,supports)
 const scene=new T.Scene()
 scene.background=new T.Color(0x87c8c9)
 const sun=new T.DirectionalLight(0xffefd2,2.2)
 sun.position.set(4,10,7)
 scene.add(sun,new T.HemisphereLight(0xfff8ed,0xaacddd,1.7))
 addStairs(scene,{path,supports,floor,ground,pad})
 if(pad){
  const platform=new T.Mesh(new T.BoxGeometry(1,.12,1),new T.MeshStandardMaterial({color:0xe34e97}))
  platform.position.set(pad.x,pad.y,pad.z)
  scene.add(platform)
 }
 return {scene,path,cut,fill,posts:supports.length,space}
}

export function addStairs(scene,{path,supports,floor,ground,pad,tint}){
 const tiles=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial(),path.length+supports.length+(ground?1215:0))
 const block=new T.Object3D()
 let n=0
 function add(color){
  block.updateMatrix()
  tiles.setMatrixAt(n,block.matrix)
  tiles.setColorAt(n++,new T.Color(color))
 }
 const left=pad?-51:-39
 if(ground)for(let x=left;x<left+27;x++)for(let z=-54;z<-9;z++){
  const h=ground(x,z)
  block.position.set(x+.5,(h-3)/2,z+.5)
  block.scale.set(1,h+3,1)
  add(floor.has(idx(x,z))?0x937454:h>18?0x808477:h>9?0x709560:0x99b968)
 }
 for(const {x,z,base,rise} of supports){
  block.position.set(x,base+rise/2,z)
  block.scale.set(.12,rise,.12)
  add(0x65432b)
 }
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i]
  block.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)
  block.lookAt(b.x,b.y,b.z)
  block.scale.set(stairWidth,.12,Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)+.06)
  add(tint??(i%5===0?0xd59348:0xf4c477))
 }
 tiles.count=n
 scene.add(tiles)
}
