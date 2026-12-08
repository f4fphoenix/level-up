const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=process.argv[2];
(async()=>{
const server=http.createServer((req,res)=>{
 const file={'/':'index.html','/index.html':'index.html','/manifest.json':'manifest.json','/icon.png':'icon.png','/icon-512.png':'icon-512.png','/ly-mark.svg':'ly-mark.svg'}[req.url];
 if(req.method!=='GET'||!file){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',file.endsWith('.html')?'text/html':file.endsWith('.png')?'image/png':file.endsWith('.svg')?'image/svg+xml':'application/json');
 res.end(fs.readFileSync(path.join(root,file)));
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await chromium.launch({args:['--disable-background-networking']});
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 const external=[],errors=[];
 await context.route('**/*',r=>{if(new URL(r.request().url()).origin===origin&&r.request().method()==='GET')return r.continue();external.push(r.request().url());return r.abort()});
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin);
 await page.getByText('INTERNAL PREVIEW · fictional data only · resets on reload',{exact:true}).waitFor();
 assert.equal(await page.evaluate(()=>client===null&&ready&&account.email.endsWith('.invalid')),true);
 assert.equal(await page.evaluate(async()=>{try{await fetch('https://preview-probe.invalid/',{method:'POST'});return false}catch{return true}}),true);
 assert.equal(external.length,0,'CSP must block probe before network interception');
 const result=await page.evaluate(async()=>{const before=waterTotal280();const ok=water273(250);await sync();return {before,after:waterTotal280(),ok,saved:JSON.stringify(s)===saved,label:waterStatus283()}});
 assert.equal(result.ok,true);assert.equal(result.after-result.before,250);assert.equal(result.saved,true);assert.match(result.label,/preview tab only/);
 for(const key of ['body','hydration','sleep','steps','heart'])await page.evaluate(k=>openMetric273(k),key);
 for(const tab of ['Today','Health','Profile','Settings','Activity','Cycle','Wellbeing','Private','Progress','Rewards'])await page.evaluate(t=>{if(allowed262(t))go(t)},tab);
 // Exercise the original activity editor rather than directly mutating the store.
 await page.evaluate(()=>{go('Activity');activityForm()});
 await page.locator('#af [name="sport"]').selectOption('run');
 await page.locator('#af [name="title"]').fill('Synthetic morning run');
 await page.locator('#af [name="distance"]').fill('5');
 await page.locator('#af [name="minutes"]').fill('30');
 await page.locator('#af button.primary').click();
 await page.waitForFunction(()=>acts.length===1&&!modal.open);
 assert.equal(await page.evaluate(()=>acts[0].distance_m),5000);
 const id=await page.evaluate(()=>acts[0].id);
 await page.evaluate(id=>activityForm(id),id);
 await page.locator('#af [name="distance"]').fill('6');
 await page.locator('#af button.primary').click();
 await page.waitForFunction(()=>acts.length===1&&acts[0].distance_m===6000&&!modal.open);
 assert.equal(await page.evaluate(()=>acts[0].id),id);
 await page.evaluate(id=>activityForm(id),id);
 page.once('dialog',d=>d.accept());
 await page.locator('#deleteAct').click();
 await page.waitForFunction(()=>acts.length===0&&!modal.open);
 await page.evaluate(()=>activityForm());
 await page.locator('#af [name="title"]').fill('Synthetic walk');
 await page.locator('#af [name="sport"]').selectOption('walk');
 await page.locator('#af button.primary').click();
 await page.waitForFunction(()=>acts.length===1&&!modal.open);
 await page.reload();await page.getByText('INTERNAL PREVIEW · fictional data only · resets on reload',{exact:true}).waitFor();
 assert.equal(await page.evaluate(()=>waterTotal280()),result.before);
 assert.equal(await page.evaluate(()=>acts.length),0,'Activity store must reset on reload');
 assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
 console.log('Preview smoke checks passed: boot, CSP probe, hydration, navigation, reload reset.');
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);process.exitCode=1});
