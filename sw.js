// Keeps a saved copy of the site's own files, used only when the network or the host fails. Never stores people's data.
const C='hk-10',F=['./','app.css','home.js','config.js','place.js','places.js','demo.js','live.js','app.js','qr.js','icon.svg','img/award.jpg','img/stage.jpg','img/press.jpg'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('hk-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url),p=new URL(registration.scope).pathname;if(e.request.method!=='GET'||u.origin!==location.origin)return;const k=u.pathname.slice(p.length);if(!F.includes(k||'./')&&k!=='index.html')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.status>=500)throw 0;if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(s=>s.put(k===''||k==='index.html'?'./':k,c)))}return r}).catch(()=>caches.match(k===''||k==='index.html'?'./':k).then(r=>r||Response.error())))});
