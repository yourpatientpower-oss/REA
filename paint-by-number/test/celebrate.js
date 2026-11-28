const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:820,height:1180},deviceScaleFactor:2});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/user/REA/paint-by-number/dist/A-Year-of-Color.html#dec-2');await p.waitForTimeout(800);
for(let round=0;round<4;round++){
 const labels=await p.$$eval('#art text.num:not(.off)',ts=>ts.map(t=>{const el=t.classList.contains('tiny')?document.querySelector('circle.dot[data-l="'+t.dataset.l+'"]'):t;const r=el.getBoundingClientRect();return {n:+t.textContent,x:r.x+r.width/2,y:r.y+r.height/2}}));
 for(const l of labels){ if(await p.$('.sheet:not([hidden])')) break; await p.click(`.sw[data-n="${l.n}"]`); await p.mouse.click(l.x,l.y); await p.waitForTimeout(30);} }
await p.waitForSelector('.sheet:not([hidden]) .done');
await p.waitForTimeout(1300); await p.screenshot({path:process.argv[2]});
await p.waitForTimeout(2600); await p.screenshot({path:process.argv[3]});
await b.close();})();
