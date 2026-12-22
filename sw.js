/* Turtle Recall – Offline-Speicher. Bei jedem Update die Versionsnummer erhöhen! */
const CACHE='turtle-recall-v0.73';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/icon-maskable-192.png','./icons/apple-touch-icon.png','./fonts/Bangers-Regular.ttf','./fonts/LilitaOne-Regular.ttf','./vo/intro.mp3','./vo/end.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Immer frisch vom Server holen (am Browser-Zwischenspeicher vorbei); nur offline kommt die gespeicherte Kopie.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(u.pathname.includes('/vo/')){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));return;} // Stimme: gespeicherte Kopie zuerst (spart Daten)
  e.respondWith(fetch(u.href,{cache:'no-store',credentials:'same-origin'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));});
