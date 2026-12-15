import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...names)=>{
  for(const name of names)await p.locator('#actions').getByRole('button',{name,exact:true}).click()
 }
 await click('Old town','Orchard','Pick pear','Lantern workshop')
 const dialog=p.getByRole('dialog',{name:'Lantern workshop'})
 const select=name=>dialog.getByRole('button',{name,exact:true}).click()
 const check=async numbers=>assert.deepEqual(await dialog.locator('b').allTextContents(),numbers.split(''))
 await check('56')
 await p.waitForTimeout(1400)
 await select('Invite mentor · 2 thanks');await check('567')
 assert.match(await dialog.locator('#lesson').innerText(),/^0 thanks left.*extra skill/)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await select('Day 3');await check('111')
 assert.match(await dialog.locator('#lesson').innerText(),/^2 thanks left/)
 await select('Day 4');await check('112')
 await select('Day 8')
 await select('Take');await check('111')
 await select('Wait');await check('344')
 await select('Offer');await select('Remove mentor')
 await select('Day 6');await check('33')
 await select('Day 7');await check('34')
 await select('Day 8')
 await select('Take');await check('11')
 await select('Wait');await check('34')
 await p.setViewportSize({width:375,height:720})
 assert.ok(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth))
 await select('Close')
 assert.deepEqual(await p.locator('#stock b').allTextContents(),['1','2','0','0'])
 assert.deepEqual(errors,[])
 console.log('Workshop comparison, narrow dialog and island stock passed')
}finally{await browser.close()}
