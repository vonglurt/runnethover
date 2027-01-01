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
 await p.click('#saveMenu')
 await p.click('#checkpoint')
 await p.locator('#saveStatus').filter({hasText:'Checkpoint saved'}).waitFor()
 // Pause partway to the market so the selection and reload are reproducible.
 await p.addInitScript(()=>{
  if(sessionStorage.getItem('priorityTrial'))return
  sessionStorage.setItem('priorityTrial','1')
  const save=JSON.parse(localStorage.getItem('runnethover.island.checkpoint'))
  const {gardens:g,drainage}=save.state
  Object.assign(g,{active:true,carrier:0,next:1,d:4})
  for(const plot of g.plots)Object.assign(plot,{ready:true,rain:360})
  Object.assign(drainage.weather,{ticks:1600,storms:2,running:false})
  localStorage.setItem('runnethover.island.resume',JSON.stringify(save))
 })
 await p.reload()
 await click('East city','East crofts','Delivery order','Kit · Kale','Lin · Carrots')
 await p.waitForFunction(()=>JSON.parse(localStorage.getItem('runnethover.island.resume')).state.gardens.priority===4)
 await p.reload()
 await click('East city','East crofts','Delivery order')
 const tip=p.locator('#tip')
 assert.match(await tip.innerText(),/Mira delivering Beans .*Lin next/)
 assert.equal(await p.getByRole('button',{name:'Mira · On route'}).isDisabled(),true)
 await p.waitForTimeout(1600)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Done','Resume season')
 await tip.filter({hasText:'Lin delivering Carrots'}).waitFor({timeout:90000})
 assert.match(await tip.innerText(),/1 delivered/)
 assert.deepEqual(errors,[])
 console.log('Mira finished, Lin dispatched after reload')
}finally{await browser.close()}
