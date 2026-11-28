const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1024,height:1366}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/user/REA/paint-by-number/dist/A-Year-of-Color.html#feb-1');await p.waitForTimeout(800);
for(let round=0;round<3;round++){
 const labels=await p.$$eval('#art text:not(.off)',ts=>ts.map(t=>{const r=t.getBoundingClientRect();return {n:+t.textContent,x:r.x+r.width/2,y:r.y+r.height/2}}));
 for(const l of labels){ await p.click(`.sw[data-n="${l.n}"]`); const still=await p.$$eval('#art text:not(.off)',ts=>ts.length); if(!still)break; await p.mouse.click(l.x,l.y); await p.waitForTimeout(60);} }
await p.waitForTimeout(1200); await p.screenshot({path:process.argv[2]});
console.log(await p.evaluate(()=>localStorage.getItem('ayoc-progress-v1')));
await p.goto('file:///home/user/REA/paint-by-number/dist/A-Year-of-Color.html#');await p.waitForTimeout(1000);await p.screenshot({path:process.argv[3]});
await b.close();})();
