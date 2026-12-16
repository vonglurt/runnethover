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
 const tip=p.locator('#tip')
 const centerDepth=async()=>{
  await p.locator('#atlasBtn').click()
  const box=await p.locator('#map').boundingBox()
  await p.mouse.move(box.x+box.width*126.5/352,box.y+box.height*79.5/272)
  const depth=await p.locator('#coords').innerText()
  await p.locator('#closeMap').click()
  assert.match(depth,/Lake · depth/)
  return Number(depth.split(' ').at(-1))
 }
 await click('Caldera','Mountains','Rain','Crater Lake','Lake view')
 await tip.filter({hasText:/Lake level 16.50/}).waitFor()
 assert.equal(await centerDepth(),9.25)
 await click('Mountains','Clear','Crater Lake','Lake view')
 await tip.filter({hasText:/Lake level 16\.2/}).waitFor()
 const falling=await centerDepth()
 assert.ok(falling<9.25&&falling>8.25)
 await tip.filter({hasText:/Lake level 15.50/}).waitFor({timeout:90000})
 assert.equal(await centerDepth(),8.25)
 if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE})
 await click('Mountains','Rain','Crater Lake')
 await tip.filter({hasText:/Lake level 16.50/}).waitFor()
 await p.locator('#reset').click()
 await click('Caldera')
 assert.match(await tip.innerText(),/Lake level 15\./)
 assert.deepEqual(errors,[])
 console.log('Full, falling, low, refill and reset passed',falling)
}finally{await browser.close()}
