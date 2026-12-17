const CACHE='multi-counter-v23';
const SDK='https://www.gstatic.com/firebasejs/13.5.1/';
const ROOT=new URL('./',self.location.href).href;
const assets=[ROOT,ROOT+'index.html',...['firebase-app.js','firebase-auth.js','firebase-firestore.js'].map(x=>SDK+x)];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(assets);await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k.startsWith('multi-counter-')&&k!==CACHE)await caches.delete(k);})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;if(r.mode==='navigate'&&u.href.startsWith(ROOT)){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const v=await fetch(r);if(v.ok)await c.put(ROOT,v.clone());return v;}catch{return await c.match(ROOT)||await c.match(ROOT+'index.html');}})());}else if(u.href.startsWith(SDK)&&u.pathname.endsWith('.js')){e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(r);if(hit)return hit;const v=await fetch(r);if(v.ok)await c.put(r,v.clone());return v;})());}});
self.addEventListener('message',e=>{if(e.data?.type==='warm')e.waitUntil((async()=>{const c=await caches.open(CACHE);for(const url of assets){if(!await c.match(url))await c.add(url);}})());});
