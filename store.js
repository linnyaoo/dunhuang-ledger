/* Everything saved lives here: one record per item, each stamped with the time it changed (u).
   Merging two devices keeps the newer copy of each record. A deleted record stays as {x:1}. */
(g=>{
const COLS=['e','ac','cat','ru','set','inb'];
const blank=()=>Object.fromEntries(COLS.map(c=>[c,{}]));
const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
function mergeInto(db,from){let n=0;if(!isObj(from))return 0;
 for(const c of COLS)if(isObj(from[c]))for(const[id,r]of Object.entries(from[c])){if(!isObj(r)||id==='__proto__')continue;const l=db[c][id];if(!l||(+r.u||0)>(+l.u||0)){db[c][id]=r;n++}}return n}
/* entries are split by year, so a save only sends the year that changed */
function shards(db){const o={'core.json':{ac:db.ac,cat:db.cat,ru:db.ru,set:db.set,inb:db.inb}};
 for(const[id,e]of Object.entries(db.e)){const y=/^\d{4}/.exec(e.d||'')?.[0]||'none';((o['y'+y+'.json']??={e:{}}).e)[id]=e}return o}
const stable=v=>Array.isArray(v)?'['+v.map(stable).join(',')+']':isObj(v)?'{'+Object.keys(v).sort().filter(k=>v[k]!==undefined).map(k=>JSON.stringify(k)+':'+stable(v[k])).join(',\n')+'}':JSON.stringify(v??null);
const hash=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}return(a>>>0).toString(36)+(b>>>0).toString(36)+s.length};

/* ---------- on the phone: IndexedDB ---------- */
let dbp;const idb=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open('dunhuang-ledger',1);r.onupgradeneeded=()=>{for(const s of['kv','photo','pend'])r.result.createObjectStore(s)};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(s,m,f)=>{const d=await idb();return new Promise((ok,no)=>{const t=d.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error)})};
const idbx={get:(s,k)=>tx(s,'readonly',o=>o.get(k)),set:(s,k,v)=>tx(s,'readwrite',o=>o.put(v,k)),del:(s,k)=>tx(s,'readwrite',o=>o.delete(k)),keys:s=>tx(s,'readonly',o=>o.getAllKeys()),clear:s=>tx(s,'readwrite',o=>o.clear())};

/* ---------- private GitHub repository ---------- */
const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=32768)s+=String.fromCharCode(...u8.subarray(i,i+32768));return btoa(s)};
const b64t=s=>b64(new TextEncoder().encode(s));
class HttpError extends Error{constructor(s,m){super(m||'HTTP '+s);this.status=s}}
function makeSync({cfg,db,meta,saveMeta,onMerged,ingest,photos,lists,base='https://api.github.com'}){
 const call=async(m,p,body,accept='application/vnd.github+json')=>{const c=cfg(),r=await fetch(`${base}/repos/${encodeURIComponent(c.o)}/${encodeURIComponent(c.r)}${p}`,{method:m,cache:'no-store',headers:{Authorization:'Bearer '+c.t,Accept:accept,...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});
  if(!r.ok)throw new HttpError(r.status);return r};
 const list=async d=>{try{const r=await(await call('GET','/contents/'+d)).json();return Array.isArray(r)?r:[]}catch(e){if(e.status===404)return[];throw e}};
 const raw=async p=>(await call('GET','/contents/'+p,null,'application/vnd.github.raw+json'));
 async function once(){
  const M=meta();M.sha??={};M.sent??={};let merged=0;
  for(const f of await list('data')){if(!/^(core|y\w+)\.json$/.test(f.name)||M.sha[f.name]===f.sha)continue;
   const o=JSON.parse(await(await raw('data/'+f.name)).text());merged+=mergeInto(db(),o);M.sha[f.name]=f.sha;M.sent[f.name]=hash(stable(o))}
  if(merged)await onMerged();
  const inbox=(await list('inbox')).filter(f=>f.type==='file'&&/\.txt$/.test(f.name));let got=0;
  for(const f of inbox)got+=await ingest(f.name.replace(/\.txt$/,''),await(await raw('inbox/'+encodeURIComponent(f.name))).text())?1:0;
  if(got)await onMerged();
  for(const[n,o]of Object.entries(shards(db()))){const s=stable(o),h=hash(s);if(M.sent[n]===h)continue;
   const r=await(await call('PUT','/contents/data/'+n,{message:'Update '+n,content:b64t(s),sha:M.sha[n]})).json();M.sha[n]=r.content.sha;M.sent[n]=h;await saveMeta(M)}
  /* account and category names for the Shortcut's lists; sent only when they change */
  const L=lists?.();if(L&&M.lists!==L.key){let sha;try{sha=(await(await call('GET','/contents/lists.json')).json()).sha}catch(e){if(e.status!==404)throw e}
   await call('PUT','/contents/lists.json',{message:'Update lists',content:b64t(JSON.stringify(L.data)),sha});M.lists=L.key;await saveMeta(M)}
  for(const f of inbox)try{await call('DELETE','/contents/inbox/'+encodeURIComponent(f.name),{message:'Recorded',sha:f.sha})}catch(e){if(e.status!==404&&e.status!==409)throw e}
  for(const id of await photos.pending()){const b=await photos.get(id);if(b)try{await call('PUT',`/contents/photos/${id}.jpg`,{message:'Add photo',content:b64(new Uint8Array(await b.arrayBuffer()))})}catch(e){if(e.status!==422&&e.status!==409)throw e}await photos.sent(id)}
  await saveMeta(M);return got;
 }
 let run=null,again=false;
 const sync=()=>{if(run){again=true;return run}
  return run=(async()=>{try{let got=0;do{again=false;for(let i=0;;i++)try{got+=await once();break}catch(e){if((e.status===409||e.status===422)&&i<3){await new Promise(r=>setTimeout(r,400*(i+1)));continue}throw e}}while(again);return got}finally{run=null}})()};
 const check=async()=>{const r=await(await call('GET','')).json();return{priv:r.private,push:r.permissions?.push}};
 const photo=async id=>(await raw(`photos/${id}.jpg`)).blob();
 return{sync,check,photo};
}
Object.assign(g,{Store:{COLS,blank,mergeInto,shards,stable,hash,idb:idbx,makeSync,b64t}});
})(globalThis);
