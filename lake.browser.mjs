import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...labels)=>{
  for(const name of labels)await p.locator('#actions').getByRole('button',{name,exact:true}).click()
 }
 await click('South cape','South stable','Stable','Pet','Groom','Fit bridle','Fit saddle','Mount','Lake race')
 for(const reverse of [false,true]){
  if(reverse)await click('Counterclockwise')
  const names=['Beacon tower','Sail club','Market stalls']
  if(reverse)names.reverse()
  names.push('South pier')
  await click('Canter')
  for(const [i,name] of names.entries()){
   await p.locator('#tip').filter({hasText:'Gates '+i+'/3 · Next stop · '+name}).waitFor({timeout:60000})
   if(process.env.CAPTURE&&i===1)await p.screenshot({path:process.env.CAPTURE+(reverse?'market':'beacon')+'.png'})
  }
  await p.getByText(/Willow Lake · Lap complete/).waitFor({timeout:60000})
  console.log(await p.locator('#tip').innerText(),await p.locator('#title').innerText())
  assert.match(await p.locator('#title').innerText(),/35\.2\d s/)
 }
 await click('Restart lap','Return to ring','Dismount')
 await p.getByText('Fern · Ready',{exact:true}).waitFor()
 assert.deepEqual(errors,[])
}finally{await browser.close()}
