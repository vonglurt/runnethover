// Only the electrum is local stock. The High pass merchant supplies the
// matching tin. Keep both receipts until the last wagon reaches its bay.
export function orderBook(){
 return {active:false,paused:false,elapsed:0,tinReceived:false,electrumReceived:false,completed:0}
}

export function dispatch(book,stock){
 if(book.active||stock.ore[2]<1)return false
 stock.ore[2]--
 book.active=true
 return true
}

export function receive(book,stock,report){
 if(!book.active||report.time<book.elapsed)return false
 book.elapsed=report.time
 let changed=false
 if(report.upParked&&!book.tinReceived){
  book.tinReceived=true
  stock.tin++
  changed=true
 }
 if(report.downParked&&!book.electrumReceived){
  book.electrumReceived=true
  changed=true
 }
 if(book.tinReceived&&book.electrumReceived){
  Object.assign(book,orderBook(),{completed:book.completed+1})
 }
 return changed
}

export function validBook(b,s){
 const whole=x=>Number.isSafeInteger(x)&&x>=0
 if(!whole(b.completed)||!Number.isFinite(b.elapsed)||b.elapsed<0||
    (b.electrumReceived&&b.tinReceived)||(!b.active&&(b.elapsed||b.electrumReceived||b.tinReceived)))return false
 // Each of the three electrum lots is either unmined, held, committed,
 // traded for tin, cast into bronze or fitted to a sluice.
 const traded=s.tin+s.bronze+s.sluices
 return [s.remaining[2],s.ore[2],s.tin,s.bronze,s.sluices].every(whole)&&
  b.completed+Number(b.tinReceived)<=traded&&
  s.remaining[2]+s.ore[2]+Number(s.carried===2)+Number(b.active&&!b.tinReceived)+traded===3
}
