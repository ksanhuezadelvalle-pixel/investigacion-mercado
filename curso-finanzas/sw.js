// Red primero; sin conexión, usa la última copia.
const C='florezco-1',F=['./','index.html','estilo.css','lecciones.js','datos.js','calculadoras.js','vistas.js','curso.js','academia.js','marketing.js','plan.js','oportunidades.js','flujo.js','tengo.js','tutor.js','instalar.js','inicio.js','publico.json','icono-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('florezco-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
