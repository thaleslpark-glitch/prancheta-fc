// Service worker do Prancheta FC: rede primeiro (sempre pega a versão nova), cache quando estiver sem internet.
// Só apaga caches antigos DESTE jogo: no github.io todos os apps dividem o mesmo domínio e a mesma lista de caches.
const CACHE='prancheta-v3',BASE=['./','./index.html','./manifest.webmanifest','./icones/icone-192.png','./icones/icone-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('prancheta-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))))});
