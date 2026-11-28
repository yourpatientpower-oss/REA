const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const [w,h,hash,out,act]=process.argv.slice(2);
const p=await b.newPage({viewport:{width:+w,height:+h},deviceScaleFactor:1});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('console',m.text())});
await p.goto('file:///home/user/REA/paint-by-number/dist/A-Year-of-Color.html'+hash);await p.waitForTimeout(1500);
if(act){ await eval(act); await p.waitForTimeout(600); }
await p.screenshot({path:out});await b.close();})();
