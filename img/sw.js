/* Ajedrez Arcano: con conexión usa siempre lo último publicado; sin ella, la copia guardada */
const CACHE='arcano-v2';
const ARCHIVOS=['./',
'Ajedrez_Arcano.html','apple-touch-icon.png','dibujos.js','ejercito.js','escudos.js','estilos.css',
'giro.js','icono-192.png','icono-512.png','icono-maskable-512.png','icono.svg','img/billar/circulo.svg',
'img/billar/decor-der.svg','img/billar/decor-izq.svg','img/billar/fondo.svg','img/billar/pieza-centro.svg','img/billar/pieza-der.svg','img/billar/pieza-izq.svg',
'img/billar/suelo.svg','img/circo/circulo.svg','img/circo/decor-der.svg','img/circo/decor-izq.svg','img/circo/fondo.svg','img/circo/pieza-centro.svg',
'img/circo/pieza-der.svg','img/circo/pieza-izq.svg','img/circo/suelo.svg','img/cocina/circulo.svg','img/cocina/decor-der.svg','img/cocina/decor-izq.svg',
'img/cocina/fondo.svg','img/cocina/pieza-centro.svg','img/cocina/pieza-der.svg','img/cocina/pieza-izq.svg','img/cocina/suelo.svg','img/cold/circulo.svg',
'img/cold/decor-der.svg','img/cold/decor-izq.svg','img/cold/fondo.svg','img/cold/pieza-centro.svg','img/cold/pieza-der.svg','img/cold/pieza-izq.svg',
'img/cold/suelo.svg','img/cyber/circulo.svg','img/cyber/decor-der.svg','img/cyber/decor-izq.svg','img/cyber/fondo.svg','img/cyber/pieza-centro.svg',
'img/cyber/pieza-der.svg','img/cyber/pieza-izq.svg','img/cyber/suelo.svg','img/egipto/circulo.svg','img/egipto/columna-der.svg','img/egipto/columna-izq.svg',
'img/egipto/decor-der.svg','img/egipto/decor-izq.svg','img/egipto/fondo.svg','img/egipto/horus.svg','img/egipto/pieza-centro.svg','img/egipto/pieza-der.svg',
'img/egipto/pieza-izq.svg','img/egipto/piramides.svg','img/egipto/sekhmet.svg','img/egipto/sobek.svg','img/egipto/suelo.svg','img/insectos/circulo.svg',
'img/insectos/decor-der.svg','img/insectos/decor-izq.svg','img/insectos/fondo.svg','img/insectos/pieza-centro.svg','img/insectos/pieza-der.svg','img/insectos/pieza-izq.svg',
'img/insectos/suelo.svg','img/mafia/circulo.svg','img/mafia/decor-der.svg','img/mafia/decor-izq.svg','img/mafia/fondo.svg','img/mafia/pieza-centro.svg',
'img/mafia/pieza-der.svg','img/mafia/pieza-izq.svg','img/mafia/suelo.svg','img/mas/all.svg','img/mas/billar.svg','img/mas/bugs.svg',
'img/mas/circo.svg','img/mas/cold.svg','img/mas/cyber.svg','img/mas/mafia.svg','img/mas/opera.svg','img/mas/sports.svg',
'img/opera/circulo.svg','img/opera/decor-der.svg','img/opera/decor-izq.svg','img/opera/fondo.svg','img/opera/pieza-centro.svg','img/opera/pieza-der.svg',
'img/opera/pieza-izq.svg','img/opera/suelo.svg','img/piratas/circulo.svg','img/piratas/decor-der.svg','img/piratas/decor-izq.svg','img/piratas/fondo.svg',
'img/piratas/pieza-centro.svg','img/piratas/pieza-der.svg','img/piratas/pieza-izq.svg','img/piratas/suelo.svg','img/sports/circulo.svg','img/sports/decor-der.svg',
'img/sports/decor-izq.svg','img/sports/fondo.svg','img/sports/pieza-centro.svg','img/sports/pieza-der.svg','img/sports/pieza-izq.svg','img/sports/suelo.svg',
'index.html','intro.js','juego.js','logo-blanco.svg','manifest.json','menu.js',
'mp4-muxer.js','poderes.html','prueba.js','redibujos.js','reproductor.html','reproductor.js',
'tablatura.js','torneo.html','torneo.js','video.js'];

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
