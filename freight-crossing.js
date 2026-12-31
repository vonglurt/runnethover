import {advanceWalk} from './walks.js'

// Approach distances along the installed paths, measured from route.from.
// Reserve both terminals and the entire single-track climb as one block.
function boundary(r){
 if(r.to==='fork')return r.from==='pears'?12:16
 if(r.from==='peak')return r.to==='iron'?12:24
 if(r.from==='fork'&&r.to==='quartz')return 10
}
export function insideCrossing(w){
 const r=w.route
 if(!r)return w.at==='fork'||w.at==='peak'
 if(r.from==='fork'&&r.to==='peak')return true
 const d=boundary(r)
 if(d===undefined)return false
 return (w.d-d)*(r.to==='fork'?1:-1)>1e-6
}
export function waitingForCarts(w,active){
 if(!active||!w.route)return false
 const gate=boundary(w.route)
 return Math.abs(w.d-gate)<1e-6&&w.dir===(w.route.to==='fork'?1:-1)
}
export function advanceTrail(w,dt,active){
 if(!w.route||w.paused||waitingForCarts(w,active))return
 const gate=boundary(w.route)
 // The same stop applies to brisk walking and Skip to stop. A walker
 // already on the road has priority until they leave the block.
 if(active&&gate!==undefined&&!insideCrossing(w)&&w.dir===(w.route.to==='fork'?1:-1)){
  dt=Math.min(dt,Math.abs(gate-w.d)/(w.fast?4.5:1.85))
 }
 advanceWalk(w,dt)
}
