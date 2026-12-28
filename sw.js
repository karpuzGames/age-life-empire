const root=self.registration.scope,prefix='empires-'+root+'-',key=prefix+'21Savasci',index=new URL('index.html',root).href;
const files=['index.html','manifest.webmanifest','Savasci-180.png','Savasci-192.png','Savasci-512.png'].map(f=>new URL(f,root).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key);
 await c.addAll(files.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(let k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);u.search='';u.hash='';
 if(req.method!=='GET'||(u.href!==root&&!files.includes(u.href)))return;
 const id=u.href===root?index:u.href;
 e.respondWith((async()=>{
 const c=await caches.open(key);
 try{let r=await fetch(req);if(r.ok){try{await c.put(id,r.clone())}catch{}return r}return await c.match(id)||r}
 catch{return await c.match(id)||Response.error()}
 })())
})
