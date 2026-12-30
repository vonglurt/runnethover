import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1200,height:750}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const action=name=>p.locator('#actions').getByRole('button',{name,exact:true})
 const click=async(...names)=>{for(const name of names)await action(name).click()}
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173/pages/')
 await click('Trails','Spring bridge','Skip to stop','Mill gap','Brisk pace')
 await action('Farm lane').waitFor({timeout:60000})
 await p.waitForTimeout(600)
 if(process.env.CAPTURE)await p.screenshot({path:'docs/109-mill-gap.png'})
 await click('Farm lane','Skip to stop','Mill gap')
 await action('Spring bridge').waitFor({timeout:60000})
 await click('Spring bridge')
 await action('Old town').waitFor({timeout:60000})
 assert.deepEqual(errors,[])
 console.log('Mill gap landing from Spring bridge and Farm lane, return over bridge passed')
}finally{await browser.close()}
