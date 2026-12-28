export function careLog(saved){
 let tick=0,started=null,first=null,clear=null
 if(saved)({tick,started,first,clear}=saved)
 const events=saved?.events??[]
 const helpers=saved?.helpers??{}
 function record(resident,action,actor,outcome){
  events.push({mode:'Care',tick,resident,action,actor,obstacle:'stone',outcome})
 }
 function open(resident,actor,needsWater){
  helpers[resident]=actor
  record(resident,'open route',actor,needsWater?'available':'already hydrated')
  if(resident==='Potter'&&started!==null)clear=tick-started
 }
 return {
  snapshot:()=>({tick,started,first,clear,events,helpers}),
  events,open,step(){tick++},
  begin(){started=tick;first=null;clear=null},
  action(label){
   if(started!==null&&first===null){
    first=label
    record('Potter','first action','Player',label)
   }
  },
  finish(resident){
   if(!helpers[resident])return
   record(resident,'drink',helpers[resident],'relieved')
   delete helpers[resident]
  },
  inspect(resident,thirsty,accessible,progress){
   const water=resident==='Billy'?'Trough':'Well'
   const outcome=progress===240?'Relieved':!thirsty?'Hydrated':progress>=150?'Drinking':accessible?'Approaching':'Thirsty'
   const helper=accessible?(helpers[resident]||events.findLast(e=>e.resident===resident&&e.action==='drink')?.actor):null
   return [outcome,water+' full',accessible?'Route open':'Stone blocks access',helper?'Helped by '+helper:'No helper'].join(' · ')
  },
  report(){
   return {first,seconds:clear===null?null:clear/60,drank:clear!==null&&events.some(e=>e.tick>=started&&e.resident==='Potter'&&e.action==='drink')}
  }
 }
}
export function exportCare(log){
 const file=new Blob([log.events.map(event=>JSON.stringify(event)).join('\n')+'\n'],{type:'application/x-ndjson'})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(file)
 a.download='care-events.jsonl'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
