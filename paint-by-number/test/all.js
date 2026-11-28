const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/user/REA/paint-by-number/dist/A-Year-of-Color.html');await p.waitForTimeout(500);
const r=await p.evaluate(()=>{const out=[];const t0=performance.now();for(const m of MONTHS){ if(m.pics.length!==20) out.push(m.key+' has '+m.pics.length); m.pics.forEach((x,i)=>{ try{ const pic=buildPicture(m.key+'-'+(i+1),x[1],i/19); analyze(pic); if(pic.shapes.some(s=>/NaN/.test(s.d))) out.push('NaN '+x[0]); if(pic.paintable<5) out.push('few '+x[0]+' '+pic.paintable); if(pic.palette.length>16) out.push('colors '+x[0]); }catch(e){out.push('FAIL '+x[0]+' '+e.message);} }); } out.push('ms '+Math.round(performance.now()-t0)); return out;});
console.log(r.join('\n'));await b.close();})();
