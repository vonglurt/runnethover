// Each district has three delivery crews. Derive ranks from completed
// handoffs so old checkpoints, reset and restore need no schema migration.
export const crews=[
 {icon:'🌾',color:0xf5bc43,shape:'disk'},
 {icon:'🫘',color:0x47b688,shape:'ball'},
 {icon:'🎃',color:0xef7739,shape:'cone'}
]
export function rank(n){return n>=6?3:n>=3?2:n>=1?1:0}
export function skill(line,i,phase){
 const tier=rank(line.delivered)
 return crews[i].icon+' '+line.worker+' · '+phase+' · '+['Rookie','Apprentice','Skilled','Master'][tier]+
  (tier?' '+'★'.repeat(tier):'')+(tier===3?'':' · '+line.delivered+'/'+[1,3,6][tier])
}
export function crewFor(i){
 const slot=i%32
 return slot<9?{crop:slot%3,level:1+Math.floor(slot/3)}:null
}
