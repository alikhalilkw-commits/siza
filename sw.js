const V='siza-771a27aa24f7',F=['./','s-dac349eddc00.js','a-64de430c68aa.bin','logo-w.png','logo-b.png','manifest.json','icon-192.png','badge.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 const put=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(k=>k.put(e.request.mode==='navigate'?'./':e.request,c))}return r};
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).then(put).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(put)))});
/*P*/
const PD=f=>new Promise((y,n)=>{const r=indexedDB.open('siza',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onerror=()=>n(r.error);r.onsuccess=()=>{const d=r.result,t=d.transaction('s','readwrite'),q=f(t.objectStore('s'));t.oncomplete=()=>{d.close();y(q.result)};t.onabort=t.onerror=()=>{d.close();n(t.error)}}});
let PQ=Promise.resolve();const SN=(t,b,g,q)=>self.registration.showNotification(t,{body:b,tag:g,renotify:!q,silent:!!q,icon:'icon-192.png',badge:'badge.png',lang:'ar',dir:'rtl',vibrate:q?undefined:[180,90,180],data:'nt'}),IC={open:'🔗',in:'👤',bad:'⛔',own:'⛔',test:'✅'};
async function PU(){let c=null,L=null;try{c=await PD(s=>s.get('PT'));const a=new AbortController(),t=setTimeout(()=>a.abort(),20000);try{const r=await fetch(c.api,{method:'POST',credentials:'omit',redirect:'follow',signal:a.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:'pn',pt:c.pt})}),j=await r.json();if(!j.err)L=j.l}finally{clearTimeout(t)}}catch(e){}
 if(!L||!L.length)return SN('سيزا','تنبيه جديد — افتح البرنامج لتراه','siza');
 const N=L.filter(x=>x.id>c.since).slice(-4),one=(x,q)=>SN((IC[x.k]||'🔔')+' '+x.x,[x.s,x.dv,x.t].filter(Boolean).join(' · '),x.id,q);
 if(!N.length)return one(L[L.length-1],1);for(const x of N)await one(x);try{await PD(s=>s.put({...c,since:N[N.length-1].id},'PT'))}catch(e){}}
self.addEventListener('push',e=>e.waitUntil(PQ=PQ.then(PU,PU)));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{for(const w of await self.clients.matchAll({type:'window',includeUncontrolled:true}))if(w.url.startsWith(self.registration.scope)){try{await w.focus();w.postMessage('nt');return}catch(x){}}return self.clients.openWindow('./#nt')})())});
