const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1808,height:1808}});
p.on('console',m=>console.log('console',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(500);
await p.screenshot({path:process.argv[3],fullPage:true});
const t=await p.$$eval('div',d=>d.map(x=>x.title).filter(Boolean));console.log(t.join('\n'));await b.close();})();
