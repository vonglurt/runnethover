import {postWidth} from './supported-road.js'
import * as T from 'three/webgpu'
import {addStairs} from './stair-view.js'
import {idx} from './terrain.js'

export function supportedView(model,fit,bypass=null){
 const scene=new T.Scene()
 scene.background=new T.Color(0x87c8c9)
 const sun=new T.DirectionalLight(0xffefd2,2.2)
 sun.position.set(4,10,7)
 scene.add(sun,new T.HemisphereLight(0xfff8ed,0xaacddd,1.7))
 addFreightDeck(scene,model,fit,bypass,true)
 return scene
}

export function addFreightDeck(scene,model,fit,bypass,terrain=false,boardwalk=scene){
 for(const [faces,color] of [[model.triangles,0xf5bb57],[model.fascia,0x915832]]){
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(faces.flat(2),3))
  geometry.computeVertexNormals()
  scene.add(new T.Mesh(geometry,new T.MeshStandardMaterial({color,side:T.DoubleSide})))
 }
 const tiles=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial(),terrain?4500:model.supports.length+1)
 const block=new T.Object3D()
 let n=0
 function box(x,y,z,w,h,d,color){
  block.position.set(x,y,z)
  block.scale.set(w,h,d)
  block.updateMatrix()
  tiles.setMatrixAt(n,block.matrix)
  tiles.setColorAt(n++,new T.Color(color))
 }
 if(terrain)for(let x=-72;x<-16;x++)for(let z=bypass?-62:-43;z<1;z++){
  const y=(bypass??model).ground(x,z)
  box(x+.5,(y-5)/2,z+.5,1,y+5,1,fit.floor.has(idx(x,z))?0x996948:y>18?0x888576:0x76975a)
 }
 for(const {x,z,base,rise} of model.supports){
  const h=rise
  box(x,base+h/2,z,postWidth,h,postWidth,0x613b24)
 }
 const {path,supports,pad}=model.footing
 addStairs(scene,{path,supports})
 box(pad.x,pad.y,pad.z,1,.12,1,0xea568b)
 if(bypass)addStairs(boardwalk,{path:bypass.path,supports:bypass.supports,tint:0x34dfca})
 else for(const {step,where} of model.access)if(step>1){
  const [x,y,z]=where
  box(x,y+step/2,z,.35,step,.35,0xed3048)
  box(x,y+step+.3,z,.9,.6,.9,0xed3048)
 }
 tiles.count=n
 scene.add(tiles)
 return scene
}
