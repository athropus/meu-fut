'use strict';
const CACHE='meufut-shell-v5.0-logo2',ASSETS=['/index.html','/manifest.webmanifest','/meufut-icon-192-v2.png','/meufut-icon-512-v2.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(p=>new Request(p,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('meufut-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin)return;
if(req.mode==='navigate'&&(u.pathname==='/'||u.pathname==='/index.html')){event.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(req,{signal:AbortSignal.timeout(3500)});if(r.ok&&r.headers.get('content-type')?.includes('text/html')){await c.put('/index.html',r.clone());return r}if(r.ok)return r;throw Error('navigation')}catch{return (await c.match('/index.html'))||new Response('Meu Fut: conecte-se à internet uma vez para preparar o acesso offline.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}})());return}
if(ASSETS.includes(u.pathname)){event.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(u.pathname);if(cached)return cached;const r=await fetch(req);if(r.ok)await c.put(u.pathname,r.clone());return r})())}
});
