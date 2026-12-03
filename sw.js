const SHELL='fsp-shell-v3';
const LIB='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
const EXCEL='https://appp-in.github.io/Clini/File.xlsx';
const assets=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',LIB];
self.addEventListener('install',event=>{event.waitUntil(caches.open(SHELL).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('fsp-shell-')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const request=event.request;if(request.method!=='GET'||(new URL(request.url).origin===new URL(EXCEL).origin&&new URL(request.url).pathname===new URL(EXCEL).pathname))return;
 if(request.url===LIB){event.respondWith(caches.open(SHELL).then(async cache=>(await cache.match(LIB))||fetch(request)));return;}
 if(new URL(request.url).origin!==self.location.origin||!request.url.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{const cache=await caches.open(SHELL);try{const response=await fetch(request,{cache:'no-store'});if(response.ok)await cache.put(request,response.clone());else throw new Error('HTTP '+response.status);return response;}catch(e){return (await cache.match(request))||(request.mode==='navigate'&&await cache.match('./index.html'))||Response.error();}})());
});
