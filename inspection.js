import {homes} from './village.js'

// A home and its associated work share a source. Do not add their counts twice.
export function inspectVillage({clear,tick,ripe,basket,fish,meals,stage,thanks,lines}){
 const drinking=tick>=150&&tick<240
 const need=tick<240
 const water=!clear?'Stone blocks the well path':!need?'Thirst relieved':drinking?'Drinking':'Walking to the well'
 const pairs=Math.floor(Math.max(0,fish-2)/2)
 const carts=lines.filter(r=>r.active).length
 const rows=[
  [water,need?'Potter waiting for water':'One vessel made'],
  [meals+(meals===1?' meal in stock':' meals in stock'),meals-Number(stage>0)+' in pantry · '+['Table clear','Preparing one','One plated'][stage]],
  ['Weaving household','Weaving is not tracked yet'],
  [basket+' pears in basket',ripe+' ripe in orchard'],
  [fish+' fish in pond',pairs+' '+(pairs===1?'pair':'pairs')+' available to harvest']
 ]
 return {
  summary:homes.length+' homes · '+carts+(carts===1?' cart':' carts')+' on duty · '+thanks+' thanks',
  needs:(need?'1 unmet water need':'0 unmet water needs')+' · 1 resident tracked',
  rows:homes.map(({name},i)=>({name,home:rows[i][0],work:rows[i][1]})),
  trace:!clear?'Pottery → Full well → Stone blocks access. Drag the stone off the path.':
   !need?'Pottery → Well reached → Potter drank and made a vessel.':'Pottery → Path open → '+water+'.'
 }
}
