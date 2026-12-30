// Overflow is a cumulative ledger. Only new spill enters groundwater.
// Time constants in game seconds for seepage and travel through the delta.
export function spring(){
 return {ground:0,river:0,sea:0}
}
export function drain(s,dt){
 const seep=s.ground*-Math.expm1(-dt/28)
 s.ground-=seep
 s.river+=seep
 const out=s.river*-Math.expm1(-dt/7)
 s.river-=out
 s.sea+=out
}
export function rates(s){
 return {source:s.ground/28,mouth:s.river/7}
}
