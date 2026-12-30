import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1200,height:750}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const click=async(...labels)=>{
  for(const name of labels)await p.locator('#actions').getByRole('button',{name,exact:true}).click()
 }
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 const icon=await p.locator('link[rel=icon]').evaluate(el=>el.href)
 assert.match((await p.request.get(icon)).headers()['content-type'],/svg/)
 await click('Trails','Pond bend','Skip to stop','Wind pass')
 await p.locator('#title').filter({hasText:/Wind pass · 11 left/}).waitFor({timeout:90000})
 await click('Pause')
 await p.waitForTimeout(600)
 if(process.env.CAPTURE)await p.screenshot({path:'docs/108-wind-pass.png'})
 await click('Resume','Brisk pace')
 await p.locator('#actions').getByText('East library',{exact:true}).waitFor({timeout:60000})
 await click('Pond bend')
 await p.locator('#actions').getByText('Old town',{exact:true}).waitFor({timeout:90000})
 assert.deepEqual(errors,[])
 console.log('Wind pass round trip and icon passed')
}finally{await browser.close()}
