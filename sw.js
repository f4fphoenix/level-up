// life by you. 2.7.6
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('level-up-'))await caches.delete(k);await self.clients.claim()})()));
