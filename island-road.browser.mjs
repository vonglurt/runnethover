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
 await click('Caldera','Island road trial')
 assert.match(await p.locator('#tip').innerText(),/Freight paused .*Rice channel cover 5.10/)
 if(process.env.ISLAND){
  await p.waitForTimeout(600)
  await p.screenshot({path:process.env.ISLAND})
 }
 await click('Loop via Rim','Pause')
 assert.match(await p.locator('#tip').innerText(),/Rim in/)
 await click('Road overview','Loop via stairs','Hurry')
 await p.locator('#tip').filter({hasText:/Quartz in [1-4]\./}).waitFor({timeout:90000})
 if(process.env.LOOP)await p.screenshot({path:process.env.LOOP})
 await p.locator('#tip').filter({hasText:/Rim in 3[5-8]\./}).waitFor()
 const collect=p.getByRole('button',{name:'Stop at Quartz'})
 assert.equal(await collect.count(),0)
 await click('Pause','Turn around')
 assert.equal(await collect.count(),1)
 await click('Road overview')
 for(const label of ['Climb from High pass','Descend from Rim']){
  await click(label,'Hurry','Refuge approach')
  await p.locator('#title').filter({hasText:'Resting at the refuge'}).waitFor()
  if(process.env.REFUGE&&label==='Climb from High pass'){
   await p.waitForTimeout(400)
   await p.screenshot({path:process.env.REFUGE})
  }
  await click('Resume','Pause','Turn around','Road overview')
 }
 await click('Walk to mine','Waiting point','Turn around','Resume')
 await p.locator('#title').filter({hasText:'Reached Caldera rim'}).waitFor({timeout:60000})
 await click('Continue to High pass','Pause')
 assert.match(await p.locator('#title').innerText(),/To High pass/)
 await click('Road overview','Quartz to High pass','Hurry')
 await p.locator('#tip').filter({hasText:/Rim in [1-4]\./}).waitFor({timeout:60000})
 if(process.env.HIKE)await p.screenshot({path:process.env.HIKE})
 await p.locator('#title').filter({hasText:'Resting at the refuge'}).waitFor({timeout:90000})
 assert.match(await p.locator('#tip').innerText(),/83.4 left · 92.8 walked/)
 await click('Turn around','Resume','Pause','Road overview','High pass to Quartz','Pause')
 assert.match(await p.locator('#title').innerText(),/To Quartz vein/)
 await click('Road overview','Walk to Rim','Pause','Restore hillside')
 assert.match(await p.locator('#tip').innerText(),/Rice channel/)
 await click('Island road trial','Restore hillside')
 assert.deepEqual(errors,[])
 console.log('Island road, return walk and repeated restoration passed')
}finally{await browser.close()}
