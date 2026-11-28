const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/user/REA/paint-by-number/dist/A-Year-of-Color.html');await p.waitForTimeout(500);
const r=await p.evaluate(()=>{const out=[];let worst=[],tot=0,unl=0,t0=performance.now();for(const m of MONTHS){ m.pics.forEach((x,i)=>{ const pic=buildPicture(m.key+'-'+(i+1),x[1],i/19); analyze(pic);
  if(pic.auto.size) out.push('AUTO '+x[0]);
  const lab=new Set(pic.labels.map(l=>l.ri)); const missing=pic.regions.filter((_,ri)=>!lab.has(ri)).length; unl+=missing; if(missing) out.push('UNLABELED '+x[0]+' '+missing);
  tot+=pic.paintable; worst.push([pic.paintable,x[0]]); }); }
 worst.sort((a,b)=>b[0]-a[0]); out.push('avg '+Math.round(tot/240)+' max '+worst.slice(0,3).map(w=>w.join(':')).join(', ')+' min '+worst.slice(-3).map(w=>w.join(':')).join(', ')); out.push('unlabeled total '+unl); out.push('ms per pic '+Math.round((performance.now()-t0)/240)); return out;});
console.log(r.join('\n'));await b.close();})();
