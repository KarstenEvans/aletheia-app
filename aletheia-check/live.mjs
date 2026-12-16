import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

// Read-only, explicit public production URLs; no crawler or AI required.
const origins = new Set(['https://swindon.org.uk','https://www.swindon.org.uk']);
function safe(value) {
  const u = new URL(value);
  if (!origins.has(u.origin) || u.username || u.password || u.search || u.hash) throw Error('Outside approved Swindon HTTPS scope');
  return u.href;
}
const attr = tag => Object.fromEntries([...tag.matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m=>[m[1].toLowerCase(),m[2]??m[3]]));
export async function checkLive(profile, request=globalThis.fetch, pause=async()=>{}) {
  if (!Array.isArray(profile?.targets) || !profile.targets.length || profile.targets.length>40) throw Error('Expected 1–40 explicit targets');
  const targets=profile.targets.map(t=>{if(!['html','robots','sitemap','text'].includes(t?.kind))throw Error('Invalid target kind');return {...t,url:safe(t.url)};});
  if(new Set(targets.map(t=>t.url)).size!==targets.length)throw Error('Duplicate target');
  const checks=[],pages=[];let stopped=false;
  const add=(id,status,detail)=>checks.push({id,status,detail});
  for(const t of targets){
    if(stopped){add(t.url,'NOT_TESTED','Stopped after access refusal or rate limit');continue;}
    let url=t.url,chain=[],res;
    try{
      for(let hop=0;hop<=5;hop++){
        await pause();
        res=await request(url,{method:'GET',redirect:'manual',signal:AbortSignal.timeout(10000),headers:{'User-Agent':'Aletheia-Check/0.2 (owner-run site diagnostics)','Accept':'*/*'}});
        chain.push({url,status:res.status});
        if(![301,302,303,307,308].includes(res.status))break;
        await res.body?.cancel();
        const loc=res.headers.get('location');
        if(!loc||hop===5)throw Error('Missing destination or redirect limit reached');
        url=safe(new URL(loc,url).href);
        if(chain.some(x=>x.url===url))throw Error('Redirect loop');
      }
      const type=res.headers.get('content-type')||'';
      const row={requested:t.url,final:url,chain,status:res.status,contentType:type,xRobotsTag:res.headers.get('x-robots-tag')};pages.push(row);
      if([401,403,429].includes(res.status)){await res.body?.cancel();add(t.url,'NOT_TESTED',`HTTP ${res.status}: access refused or rate limited`);stopped=true;continue;}
      if(res.status<200||res.status>=300){await res.body?.cancel();add(t.url,'FAIL',`HTTP ${res.status} from ${url}`);continue;}
      add(t.url,'PASS',`HTTP ${res.status} from ${url}; ${chain.length-1} redirect(s) (reachability only)`);
      let body='',size=0;const reader=res.body?.getReader(),decoder=new TextDecoder();
      if(!reader){add(t.url+':body','NOT_TESTED','No body stream');continue;}
      try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>2*1024*1024)throw Error('Body exceeds 2 MiB');body+=decoder.decode(value,{stream:true});}body+=decoder.decode();}catch(e){await reader.cancel().catch(()=>{});add(t.url+':body','NOT_TESTED',e.message);continue;}
      const clean=body.replace(/<!--[\s\S]*?-->/g,'').replace(/(<(?:script|style|textarea)\b[^>]*>)[\s\S]*?<\/(?:script|style|textarea)\s*>/gi,'$1');
      if(t.kind==='html'){
        if(!/text\/html|application\/xhtml\+xml/i.test(type)){add(t.url+':html','FAIL','Unexpected HTML content type: '+type);continue;}
        const title=clean.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i)?.[1].trim()||'';
        const h1=[...clean.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1\s*>/gi)].map(m=>m[1].replace(/<[^>]*>/g,'').trim());
        const tags=[...clean.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(m=>attr(m[0]));
        const canonical=tags.find(a=>a.rel?.toLowerCase().split(/\s+/).includes('canonical'))?.href||null;
        const description=tags.find(a=>a.name?.toLowerCase()==='description')?.content||null;
        const robots=tags.filter(a=>['robots','googlebot'].includes(a.name?.toLowerCase())).map(a=>({name:a.name,content:a.content}));
        row.metadata={title,h1,canonical,description,robots};
        for(const [name,value] of Object.entries({title,canonical,description}))add(t.url+':'+name,value?'PASS':'FAIL',value||'Absent (presence check only)');
        add(t.url+':h1',h1.some(Boolean)?'PASS':'FAIL',`${h1.length} H1 elements (presence check)`);
        add(t.url+':indexing',/\bnoindex\b/i.test([row.xRobotsTag,...robots.map(a=>a.content)].join(' '))?'FAIL':'NOT_TESTED','Declared noindex screened; actual indexing unknown');
        const links=new Set();
        if(!/<base\b/i.test(clean))for(const m of clean.matchAll(/<a\b[^>]*>/gi)){const href=attr(m[0]).href;if(!href||href.startsWith('#'))continue;try{const x=new URL(href,url);if(origins.has(x.origin)&&!x.search&&!x.username&&!x.password){x.hash='';links.add(x.href);}}catch{}}
        row.internalLinks=[...links].slice(0,100);row.internalLinkCount=links.size;
      }else{
        const isHtml=/text\/html/i.test(type)||/^\s*(?:<!doctype html|<html\b)/i.test(body);
        const valid=!isHtml&&!!body.trim()&&(t.kind!=='sitemap'||/<(?:urlset|sitemapindex)\b/i.test(body));
        add(t.url+':format',valid?'PASS':'FAIL',valid?'Basic document format observed; not semantic validation':'Empty, HTML fallback or unexpected format');
        if(t.kind==='robots')row.sitemapDeclarations=[...body.matchAll(/^\s*Sitemap:\s*(\S+)/gim)].map(m=>m[1]).slice(0,20);
        if(t.kind==='sitemap')row.locations=[...body.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map(m=>m[1]).slice(0,100);
      }
    }catch(e){add(t.url,'NOT_TESTED',`Request unavailable: ${e.message}${e.cause?.code?' ('+e.cause.code+')':''}`);}
  }
  const requested=new Set(pages.flatMap(p=>[p.requested,p.final]));
  const discovered=[...new Set(pages.flatMap(p=>p.internalLinks||[]))].filter(u=>!requested.has(u));
  add('discovered-links','NOT_TESTED',`${discovered.length} discovered destinations not requested; no automatic crawling`);
  add('browser-and-indexing','NOT_TESTED','No JavaScript execution, browser behaviour, Google indexing or complete robots/sitemap validation');
  const counts=Object.fromEntries(['PASS','FAIL','NOT_TESTED'].map(s=>[s,checks.filter(c=>c.status===s).length]));
  return {validator:'aletheia-check',version:'0.2',scope:'live-swindon-http',checkedAt:new Date().toISOString(),counts,checks,pages,discoveredNotRequested:discovered};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){try{if(process.argv.length!==3)throw Error('Usage: node live.mjs <swindon-live.json>');const p=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const r=await checkLive(p,globalThis.fetch,()=>new Promise(resolve=>setTimeout(resolve,350)));console.log(JSON.stringify(r,null,2));process.exitCode=r.counts.FAIL?1:r.pages.some(p=>p.status>=200&&p.status<300)?0:3;}catch(e){console.error(e.message);process.exitCode=2;}}
