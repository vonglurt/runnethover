import {foundations} from './stair-foundation.js'
import {heights,stairCells} from './terrain.js'
import {connectStairs} from './walks.js'

let installed
export function installStairs(){
 if(installed)return installed
 const model=foundations()
 const route=connectStairs(model.path)
 for(const k of model.floor.keys()){
  stairCells.add(k)
  heights[k]=model.copy[k]
 }
 installed={...model,route}
 return installed
}
