/* 필사 노트 서비스 워커: 인터넷이 되면 항상 새 파일, 안 되면 저장해 둔 파일 */
const CACHE='pilsa-1798291853';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})())});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  e.respondWith((async()=>{
    try{
      const res=await fetch(r,{cache:'no-store'});
      if(res&&res.ok){const c=await caches.open(CACHE);c.put(r,res.clone())}
      return res;
    }catch(err){
      const m=await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await caches.match('./index.html')||await caches.match('./'):null);
      if(m)return m;
      throw err;
    }
  })());
});
