/* Ajedrez Arcano: con conexión usa siempre lo último publicado; sin ella, la copia guardada */
const CACHE='arcano-v1';
const ARCHIVOS=['./','index.html','estilos.css','dibujos.js','juego.js','redibujos.js','escudos.js','ejercito.js','menu.js','intro.js','prueba.js','torneo.html',
'manifest.json','icono.svg','logo-blanco.svg','icono-192.png','icono-512.png','icono-maskable-512.png','apple-touch-icon.png'];

self.addEventListener('install',e=>{
  /* uno a uno: si falta un archivo, los demás se guardan igual */
  e.waitUntil(caches.open(CACHE)
    .then(c=>Promise.allSettled(ARCHIVOS.map(a=>c.add(new Request(a,{cache:'reload'})))))
    .then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  /* solo borra cachés de este juego: github.io comparte origen entre repositorios */
  e.waitUntil(caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k.startsWith('arcano-')&&k!=CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});

async function responder(req,fuente){
  const cache=await caches.open(CACHE);
  /* las fuentes no cambian: primero la copia */
  if(fuente){const copia=await cache.match(req);if(copia)return copia}
  try{
    const res=await fetch(req,fuente?undefined:{cache:'no-cache'});
    if(res.ok||res.type=='opaque')cache.put(req,res.clone()).catch(()=>{});
    return res;
  }catch(err){
    const copia=await cache.match(req,{ignoreSearch:true});
    if(copia)return copia;
    if(req.mode=='navigate'){const inicio=await cache.match('index.html');if(inicio)return inicio}
    throw err;
  }
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!='GET')return;
  const url=new URL(req.url),fuente=/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(url.origin==location.origin||fuente)e.respondWith(responder(req,fuente));
});
