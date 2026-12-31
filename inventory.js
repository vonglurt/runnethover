import {sites} from './geology.js'

// A loaded cart owns its crate until the depot accepts it. Neither
// pausing a driver nor switching views puts the load back in the field.
function farmCart(r){
 const loaded=!!r.load
 const state=!r.active?(loaded||r.distance?'Paused':'Off duty'):
  r.waiting?'In queue':loaded?(r.distance===r.length?'Depot full':'To depot'):
  r.distance?'Returning':r.stock?'At farm':'Awaiting crop'
 return {worker:r.worker,crop:r.crop,load:loaded?'1 crate':'Empty',state,stock:r.stock,delivered:r.delivered}
}

export function inventory({foundry:s,orders:b},lines,live=null){
 const ore=sites.map(({ore},i)=>({name:ore,left:s.remaining[i],held:s.ore[i],pack:Number(s.carried===i)}))
 const status=!b.active?b.completed?'Delivered':'No order':!live?'On hold':live.waiting?'Waiting for hiker':live.paused?'Paused':'In transit'
 function wagon(cargo,destination,received,percent){
  const loaded=b.active&&!received
  return {cargo,destination,loaded,load:loaded?'1 lot':'Empty',
   state:loaded?status:received||b.completed?'Delivered':'Idle',
   progress:loaded&&live?percent:null}
 }
 const wagons=[wagon('Tin','Rim',b.tinReceived,live?.up),wagon('Electrum','High pass',b.electrumReceived,live?.down)]
 return {ore,left:ore.reduce((total,r)=>total+r.left,0),tin:s.tin,iron:s.iron,bronze:s.bronze,
  status,completed:b.completed,active:b.active,elapsed:Math.floor(b.elapsed),wagons,farms:lines.map(farmCart)}
}

export function drawInventory(panel,data,meals){
 const set=(selector,value)=>{
  const el=panel.querySelector(selector)
  if(el.textContent!==value)el.textContent=value
 }
 set('.oreTotal',data.left+' lots left')
 set('.metals','Tin '+data.tin+'    ·    Bronze '+data.bronze+'    ·    Smelted iron '+data.iron)
 set('.orderState',data.active?'Order '+(data.completed+1)+' · '+data.status:data.status)
 set('.history',data.completed+' completed'+(data.active?' · '+data.elapsed+' s traveled':''))
 set('.pantry',meals+' / 12 meals')
 // Keep controls and scroll position intact when a wagon moves.
 function rows(selector,values){
  const body=panel.querySelector(selector)
  values.forEach((values,i)=>{
   const row=body.rows[i]??body.insertRow()
   values.forEach((value,j)=>{
    const cell=row.cells[j]??row.insertCell()
    if(cell.textContent!==String(value))cell.textContent=value
   })
  })
 }
 rows('.oreRows',data.ore.map(r=>[r.name,r.left,r.held,r.pack]))
 rows('.wagonRows',data.wagons.map(r=>[r.cargo+' → '+r.destination,r.load,
  r.progress==null?r.state:r.progress+'%'+(r.state==='Paused'?' · Paused':'')]))
 rows('.farmRows',data.farms.map(r=>[r.worker+' · '+r.crop,r.stock,r.load,r.state]))
}
