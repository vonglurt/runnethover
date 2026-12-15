import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try {
 const p=await browser.newPage()
 await p.goto(process.env.GAME_URL||'http://127.0.0.1:4173')
 const click=name=>p.locator('#actions').getByRole('button',{name,exact:true}).click()
 for(const action of ['Old town','Orchard','Pick pear','Pick pear','Pick pear','Share 1 pear','Fish farm','Feed 1 pear','Feed 1 pear','Harvest pair','Village','Serve meal'])await click(action)
 assert.deepEqual(await p.locator('#stock b').allTextContents(),['0','2','2','1'])
 console.log('Harvest and village delivery passed')
}finally{await browser.close()}
