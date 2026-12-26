/* Always tries the newest files first; the saved copy is only for when there is no signal. */
const C='ledger',FILES=['./','app.css','i18n.js','parse.js','store.js','app.js','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;
 /* bank icons never change at the same address: keep them for offline use */
 if(r.method==='GET'&&r.url.startsWith('https://is1-ssl.mzstatic.com/'))return e.respondWith(caches.open('icons').then(async c=>await c.match(r)||fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x})));
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),net=fetch(r.mode==='navigate'?r.url:r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});net.catch(()=>{});
  const old=await c.match(r,{ignoreSearch:true});
  try{return await(old?Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]):net)}catch{return old||Response.error()}})())});
