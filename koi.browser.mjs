import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
// Raise the pond to eight koi, then watch one feeding from above the bank.
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 p.setDefaultTimeout(45000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const click=async(...names)=>{for(const name of names)await p.locator('#actions').getByRole('button',{name,exact:true}).click()}
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173/')
 await click('Old town','Orchard')
 for(let i=0;i<6;i++)await click('Pick pear')
 await p.locator('#stock').filter({hasText:'Pears 6'}).waitFor()
 await click('Fish farm')
 for(let i=0;i<6;i++)await click('Feed 1 pear')
 await p.locator('#stock').filter({hasText:'Fish 8'}).waitFor()
 await p.locator('#tip').filter({hasText:'8 of 8 fish'}).waitFor()
 // The feeding window lasts 2.6 seconds from the last pear.
 for(const [name,wait] of [['gather',900],['ring',1500]]){
  await p.waitForTimeout(wait)
  if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE.replace('.png','-'+name+'.png')})
 }
 await p.waitForTimeout(5000)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE.replace('.png','-cruise.png')})
 assert.deepEqual(errors,[])
 console.log('Eight koi fed and dispersed without page errors')
}catch(e){console.error(e.message.slice(0,400));throw e}finally{await browser.close()}
