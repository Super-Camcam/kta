const C='cartes-v17',CDN=['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'],CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{
 const c=await caches.open(C);
 await Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));
 await Promise.all(CDN.map(u=>c.match(u).then(x=>x||c.add(u)).catch(()=>{})));
 try{
  const r=await fetch('maps/files.json',{cache:'reload'});
  if(r.ok){
   const list=await r.json();
   for(let i=0;i<list.length;i+=8){
    await Promise.all(list.slice(i,i+8).map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));
   }
  }
 }catch(x){}
})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const p=new URL(r.url).pathname;
 if(r.mode==='navigate'||/\/(index\.html)?$/.test(p)){e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>{const n=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(x=>x.put(r,cp))}return res}).catch(()=>c);return c||n}))});
