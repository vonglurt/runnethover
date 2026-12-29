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

export function profiles(totals=[0,0,0]){
 return Array.from({length:160},(_,i)=>{
  const legacy=crewFor(i),favorite=legacy?.crop??(i*7+Math.floor(i/32))%3
  const xp=[0,0,0]
  if(legacy&&rank(totals[favorite])>=legacy.level)xp[favorite]=totals[favorite]
  return {favorite,job:favorite,xp}
 })
}
export function residentName(i){
 return ['Ada','Cal','Pia','Jun','Kit','Bea','Nico','Luz','Ian','Rue','Ash','Ari','Uma','Ola','Ray','Lou'][i%16]+
  ' '+['Brook','Hill','Vale','Reed','Moss','Pine','Dale','Bell','Bay','Glen'][Math.floor(i/16)]
}
export function practiceDelivery(roster,crop,n,selected){
 const helpers=[]
 for(let base=0;base<roster.length;base+=32){
  const crew=roster.slice(base,base+32).map((_,j)=>base+j).filter(i=>roster[i].job===crop)
  if(!crew.length)continue
  const id=crew.includes(selected)?selected:crew[n%crew.length]
  const p=roster[id]
  p.xp[crop]+=p.favorite===crop?2:1
  helpers.push(id)
 }
 return helpers
}
