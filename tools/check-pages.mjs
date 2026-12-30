import {execFileSync} from 'node:child_process'
import {mkdtempSync,rmSync,copyFileSync,mkdirSync,lstatSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,dirname,resolve} from 'node:path'

// Copy tracked working files so a local edit is checked before committing it.
// Exclude generated assets, local dependencies and ignored public files.
const root=mkdtempSync(join(tmpdir(),'runneth-pages-'))
try{
 const paths=execFileSync('git',['ls-files','-z','--', '.',':!pages',':!docs',':!.github'],{encoding:'utf8'})
 for(const path of paths.split('\0').filter(Boolean)){
  if(!lstatSync(path).isFile())throw Error('Expected regular build input: '+path)
  const dest=join(root,path)
  mkdirSync(dirname(dest),{recursive:true})
  copyFileSync(path,dest)
 }
 execFileSync('make',['pages'],{cwd:root,stdio:'inherit',env:{
  ...process.env,NPM_CACHE:resolve('target/npm'),WASM_CACHE:resolve('target')
 }})
 // diff returns a nonzero status for extra, missing and modified files.
 execFileSync('diff',['-qr',join(root,'pages'),'pages'],{stdio:'inherit'})
 console.log('Pages matches a clean build.')
}catch(error){
 console.error(error.message)
 console.error('Check build inputs, run make pages and commit the entire pages/ directory.')
 process.exitCode=1
}finally{
 rmSync(root,{recursive:true,force:true})
}
