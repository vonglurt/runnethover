import * as T from 'three/webgpu'
import {idx,height,W,beds,caldera} from './terrain.js'
import {switchbackWalk} from './switchback-walk.js'
import {columns} from './atlas.js'
import {addFreightDeck} from './supported-view.js'

// Swap only the affected render chunks. The edit history, walking network
// and simulation terrain retain their original identities throughout.
export function islandRoad(parent,chunks,tile,fit,model,bypass){
 const cells=new Set([...fit.floor.keys(),...model.footing.floor.keys(),...bypass.cuts.keys()])
 const protectedCells=new Set(cells)
 for(const p of [...model.supports,...bypass.supports,...bypass.path])
  protectedCells.add(idx(p.x,p.z))
 const keys=new Set()
 for(const k of cells){
  if(beds[k]||caldera.has(k))throw Error('Road overlaps water or rice')
  for(const neighbor of [k,k-1,k+1,k-W,k+W])keys.add(tile(neighbor))
 }
 const ground=(x,z)=>cells.has(idx(x,z))?bypass.ground(x,z):height(x,z)
 const layer=new T.Group()
 const climb=switchbackWalk(fit,model)
 const boardwalk=new T.Group()
 layer.add(boardwalk)
 addFreightDeck(layer,{...model,footing:climb.footing},fit,bypass,false,boardwalk)
 const replacements=[]
 const originals=new Map()
 parent.add(layer)
 layer.visible=false
 function show(active){
  if(active===layer.visible)return
  if(active){
   for(const key of keys){
    const replacement=columns((key%100)*32,Math.floor(key/100)*32,32,ground)
    if(replacement){layer.add(replacement);replacements.push(replacement)}
    const mesh=chunks.get(key)
    if(mesh){originals.set(mesh,mesh.visible);mesh.visible=false}
   }
  }else{
   for(const [mesh,visible] of originals)mesh.visible=visible
   originals.clear()
   for(const mesh of replacements){
    layer.remove(mesh)
    mesh.geometry.dispose()
    mesh.material.dispose()
   }
   replacements.length=0
  }
  layer.visible=active
 }
 return {layer,boardwalk,show,ground,cells,protectedCells,keys,climb}
}
