/* Tiene una copia dell'app sul dispositivo per usarla senza rete. Non tocca i dati delle corse. */
const V='corse-app-0ae073c703',F=["./", "barlow-400.woff2", "barlow-500.woff2", "barlow-600.woff2", "barlow-condensed-600.woff2", "barlow-condensed-700.woff2", "exceljs.min.js", "icona-180.png", "icona-192.png", "icona-512.png", "index.html", "jspdf.plugin.autotable.min.js", "jspdf.umd.min.js", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('corse-app-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V);try{const n=await fetch(r,{signal:AbortSignal.timeout(4000)});if(n.ok){await c.put('./',n.clone());return n}}catch{}return await c.match('./')||Response.error()})());return}
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(x=>x||fetch(r)))});
