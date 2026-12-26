/* Bump CACHE_VERSION whenever any app asset changes. Paths are relative for GitHub Pages. */
const CACHE_VERSION = 'digisaathi-v3.0.1';
const ASSETS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/content.js",
  "./js/locales.js",
  "./js/core.js",
  "./js/app.js",
  "./manifest.webmanifest",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/audio/te-0-0.mp3",
  "./assets/audio/te-0-1.mp3",
  "./assets/audio/te-1-0.mp3",
  "./assets/audio/te-1-1.mp3",
  "./assets/audio/te-2-0.mp3",
  "./assets/audio/te-2-1.mp3",
  "./assets/audio/te-3-0.mp3",
  "./assets/audio/te-4-0.mp3",
  "./assets/audio/te-4-1.mp3",
  "./assets/audio/te-5-0.mp3",
  "./assets/audio/te-5-1.mp3"
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('digisaathi-')&&key!==CACHE_VERSION).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  const scope=new URL(self.registration.scope);
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  if(request.mode==='navigate') {
    event.respondWith(fetch(request).catch(async()=> (await caches.open(CACHE_VERSION)).match('./index.html')));
    return;
  }
  // MP3 playback can issue Range requests. Serve a proper partial response from the cache.
  if(request.headers.has('range')&&url.pathname.endsWith('.mp3')){
    event.respondWith((async()=>{
      const cached=await caches.match(url.href);
      if(!cached) return fetch(request);
      const buffer=await cached.arrayBuffer();
      const match=/^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range'));
      if(!match)return fetch(request);
      const start=Number(match[1]),end=match[2]?Math.min(Number(match[2]),buffer.byteLength-1):buffer.byteLength-1;
      if(start>=buffer.byteLength||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+buffer.byteLength}});
      return new Response(buffer.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+buffer.byteLength,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
    })());
    return;
  }
  event.respondWith(caches.match(request).then(response=>response||fetch(request)));
});
