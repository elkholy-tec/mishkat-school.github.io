// منصة تميز المشكاة: الصفحة تعمل من آخر نسخة محفوظة لو النت فاصل، والتحديث تلقائي مع كل فتح.
const C='mishkat-v15';
const CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./data/pri.js','./data/mid.js','./data/sec.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(/\.(pdf|mp4|jpe?g|bin)$/i.test(decodeURIComponent(u.pathname)))return; // الشواهد تفتح من النت مباشرة
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
});
