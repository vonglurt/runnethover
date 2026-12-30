import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 page.setDefaultTimeout(150000)
 const click=async(...names)=>{for(const name of names)await page.locator('#actions').getByRole('button',{name,exact:true}).click()}
 const tip=page.locator('#tip')
 const wait=re=>tip.filter({hasText:re}).waitFor()
 const capture=async name=>{
  console.log(name,await tip.innerText())
  if(process.env.CAPTURE)await page.screenshot({path:process.env.CAPTURE+name+'.png'})
 }
 await page.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 if(!process.env.JOBS_ONLY){
  await click('Caldera','Mountain road','Two-way carts','Refuge approach')
  await wait(/Passing on the upper deck/)
  await click('Pause carts')
  await page.waitForTimeout(2300)
  await capture('pass')
  await click('Run carts')
  await wait(/Both parked/)
  await click('Resume','Road overview','Back to caldera')
  await page.locator('#home').click()
 }
 if(!process.env.CARTS_ONLY){
  await click('South cape','Pine ranch','Meet trainer','Pet','Groom','Fit bridle','Fit saddle','Mount','Pine trail','Canter')
  await click('Load supplies','Canter','Unload supplies','Collect shore mail','Canter');console.log('Mail collected')
  await click('Give mail to Nell')
  await wait(/Packing 1 XP.*Homing 1 XP/)
  await capture('jobs')
  await page.reload()
  await click('South cape','South stable','Stable')
  await wait(/Packing 1 XP.*Homing 1 XP/)
  console.log('Skills restored');await click('Pine trail','Canter','Load supplies','Canter','Unload supplies')
  await wait(/Packing 2 XP/)
 }
 assert.deepEqual(errors,[])
 console.log('Passed')
}finally{await browser.close()}
