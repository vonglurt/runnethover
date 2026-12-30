import {routes} from './walks.js'

// Leave the survey routes untouched for earthworks and comparison tools.
// Save slots always use their original route index and distance scale.
export function mountainNetwork(climb,trip,deck){
 const paths=routes.map(r=>{
  if(r.kind==='mountain')return climb.route
  if(r.kind==='stairs')return trip.eastern
  if(r.from==='peak'&&r.to==='quartz')return trip.route
  return r
 })
 function distance(d,from,to){
  return from===to?d:Math.min(to.length,d/from.length*to.length)
 }
 function save(route,d){
  const index=paths.indexOf(route)
  return {route:index,d:route?distance(d,route,routes[index]):d}
 }
 function resume({route,d}){
  const path=paths[route]??null
  return {route:path,d:path?distance(d,routes[route],path):d}
 }
 function onDeck(p){
  const y=deck.surface(p.x,p.z)
  return y===undefined?p:{...p,y:Math.max(y,p.y)}
 }
 return {paths,save,resume,onDeck}
}
