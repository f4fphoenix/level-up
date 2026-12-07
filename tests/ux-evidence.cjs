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
const server=http.createServer((req,res)=>{const file={'/index.html':'index.html','/manifest.json':'manifest.json','/icon.png':'icon.png','/icon-512.png':'icon-512.png','/ly-mark.svg':'ly-mark.svg'}[req.url];if(req.method!=='GET'||!file){res.writeHead(404);return res.end()}res.setHeader('Content-Type',file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.png')?'image/png':file.endsWith('.svg')?'image/svg+xml':'application/json');res.setHeader('Cache-Control','no-store');res.end(fs.readFileSync(path.join(root,file)))});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;let browser;const evidence=[],blocked=[],errors=[];
try{
browser=await chromium.launch({headless:true,args:['--disable-background-networking','--disable-sync','--no-proxy-server']});
const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,timezoneId:'Australia/Sydney',locale:'en-AU',serviceWorkers:'block'});
await context.route('**/*',async route=>{const req=route.request(),u=new URL(req.url());if(u.origin===origin&&req.method()==='GET')return route.continue();if(req.url()==='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js'&&req.method()==='GET')return route.fulfill({contentType:'application/javascript',body:stub});blocked.push({method:req.method(),origin:u.origin});return route.abort('blockedbyclient')});
const page=await context.newPage();page.on('pageerror',e=>errors.push(String(e)));await page.goto(origin+'/index.html');await page.locator('#authform').waitFor();
// Prove request interception using a reserved, non-production destination.
const probe=await page.evaluate(async()=>{try{await fetch('https://evidence-probe.invalid/blocked',{method:'POST',body:'synthetic'});return false}catch{return true}});
if(!probe||!blocked.some(x=>x.origin==='https://evidence-probe.invalid'&&x.method==='POST'))throw Error('Outbound interception probe failed');
const capture=async(name)=>{await page.evaluate(()=>{window.scrollTo(0,0);const app=document.getElementById('app');if(app)app.scrollTop=0;const main=document.querySelector('main');if(main)main.scrollTop=0});const file=name+'.png';await page.screenshot({path:path.join(out,file),animations:'disabled',fullPage:true});evidence.push({file,viewport:page.viewportSize(),theme:await page.locator('html').getAttribute('data-theme'),fixture:fixtureId,commit,blob,browser:browser.version()})};
await capture('029-login-before');
// Test-only in-memory fixture, after real boot has rendered auth. No app source edits.
// Stub network and persistence side effects; retain real view and interaction handlers.
await page.evaluate(()=>{s=fresh();s.features262=Object.fromEntries(modules262.map(([k])=>[k,true]));s.features262.social=false;s.assessment={};s.releaseSeen274='2.7.6';s.theme='original';s.content276={quotes:false,facts:false,tone:'off',offset:0,favourites:[],custom:''};account={id:'00000000-0000-4000-8000-000000000001',email:'synthetic@example.invalid'};profile={display_name:'Sample user',username:'sample',bio:''};ready=true;releasePending274=false;actOwner=account.id;acts=[];loadActivities=()=>{};loadSocial=()=>{};queueScore26=()=>{};updateScore=()=>{};tab='Today';saved=JSON.stringify(s);render();clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
for(const name of routes){const ok=await page.evaluate(t=>{if(!allowed262(t))return false;go(t);clearTimeout(timer);timer=null;saved=JSON.stringify(s);return true},name);if(!ok)continue;await capture(name.toLowerCase()+'-before')}
for(const key of ['body','hydration','sleep','steps','heart']){await page.evaluate(k=>{openMetric273(k);clearTimeout(timer);timer=null;saved=JSON.stringify(s)},key);await capture(key+'-before')}
if(process.env.UX_STAGE1==='1'){
 const icons=await page.evaluate(async()=>{
  const manifest=await (await fetch('/manifest.json')).json();
  return Promise.all(manifest.icons.map(async entry=>{
   const img=new Image();img.src=entry.src;await img.decode();
   return {src:entry.src,width:img.naturalWidth,height:img.naturalHeight};
  }));
 });
 for(const [src,size] of [['icon.png',192],['icon-512.png',512]]){
  const icon=icons.find(i=>i.src===src);
  if(!icon||icon.width!==size||icon.height!==size)throw Error('Invalid installation icon: '+src);
 }
 if(!icons.some(i=>i.src==='ly-mark.svg'&&i.width>0))throw Error('SVG manifest icon missing');

 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 await page.evaluate(()=>go('Appearance'));
 assert(await page.locator('.gallery281 button').count()===21,'Expected all 21 themes');
 const themeNames=await page.evaluate(()=>themes.slice());
 const originalAppearance=await page.evaluate(()=>JSON.stringify(appearance275()));
 for(const [key,values] of Object.entries({card:['soft','rounded','minimal'],density:['standard','compact','spacious'],text:['standard','large'],motion:['standard','reduced']})){
  for(const value of values){
   await page.evaluate(([k,v])=>setAppearance275(k,v),[key,value]);
   assert(await page.locator('html').getAttribute('data-'+key+'275')===value,'Appearance preference failed: '+key+'='+value);
  }
 }
 await page.evaluate(()=>setAppearance275('accent','#ff8800'));
 assert(await page.evaluate(()=>appearance275().accent==='#ff8800'),'Custom accent not retained');
 await page.evaluate(()=>{go('Today');go('Appearance')});
 assert(await page.evaluate(()=>appearance275().accent==='#ff8800'),'Custom accent lost during navigation');
 for(const group of ['Natural','Soft','Dark','Minimal']){
  await page.evaluate(g=>filterThemes281(g),group);
  const expected=await page.evaluate(g=>themes.filter(t=>themePalettes264[t][5]===g).length,group);
  assert(await page.locator('.gallery281 button').count()===expected,'Theme filter failed: '+group);
 }
 await page.evaluate(()=>{resetAppearance275();filterThemes281('All')});
 assert(await page.evaluate(()=>Object.keys(appearance275()).length===0),'Appearance reset failed');
 await page.evaluate(a=>{s.appearance275=JSON.parse(a);render();clearTimeout(timer);timer=null;saved=JSON.stringify(s)},originalAppearance);
 await capture('stage1-appearance');

 for(const theme of themeNames){
  await page.evaluate(t=>chooseTheme(t),theme);
  assert(await page.locator('html').getAttribute('data-theme')===theme.toLowerCase(),'Theme failed: '+theme);
  assert(await page.locator('.gallery281 button[aria-pressed=true]').count()===1,'Theme selection failed: '+theme);
 }
 await page.evaluate(()=>{chooseTheme('Original');go('Today')});
 for(const width of [320,360,390,430]){
  await page.setViewportSize({width,height:844});
  const nav=await page.locator('#nav').boundingBox();
  assert(nav&&nav.x>=-1&&nav.x+nav.width<=width+1,'Navigation exceeds viewport: '+width);
  const controls=await page.locator('#nav button').evaluateAll(bs=>bs.map(b=>({w:b.getBoundingClientRect().width,h:b.getBoundingClientRect().height,label:b.getAttribute('aria-label')})));
  assert(controls.every(b=>b.w>=43&&b.h>=43&&b.label),'Navigation touch target or label: '+width);
  await capture('stage1-nav-'+width);
 }
 await page.setViewportSize({width:390,height:844});
 const trigger=page.getByRole('button',{name:'Switch feature',exact:true});
 await trigger.click();
 assert(await page.locator('#modal').evaluate(m=>m.open),'Feature switcher did not open');
 await page.locator('.switch-sheet281 button').filter({hasText:'Hydration'}).click();
 assert(await page.evaluate(()=>tab==='Metric273'&&metric273==='hydration'),'Water navigation failed');
 await page.evaluate(()=>{clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 await capture('stage1-water-switch');
 await page.evaluate(()=>{go('Today');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 assert(await page.locator('img.ly-mark281').evaluate(img=>img.complete&&img.naturalWidth>0),'Brand image failed to load');
 const originalFeatures=await page.evaluate(()=>JSON.stringify(s.features262));
 await page.getByRole('button',{name:'Switch feature',exact:true}).click();
 await page.locator('.switch-sheet281 button').filter({hasText:'Cycle'}).click();
 assert(await page.evaluate(()=>tab==='Cycle'),'Cycle navigation failed');
 assert(await page.evaluate(()=>JSON.stringify(s.features262))===originalFeatures,'Switcher changed enabled features');
 await page.evaluate(()=>{s.features262=Object.fromEntries(Object.keys(s.features262).map(k=>[k,k==='cycle']));go('Cycle');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 assert(await page.locator('.switch-trigger281').count()===0,'Switcher visible with only one feature');
 assert(await page.locator('#nav button[aria-label="Cycle"]').count()===1,'Cycle navigation unavailable');
 assert(await page.locator('#nav button[aria-label="Health"]').count()===0,'Disabled health navigation visible');
 await capture('stage1-cycle-only');
 await page.evaluate(f=>{s.features262=JSON.parse(f);go('Today');clearTimeout(timer);timer=null;saved=JSON.stringify(s)},originalFeatures);

}
if(process.env.UX_STAGE2==='1'){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 // Use real feature settings form with synthetic records; never call the live service.
 await page.evaluate(()=>{
  checkSquadInvite=()=>{};s.features262.futureSynthetic=true;
  s.dashboard270.primary='sleep';s.dashboard270.hidden=['private','sleep'];
  s.appearance275={card:'minimal',density:'compact',text:'large',motion:'reduced',accent:'#ff8800'};
  s.days['2026-01-01']={missions:{h0:{...s.habits[0],value:500}}};
  go('Settings');featureSetup262(true);clearTimeout(timer);timer=null;saved=JSON.stringify(s)
 });
 const before=await page.evaluate(()=>JSON.stringify({days:s.days,habits:s.habits,rewards:s.rewards,redeemed:s.redeemed,health:s.health273,appearance:s.appearance275,theme:s.theme,primary:s.dashboard270.primary,hidden:s.dashboard270.hidden,order:s.dashboard270.order}));
 assert(await page.locator('.feature-card282').count()===12,'Expected twelve existing feature choices');
 assert(await page.locator('#features262 select[name="primary270"]').count()===0,'Focus must be separate from feature review');
 await capture('stage2-my-features');
 for(const box of await page.locator('#features262 input[name="module"]').all())if(await box.isChecked())await box.uncheck();
 await page.locator('#features262 button.primary').click();
 assert(await page.evaluate(()=>tab==='Profile'&&!modules262.some(([k])=>features262()[k])),'Zero-feature mode did not reach personal profile');
 assert(await page.locator('#nav button').count()===1,'Zero-feature navigation should expose only You');
 assert(await page.getByRole('button',{name:'Choose features',exact:true}).count()===1,'Missing empty-state feature action');
 assert(await page.evaluate(()=>s.features262.futureSynthetic===true),'Unknown feature key was removed');
 await capture('stage2-zero-features');
 await page.getByRole('button',{name:'Choose features',exact:true}).click();
 await page.locator('#features262 input[value="hydration"]').check();
 await page.locator('#features262 button.primary').click();
 assert(await page.evaluate(()=>features262().hydration&&!features262().cycle),'Hydration-only selection failed');
 assert(await page.locator('#nav .switch-trigger281').count()===0,'Single-feature switcher should be hidden');
 const after=await page.evaluate(()=>JSON.stringify({days:s.days,habits:s.habits,rewards:s.rewards,redeemed:s.redeemed,health:s.health273,appearance:s.appearance275,theme:s.theme,primary:s.dashboard270.primary,hidden:s.dashboard270.hidden,order:s.dashboard270.order}));
 assert(before===after,'Feature changes altered retained records or preferences');
 await capture('stage2-hydration-only');
 await page.evaluate(()=>{clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
}
if(process.env.UX_STAGE2==='1'){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 await page.evaluate(()=>{s.features262=Object.fromEntries(modules262.map(([k])=>[k,k!=='social']));s.dashboard270.hidden=['private'];s.privateView271='hidden';s.dashboard270.primary='sleep';s.content276.quotes=false;s.content276.facts=false;rows273('body')[date()]={weight:82.4};rows273('body')[past(7)]={weight:83.1};go('Health');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 await page.getByLabel('Featured health metric').selectOption('body');
 assert(await page.locator('.health-focus282 h2').textContent().then(t=>t.includes('82.4')),'Featured metric does not show recorded weight');
 assert(await page.locator('.health-spark282 circle').count()===2,'Trend must contain only recorded points');
 await capture('stage2-health-recorded');
 await page.getByLabel('Featured health metric').selectOption('hydration');
 await page.evaluate(()=>{go('Profile');go('Health')});
 assert(await page.getByLabel('Featured health metric').inputValue()==='hydration','Featured metric preference lost on navigation');
 await page.evaluate(()=>go('Profile'));
 assert(await page.locator('#app').getByText('Social identity',{exact:true}).count()===0,'Disabled social identity visible');
 await capture('stage2-you');
 await page.evaluate(()=>go('Settings'));
 assert(await page.locator('#nav button').count()===0,'Settings capsule should be hidden');
 await page.locator('.settings-search282 input').fill('appearance');
 assert(await page.locator('.settings-groups282 .destination280:visible').count()===1,'Settings search should isolate appearance');
 await page.locator('.settings-search282 input').fill('zzzz-no-setting');
 assert(await page.locator('#settings-empty282').isVisible(),'Missing search empty state');
 await page.locator('.settings-search282 input').fill('');
 await capture('stage2-settings');
 await page.evaluate(()=>dashboard270());
 const pref=await page.evaluate(()=>JSON.stringify({order:dash270().order,hidden:dash270().hidden,features:s.features262,appearance:s.appearance275,health:s.health273,privateView:s.privateView271}));
 await page.locator('#modal select').first().selectOption('body');
 assert(await page.evaluate(()=>dash270().primary==='body'),'Primary focus did not change');
 assert(await page.evaluate(()=>JSON.stringify({order:dash270().order,hidden:dash270().hidden,features:s.features262,appearance:s.appearance275,health:s.health273,privateView:s.privateView271}))===pref,'Changing focus altered independent preferences');
 await capture('stage2-experience');
 const row=page.locator('#modal .mission').filter({hasText:'Hydration'}).filter({has:page.locator('input[type="checkbox"]')});
 const hydrationToggle=row.locator('input[type="checkbox"]');
 await hydrationToggle.uncheck();
 assert(await page.evaluate(()=>dash270().hidden.includes('hydration')),'Dashboard hide preference not stored');
 assert(await page.locator('.experience-preview-row282').filter({hasText:/hydration|water/i}).count()===0,'Dashboard preview did not refresh after hide');
 await hydrationToggle.check();
 assert(await page.evaluate(()=>!dash270().hidden.includes('hydration')),'Dashboard re-enable preference not stored');

 const retained=await page.evaluate(()=>JSON.stringify({primary:dash270().primary,features:s.features262,appearance:s.appearance275,health:s.health273,privateView:s.privateView271}));
 page.once('dialog',d=>d.accept());
 await page.getByRole('button',{name:'Reset dashboard layout',exact:true}).click();
 assert(await page.evaluate(()=>JSON.stringify({primary:dash270().primary,features:s.features262,appearance:s.appearance275,health:s.health273,privateView:s.privateView271}))===retained,'Layout reset affected unrelated preferences');
 assert(await page.evaluate(()=>dash270().hidden.includes('private')),'Reset exposed private dashboard');
 await page.evaluate(()=>{modal.close();go('Today');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 assert(await page.locator('#app').getByText('My private space',{exact:false}).count()===0,'Hidden private shortcut exposed');
 await page.evaluate(()=>{dash270().primary='private';dash270().hidden=dash270().hidden.filter(k=>k!=='private');s.privateView271='hidden';render()});
 assert(await page.evaluate(()=>contentFocus276()!=='private'),'Hidden private content selected for Today');
 await page.evaluate(()=>{dash270().hidden.push('private');dash270().primary='body';render()});

 for(const width of [320,390,430]){
  await page.setViewportSize({width,height:844});
  for(const route of ['Today','Health','Profile','Settings']){
   await page.evaluate(t=>go(t),route);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow '+route+' '+width);
   await capture('stage2-'+route.toLowerCase()+'-'+width);
  }
 }
 await page.evaluate(()=>{clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
}
if(process.env.UX_STAGE3==='1'){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 await page.evaluate(()=>{s.features262.fitness=true;s.features262.body=true;actOwner=account.id;actError='';acts=[{id:'synthetic-run-1',sport:'run',title:'Sample run',activity_date:date(),distance_m:5000,duration_seconds:1500},{id:'synthetic-run-2',sport:'run',title:'Earlier run',activity_date:'2020-01-01',distance_m:10000,duration_seconds:3600}];delete s.runGoal;go('Activity');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 await page.getByRole('button',{name:'All time',exact:true}).click();
 assert(await page.locator('.metric-hero280 h1').textContent().then(t=>t.includes('15.00')),'All-time distance incorrect');
 await page.getByRole('button',{name:'Week',exact:true}).click();
 assert(await page.locator('.metric-hero280 h1').textContent().then(t=>t.includes('5.00')),'Weekly distance incorrect');
 assert(await page.evaluate(()=>runningGoal283()===null),'An unselected running goal became mandatory');
 await page.evaluate(()=>{s.runGoal=25;go('Activity')});
 assert(await page.evaluate(()=>runningGoal283()===25),'Existing goal not retained');
 await capture('stage3-running');
 await page.evaluate(()=>{rows273('body')[date()]={weight:82.4};openMetric273('body');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 assert(await page.locator('.metric-hero280 h1').textContent().then(t=>t.includes('82.4')),'Latest weight incorrect');
 assert(await page.getByRole('button',{name:'Log weight',exact:true}).count()===1,'Missing weight logging control');
 assert(await page.getByLabel('Trend measurement').count()===1,'Missing trend measurement selector');
 await capture('stage3-body');
 await page.evaluate(()=>{s.features262.hydration=true;s.features262.sleep=true;rows273('hydration')[date()]={water:1000};openMetric273('hydration');clearTimeout(timer);timer=null;saved=JSON.stringify(s);status('Saved to cloud')});
 await page.getByRole('button',{name:'Add 250 mL water',exact:true}).click();
 assert(await page.evaluate(()=>waterTotal280()===1250),'Quick hydration add incorrect');
 assert(await page.locator('.water-status283').first().textContent()!=='Saved','Unsynced hydration shown as saved');
 await page.getByRole('button',{name:'Undo last adjustment',exact:true}).click();
 assert(await page.evaluate(()=>waterTotal280()===1000),'Hydration undo incorrect');
 await page.evaluate(()=>{clearTimeout(timer);timer=null;saved=JSON.stringify(s);status('Saved to cloud')});
 assert(await page.locator('.water-status283').first().textContent()==='Saved','Confirmed save not shown');
 await page.evaluate(()=>{conflict277=true;status('Cloud changed')});
 assert(await page.locator('.water-status283').first().textContent().then(t=>t.includes('review sync')),'Conflict must override saved state');
 await page.evaluate(()=>{conflict277=false;status('Saved to cloud')});
 await capture('stage3-hydration');
 await page.evaluate(()=>{rows273('sleep')[date()]={hours:7.7,bed:'22:18',wake:'06:00',quality:'Good'};openMetric273('sleep');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 assert(await page.locator('.metric-hero280 h1').textContent()==='7h 42m','Sleep duration formatting incorrect');
 assert(await page.locator('.sleep-details283').textContent().then(t=>t.includes('22:18')&&t.includes('06:00')&&t.includes('Good')),'Sleep details missing');
 await capture('stage3-sleep');
 await page.evaluate(()=>{s.features262.steps=true;s.features262.heart=true;rows273('steps')[date()]={steps:0};rows273('steps')[past(2)]={steps:6000};delete rows273('steps')[past(1)];pref273('steps').target=8000;openMetric273('steps');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 assert(await page.locator('.movement-studio283').textContent().then(t=>t.includes('3,000')||t.includes('3000')),'Recorded zero steps must count in average');
 assert(await page.locator('.movement-studio283 svg').getAttribute('aria-label').then(t=>t.includes('Not logged')&&t.includes('0 steps')),'Missing days and zero steps must differ');
 await capture('stage3-movement');
 await page.evaluate(()=>{rows273('heart')[date()]={bpm:60};rows273('heart')[past(2)]={bpm:66};pref273('heart').target=80;openMetric273('heart');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 assert(await page.locator('.metric-hero280 h1').textContent().then(t=>t.includes('60')),'Latest heart rate incorrect');
 assert(await page.locator('.heart-details283').textContent().then(t=>t.includes('63 bpm')),'Heart average incorrect');
 assert(!(await page.locator('.metric-hero280').textContent()).includes('Personal target'),'Heart rate must not display a target');
 await capture('stage3-heart');
 await page.evaluate(()=>{pref273('hydration').drinkSizes283=[300,600,900];rows273('hydration')[date()]={water:1000};openMetric273('hydration');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 await page.getByRole('button',{name:'Add 300 mL water',exact:true}).click();
 assert(await page.evaluate(()=>waterTotal280()===1300),'Custom hydration amount incorrect');
 await page.getByRole('button',{name:'Remove 300 mL water',exact:true}).click();
 assert(await page.evaluate(()=>waterTotal280()===1000),'Custom hydration subtraction incorrect');
 await page.getByRole('button',{name:'Undo last adjustment',exact:true}).click();
 assert(await page.evaluate(()=>waterTotal280()===1300),'Custom subtraction undo incorrect');
 await page.evaluate(()=>{pref273('hydration').drinkSizes283=[250,500,750];clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 // Test legacy hydration seeded from a scheduled linked habit, and retained target/reward history.
 await page.evaluate(()=>{let d=date();s.features262.habits=true;s.days[d]=s.days[d]||{missions:{}};s.days[d].missions.syntheticWater={id:'syntheticWater',name:'Synthetic water',unit:'mL',target:2500,value:1000,xp:0};store273().links.hydration='syntheticWater';delete rows273('hydration')[d];waterUndo283=null;openMetric273('hydration');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 assert(await page.evaluate(()=>waterTotal280()===1000),'Legacy linked total not seeded');
 await page.getByRole('button',{name:'Add 250 mL water',exact:true}).click();
 assert(await page.evaluate(()=>waterTotal280()===1250&&s.days[date()].missions.syntheticWater.value===1250),'Hydration addition did not update linked habit');
 await page.getByRole('button',{name:'Undo last adjustment',exact:true}).click();
 assert(await page.evaluate(()=>waterTotal280()===1000&&s.days[date()].missions.syntheticWater.value===1000),'Undo lost legacy linked hydration total');
 await page.getByRole('button',{name:'Add 250 mL water',exact:true}).click();
 await page.evaluate(()=>{delete store273().links.hydration;render()});
 assert(await page.getByRole('button',{name:'Undo last adjustment',exact:true}).count()===0,'Undo remained available after changing habit link');
 await page.evaluate(()=>{waterUndo283=null;clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 for(const width of [320,390,430]){
  await page.setViewportSize({width,height:844});
  for(const k of ['body','hydration','sleep','steps','heart']){
   await page.evaluate(k=>openMetric273(k),k);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Tracker horizontal overflow '+k+' '+width);
   await capture('stage3-'+k+'-'+width);
  }
 }



 await page.evaluate(()=>{clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
}
if(process.env.UX_STAGE3B==='1'){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>{s.features262.cycle=true;s.features262.wellbeing=true;s.features262.private=true;let c=cycleState26();c.enabled=true;c.setup263=true;c.view263='calendar';c.logs[past(2)]={mood:'Calm',energy:'Low',symptoms:['Cramps'],notes:'Synthetic cycle note'};selectedCycle26=date();monthCycle26=date().slice(0,7);go('Cycle');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 const previous=await page.evaluate(()=>past(2));
 const cycleBefore=await page.evaluate(()=>JSON.stringify(cycleState26()));
 await page.locator('.date-strip284 button').filter({has:page.locator('b')}).evaluateAll(()=>{});
 await page.locator('.date-strip284 button[onclick*="'+previous+'"]').click();
 assert(await page.evaluate(d=>selectedCycle26===d,previous),'Cycle date selection incorrect');
 assert(await page.locator('.cycle-journal284').textContent().then(t=>t.includes('Calm')&&t.includes('Cramps')&&t.includes('Private note recorded')&&!t.includes('Synthetic cycle note')),'Cycle journal must show selected observations but not note contents');
 assert(await page.evaluate(()=>JSON.stringify(cycleState26()))===cycleBefore,'Cycle date navigation changed records or preferences');
 assert(await page.getByRole('button',{name:'Previous week',exact:true}).count()===0,'Cycle week arrows visible');
 await capture('stage3b-cycle-journal');
 await page.locator('.cycle-history284 summary').click();
 assert(await page.locator('.calendar266').first().isVisible(),'Cycle month calendar unavailable');
 await page.getByRole('button',{name:'Year',exact:true}).click();
 assert(await page.locator('.year266').isVisible(),'Cycle year calendar unavailable');
 await page.getByRole('button',{name:'Timeline',exact:true}).click();
 await page.getByRole('button',{name:'Month',exact:true}).click();
 await page.evaluate(()=>{chooseDate284('cycle',addDays26(date(),2));clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 assert(await page.locator('.cycle-journal284 button').count()===0,'Future cycle date can be edited');
 await page.evaluate(()=>{s.wellbeing262={[past(2)]:{mood:'Calm',energy:'Low',legacy:'preserve'}};wellbeingDate284='';go('Wellbeing');chooseDate284('wellbeing',past(2));clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 await page.getByRole('button',{name:'Good',exact:true}).click();
 assert(await page.evaluate(()=>s.wellbeing262[past(2)].mood==='Good'&&!s.wellbeing262[date()]&&s.wellbeing262[past(2)].legacy==='preserve'),'Wellbeing historical quick log changed wrong date or lost field');
 await page.getByRole('button',{name:'More check-in details',exact:true}).click();
 await page.locator('#wb273 select[name="stress"]').selectOption('Low');
 await page.locator('#wb273 select[name="rest"]').selectOption('Well rested');
 await page.locator('#wb273 textarea[name="notes"]').fill('Synthetic wellbeing note');
 await page.locator('#wb273 button.primary').click();
 assert(await page.evaluate(()=>s.wellbeing262[past(2)].notes==='Synthetic wellbeing note'&&s.wellbeing262[past(2)].stress==='Low'&&s.wellbeing262[past(2)].legacy==='preserve'),'Wellbeing optional details not retained');
 assert(!(await page.locator('#app').textContent()).includes('Synthetic wellbeing note'),'Private journal text displayed by default');
 await capture('stage3b-wellbeing');
 await page.evaluate(()=>{s.privateGoals=[{id:'synthetic-journey',name:'Sample journey',template:'custom',active:true,created:past(20),logs:{[past(3)]:'yes'}}];privateDate284='';go('Private');chooseDate284('private',past(2));clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 const scoreBefore=await page.evaluate(()=>JSON.stringify({xp:xp(),balance:balance(),days:s.days}));
 await page.getByRole('button',{name:'Not today',exact:true}).click();
 assert(await page.evaluate(()=>s.privateGoals[0].logs[past(2)]==='no'&&s.privateGoals[0].logs[past(3)]==='yes'&&!s.privateGoals[0].logs[date()]),'Private check-in wrong date or lost history');
 assert(await page.evaluate(()=>JSON.stringify({xp:xp(),balance:balance(),days:s.days}))===scoreBefore,'Private check-in changed public score or routine');
 await page.getByRole('button',{name:'Personal journey settings',exact:true}).click();
 await page.locator('#journeyPrefs284 input[name="elapsed"]').check();
 await page.locator('#journeyPrefs284 input[name="streak"]').uncheck();
 await page.locator('#journeyPrefs284 textarea[name="reason"]').fill('Synthetic reason');
 await page.locator('#journeyPrefs284 textarea[name="plan"]').fill('Synthetic support plan');
 await page.locator('#journeyPrefs284 button.primary').click();
 assert(await page.locator('#app').textContent().then(t=>t.includes('20 days since starting')),'Elapsed journey counter incorrect');
 assert(await page.evaluate(()=>!goalPrefs276(s.privateGoals[0]).streak&&goalPrefs276(s.privateGoals[0]).plan==='Synthetic support plan'),'Journey preferences not retained');
 await capture('stage3b-private');
 // Verify optional emotions survive the normal editor and JSON backup representation.
 await page.evaluate(()=>{go('Wellbeing');chooseDate284('wellbeing',past(2))});
 await page.getByRole('button',{name:'More check-in details',exact:true}).click();
 await page.locator('#wb273 input[name="emotion"][value="Hopeful"]').check();
 await page.locator('#wb273 input[name="emotion"][value="Grateful"]').check();
 await page.locator('#wb273 button.primary').click();
 assert(await page.evaluate(()=>{let b=JSON.parse(JSON.stringify(s));return b.wellbeing262[past(2)].emotions.join(',')==='Hopeful,Grateful'&&b.wellbeing262[past(2)].notes==='Synthetic wellbeing note'&&b.privateGoals[0].support276.plan==='Synthetic support plan'&&b.cycle26.logs[past(2)].notes==='Synthetic cycle note'}),'Personal fields lost in backup representation');
 // Simulate a stale modal callback without touching real auth or cloud.
 await page.getByRole('button',{name:'More check-in details',exact:true}).click();
 await page.locator('#wb273 textarea[name="notes"]').fill('Stale synthetic edit');
 await page.evaluate(()=>{epoch277++});
 await page.locator('#wb273 button.primary').click();
 assert(await page.evaluate(()=>s.wellbeing262[past(2)].notes==='Synthetic wellbeing note'),'Stale wellbeing modal wrote after epoch change');
 await page.evaluate(()=>{modal.close();go('Cycle');chooseDate284('cycle',past(2))});
 await page.locator('.cycle-history284 summary').evaluate(e=>{if(!e.parentElement.open)e.click()});
 await page.getByRole('button',{name:'Year',exact:true}).click();
 await page.getByRole('button',{name:'Month',exact:true}).click();
 assert(await page.locator('.calendar266').first().isVisible(),'Month view collapsed after changing from year');
 await page.evaluate(()=>{clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 
 for(const width of [320,390,430]){
  await page.setViewportSize({width,height:844});
  for(const t of ['Cycle','Wellbeing','Private']){
   await page.evaluate(t=>go(t),t);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Personal tracker overflow '+t+' '+width);
   assert(await page.locator('.date-strip284').evaluate(e=>e.scrollWidth>e.clientWidth),'Date strip not horizontally scrollable');
   await capture('stage3b-'+t.toLowerCase()+'-'+width);
  }
 }
 await page.evaluate(()=>{clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
}
if(process.env.UX_STAGE4==='1'){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>{s.features262.habits=true;s.features262.xp=true;s.assessment={};s.habits=[{id:'syntheticrhythm',name:'Sample morning habit',target:10,step:5,unit:'min',xp:10,active:true,when:'Morning',weekdays:[0,1,2,3,4,5,6]}];s.days={[past(2)]:{missions:{syntheticrhythm:{...s.habits[0],value:10}}},[date()]:{routineLocked:true,missions:{syntheticrhythm:{...s.habits[0],value:5}}}};s.rewards=[{id:'samplecheap',name:'Sample available reward',cost:1},{id:'samplelater',name:'Sample later reward',cost:10000}];s.redeemed=[];go('Habits');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 const history=await page.evaluate(()=>JSON.stringify(s.days));
 const credits=await page.evaluate(()=>balance());
 assert(await page.locator('.rhythm-group285').textContent().then(t=>t.includes('Morning')&&t.includes('Sample morning habit')),'Rhythm grouping missing');
 assert(await page.locator('.rhythm-days285 .scheduled285').count()===7,'Rhythm weekdays missing');
 await page.getByRole('button',{name:'Pause',exact:true}).click();
 assert(await page.evaluate(()=>!s.habits[0].active&&s.habits[0].routineStatus285==='paused'),'Pause state not stored');
 assert(await page.evaluate(()=>JSON.stringify(s.days))===history,'Pause modified locked routine history');
 assert(await page.evaluate(()=>balance())===credits,'Pause modified credit balance');
 await page.locator('details summary').filter({hasText:'Paused & archived habits'}).click();
 await page.getByRole('button',{name:'Resume',exact:true}).click();
 assert(await page.evaluate(()=>s.habits[0].active),'Resume failed');
 assert(await page.evaluate(()=>JSON.stringify(s.days))===history,'Resume modified locked routine history');
 await capture('stage4-rhythm');
 await page.evaluate(()=>go('Progress'));
 assert(await page.locator('.journey-day285').count()===2,'Timeline did not reflect recorded days');
 assert(await page.locator('.progress-optional285').evaluate(e=>!e.open),'XP detail expanded by default');
 await capture('stage4-journey');
 await page.evaluate(()=>{s.features262.xp=false;render()});
 assert(await page.locator('.journey-day285').count()===2&&await page.locator('.progress-optional285').count()===0,'XP disabled removed personal timeline or exposed gamification');
 await page.evaluate(()=>{s.features262.xp=true;go('Rewards')});
 assert(await page.locator('.reward-card285').count()===2,'Reward cards missing');
 assert(await page.locator('.reward-card285').filter({hasText:'Sample later reward'}).getByRole('button',{name:'Redeem'}).isDisabled(),'Unaffordable reward enabled');
 assert(await page.evaluate(()=>balance())===credits,'Rewards view changed credits');
 await capture('stage4-rewards');
 // History and knowledge use only enabled sources; private journals never enter general history.
 await page.evaluate(()=>{s.features262.sleep=true;s.features262.body=true;s.features262.cycle=true;s.features262.wellbeing=true;s.features262.private=true;rows273('sleep')[past(2)]={hours:7.5};rows273('body')[past(2)]={waist:85};historyDate285=past(2);historyFilter285='all';historyView285='month';go('History285')});
 assert(await page.locator('.history-grid285').count()===1,'History month missing');
 assert(await page.evaluate(()=>historyEntries285()[past(2)].some(r=>r.key==='sleep')),'History missing enabled sleep record');
 assert(await page.evaluate(()=>Object.values(historyEntries285()).flat().every(r=>!['cycle','private','wellbeing'].includes(r.key))),'Sensitive source exposed in general history');
 await page.getByRole('button',{name:'Timeline',exact:true}).click();
 assert(await page.evaluate(()=>historyDate285===past(2)&&historyView285==='timeline'),'History date lost on view change');
 await page.getByRole('button',{name:'Year',exact:true}).click();
 assert(await page.locator('.history-year285 .history-month285').count()===12,'History year incomplete');
 await page.evaluate(()=>{historySet285('filter','sleep');historySet285('view','month')});
 assert(await page.evaluate(()=>Object.values(historyEntries285()).flat().every(r=>r.key==='sleep')),'History filter leaked other sources');
 await capture('stage4-history');
 await page.evaluate(()=>{go('Knowledge285');knowledgeFilter285='sleep';render()});
 assert(await page.locator('.knowledge-card285').count()===1,'Knowledge sleep topic missing');
 await page.getByRole('button',{name:'Bookmark',exact:true}).click();
 assert(await page.evaluate(()=>knowledgeBookmarks285().includes('sleep-0')),'Bookmark not retained');
 await page.getByRole('button',{name:'Saved',exact:true}).click();
 assert(await page.locator('.knowledge-card285').count()===1,'Saved reading not shown');
 await page.evaluate(()=>{s.features262.sleep=false;render()});
 assert(await page.locator('.knowledge-card285').count()===0,'Disabled topic visible in saved reading');
 await page.evaluate(()=>{s.features262.sleep=true;knowledgeSaved285=false;knowledgeFilter285='all';render()});
 await capture('stage4-knowledge');
 // Logging: optional details, unknown fields, local save state, stale session rejection.
 await page.evaluate(()=>{rows273('sleep')[date()]={hours:7.5,legacy:'preserve'};openMetric273('sleep');clearTimeout(timer);timer=null;saved=JSON.stringify(s);status('Saved to cloud')});
 assert(await page.locator('.log-status285').textContent()==='Saved','Confirmed tracker save status missing');
 await page.getByRole('button',{name:'Edit sleep',exact:true}).click();
 assert(await page.locator('.logging-details285').evaluate(e=>!e.open),'Optional sleep fields expanded without recorded details');
 await page.locator('#metricForm273 [name="hours"]').fill('8');
 await page.locator('#metricForm273 button.primary').click();
 assert(await page.evaluate(()=>rows273('sleep')[date()].hours===8&&rows273('sleep')[date()].legacy==='preserve'),'Sleep edit lost unrelated record fields');
 await page.getByRole('button',{name:'Edit sleep',exact:true}).click();
 await page.locator('#metricForm273 [name="hours"]').fill('9');
 await page.evaluate(()=>epoch277++);
 await page.locator('#metricForm273 button.primary').click();
 assert(await page.evaluate(()=>rows273('sleep')[date()].hours===8),'Stale metric edit accepted');
 await page.evaluate(()=>{modal.close();clearTimeout(timer);timer=null;saved=JSON.stringify(s);status('Saved to cloud')});
 await capture('stage4-logging');

 for(const width of [320,390,430]){
  await page.setViewportSize({width,height:844});
  for(const t of ['Habits','Progress','Rewards','History285','Knowledge285']){
   await page.evaluate(t=>go(t),t);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Stage 4 layout overflow '+t+' '+width);
  }
 }
 await page.evaluate(()=>{clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
}
if(process.env.UX_DAY_WRAP==='1'){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>{s.features262.habits=true;s.features262.xp=true;s.assessment={};s.habits=[{id:'syntheticwrap',name:'Sample daily habit',target:10,step:5,unit:'min',xp:10,active:true,when:'Any time',weekdays:[0,1,2,3,4,5,6]}];s.days={[date()]:{routineLocked:true,missions:{syntheticwrap:{...s.habits[0],value:5}}}};s.dayWrap286={};s.daySkip286={};s.dashboard270={...(s.dashboard270||{}),hidden:[],primary:'habits'};go('Today');clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
 const before=await page.evaluate(()=>JSON.stringify({days:s.days,xp:xp(),balance:balance()}));
 await page.getByRole('button',{name:'Finish my day',exact:true}).click();
 assert(await page.evaluate(()=>dayFinished286(date())),'Day did not finish');
 assert(await page.locator('.day-wrap-details286').evaluate(e=>!e.open),'Finished day did not collapse logs');
 assert(await page.evaluate(()=>JSON.stringify({days:s.days,xp:xp(),balance:balance()}))===before,'Finishing day changed earned progress');
 await capture('stage4-day-finished');
 await page.getByRole('button',{name:'Reopen my day',exact:true}).click();
 assert(await page.evaluate(()=>!dayFinished286(date())),'Reopening day failed');
 assert(await page.evaluate(()=>JSON.stringify({days:s.days,xp:xp(),balance:balance()}))===before,'Reopening changed records');
 await page.evaluate(()=>setSkip286(date(),'syntheticwrap',true));
 assert(await page.evaluate(()=>skipped286(date(),'syntheticwrap')),'Skip not retained');
 assert(await page.evaluate(()=>todayActions274(missions(s.days[date()])).some(a=>a.skipped&&a.optional)),'Skip not reflected in Today');
 assert(await page.evaluate(()=>JSON.stringify({days:s.days,xp:xp(),balance:balance()}))===before,'Skip changed recorded progress');
 await capture('stage4-day-skipped');
 await page.evaluate(()=>setSkip286(date(),'syntheticwrap',false));
 assert(await page.evaluate(()=>!skipped286(date(),'syntheticwrap')),'Restore failed');
 assert(await page.evaluate(()=>JSON.stringify({days:s.days,xp:xp(),balance:balance()}))===before,'Restore changed records');
 await page.evaluate(()=>{setDayWrap286(date(),true);setSkip286(date(),'syntheticwrap',true)});
 assert(await page.evaluate(()=>!dayFinished286(addDays26(date(),1))&&!skipped286(addDays26(date(),1),'syntheticwrap')),'Daily state leaked into future date');
 await page.evaluate(()=>{setDayWrap286(past(1),true);setSkip286(past(1),'syntheticwrap',true)});
 assert(await page.evaluate(()=>!dayFinished286(past(1))&&!skipped286(past(1),'syntheticwrap')),'Stale day action modified past date');
 await page.evaluate(()=>{clearTimeout(timer);timer=null;saved=JSON.stringify(s)});
}
if(process.env.UX_STAGE5==='1'){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 await page.evaluate(()=>{go('Appearance');setAppearance275('motion','reduced')});
 assert(await page.locator('.gallery281 button').first().evaluate(e=>getComputedStyle(e).transitionDuration==='0s'),'In-app reduced motion failed');
 await page.evaluate(()=>setAppearance275('motion','standard'));
 await page.emulateMedia({reducedMotion:'reduce'});
 assert(await page.locator('.gallery281 button').first().evaluate(e=>getComputedStyle(e).transitionDuration==='0s'),'System reduced motion failed');
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.evaluate(()=>{go('History285');historyDate285=past(20);render()});
 assert(await page.locator('.state-card287').count()>0,'History empty state missing');
 await capture('stage5-history-empty');
 await page.evaluate(()=>{conflict277=true;status('Cloud changed')});
 assert(await page.evaluate(()=>syncState287()==='conflict'),'Conflict status not prioritised');
 await page.evaluate(()=>{conflict277=false;clearTimeout(timer);timer=null;saved=JSON.stringify(s);status('Saved to cloud')});
 assert(await page.evaluate(()=>syncState287()==='saved'),'Confirmed save state missing');
 await context.setOffline(true);
 assert(await page.evaluate(()=>syncState287()==='offline'),'Offline status missing');
 assert(await page.evaluate(()=>waterStatus283().startsWith('Offline')),'Inline tracker offline feedback missing');
 await context.setOffline(false);
 await page.evaluate(()=>{clearTimeout(timer);timer=null;saved=JSON.stringify(s);status('Saved to cloud')});
 const existing=await page.evaluate(()=>JSON.stringify(s.features262));
 await page.evaluate(()=>featureSetup262(false));
 assert(await page.locator('#features262').count()===1,'Returning user entered new account wizard');
 assert(await page.evaluate(()=>JSON.stringify(s.features262))===existing,'Returning feature preferences changed');
 await page.evaluate(()=>{s=fresh();delete s.features262;delete s.assessment;setupDraft287=null;featureSetup262(false)});
 assert(await page.locator('#setup287').count()===1,'New account wizard missing');
 await page.locator('#setup287 input[name=name]').fill('Synthetic personal name');
 await page.getByRole('button',{name:'Continue',exact:true}).click();
 await page.getByRole('button',{name:'Skip this step',exact:true}).click();
 assert(await page.locator('#setup287 input[type=radio][name=theme]').count()===21,'Onboarding theme count changed');
 await page.locator('#setup287 input[name=theme][value=balance]').check();
 await capture('stage5-onboarding-theme-cards');
 await page.getByRole('button',{name:'Continue',exact:true}).click();
 await page.locator('#setup287 input[name=quotes]').uncheck();
 await page.getByRole('button',{name:'Enter my space',exact:true}).click();
 assert(await page.evaluate(()=>s.personalName287==='Synthetic personal name'&&s.theme==='balance'&&!Object.values(s.features262).some(Boolean)&&!contentPrefs276().quotes),'Optional zero-feature setup preferences lost');
 assert(await page.evaluate(()=>profile.display_name==='Sample user'),'Personal name changed social profile');
 await capture('stage5-zero-features');
 await page.evaluate(()=>{clearTimeout(timer);timer=null;authScreen('','login')});
 assert(await page.locator('.welcome287').count()===1,'Brand welcome missing');
 assert(await page.locator('.welcome-features287 span').count()===4,'Welcome feature tiles missing');
 assert(await page.getByRole('button',{name:'Log in',exact:true}).count()===1,'Redundant login button');
 await capture('stage5-welcome');
 await page.evaluate(()=>authScreen('Synthetic reset message','reset'));
 assert(await page.locator('#authform input[name=email]').count()===1&&await page.locator('#authform input[name=password]').count()===0,'Reset form changed');
 assert(await page.getByRole('button',{name:'Back to log in',exact:true}).count()===1,'Reset back navigation missing');
 assert(await page.getByRole('button',{name:'Forgot password?',exact:true}).count()===0,'Redundant reset navigation');
 await capture('stage5-reset');
}
await context.close();
if(errors.length)throw Error('Browser exceptions: '+errors.join('; '));if(evidence.length<10)throw Error('Insufficient baseline captures');
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r));fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify({commit,blob,fixtureId,evidence,blocked,errors,limitations:'Synthetic local fixture; stubbed auth/persistence; not live service, device or visual approval.'},null,2))}
})().catch(e=>{console.error(e);process.exitCode=1});
