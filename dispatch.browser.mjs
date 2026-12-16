import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...labels)=>{
  for(const name of labels)await p.locator('#actions').getByRole('button',{name,exact:true}).click()
 }
 await click('Caldera','Cart survey','Preview road','Dispatch trial')
 const tip=()=>p.locator('#tip').innerText()
 assert.match(await tip(),/From iron.*0 samples below.*3\/3 carts/)
 if(process.env.CAPTURE){
  await p.waitForTimeout(600)
  await p.screenshot({path:process.env.CAPTURE})
 }
 await click('Parking trial')
 assert.match(await tip(),/2 teal walker stops.*rise 1.75.*center 3.50/)
 for(const label of ['High pass','Rim parking']){
  if(process.env.PARK){
   await p.waitForTimeout(400)
   await p.screenshot({path:process.env.PARK+(label==='High pass'?'rim':'pass')+'.png'})
  }
  await click(label)
  if(label==='High pass')assert.match(await tip(),/3 teal walker stops.*rise 0.00/)
 }
 await click('Approaches')
 for(const id of ['Rim','High pass']){
  for(let i=1;i<=3;i++){
   assert.equal(await p.locator('#title').innerText(),id+' · Bay '+i+' / 3')
   assert.match(await tip(),/Gold approach.*nearby trails/)
   await click('Deck fit')
   assert.match(await tip(),/Terrain hits 0 across 6 loaded runs .*Protected conflicts 0/)
   if(i===1&&id==='Rim'){
    await click('Through route')
    assert.match(await tip(),/18\/18 runs clear of terrain.*Protected conflicts 0/)
    await p.waitForTimeout(500)
    if(process.env.THROUGH)await p.screenshot({path:process.env.THROUGH})
    await click('Built road')
    assert.match(await tip(),/Off deck 0 .*Channel cover 5.10 .*Quartz step 5.25/)
    await click('Quartz crossing')
    if(process.env.BUILT){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.BUILT})
    }
    await click('Try bypass')
    assert.match(await tip(),/Teal boardwalk .*Largest rise 0.12 .*Channel cover 5.10/)
    if(process.env.BYPASS){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.BYPASS})
    }
    await click('Eastern survey')
    await p.getByText(/18\/18 cart routes clear/).waitFor()
    assert.match(await tip(),/Minimum gap 3.08 .*Channel cover 5.10/)
    if(process.env.EAST){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.EAST})
    }
    await click('Fit treads')
    assert.match(await tip(),/109 posts .*18\/18 loaded runs clear .*Pack gaps 0.63 \/ 0.53 .*Channel cover 5.10/)
    if(process.env.TREADS){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.TREADS})
    }
    await click('Passing place')
    assert.match(await tip(),/Walkers 1.25 .*Stop times 2.0 \/ 0.0/)
    if(process.env.PASSING){
     await p.waitForTimeout(600)
     await p.screenshot({path:process.env.PASSING})
    }
    await click('Replay passing','Freeze','Try pause')
    assert.match(await tip(),/Stop times 8.0 \/ 6.0/)
    await click('Try return')
    assert.match(await tip(),/Walkers 1.22/)
    await click('Arrival bays')
    assert.match(await tip(),/Second start at 60 s .*Wait 0.00 \/ 0.00/)
    await click('High pass bay')
    assert.match(await tip(),/Wait 0.00 \/ 0.00/)
    if(process.env.EXITS){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.EXITS})
    }
    await click('Solo walk','Rim bay')
    assert.match(await tip(),/No second walker .*Wait 0.00/)
    await click('Return trip')
    assert.match(await tip(),/Solo walk .*Extra wait at merge 0.00/)
    await click('Delayed start')
    assert.match(await tip(),/Second start 64 s .*Extra wait at merge 1.90/)
    if(process.env.TURN){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.TURN})
    }
    await click('Replay turn','Freeze','High pass turn')
    assert.match(await tip(),/Extra wait at merge 1.75/)
    await click('Back to bays','Passing place','Back to treads','Compare times')
    assert.match(await tip(),/Eastern stairs 57.60 s .*Shared road 165.25 s .*Opposing walkers conflict/)
    if(process.env.TIMING)await p.screenshot({path:process.env.TIMING})
    await click('From Rim','6 s pause','Late carts')
    assert.match(await tip(),/Late carts .*Eastern stairs 63.60 s/)
    await click('Return after 6 s')
    assert.match(await tip(),/Eastern stairs 121.20 s/)
    await click('Back to treads','Eastern survey','Back to bypass','Quartz traffic','Pause','Next release')
    assert.match(await tip(),/White from Quartz .*Clearance breaches 0/)
    const padWait=async()=>Number((await tip()).match(/pad ([0-9.]+) s/)[1])
    const before=await padWait()
    await click('Follow returning walker','Pause','Next release')
    assert.ok(await padWait()<before)
    assert.match(await tip(),/Clearance breaches 0 .*road [0-9.]+ s/)
    if(process.env.QRUN){
     await p.waitForTimeout(400)
     await p.screenshot({path:process.env.QRUN})
    }
    const cartWait=async()=>Number((await tip()).match(/Cart ([0-9.]+) s/)[1])
    const shorter=await cartWait()
    await click('Hold whole road')
    assert.match(await tip(),/Clearance breaches 0 .*Whole road/)
    assert.ok(await cartWait()>shorter)
    await click('Try pause')
    assert.match(await tip(),/Whole road/)
    await click('Release at refuge')
    assert.match(await tip(),/Refuge release/)
    assert.match(await tip(),/Clearance breaches 0/)
    await click('Try reversal','Back to bypass','Walk to mine','Waiting point')
    assert.match(await tip(),/Pack clearance 0.825/)
    if(process.env.TRIP){
     await p.waitForTimeout(400)
     await p.screenshot({path:process.env.TRIP})
    }
    await click('Turn around','Resume','Back to bypass','Walk to Rim','Pause','Back to bypass')
    await click('Original cut')
    assert.match(await tip(),/Quartz step 5.25/)
    await click('Full road','Route map','Walker holds')
    assert.match(await tip(),/Cart waits .*with hold 0 .*without 19/)
    if(process.env.HOLDS){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.HOLDS})
    }
    await click('Try refuge')
    assert.match(await tip(),/Pink spur .*Walker waits .*Below 2.6 0/)
    if(process.env.REFUGE){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.REFUGE})
    }
    await click('Three carts')
    assert.match(await tip(),/purple → orange → blue/)
    for(const label of ['Walker at refuge','Purple cart parked','Orange cart parked','Blue cart parked','Walker returned']){
     assert.ok((await p.locator('#title').innerText()).includes(label))
     if(label==='Purple cart parked'&&process.env.QUEUE){
      await p.waitForTimeout(500)
      await p.screenshot({path:process.env.QUEUE})
     }
     await click(label==='Walker returned'?'Replay':'Next release')
    }
    await click('Two walkers')
    assert.match(await tip(),/Peak pad occupancy 1 .*Walker spacing/)
    for(const label of ['Walker at refuge','Purple cart parked','Orange cart parked','Blue cart parked','Walker returned','Green at refuge','Green returned']){
     assert.ok((await p.locator('#title').innerText()).includes(label))
     if(label==='Green at refuge'&&process.env.PAIR){
      await p.waitForTimeout(500)
      await p.screenshot({path:process.env.PAIR})
     }
     await click(label==='Green returned'?'Replay':'Next release')
    }
    await click('Closer stop')
    assert.match(await tip(),/Closer stop .*Saved [1-9].*Peak pad occupancy 1/)
    if(process.env.NEAR){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.NEAR})
    }
    await click('Outer stop','Same side')
    assert.match(await tip(),/Rice and pears .*Shared departure [1-9].*Peak pad occupancy 1/)
    assert.match(await p.locator('#title').innerText(),/Walker returned/)
    if(process.env.SHARED){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.SHARED})
    }
    await click('Next release','Next release')
    assert.match(await p.locator('#title').innerText(),/Green returned/)
    await click('Opposite sides','One walker','Late carts')
    assert.match(await tip(),/Purple wait 153.5 → 117.95 .*Walker wait 0 → 82.8/)
    for(const label of ['Walker at refuge','Walker at refuge','Orange cart parked','Blue cart parked','Purple cart parked','Walker returned']){
     assert.ok((await p.locator('#title').innerText()).includes(label))
     if(label==='Blue cart parked'&&process.env.LATE){
      await p.waitForTimeout(500)
      await p.screenshot({path:process.env.LATE})
     }
     await click(label==='Walker returned'?'Replay':'Next release')
    }
    for(const n of [1,2,3]){
     await click(n===1?'1 cart':n+' carts')
     assert.ok((await tip()).startsWith(n+' before walker'))
     assert.ok((await tip()).includes('Walker wait 0 → '+[0,'28.5','55.4','82.8'][n]))
     for(let j=0;j<=n;j++)await click('Next release')
     assert.ok((await p.locator('#title').innerText()).includes('Walker returned'))
     if(n===1&&process.env.LIMIT){
      await p.waitForTimeout(500)
      await p.screenshot({path:process.env.LIMIT})
     }
    }
    await click('Early carts','Back to holds','Footing')
    assert.match(await tip(),/Loaded runs clear 18\/18/)
    if(process.env.FOOTING){
     await p.waitForTimeout(500)
     await p.screenshot({path:process.env.FOOTING})
    }
    await click('Back to refuge','Try pause')
    assert.match(await tip(),/Below 2.6 0/)
    await click('Whole route')
    assert.match(await tip(),/with hold 0/)
    await click('Route map','Back to bay')
   }
   if(i===3&&process.env.BAY){
    await p.waitForTimeout(500)
    await p.screenshot({path:process.env.BAY+id+'.png'})
   }
   await click('Centerlines','Next bay')
  }
  await click(id==='Rim'?'High pass':'Rim approaches')
 }
 await click('Original pads','Dispatch trial','Try timer')
 assert.match(await tip(),/9 samples below/)
 await click('From quartz','Next scenario')
 assert.match(await tip(),/From quartz.*Walk through.*0 samples below/)
 await click('Next scenario')
 assert.match(await tip(),/9 samples below/)
 await click('Wait for exit')
 assert.match(await tip(),/0 samples below/)
 await click('Section view','Walking trail','Caldera')
 await p.locator('#home').click()
 await click('Trails')
 assert.equal(await p.locator('#title').innerText(),'Old town')
 assert.deepEqual(errors,[])
 console.log('Dispatch scenarios and return to walking passed')
}finally{await browser.close()}
