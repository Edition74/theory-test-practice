// Keeps a copy for use without a connection. Always tries the network first, so updates arrive straight away.
const C='theory-v1',FILES=["./", "questions.js", "signs.js", "lessons.js", "whynot.js", "scenes.js", "signs/ahead.png", "signs/bends.png", "signs/clearway.png", "signs/crossroads.png", "signs/giveway.png", "signs/hump.png", "signs/min30.png", "signs/mini.png", "signs/narrows.png", "signs/national.png", "signs/noentry.png", "signs/noright.png", "signs/novehicles.png", "signs/oneway.png", "signs/priority.png", "signs/roundabout.png", "signs/signals.png", "signs/stop.png", "signs/tjunction.png", "signs/twoway.png"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
