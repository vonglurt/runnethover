import {quartzHolds} from './quartz-trip.js'
import {cartTrip,throughWalk,refugeWalk,refugeQueue} from './mountain-dispatch.js'

export function quartzReplay(fit,trip,action,releaseAtRefuge=true,follow=false){
 const {fork,peak}=quartzHolds(fit,trip)
 const arm=(holds,id)=>holds.find(h=>h.from===id)
 const first=refugeWalk(throughWalk(arm(peak,'quartz'),arm(fork,'pears'),false,action))
 const second=refugeWalk(throughWalk(arm(fork,'rice'),arm(peak,'iron'),true,action))
 const convoy=[0,9,16].map(i=>cartTrip(fit.runs[i]))
 const frames=[]
 const result=refugeQueue(first,convoy,[4,1,2],0,true,3,{turnout:second,arrival:12,follow},
  (time,positions)=>frames.push({time,positions}),releaseAtRefuge)
 return {...result,follow,releaseAtRefuge,frames,action,end:frames.at(-1).time,time:0,paused:false}
}
