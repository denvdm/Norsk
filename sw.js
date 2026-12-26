/* Nordover: gjør at spillet også virker uten nett */
const C='nordover-2',SHELL=['./','data.json','audio.json','icon.png','manifest.webmanifest','f/500.woff2','f/700.woff2','f/900.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nordover-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),b=new URL('./',self.location);if(r.method!=='GET'||u.origin!==b.origin||!u.pathname.startsWith(b.pathname))return;
const p=u.pathname.slice(b.pathname.length);if(/^(a|f)\//.test(p))return e.respondWith(caches.open(C).then(async c=>{const h=await c.match(u.pathname);if(h)return h;const n=await fetch(u.pathname);if(n.ok)c.put(u.pathname,n.clone());return n}));
if(['','index.html','data.json','audio.json','icon.png','manifest.webmanifest'].includes(p))e.respondWith(caches.open(C).then(async c=>{const k=p==='index.html'||p===''?b.pathname:u.pathname;try{const n=await fetch(r.mode==='navigate'?b.pathname:r,{cache:'no-cache',signal:AbortSignal.timeout(6000)});if(n.ok)c.put(k,n.clone());return n}catch(x){const h=await c.match(k);if(h)return h;throw x}}))});
