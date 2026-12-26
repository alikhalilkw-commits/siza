const V='siza-db015e6c809c',F=['./','s-d0380d08da35.js','a-0b396a140222.bin','logo-w.png','logo-b.png','manifest.json','icon-192.png','badge.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 const put=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(k=>k.put(e.request.mode==='navigate'?'./':e.request,c))}return r};
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).then(put).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(put)))});
/*P*/
/* النص داخل الإشعار، ويُعرض فوراً بدون أي اتصال: آبل توقف الإشعار المتأخر */
self.addEventListener('push',e=>{let n={};try{n=e.data.json().notification||{}}catch(x){}e.waitUntil(self.registration.showNotification(n.title||'سيزا',{body:n.body||'تنبيه جديد — افتح البرنامج لتراه',tag:n.tag||'siza',renotify:true,icon:'icon-192.png',badge:'badge.png',lang:'ar',dir:'rtl',data:'nt'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{for(const w of await self.clients.matchAll({type:'window',includeUncontrolled:true}))if(w.url.startsWith(self.registration.scope)){try{await w.focus();w.postMessage('nt');return}catch(x){}}return self.clients.openWindow('./#nt')})())});
