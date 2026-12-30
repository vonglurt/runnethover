import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {slots} from './island-save.js'
import {riverStops} from './river-tour.js'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 const click=name=>p.locator('#actions').getByRole('button',{name,exact:true}).click({timeout:25000})
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173/pages/')
 // Use a fresh browser profile with the three repairs already completed.
 await p.click('#saveMenu')
 await p.click('#checkpoint')
 await p.locator('#saveStatus').filter({hasText:'Checkpoint saved'}).waitFor()
 await p.evaluate(({resume,checkpoint})=>{
  const data=JSON.parse(localStorage.getItem(checkpoint))
  const {foundry,orders}=data.state.industry
  foundry.remaining=[0,1,0]
  foundry.sluices=3
  orders.completed=3
  localStorage.setItem(resume,JSON.stringify(data))
 },slots)
 await p.reload()
 await click('Divide')
 await click('Trace river')
 for(const [i,[name]] of riverStops.entries()){
  if(i)await click('Next stop')
  await p.locator('#title').filter({hasText:name}).waitFor()
  if(name==='Rice return'){
   await click('Rice controls')
   assert.match(await p.locator('#tip').innerText(),/0 to paddies/)
   for(let batch=0;batch<3;batch++)await click('Release 4 units')
   await p.locator('#tip').filter({hasText:'3 to paddies'}).waitFor()
   await click('Rice return')
   await p.waitForTimeout(900)
   const rows=p.locator('#paddyGauge tbody tr')
   assert.match(await rows.first().innerText(),/27 \/ 27/)
   assert.match(await rows.last().innerText(),/0 \/ 57/)
   assert.match(await p.locator('#paddyGauge small').innerText(),/0.00 to river/)
   if(process.env.CAPTURE)await p.screenshot({path:'docs/110-river.png'})
  }
 }
 await click('Both outlets')
 await click('Previous stop')
 await p.locator('#title').filter({hasText:'West outlet'}).waitFor()
 await click('Divide')
 assert.deepEqual(errors,[])
 console.log('All eight stops, rice controls and outlet navigation passed')
}finally{await browser.close()}
