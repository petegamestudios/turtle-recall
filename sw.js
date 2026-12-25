/* Turtle Recall – Offline-Speicher. Bei jedem Update die Versionsnummer erhöhen! */
const CACHE='turtle-recall-v0.99.1';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/icon-maskable-192.png','./icons/apple-touch-icon.png','./fonts/Bangers-Regular.ttf','./fonts/LilitaOne-Regular.ttf'];
// Stimme und Musik: eigener Speicher, bleibt bei Updates erhalten. Geaenderte Datei = neuer Dateiname!
const VOC='turtle-recall-ton',VO=['./vo/intro.mp3','./vo/end.mp3','./vo/m-intro.mp3','./vo/m-end.mp3'];
const voLoad=()=>caches.open(VOC).then(c=>Promise.all(VO.map(f=>c.match(f).then(r=>r||c.add(f)).catch(()=>{}))));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))));self.skipWaiting();voLoad().catch(()=>{});});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==VOC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Immer frisch vom Server holen (am Browser-Zwischenspeicher vorbei); nur offline kommt die gespeicherte Kopie.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(u.pathname.includes('/vo/')){e.respondWith(caches.open(VOC).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n;}))));return;}
  e.respondWith(fetch(u.href,{cache:'no-store',credentials:'same-origin'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));});
