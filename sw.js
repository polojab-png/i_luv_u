/* Lets browsers install the calendar as an app. Same-origin pages and files go straight to the network, so updates of donnees.js are seen at once. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>caches.match(r)))});
