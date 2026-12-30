const prefix='rift-pages:'+self.registration.scope+':',version=prefix+'dd58f68ab7aad729'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./index.html','./host.js','./app.webmanifest','./192.png','./512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 const url=new URL(e.request.url)
 url.search='';url.hash=''
 if(url.href===self.registration.scope)url.pathname+='index.html'
 e.respondWith(caches.open(version).then(async c=>(await c.match(url.href))||fetch(e.request)))
}