import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=async(...labels)=>{
  for(const name of labels)await p.locator('#actions').getByRole('button',{name,exact:true}).tap({timeout:8000})
 }
 await click('Trails','Pear grove','Skip to stop','High pass','Skip to stop','Caldera rim','Skip to stop')
 async function checkViews(stop){
  for(const [width,height] of [[390,844],[320,568],[844,390]]){
   await p.setViewportSize({width,height})
   await p.waitForTimeout(850)
   const panel=await p.locator('footer').boundingBox()
   const screen=await p.evaluate(()=>[innerWidth,innerHeight])
   assert.deepEqual(screen,[width,height])
   if(width>height)assert.ok(panel.x+panel.width<screen[0]/2-40)
   else assert.ok(panel.y>screen[1]/2+40)
   for(const button of await p.locator('#actions button,nav button:visible').all()){
    const b=await button.boundingBox()
    assert.ok(b.y>=0&&b.y+b.height<=screen[1]+1,await button.innerText())
   }
   if(process.env.CAPTURE)await p.screenshot({path:process.env.CAPTURE+stop+width+'.png'})
   await click('Trail map')
   assert.equal(await p.locator('#walkMap li').count(),17)
   await p.getByText('Back',{exact:true}).tap()
  }
 }
 await checkViews('rim')
 await p.setViewportSize({width:390,height:844})
 await p.locator('#reset').tap()
 await p.locator('#home').tap()
 await click('Trails','Spring bridge','Skip to stop','Mill gap','Skip to stop','Farm lane','Skip to stop','Sail club','Skip to stop','South pier','Pause')
 await checkViews('lake')
 await click('Resume','Skip to stop')
 assert.equal(await p.locator('#title').innerText(),'South pier')
 assert.deepEqual(errors,[])
}finally{await browser.close()}
