// Generates a disposable, local-only UI preview. Not a production build.
// Run: node tools/build-isolated-preview.cjs /absolute/path/to/new-directory
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
if (!process.argv[2]) throw Error('Specify a new output directory outside the repository');
const out = path.resolve(process.argv[2]);
if (out === root || out.startsWith(root + path.sep) || fs.existsSync(out)) throw Error('Use a new directory outside the repository');
const original = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let html = original;
function replaceOnce(before, after) {
  if (html.split(before).length !== 2) throw Error('Preview source contract changed: ' + before.slice(0, 65));
  html = html.replace(before, () => after);
}
replaceOnce('<head>', '<head><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src \'self\' data: blob:; font-src \'none\'; connect-src \'none\'; manifest-src \'self\'; worker-src \'none\'; object-src \'none\'; base-uri \'none\'; form-action \'none\'">');
replaceOnce('<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js"></script>', '');
const config = html.match(/const url='https:\/\/[^']+', key='[^']+', site='https:\/\/[^']+';/);
if (!config) throw Error('Connection configuration changed');
replaceOnce(config[0], "const url='', key='', site='';");
replaceOnce('const client=window.supabase?.createClient(url,key);', `
const previewActivities=[];
const client=null;
const previewActivityClient=Object.freeze({from(table){
  if(table!=='activities')throw Error('Preview table unavailable');
  let op='select',payload,filters=[];
  const q={
    select(){return q},order(){return q},range(a,b){q.bounds=[a,b];return q},
    eq(k,v){filters.push([k,v]);return q},
    insert(v){op='insert';payload=v;return q},
    update(v){op='update';payload=v;return q},
    delete(){op='delete';return q},
    then(resolve,reject){return Promise.resolve().then(()=>{
      const owner='00000000-0000-4000-8000-000000000001';
      const matches=x=>x.user_id===owner&&filters.every(([k,v])=>x[k]===v);
      if(op==='insert'||op==='update'){
        if(!payload||payload.user_id!==owner)throw Error('Invalid preview activity owner');
      }
      if(op==='insert')previewActivities.push({...payload,id:crypto.randomUUID()});
      if(op==='update'||op==='delete'){
        if(!filters.some(([k,v])=>k==='user_id'&&v===owner)||!filters.some(([k])=>k==='id'))throw Error('Preview activity filter required');
        for(let i=previewActivities.length-1;i>=0;i--)if(matches(previewActivities[i])){
          if(op==='delete')previewActivities.splice(i,1);
          else previewActivities[i]={...payload,id:previewActivities[i].id};
        }
      }
      let data=op==='select'?previewActivities.filter(matches).sort((a,b)=>b.activity_date.localeCompare(a.activity_date)||a.id.localeCompare(b.id)):[];
      if(q.bounds)data=data.slice(q.bounds[0],q.bounds[1]+1);
      return {data:JSON.parse(JSON.stringify(data)),error:null};
    }).then(resolve,reject)}
  };
  return q;
}});
`);
replaceOnce("let {data,error}=await client.from('activities').select('*').eq('user_id',owner).order('activity_date',{ascending:false}).order('id').range(offset,offset+499);if(!current277(owner,epoch))return;if(error)throw error;rows.push(...data);if(data.length<500)break;offset+=500", "let {data,error}=await previewActivityClient.from('activities').select('*').eq('user_id',owner).order('activity_date',{ascending:false}).order('id').range(offset,offset+499);if(!current277(owner,epoch))return;if(error)throw error;rows.push(...data);if(data.length<500)break;offset+=500");
replaceOnce("client.from('activities').update(n).eq('id',a.id).eq('user_id',owner)", "previewActivityClient.from('activities').update(n).eq('id',a.id).eq('user_id',owner)");
replaceOnce("client.from('activities').insert(n)", "previewActivityClient.from('activities').insert(n)");
replaceOnce("client.from('activities').delete().eq('id',a.id).eq('user_id',owner)", "previewActivityClient.from('activities').delete().eq('id',a.id).eq('user_id',owner)");
replaceOnce("if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});", '');
replaceOnce('boot();let last=date()', 'previewBoot();let last=date()');
replaceOnce('</script></body></html>', `
function previewBoot(){
  // A separate origin is still required when hosting. All records are tab-only.
  s=fresh();
  s.features262=Object.fromEntries(modules262.map(([k])=>[k,true]));
  s.features262.social=false;
  s.assessment={};s.releaseSeen274='2.7.6';s.theme='original';
  s.content276={quotes:false,facts:false,tone:'off',offset:0,favourites:[],custom:''};
  account={id:'00000000-0000-4000-8000-000000000001',email:'synthetic@example.invalid'};
  profile={display_name:'Sample user',username:'sample',bio:''};
  ready=true;releasePending274=false;actOwner=account.id;acts=[];
  loadSocial=()=>{};queueScore26=()=>{};updateScore=()=>{};
  syncLabel287=()=>JSON.stringify(s)===saved?'Saved in preview tab only':'Unsaved preview changes…';
  waterStatus283=()=>JSON.stringify(s)===saved?'Saved in preview tab only':'Unsaved preview changes…';
  sync=async()=>{clearTimeout(timer);saved=JSON.stringify(s);status('Saved in preview tab only');return true};
  profileForm=()=>{alert('Profile editing is unavailable in this preview.')};
  logout=async()=>{alert('Preview only. Reload to reset sample records.')};
  shareApp=async()=>{alert('Sharing is disabled in this preview.')};
  exportAccount277=async()=>{alert('Account export is unavailable in this preview.')};
  document.addEventListener('click', e=>{
    const a=e.target.closest('a[href]');
    if(a&& !a.getAttribute('href').startsWith('#')){e.preventDefault();alert('External links are disabled in this preview.')}
  },true);
  document.addEventListener('submit', e=>{e.preventDefault()},true);
  tab='Today';saved=JSON.stringify(s);render();clearTimeout(timer);saved=JSON.stringify(s);
  const banner=document.createElement('aside');
  banner.textContent='INTERNAL PREVIEW · fictional data only · resets on reload';
  banner.setAttribute('role','note');
  banner.style.cssText='position:sticky;top:0;z-index:9999;background:#292929;color:#fff;padding:8px;text-align:center;font:12px system-ui';
  document.body.prepend(banner);
}
</script></body></html>`);
if (/supabase\.co|cdn\.jsdelivr\.net|serviceWorker\.register\(/i.test(html)) throw Error('Unexpected production or external runtime reference remains');
fs.mkdirSync(out);
fs.writeFileSync(path.join(out,'index.html'),html);
for(const file of ['icon.png','icon-512.png','ly-mark.svg']) fs.copyFileSync(path.join(root,file),path.join(out,file));
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
manifest.name='life by you. — Internal Preview';manifest.short_name='LY Preview';manifest.id='./preview-only';manifest.display='browser';
fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify(manifest));
fs.writeFileSync(path.join(out,'PREVIEW.json'),JSON.stringify({sourceSHA256:crypto.createHash('sha256').update(original).digest('hex'),mode:'synthetic-tab-only',production:false},null,2));
console.log('Generated disposable preview. Serve on a separate origin; do not use real data or deploy publicly.');
