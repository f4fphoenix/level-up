// Local-only running-app screenshot harness. Requires Node and Playwright.
// Run from repository root: node tests/ux-evidence.cjs
// No production credentials or network. Original HTML is served byte-for-byte.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto'),cp=require('node:child_process');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),out=path.resolve(process.env.UX_EVIDENCE_DIR||path.join(root,'ux-evidence'));
const html=fs.readFileSync(path.join(root,'index.html'));
const blob=crypto.createHash('sha1').update('blob '+html.length+'\0').update(html).digest('hex');
const commit=cp.execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
const fixtureId='synthetic-v1';
const stub=`window.supabase={createClient:()=>({auth:{onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),getSession:async()=>({data:{session:null},error:null})}})};`;
const routes=['Today','Health','Profile','Settings','Appearance','Account280','Habits','Activity','Cycle','Wellbeing','Private','Progress','Rewards'];
(async()=>{
fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{const file={'/index.html':'index.html','/manifest.json':'manifest.json','/icon.png':'icon.png','/icon-512.png':'icon-512.png'}[req.url];if(req.method!=='GET'||!file){res.writeHead(404);return res.end()}res.setHeader('Content-Type',file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.png')?'image/png':'application/json');res.setHeader('Cache-Control','no-store');res.end(fs.readFileSync(path.join(root,file)))});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;let browser;const evidence=[],blocked=[],errors=[];
try{
browser=await chromium.launch({headless:true,args:['--disable-background-networking','--disable-sync','--no-proxy-server']});
const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,timezoneId:'Australia/Sydney',locale:'en-AU',serviceWorkers:'block'});
await context.route('**/*',async route=>{const req=route.request(),u=new URL(req.url());if(u.origin===origin&&req.method()==='GET')return route.continue();if(req.url()==='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js'&&req.method()==='GET')return route.fulfill({contentType:'application/javascript',body:stub});blocked.push({method:req.method(),origin:u.origin});return route.abort('blockedbyclient')});
const page=await context.newPage();page.on('pageerror',e=>errors.push(String(e)));await page.goto(origin+'/index.html');await page.locator('#authform').waitFor();
// Prove request interception using a reserved, non-production destination.
const probe=await page.evaluate(async()=>{try{await fetch('https://evidence-probe.invalid/blocked',{method:'POST',body:'synthetic'});return false}catch{return true}});
if(!probe||!blocked.some(x=>x.origin==='https://evidence-probe.invalid'&&x.method==='POST'))throw Error('Outbound interception probe failed');
const capture=async(name)=>{const file=name+'.png';await page.screenshot({path:path.join(out,file),animations:'disabled',fullPage:true});evidence.push({file,viewport:page.viewportSize(),theme:await page.locator('html').getAttribute('data-theme'),fixture:fixtureId,commit,blob,browser:browser.version()})};
await capture('029-login-before');
// Test-only in-memory fixture, after real boot has rendered auth. No app source edits.
// Stub network and persistence side effects; retain real view and interaction handlers.
await page.evaluate(()=>{s=fresh();s.features262=Object.fromEntries(modules262.map(([k])=>[k,true]));s.features262.social=false;s.assessment={};s.releaseSeen274='2.7.6';s.theme='original';s.content276={quotes:false,facts:false,tone:'off',offset:0,favourites:[],custom:''};account={id:'00000000-0000-4000-8000-000000000001',email:'synthetic@example.invalid'};profile={display_name:'Sample user',username:'sample',bio:''};ready=true;releasePending274=false;actOwner=account.id;acts=[];loadActivities=()=>{};loadSocial=()=>{};queueScore26=()=>{};updateScore=()=>{};tab='Today';saved=JSON.stringify(s);render();clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
for(const name of routes){const ok=await page.evaluate(t=>{if(!allowed262(t))return false;go(t);clearTimeout(timer);timer=null;saved=JSON.stringify(s);return true},name);if(!ok)continue;await capture(name.toLowerCase()+'-before')}
for(const key of ['body','hydration','sleep','steps','heart']){await page.evaluate(k=>{openMetric273(k);clearTimeout(timer);timer=null;saved=JSON.stringify(s)},key);await capture(key+'-before')}
await context.close();
if(errors.length)throw Error('Browser exceptions: '+errors.join('; '));if(evidence.length<10)throw Error('Insufficient baseline captures');
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r));fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify({commit,blob,fixtureId,evidence,blocked,errors,limitations:'Synthetic local fixture; stubbed auth/persistence; not live service, device or visual approval.'},null,2))}
})().catch(e=>{console.error(e);process.exitCode=1});
